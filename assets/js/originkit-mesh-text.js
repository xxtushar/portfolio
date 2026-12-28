/* Mesh Text Hover — Originkit, ported to a plain mount function for the portfolio.
   Physics, shaders and the colour-split fringe are the original component's; the text is drawn
   as coloured runs (so a name can carry two tones and an accent), and drawing pauses off screen. */
(function () {
  'use strict';
  var GRID_W = 96, GRID_H = 40, SPRING_K = 0.08, DAMPING = 0.9, DT = 0.1, CHROMA = 0.005;
  var VERT = '#version 300 es\nin vec2 aPos;\nin vec2 aUv;\nin vec2 aDisp;\nout vec2 vUv;\nout float vMag;\nvoid main(){gl_Position=vec4(aPos+aDisp,0.0,1.0);vUv=aUv;vMag=length(aDisp);}';
  var FRAG = '#version 300 es\nprecision highp float;\nin vec2 vUv;\nin float vMag;\nout vec4 outColor;\nuniform sampler2D uTex;\nuniform float uChroma;\nuniform vec3 uColorA;\nuniform vec3 uColorB;\n' +
    'void main(){vec4 base=texture(uTex,vUv);if(uChroma>0.0){float o=uChroma*' + CHROMA.toFixed(5) + '*clamp(vMag*8.0,0.0,1.0);' +
    'float aOff=texture(uTex,vUv+vec2(o,0.0)).a;float bOff=texture(uTex,vUv-vec2(o,0.0)).a;vec3 col=base.rgb;' +
    'col+=uColorA*max(0.0,aOff-base.a);col+=uColorB*max(0.0,bOff-base.a);float aMax=max(base.a,max(aOff,bOff));outColor=vec4(col,aMax);}else{outColor=base;}}';

  function compile(gl, type, src) {
    var sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { console.error('mesh text shader:', gl.getShaderInfoLog(sh)); gl.deleteShader(sh); return null; }
    return sh;
  }
  function parseColor(v) {
    if (typeof v !== 'string') return [1, 1, 1];
    var s = v.trim();
    if (s[0] === '#') {
      var h = s.slice(1); if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
      if (h.length >= 6) return [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255];
    }
    var m = s.match(/rgba?\s*\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
    return m ? [m[1] / 255, m[2] / 255, m[3] / 255] : [1, 1, 1];
  }

  // props: { runs: [{text, color}], font: {family, weight, style, size (css px), letterSpacing (em)}, colorSplit, colors: [hex, hex], force }
  function mount(wrapper, canvas, getProps, onReady) {
    var gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true });
    if (!gl) return null;
    var vertCount = (GRID_W + 1) * (GRID_H + 1);
    var positions = new Float32Array(vertCount * 2), uvs = new Float32Array(vertCount * 2);
    for (var y = 0; y <= GRID_H; y++) for (var x = 0; x <= GRID_W; x++) {
      var i = y * (GRID_W + 1) + x, u = x / GRID_W, v = y / GRID_H;
      positions[i * 2] = u * 2 - 1; positions[i * 2 + 1] = 1 - v * 2; uvs[i * 2] = u; uvs[i * 2 + 1] = v;
    }
    var indexCount = GRID_W * GRID_H * 6, indices = new Uint32Array(indexCount), k = 0;
    for (y = 0; y < GRID_H; y++) for (x = 0; x < GRID_W; x++) {
      var a = y * (GRID_W + 1) + x, b = a + 1, c = a + (GRID_W + 1), d = c + 1;
      indices[k++] = a; indices[k++] = c; indices[k++] = b; indices[k++] = b; indices[k++] = c; indices[k++] = d;
    }
    var disp = new Float32Array(vertCount * 2), vel = new Float32Array(vertCount * 2);
    var vs = compile(gl, gl.VERTEX_SHADER, VERT), fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return null;
    var program = gl.createProgram(); gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error('mesh text link:', gl.getProgramInfoLog(program)); return null; }
    var aPos = gl.getAttribLocation(program, 'aPos'), aUv = gl.getAttribLocation(program, 'aUv'), aDisp = gl.getAttribLocation(program, 'aDisp');
    var uTex = gl.getUniformLocation(program, 'uTex'), uChroma = gl.getUniformLocation(program, 'uChroma');
    var uColorA = gl.getUniformLocation(program, 'uColorA'), uColorB = gl.getUniformLocation(program, 'uColorB');
    var vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    function buf(data, loc, usage) {
      var bo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bo); gl.bufferData(gl.ARRAY_BUFFER, data, usage);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0); return bo;
    }
    var posBuf = buf(positions, aPos, gl.STATIC_DRAW), uvBuf = buf(uvs, aUv, gl.STATIC_DRAW), dispBuf = buf(disp, aDisp, gl.DYNAMIC_DRAW);
    var idxBuf = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    var tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    var cancelled = false, texKey = '', dirty = true, hasText = false, told = false;
    function rebuildTex() {
      var p = getProps() || {}, f = p.font || {}, dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(2, canvas.width), h = Math.max(2, canvas.height), size = (f.size || 100) * dpr;
      var fontStr = (f.style || 'normal') + ' ' + (f.weight || 500) + ' ' + size + 'px ' + (f.family || 'Montserrat') + ', sans-serif';
      var key = fontStr + '|' + w + 'x' + h + '|' + JSON.stringify(p.runs);
      if (key === texKey) return;
      var draw = function () {
        if (cancelled) return;
        var c2 = document.createElement('canvas'); c2.width = w; c2.height = h;
        var ctx = c2.getContext('2d'); ctx.clearRect(0, 0, w, h); ctx.font = fontStr; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
        if ('letterSpacing' in ctx) ctx.letterSpacing = ((f.letterSpacing || 0) * size).toFixed(2) + 'px';
        var runs = p.runs || [], total = 0, widths = runs.map(function (r) { var m = ctx.measureText(r.text).width; total += m; return m; });
        var cx = (w - total) / 2;
        runs.forEach(function (r, i) { ctx.fillStyle = r.color || '#fff'; ctx.fillText(r.text, cx, h / 2 + size * 0.04); cx += widths[i]; });
        gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c2);
        texKey = key; dirty = true; hasText = w > 8 && h > 8 && (p.runs || []).some(function (r) { return r.text && r.text.trim(); });
      };
      var load = document.fonts && document.fonts.load ? document.fonts.load(fontStr).catch(function () {}) : Promise.resolve();
      var ready = Promise.race([load, new Promise(function (r) { setTimeout(r, 1500); })]);
      ready.then(draw);
    }
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2), lw = wrapper.offsetWidth, lh = wrapper.offsetHeight;
      var w = Math.max(2, Math.round(lw * dpr)), h = Math.max(2, Math.round(lh * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); dirty = true; }
      rebuildTex();
    }
    var ro = new ResizeObserver(resize); ro.observe(wrapper); resize();

    var cur = { x: 99, y: 99, px: 99, py: 99, vx: 0, vy: 0, inside: false };
    function onMove(e) {
      var r = canvas.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width, ny = (e.clientY - r.top) / r.height;
      var X = nx * 2 - 1, Y = 1 - ny * 2;
      if (!cur.inside) { cur.px = X; cur.py = Y; cur.inside = true; }
      cur.x = X; cur.y = Y;
    }
    function onLeave() { cur.inside = false; cur.x = 99; cur.y = 99; cur.vx = 0; cur.vy = 0; }
    wrapper.addEventListener('pointermove', onMove); wrapper.addEventListener('pointerleave', onLeave);

    var onScreen = true, io = null;
    try { io = new IntersectionObserver(function (es) { onScreen = es.some(function (x) { return x.isIntersecting; }); }); io.observe(canvas); } catch (e) {}

    var raf = 0;
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); told = false; if (typeof onReady === 'function') onReady(false); });
    function tick() {
      raf = requestAnimationFrame(tick);
      if (!onScreen || document.hidden) return;
      var p = getProps() || {}, pull = typeof p.force === 'number' ? p.force / 10 : 1.8;
      cur.vx = cur.x - cur.px; cur.vy = cur.y - cur.py;
      if (Math.hypot(cur.vx, cur.vy) > 0.3) { cur.vx = 0; cur.vy = 0; }
      cur.px = cur.x; cur.py = cur.y;
      var moving = 0;
      for (var i = 0; i < vertCount; i++) {
        var i2 = i * 2, dx = disp[i2], dy = disp[i2 + 1];
        var cx = cur.x - (positions[i2] + dx), cy = cur.y - (positions[i2 + 1] + dy);
        var prox = Math.max(0, 1 / (1 + Math.hypot(cx, cy) / 0.05) - 0.1);
        var vx = vel[i2] + cur.vx * pull * prox - dx * SPRING_K, vy = vel[i2 + 1] + cur.vy * pull * prox - dy * SPRING_K;
        vx *= DAMPING; vy *= DAMPING; vel[i2] = vx; vel[i2 + 1] = vy;
        var nx = Math.max(-1, Math.min(1, dx + vx * DT)), ny = Math.max(-1, Math.min(1, dy + vy * DT));
        disp[i2] = nx; disp[i2 + 1] = ny;
        if (Math.abs(nx) > 1e-5 || Math.abs(ny) > 1e-5) moving = 1;
      }
      // once the mesh has sprung back and the pointer is away, stop redrawing (texture changes still draw)
      if (!moving && !cur.inside && !dirty) return;
      dirty = false;
      gl.bindBuffer(gl.ARRAY_BUFFER, dispBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, disp);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(uTex, 0);
      gl.uniform1f(uChroma, p.colorSplit === false ? 0 : 1);
      var cols = (p.colors || []).map(parseColor), cA = [1, 0, 0], cB = [0, 0, 1];
      if (cols.length === 1) { cA = cB = cols[0]; }
      else if (cols.length > 1) { var j = Math.floor(performance.now() / 400) % cols.length; cA = cols[j]; cB = cols[(j + 1) % cols.length]; }
      gl.uniform3f(uColorA, cA[0], cA[1], cA[2]); gl.uniform3f(uColorB, cB[0], cB[1], cB[2]);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindVertexArray(vao); gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_INT, 0);
      if (hasText && !told && !gl.isContextLost()) { told = true; if (typeof onReady === 'function') onReady(); }
    }
    raf = requestAnimationFrame(tick);

    return {
      refresh: rebuildTex,
      stop: function () {
        cancelled = true; cancelAnimationFrame(raf); ro.disconnect(); if (io) io.disconnect();
        wrapper.removeEventListener('pointermove', onMove); wrapper.removeEventListener('pointerleave', onLeave);
        [posBuf, uvBuf, dispBuf, idxBuf].forEach(function (b2) { gl.deleteBuffer(b2); });
        gl.deleteTexture(tex); gl.deleteVertexArray(vao); gl.deleteProgram(program); gl.deleteShader(vs); gl.deleteShader(fs);
      }
    };
  }
  window.OKMeshText = { mount: mount };
})();
