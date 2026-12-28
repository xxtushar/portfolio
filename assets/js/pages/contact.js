/* generated from the design source — see README */
DCLite.define("Contact", function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = Object.assign({ now: '' }, { copied: false });
    this.setRoot = (el) => { this.root = el; };
    this.stops = [];
  }
  componentDidMount() {
    this.tick();
    this.iv = setInterval(() => this.tick(), 20000);
    if (this.mounted) this.mounted();
    var n = 0;
    var go = () => { if (window.Motion && this.root) this.initMotion(); else if (n++ < 60) this.bt = setTimeout(go, 80); };
    go();
    // the grass starts on its own, whether or not the motion library arrives
    var gn = 0;
    var gg = () => { if (window.OKAetherglint && this.root) this.mountRelief(); else if (gn++ < 150) this.gT = setTimeout(gg, 100); };
    gg();
    if (this.mountAvatar) this.mountAvatar();
  }
  componentDidUpdate() { clearTimeout(this.lqT); this.lqT = setTimeout(() => this.liquify(), 60); }
  componentWillUnmount() {
    try {
      if (this.onPress) this.root && this.root.removeEventListener('pointerdown', this.onPress);
      if (this.onRelease) { window.removeEventListener('pointerup', this.onRelease); window.removeEventListener('pointercancel', this.onRelease); }
      if (this.onOver) { this.root.removeEventListener('pointerover', this.onOver); this.root.removeEventListener('pointerout', this.onOut); }
    } catch (e) {}
    try { if (this.reliefStop) this.reliefStop(); } catch (e) {}
    clearInterval(this.iv); clearTimeout(this.bt); clearTimeout(this.gt); clearTimeout(this.gT);
    this.stops.forEach((f) => { try { f(); } catch (e) {} });
  }
  liquify() {
    var root = this.root; if (!root) return;
    var off = this.props.liquid === false;
    var orange = (c) => /^rgba?\(255,\s*106,\s*36/.test(c || '');
    var skip = { INPUT: 1, TEXTAREA: 1, SELECT: 1, OPTION: 1, CANVAS: 1, SCRIPT: 1, STYLE: 1 };
    Array.prototype.forEach.call(root.querySelectorAll('*'), (el) => {
      if (skip[el.tagName] || el.closest('svg')) return;
      var cs = getComputedStyle(el), cl = el.classList;
      if (cl.contains('lt') && (off || !orange(cs.color))) cl.remove('lt');
      if (cl.contains('ls') && (off || !orange(cs.backgroundColor))) cl.remove('ls');
      if (off) return;
      if (!cl.contains('ls') && orange(cs.backgroundColor) && cs.animationName === 'none') cl.add('ls');
      if (cl.contains('lt')) return;
      var text = Array.prototype.some.call(el.childNodes, (n) => n.nodeType === 3 && n.textContent.trim());
      var plain = (cs.backgroundImage === 'none' && /rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor)) || cl.contains('lk');
      if (text && plain && cs.animationName === 'none' && orange(cs.color)) cl.add('lt');
    });
  }

  mountRelief() {
    var R = window.OKAetherglint, cv = this.root && this.root.querySelector('[data-m=relief]');
    if (!R || !cv || this.reliefStop) return;
    var P = { background: '#060607', grassColor: '#303036', tipColor: '#9d9da5', flowerColor: '#fa7319', advanced: { litColor: '#66666e', hotColor: '#85858d', shadowColor: '#111113', rootColor: '#0b0b0d', stemColor: '#56565d', glowColor: '#18181b', rockColor: '#2b2b2e', rockLitColor: '#4a4a4f', rockDarkColor: '#131315' } };
    this.reliefStop = R.mount(cv, cv, () => P) || null;
  }
  alive() {
    var M = window.Motion, root = this.root;
    if (!M || !root || this.aliveOn) return;
    this.aliveOn = true;
    var reduce = this.reduced;
    var press = { type: 'spring', bounce: 0, duration: 0.22 }, settle = { type: 'spring', bounce: 0, duration: 0.4 };
    var pick = (e, sel) => (e.target && e.target.closest ? e.target.closest(sel) : null);
    var down = null;
    // press: answers on pointer-down, springs back from wherever it is (interruptible)
    this.onPress = (e) => {
      var el = pick(e, 'a, button, .chip, [data-press]');
      if (!el || !root.contains(el)) return;
      down = el;
      M.animate(el, reduce ? { opacity: 0.75 } : { scale: 0.97 }, press);
    };
    this.onRelease = () => {
      if (!down) return;
      var el = down; down = null;
      M.animate(el, reduce ? { opacity: 1 } : { scale: 1 }, settle);
    };
    root.addEventListener('pointerdown', this.onPress);
    window.addEventListener('pointerup', this.onRelease);
    window.addEventListener('pointercancel', this.onRelease);
    if (reduce) return;
    // hover: surfaces rise a little toward the pointer, critically damped
    if (window.matchMedia && window.matchMedia('(hover: hover)').matches) {
      var LIFT = '.glass-lg:not([data-tilt]), [aria-label=Highlights] > li';
      this.onOver = (e) => { var el = pick(e, LIFT); if (el && !el.contains(e.relatedTarget)) M.animate(el, { y: -4 }, settle); };
      this.onOut = (e) => { var el = pick(e, LIFT); if (el && !el.contains(e.relatedTarget)) M.animate(el, { y: 0 }, settle); };
      root.addEventListener('pointerover', this.onOver);
      root.addEventListener('pointerout', this.onOut);
    }
    // surfaces below the fold materialise once: blur + rise + fade together
    Array.prototype.forEach.call(root.querySelectorAll('.glass-lg, [aria-label=Highlights] > li'), (el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      el.style.opacity = '0';
      M.inView(el, () => { M.animate(el, { opacity: [0, 1], filter: ['blur(8px)', 'blur(0px)'], y: [18, 0] }, { type: 'spring', bounce: 0, duration: 0.65 }); }, { amount: 0.15 });
    });
  }
  tick() {
    try { this.setState({ now: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }) }); } catch (e) {}
  }
  initMotion() {
    var M = window.Motion, root = this.root;
    this.M = M;
    this.reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    this.initRipple();
    this.mountRelief();
    this.liquify();
    this.alive();
    if (this.reduced) return;
    var q = (s) => Array.prototype.slice.call(root.querySelectorAll(s));
    var ch = q('[data-m=ch]');
    if (ch.length) M.animate(ch, { y: ['110%', '0%'], rotateX: [-95, 0], opacity: [0, 1] }, { type: 'spring', bounce: 0.25, duration: 1.4, delay: M.stagger(0.05, { startDelay: this.chDelay || 0.2 }) });
    q('[data-m=rv]').forEach((el) => {
      el.style.opacity = '0';
      this.stops.push(M.inView(el, () => {
        M.animate(el, { opacity: [0, 1], y: [36, 0] }, { type: 'spring', bounce: 0.15, duration: 1.1 });
      }, { amount: 0.15 }));
    });
    q('[data-m=line]').forEach((el) => {
      el.style.transformOrigin = 'left'; el.style.transform = 'scaleX(0)';
      this.stops.push(M.inView(el, () => { M.animate(el, { scaleX: [0, 1] }, { duration: 1.4, ease: [0.7, 0, 0.2, 1] }); }, { amount: 0.5 }));
    });
    if (this.pageMotion) this.pageMotion(M, q, root);
  }
  fx() {
    if (this._fx) return this._fx;
    var self = this, ok = () => self.M && !self.reduced;
    var sp = { type: 'spring', stiffness: 160, damping: 18 }, back = { type: 'spring', bounce: 0.4, duration: 0.9 };
    this._fx = {
      tilt: (e) => { if (!ok()) return; var el = e.currentTarget, r = el.getBoundingClientRect(), k = parseFloat(el.getAttribute('data-tilt') || '10'); var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; el.style.setProperty('--gx', ((x + 0.5) * 100) + '%'); el.style.setProperty('--gy', ((y + 0.5) * 100) + '%'); self.M.animate(el, { transformPerspective: 1100, rotateX: -y * k, rotateY: x * k * 1.15 }, sp); },
      untilt: (e) => { if (!ok()) return; self.M.animate(e.currentTarget, { rotateX: 0, rotateY: 0 }, back); },
      mag: (e) => { if (!ok()) return; var el = e.currentTarget, r = el.getBoundingClientRect(); self.M.animate(el, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.3 }, sp); },
      unmag: (e) => { if (!ok()) return; self.M.animate(e.currentTarget, { x: 0, y: 0 }, back); }
    };
    return this._fx;
  }
  page() {
    return {
      lt: 'say hi.'.split(''),
      copy: () => { try { navigator.clipboard.writeText('ts444793@gmail.com'); } catch (e) {} this.setState({ copied: true }); clearTimeout(this.ct); this.ct = setTimeout(() => this.setState({ copied: false }), 2000); },
      copyLabel: this.state.copied ? 'copied ✓' : 'copy',
      copyMsg: this.state.copied ? 'email copied to clipboard' : ''
    };
  }

  glBuild(kind, T, mats) {
    var g = new T.Group(), m, i;
    if (kind === 'asterisk') {
      var cap = new T.CapsuleGeometry(0.34, 1.0, 12, 40);
      for (i = 0; i < 5; i++) {
        var a = i * Math.PI * 2 / 5;
        m = new T.Mesh(cap, mats.knurl);
        m.position.set(Math.sin(a) * 0.8, Math.cos(a) * 0.8, 0);
        m.rotation.z = -a;
        g.add(m);
      }
      g.add(new T.Mesh(new T.SphereGeometry(0.52, 48, 32), mats.knurl));
    } else if (kind === 'torus') {
      m = new T.Mesh(new T.TorusGeometry(1, 0.5, 64, 180), mats.black);
      m.scale.z = 0.82; g.add(m);
    } else if (kind === 'chevron') {
      var s = new T.Shape();
      s.moveTo(-0.6, 1.3); s.lineTo(0.55, 0); s.lineTo(-0.6, -1.3); s.lineTo(-0.08, -1.3); s.lineTo(1.08, 0); s.lineTo(-0.08, 1.3); s.closePath();
      var eg = new T.ExtrudeGeometry(s, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.08, bevelSegments: 8, curveSegments: 12 });
      eg.center();
      g.add(new T.Mesh(eg, mats.glass));
    } else if (kind === 'knot') {
      g.add(new T.Mesh(new T.TorusKnotGeometry(0.8, 0.27, 260, 40, 2, 3), mats.black));
    } else {
      var ig = new T.IcosahedronGeometry(1, 12);
      m = new T.Mesh(ig, mats.black);
      m.userData.base = Float32Array.from(ig.attributes.position.array);
      g.add(m);
    }
    var box = new T.Box3().setFromObject(g), sph = new T.Sphere();
    box.getBoundingSphere(sph);
    var inner = new T.Group(); g.position.sub(sph.center); inner.add(g);
    inner.userData.norm = 1 / sph.radius;
    return inner;
  }
  initGL() {
    if (window.innerWidth < 760 || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    var T = window.THREE, root = this.root, cv = root && root.querySelector('[data-m=gl]');
    if (!T || !cv || this.glOn) return;
    var anchors = Array.prototype.slice.call(root.querySelectorAll('[data-3d]'));
    if (!anchors.length) return;
    var renderer;
    try { renderer = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); } catch (e) { return; }
    this.glOn = true;
    var W = () => window.innerWidth, H = () => window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(W(), H(), false);
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    var FOV = 35, CZ = 10;
    var scene = new T.Scene(), cam = new T.PerspectiveCamera(FOV, W() / H(), 0.1, 100);
    cam.position.set(0, 0, CZ);
    var pm = new T.PMREMGenerator(renderer), env = new T.Scene();
    env.add(new T.Mesh(new T.BoxGeometry(24, 24, 24), new T.MeshBasicMaterial({ color: 0x1a0c06, side: T.BackSide })));
    [[0, 9, 0, 14, 3, 0xffffff, 5, -Math.PI / 2, 0], [-10, 2, 2, 4, 10, 0xffd8bf, 3, 0, Math.PI / 2], [10, 0, -2, 3, 8, 0xff6a2a, 4, 0, -Math.PI / 2], [0, 1, -11, 12, 5, 0xffffff, 2, 0, 0], [0, -9, 0, 14, 4, 0xff4a10, 2, Math.PI / 2, 0]].forEach((p) => {
      var pl = new T.Mesh(new T.PlaneGeometry(p[3], p[4]), new T.MeshBasicMaterial({ color: new T.Color(p[5]).multiplyScalar(p[6]), side: T.DoubleSide }));
      pl.position.set(p[0], p[1], p[2]); pl.rotation.set(p[7], p[8], 0); env.add(pl);
    });
    scene.environment = pm.fromScene(env, 0.035).texture;
    var key = new T.DirectionalLight(0xffffff, 1.4); key.position.set(3, 5, 6); scene.add(key);
    var rim = new T.DirectionalLight(0xff6a2a, 3); rim.position.set(-5, -2, -4); scene.add(rim);
    scene.add(new T.AmbientLight(0xffffff, 0.15));
    var tc = document.createElement('canvas'); tc.width = tc.height = 128;
    var c2 = tc.getContext('2d'); c2.fillStyle = '#808080'; c2.fillRect(0, 0, 128, 128);
    for (var y = 0; y < 8; y++) for (var x = 0; x < 8; x++) {
      var cx = x * 16 + (y % 2 ? 8 : 0) + 8, cy = y * 16 + 8, gr = c2.createRadialGradient(cx, cy, 0, cx, cy, 7);
      gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.7, '#9a9a9a'); gr.addColorStop(1, '#808080');
      c2.fillStyle = gr; c2.beginPath(); c2.arc(cx, cy, 7, 0, Math.PI * 2); c2.fill();
    }
    var bump = new T.CanvasTexture(tc); bump.wrapS = bump.wrapT = T.RepeatWrapping; bump.repeat.set(5, 2);
    var mats = {
      black: new T.MeshPhysicalMaterial({ color: 0x070707, roughness: 0.2, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.5 }),
      knurl: new T.MeshPhysicalMaterial({ color: 0x080808, roughness: 0.3, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08, bumpMap: bump, bumpScale: 1.2, envMapIntensity: 1.6 }),
      glass: new T.MeshPhysicalMaterial({ color: 0xff8a4a, transmission: 1, thickness: 0.9, roughness: 0.04, ior: 1.5, clearcoat: 1, attenuationColor: new T.Color(0xff3c00), attenuationDistance: 1.1, envMapIntensity: 2, transparent: true })
    };
    var objs = anchors.map((el, i) => {
      var kind = el.getAttribute('data-3d'), o = this.glBuild(kind, T, mats);
      o.visible = false; scene.add(o);
      return { el: el, o: o, kind: kind, k: parseFloat(el.getAttribute('data-k') || '1.25'), ph: i * 1.7, s: 0, seen: false };
    });
    var px = 0, py = 0, tx = 0, ty = 0;
    var onMove = (e) => { tx = e.clientX / W() * 2 - 1; ty = e.clientY / H() * 2 - 1; };
    var onResize = () => { renderer.setSize(W(), H(), false); cam.aspect = W() / H(); cam.updateProjectionMatrix(); };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('resize', onResize);
    var t0 = performance.now(), raf = 0, still = this.reduced, frame = 0;
    var tick = () => {
      var t = still ? 0 : (performance.now() - t0) / 1000, w = W(), h = H();
      px += (tx - px) * 0.06; py += (ty - py) * 0.06;
      var halfH = Math.tan(FOV * Math.PI / 360) * CZ, halfW = halfH * (w / h);
      objs.forEach((ob) => {
        var r = ob.el.getBoundingClientRect();
        if (r.bottom < -h * 0.4 || r.top > h * 1.4 || r.width === 0) { ob.o.visible = false; return; }
        ob.o.visible = true;
        if (!ob.seen && r.top < h * 0.9) ob.seen = true;
        ob.s += ((ob.seen ? 1 : 0) - ob.s) * (still ? 1 : 0.05);
        var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        var rad = (Math.min(r.width, r.height) / h) * halfH * ob.k;
        ob.o.position.set((cx / w * 2 - 1) * halfW, -(cy / h * 2 - 1) * halfH + Math.sin(t * 1.1 + ob.ph) * rad * 0.04, 0);
        ob.o.scale.setScalar(Math.max(0.0001, rad * ob.o.userData.norm * (0.6 + 0.4 * ob.s)));
        var prog = cy / h - 0.5;
        ob.o.rotation.x = 0.35 + prog * 1.4 + py * 0.35 + (ob.kind === 'torus' ? 0.6 : 0);
        ob.o.rotation.y = t * 0.35 + ob.ph + px * 0.6 + prog * 0.9 + (1 - ob.s) * 2.5;
        ob.o.rotation.z = ob.kind === 'asterisk' ? t * 0.12 + prog * 0.5 : prog * 0.2;
        if (ob.kind === 'blob' && !still) {
          var mesh = ob.o.children[0].children[0], pa = mesh.geometry.attributes.position, b = mesh.userData.base, arr = pa.array;
          for (var v = 0; v < arr.length; v += 3) {
            var bx = b[v], by = b[v + 1], bz = b[v + 2], d = 1 + 0.13 * Math.sin(bx * 3 + t * 1.3) * Math.sin(by * 3.2 + t * 1.1) * Math.sin(bz * 2.8 + t * 0.9);
            arr[v] = bx * d; arr[v + 1] = by * d; arr[v + 2] = bz * d;
          }
          pa.needsUpdate = true; mesh.geometry.computeVertexNormals();
        }
      });
      renderer.render(scene, cam);
      if (++frame === 2) cv.style.opacity = '1';
      raf = requestAnimationFrame(tick);
    };
    tick();
    this.stops.push(() => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      try { renderer.dispose(); pm.dispose(); bump.dispose(); } catch (e) {}
    });
  }

  initRipple() {
    // Port of React Bits <RippleGrid /> (lines variant) as a fixed full-viewport background.
    var cv = this.root && this.root.querySelector('[data-m=rg]');
    if (!cv || this.rgOn) return;
    var gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
    if (!gl) return;
    var S = { color: '#EDEDED', cellSize: 68, lineWidth: 1, glow: 0.1, rippleStrength: 0.45, rippleSpeed: 1, rippleSize: 0.85, autoRipple: 'none', rippleInterval: 2.1, tilt: 0, rotation: 0, mouse: true, click: true, intro: true, fade: 0.15, opacity: 0.6 };
    var MAX = 12;
    var VS = '#version 300 es\nin vec2 aPosition;\nvoid main(){gl_Position=vec4(aPosition,0.0,1.0);}';
    var FS = ['#version 300 es', 'precision highp float;',
      'uniform vec2 uView;uniform float uRatio;uniform float uCell;uniform float uLineWidth;uniform float uGlow;uniform float uTilt;uniform float uFocal;uniform vec2 uTurn;',
      'uniform vec4 uRipples[' + MAX + '];uniform int uRippleCount;uniform float uWaveLength;uniform float uWaveSpeed;uniform float uStrength;uniform vec3 uPointer;uniform vec3 uColor;',
      'uniform float uPresence;uniform float uReveal;uniform float uFade;uniform float uOpacity;out vec4 outColor;',
      'float smootherstep2(float edge,float x){float t=clamp(x/max(edge,0.0001),0.0,1.0);return t*t*t*(t*(t*6.0-15.0)+10.0);}',
      'float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
      'void main(){',
      ' vec2 css=gl_FragCoord.xy/uRatio; vec2 screen=vec2(css.x-uView.x*0.5,uView.y*0.5-css.y); vec2 plane=screen; float horizon=1.0;',
      ' if(uTilt>0.0001){float depth=uFocal+screen.y*tan(uTilt);horizon=smoothstep(0.0,uFocal*0.35,depth);float scale=uFocal/max(depth,0.001);plane=vec2(screen.x*scale,screen.y*scale/cos(uTilt));}',
      ' vec2 push=vec2(0.0); float lift=0.0;',
      ' for(int i=0;i<' + MAX + ';i++){ if(i>=uRippleCount) break; vec4 r=uRipples[i]; vec2 d=plane-r.xy; float dist=length(d); float x=(dist-r.z*uWaveSpeed)/uWaveLength;',
      '  float packet=exp(-x*x*1.8); float spread=1.0/(1.0+dist/(uWaveLength*5.0)); float calm=smoothstep(0.0,uWaveLength*0.9,dist); float wave=sin(x*6.28318)*packet*spread*calm*r.w;',
      '  push+=(dist>0.001?d/dist:vec2(0.0))*wave; lift+=wave; }',
      ' vec2 bent=plane+push*uStrength*uCell*0.22; vec2 grid=mat2(uTurn.x,uTurn.y,-uTurn.y,uTurn.x)*(bent+uView*0.5)/uCell;',
      ' vec2 fw=max(fwidth(grid),vec2(0.00001)); vec2 offset=abs(fract(grid-0.5)-0.5); vec2 dd=offset/fw;',
      ' float width=max(uLineWidth*uRatio,1.0); float thin=min(uLineWidth*uRatio,1.0);',
      ' vec2 cover=(1.0-smoothstep(width*0.5-0.5,width*0.5+0.5,dd))*thin; float shape=max(cover.x,cover.y); float edge=min(dd.x,dd.y);',
      ' float halo=exp(-edge/(uRatio*2.4))*uGlow; float far=1.0-smoothstep(0.18,0.5,max(fw.x,fw.y));',
      ' vec2 tp=(plane-uPointer.xy)/(uCell*3.2); float near=uPointer.z*exp(-dot(tp,tp)); float shine=max(1.0+lift*3.4*uStrength,0.25)*(1.0+near*1.6);',
      ' float radius=length(plane); float reveal=1.0-smoothstep(uReveal-uCell*4.0,uReveal,radius);',
      ' vec2 uv=gl_FragCoord.xy/(uView*uRatio); float ef=uFade*0.5;',
      ' float mask=smootherstep2(ef,uv.x)*smootherstep2(ef,1.0-uv.x)*smootherstep2(ef,uv.y)*smootherstep2(ef,1.0-uv.y); mask*=horizon*far*reveal*uPresence*uOpacity;',
      ' float level=(shape*0.26+halo*0.1)*shine*mask; float dither=(hash(gl_FragCoord.xy)-0.5)/255.0;',
      ' float alpha=clamp(level+dither,0.0,1.0); vec3 color=mix(uColor,vec3(1.0),clamp(level-0.7,0.0,1.0)); outColor=vec4(color*alpha,alpha);',
      '}'].join('\n');
    var mk = (type, src) => { var sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null; };
    var vs = mk(gl.VERTEX_SHADER, VS), fs = mk(gl.FRAGMENT_SHADER, FS), prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.bindAttribLocation(prog, 0, 'aPosition'); gl.linkProgram(prog);
    gl.deleteShader(vs); gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    this.rgOn = true;
    var u = {}, n = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < n; i++) { var info = gl.getActiveUniform(prog, i); if (info) u[info.name.replace('[0]', '')] = gl.getUniformLocation(prog, info.name); }
    var buf = gl.createBuffer(), vao = gl.createVertexArray();
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    var hex = S.color.replace('#', ''), tint = [0, 2, 4].map((k) => parseInt(hex.substr(k, 2), 16) / 255);
    var reduce = !!this.reduced;
    var view = { w: 1, h: 1, r: 1 }, ptr = { px: 0, py: 0, inside: false, travel: 0 };
    var st = { clock: 0, intro: S.intro && !reduce ? 0 : 1, glow: 0 }, ripples = [], packed = new Float32Array(MAX * 4);
    var raf = 0, last = 0;
    var spawn = (x, y, s) => { ripples.push({ x: x, y: y, born: st.clock, s: s }); if (ripples.length > MAX) ripples.shift(); };
    var render = () => {
      var pres = st.intro * st.intro * (3 - 2 * st.intro), wl = S.cellSize * 2.4 * S.rippleSize, ws = 240 * S.rippleSpeed, c = 0;
      for (var j = ripples.length - 1; j >= 0 && c < MAX; j--) { var r = ripples[j], age = st.clock - r.born; packed[c * 4] = r.x; packed[c * 4 + 1] = r.y; packed[c * 4 + 2] = age; packed[c * 4 + 3] = r.s * Math.exp(-age * 0.55); c++; }
      var ang = S.rotation * Math.PI / 180, diag = Math.hypot(view.w, view.h);
      gl.bindVertexArray(vao); gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(prog);
      gl.uniform2f(u.uView, view.w, view.h); gl.uniform1f(u.uRatio, view.r); gl.uniform1f(u.uCell, view.w / Math.max(2, Math.round(view.w / S.cellSize))); gl.uniform1f(u.uLineWidth, S.lineWidth);
      gl.uniform1f(u.uGlow, S.glow); gl.uniform1f(u.uTilt, S.tilt * Math.PI / 180); gl.uniform1f(u.uFocal, view.h * 1.15); gl.uniform2f(u.uTurn, Math.cos(ang), Math.sin(ang));
      gl.uniform4fv(u.uRipples, packed); gl.uniform1i(u.uRippleCount, c); gl.uniform1f(u.uWaveLength, wl); gl.uniform1f(u.uWaveSpeed, ws); gl.uniform1f(u.uStrength, S.rippleStrength);
      gl.uniform3f(u.uPointer, ptr.px, ptr.py, st.glow); gl.uniform3fv(u.uColor, tint);
      gl.uniform1f(u.uPresence, Math.min(1, pres * 1.6)); gl.uniform1f(u.uReveal, S.intro && !reduce ? pres * diag * 1.4 + S.cellSize * 4 : 1e6);
      gl.uniform1f(u.uFade, S.fade); gl.uniform1f(u.uOpacity, S.opacity);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    var frame = (now) => {
      raf = 0;
      if (document.hidden) return;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60; last = now;
      if (!reduce) st.clock += dt;
      if (st.intro < 1) st.intro = Math.min(1, st.intro + dt / 1.6);
      if (!reduce && S.autoRipple !== 'none' && st.clock >= (st.next || 0.4)) { spawn(0, 0, 1); st.next = st.clock + S.rippleInterval; }
      while (ripples.length && st.clock - ripples[0].born > 9 / S.rippleSpeed) ripples.shift();
      var eng = S.mouse && ptr.inside && !reduce;
      st.glow += ((eng ? 1 : 0) - st.glow) * (1 - Math.exp(-dt * (eng ? 6 : 2.5)));
      render();
      if (!reduce && (ripples.length || st.intro < 1 || Math.abs((eng ? 1 : 0) - st.glow) > 0.002)) raf = requestAnimationFrame(frame); else last = 0;
    };
    var wake = () => { if (!raf && !document.hidden) raf = requestAnimationFrame(frame); };
    var resize = () => {
      view.w = Math.max(1, window.innerWidth); view.h = Math.max(1, window.innerHeight);
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(view.w * ratio); cv.height = Math.round(view.h * ratio); view.r = cv.width / view.w;
      render(); wake();
    };
    var onMove = (e) => {
      ptr.inside = true;
      var x = e.clientX - view.w / 2, y = e.clientY - view.h / 2, step = Math.hypot(x - ptr.px, y - ptr.py);
      ptr.px = x; ptr.py = y;
      if (S.mouse && !reduce && step < S.cellSize * 6) { ptr.travel += step; if (ptr.travel > S.cellSize * 1.6) { ptr.travel = 0; spawn(x, y, 0.32); } }
      wake();
    };
    var onDown = (e) => { if (!S.click || reduce) return; spawn(e.clientX - view.w / 2, e.clientY - view.h / 2, 1.2); wake(); };
    var onLeave = () => { ptr.inside = false; wake(); };
    var onVis = () => { last = 0; wake(); };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', resize);
    if (S.intro && !reduce) spawn(0, 0, 1.1);
    resize();
    this.stops.push(() => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerdown', onDown);
      document.documentElement.removeEventListener('pointerleave', onLeave); document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', resize);
      try { gl.deleteProgram(prog); gl.deleteBuffer(buf); gl.deleteVertexArray(vao); } catch (e) {}
    });
  }

  renderVals() {
    var p = this.props, base = { now: this.state.now || '--:--', setRoot: this.setRoot, fx: this.fx() };
    var num = (v, d) => (typeof v === 'number' && isFinite(v) ? v : d);
    ["header", "intro", "elsewhere", "message", "footer"].forEach((k) => {
      var hc = p[k + '_heading'] || '#F5F5F5', tc = p[k + '_text'] || '#EDEDED';
      base['sv_' + k] = ((p['show_' + k] ?? true) ? '' : 'display: none; ') + '--hc: ' + hc + '; --dfg: ' + tc + '; --dmu: color-mix(in srgb, ' + tc + ' 82%, transparent); color: var(--dfg); --hz: ' + num(p[k + '_heading_size'], 1) + '; --tz: ' + num(p[k + '_text_size'], 1) + '; --sp: ' + num(p[k + '_spacing'], 1);
    });
    base.fx_grid = p.grid === false ? 'display: none' : '';
    base.fx_3d = p.objects3d === false ? 'display: none' : '';
    return Object.assign(base, this.page ? this.page() : {});
  }
}
return Component;
}, {"show_header": true, "header_heading": "#F5F5F5", "header_text": "#EDEDED", "header_heading_size": 1, "header_text_size": 1, "header_spacing": 1, "show_intro": true, "intro_heading": "#F5F5F5", "intro_text": "#EDEDED", "intro_heading_size": 1, "intro_text_size": 1, "intro_spacing": 1, "show_elsewhere": true, "elsewhere_heading": "#F5F5F5", "elsewhere_text": "#EDEDED", "elsewhere_heading_size": 1, "elsewhere_text_size": 1, "elsewhere_spacing": 1, "show_message": true, "message_heading": "#F5F5F5", "message_text": "#EDEDED", "message_heading_size": 1, "message_text_size": 1, "message_spacing": 1, "show_footer": true, "footer_heading": "#F5F5F5", "footer_text": "#EDEDED", "footer_heading_size": 1, "footer_text_size": 1, "footer_spacing": 1, "liquid": true, "grid": true});
DCLite.start();
