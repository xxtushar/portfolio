/* generated from the design source — see README */
DCLite.define("Main", function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = Object.assign({ now: '' }, { intro: true, idx: 0, copied: false });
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
    // while the opening covers the page it runs its own grass; Home's starts once you've slid in, so only one scene runs at a time
    var gg = () => { if (this.state.intro) { this.gT = setTimeout(gg, 250); return; } if (window.OKAetherglint && this.root) this.mountRelief(); else if (gn++ < 150) this.gT = setTimeout(gg, 100); };
    gg();
    if (this.mountAvatar) this.mountAvatar();
    var mn = 0;
    var mg = () => { if (window.OKMeshText && this.root) this.mountMesh(); else if (mn++ < 150) this.mT = setTimeout(mg, 100); };
    mg();
  }
  componentDidUpdate() { clearTimeout(this.lqT); this.lqT = setTimeout(() => this.liquify(), 60); }
  componentWillUnmount() {
    try {
      if (this.onPress) this.root && this.root.removeEventListener('pointerdown', this.onPress);
      if (this.onRelease) { window.removeEventListener('pointerup', this.onRelease); window.removeEventListener('pointercancel', this.onRelease); }
      if (this.onOver) { this.root.removeEventListener('pointerover', this.onOver); this.root.removeEventListener('pointerout', this.onOut); }
    } catch (e) {}
    try { if (this.reliefStop) this.reliefStop(); } catch (e) {}
    clearInterval(this.iv); clearTimeout(this.bt); clearTimeout(this.gt); clearTimeout(this.gT); clearTimeout(this.mT);
    try { if (this.meshRO) this.meshRO.disconnect(); if (this.mesh) this.mesh.stop(); } catch (e) {}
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

  mountAvatar() {
    var host = this.root && this.root.querySelector('[data-av]');
    if (!host || host.querySelector('originkit-avatar')) return;
    var make = () => {
      if (!this.root || host.querySelector('originkit-avatar')) return;
      var a = document.createElement('originkit-avatar');
      a.setAttribute('type', 'faces');
      a.setAttribute('name', 'Tushar Singh');
      a.setAttribute('size', '152');
      a.setAttribute('overrides', JSON.stringify({ mouth: 0.31666666666666665, eyebrows: 0.7, eyes: 0.36538461538461536, skin: 0.125, 'color:skin': 6710112 }));
      a.setAttribute('label', '');
      host.appendChild(a);
    };
    if (window.customElements && customElements.get('originkit-avatar')) return make();
    var sc = document.querySelector('script[data-okav]');
    if (!sc) { sc = document.createElement('script'); sc.src = 'assets/js/originkit-avatar.js'; sc.async = true; sc.setAttribute('data-okav', ''); document.head.appendChild(sc); }
    sc.addEventListener('load', make);
  }

  mountMesh() {
    var T = window.OKMeshText, wrap = this.root && this.root.querySelector('.name-3d'), h = wrap && wrap.querySelector('#hero-h');
    if (!T || !h || this.mesh) return;
    var mq = (q) => !!(window.matchMedia && window.matchMedia(q).matches);
    if (mq('(prefers-reduced-motion: reduce)') || !mq('(hover: hover) and (pointer: fine)')) return;
    var layer = wrap.querySelector('.name-mesh'), cv = layer && layer.querySelector('canvas');
    if (!cv) return;
    var size = () => parseFloat(getComputedStyle(h).fontSize) || 100;
    this.mesh = T.mount(layer, cv, () => ({
      runs: [{ text: 'Tushar ', color: '#F4F3EF' }, { text: 'Singh', color: 'rgba(244,243,239,.5)' }, { text: '.', color: '#fa7319' }],
      font: { family: 'Montserrat', weight: 500, size: size(), letterSpacing: -0.05 },
      colors: ['#fa7319', '#c9ccd6'], colorSplit: true, force: 14
    }), (ok) => { this.meshReady = ok !== false; fit(); });
    if (!this.mesh) return;
    // the plain heading stays until the effect has drawn the name, and comes back if the name wraps
    var fit = () => { var one = h.offsetHeight < size() * 1.5; wrap.classList.toggle('mesh-on', !!this.meshReady && one); if (this.mesh) this.mesh.refresh(); };
    this.meshRO = new ResizeObserver(fit); this.meshRO.observe(h);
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
    if (!this.state.intro) this.mountRelief(); // otherwise the grass timer above starts it once the opening has gone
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
  mounted() {
    var seen = false;
    try { seen = localStorage.getItem('ts-intro') === '1'; } catch (e) {}
    if (seen) { this.revealed = true; this.setState({ intro: false }); }
  }
  pageMotion(M, q, root) {
    this.heroEls = q('[data-m=hero]');
    if (!this.revealed) this.heroEls.forEach((el) => { el.style.opacity = '0'; });
    else this.heroIn();
    q('[data-m=chip]').forEach((el) => { el.style.opacity = '0'; });
    q('[data-m=rv]').filter((g) => g.querySelector('[data-m=chip]')).forEach((g) => this.stops.push(M.inView(g, () => {
      M.animate(g.querySelectorAll('[data-m=chip]'), { opacity: [0, 1], y: [16, 0], scale: [0.8, 1] }, { type: 'spring', bounce: 0.45, duration: 0.7, delay: M.stagger(0.035, { startDelay: 0.2 }) });
    }, { amount: 0.3 })));
  }
  heroIn() {
    if (!this.M || this.reduced || !this.heroEls) { (this.heroEls || []).forEach((el) => { el.style.opacity = '1'; }); return; }
    this.M.animate(this.heroEls[0], { opacity: [0, 1], scale: [0.4, 1], rotate: [-25, 0] }, { type: 'spring', bounce: 0.45, duration: 1.2 });
    this.M.animate(this.heroEls.slice(1), { opacity: [0, 1], y: [24, 0], filter: ['blur(10px)', 'blur(0px)'] }, { type: 'spring', bounce: 0.2, duration: 1.1, delay: this.M.stagger(0.09, { startDelay: 0.2 }) });
  }
  page() {
    var i = this.state.idx, self = this, max = 3;
    var go = (d) => this.setState({ idx: (i + d + max + 1) % (max + 1) });
    return {
      intro: this.state.intro,
      introReveal: () => { if (this.revealed) return; this.revealed = true; this.heroIn(); },
      introDone: () => { try { localStorage.setItem('ts-intro', '1'); } catch (e) {} this.setState({ intro: false }); },
      copyNpx: () => { try { navigator.clipboard.writeText('npx hey-tushar'); } catch (e) {} this.setState({ copied: true }); clearTimeout(this.ct); this.ct = setTimeout(() => this.setState({ copied: false }), 1800); },
      npxLabel: this.state.copied ? 'copied' : 'copy',
      npxStatus: this.state.copied ? 'Command copied to clipboard' : '',
      track: 'transform: translateX(calc(' + (-i) + ' * (50% + 8px)))',
      dots: [0, 1, 2, 3].map((k) => k === i ? 'width: 22px; background: #EDEDED' : 'width: 6px; background: rgba(237,237,237,.3)'),
      prev: () => go(-1), next: () => go(1),
      drag: {
        down: (e) => { self.dx = e.clientX; },
        up: (e) => { if (self.dx == null) return; var d = e.clientX - self.dx; self.dx = null; if (d > 50) go(-1); else if (d < -50) go(1); }
      }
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
    ["header", "hero", "experience", "skills", "education", "footer"].forEach((k) => {
      var hc = p[k + '_heading'] || '#F5F5F5', tc = p[k + '_text'] || '#EDEDED';
      base['sv_' + k] = ((p['show_' + k] ?? true) ? '' : 'display: none; ') + '--hc: ' + hc + '; --dfg: ' + tc + '; --dmu: color-mix(in srgb, ' + tc + ' 82%, transparent); color: var(--dfg); --hz: ' + num(p[k + '_heading_size'], 1) + '; --tz: ' + num(p[k + '_text_size'], 1) + '; --sp: ' + num(p[k + '_spacing'], 1);
    });
    base.fx_grid = p.grid === false ? 'display: none' : '';
    base.fx_3d = p.objects3d === false ? 'display: none' : '';
    return Object.assign(base, this.page ? this.page() : {});
  }
}
return Component;
}, {"show_header": true, "header_heading": "#F5F5F5", "header_text": "#EDEDED", "header_heading_size": 1, "header_text_size": 1, "header_spacing": 1, "show_hero": true, "hero_heading": "#F5F5F5", "hero_text": "#EDEDED", "hero_heading_size": 1, "hero_text_size": 1, "hero_spacing": 1, "show_experience": true, "experience_heading": "#F5F5F5", "experience_text": "#EDEDED", "experience_heading_size": 1, "experience_text_size": 1, "experience_spacing": 1, "show_skills": true, "skills_heading": "#F5F5F5", "skills_text": "#EDEDED", "skills_heading_size": 1, "skills_text_size": 1, "skills_spacing": 1, "show_education": true, "education_heading": "#F5F5F5", "education_text": "#EDEDED", "education_heading_size": 1, "education_text_size": 1, "education_spacing": 1, "show_footer": true, "footer_heading": "#F5F5F5", "footer_text": "#EDEDED", "footer_heading_size": 1, "footer_text_size": 1, "footer_spacing": 1, "liquid": true, "grid": true});
DCLite.define("Intro", function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { count: 100 };
    this.setRoot = (el) => { this.root = el; };
  }
  componentDidMount() {
    var n = 0;
    var go = () => {
      if (window.Motion && this.root) { this.liquify(); this.mountRelief(); this.play(); }
      else if (n++ < 60) this.t = setTimeout(go, 80);
      else this.finish(true);
    };
    go();
    var gn = 0;
    var gg = () => { if (window.OKAetherglint && this.root) this.mountRelief(); else if (gn++ < 150) this.gT = setTimeout(gg, 100); };
    gg();
    this.spot();
    this.fit();
    this.interact();
    this.slider();
    var fonts = document.fonts, refit = () => this.fit();
    if (fonts && fonts.load) {
      Promise.race([Promise.all([fonts.load('900 100px Archivo'), fonts.load('900 125% 100px Archivo')]), new Promise((r) => setTimeout(r, 2500))]).then(refit, refit);
      this.onFonts = () => this.queueFit(40); fonts.addEventListener && fonts.addEventListener('loadingdone', this.onFonts);
    }
    var lock = this.root && this.root.querySelector('[data-i=lock]');
    if (window.ResizeObserver && lock) { this.ro = new ResizeObserver(() => this.queueFit(60)); this.ro.observe(lock); }
  }
  spot() {
    var self = this, reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var cur = { x: 0, y: 0, r: 0 }, tgt = { x: 0, y: 0, r: 0 }, last = 0, raf = 0, seen = false, upT = 0;
    var el = () => self.root && self.root.querySelector('[data-i=frost]');
    var paint = () => { var f = el(); if (!f) return; f.style.setProperty('--mx', cur.x.toFixed(1) + 'px'); f.style.setProperty('--my', cur.y.toFixed(1) + 'px'); f.style.setProperty('--r', cur.r.toFixed(1) + 'px'); };
    var tick = (t) => {
      var dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016); last = t;
      var kp = reduced ? 1 : 1 - Math.exp(-dt / 0.07), kr = reduced ? 1 : 1 - Math.exp(-dt / 0.16);
      cur.x += (tgt.x - cur.x) * kp; cur.y += (tgt.y - cur.y) * kp; cur.r += (tgt.r - cur.r) * kr;
      paint();
      if (Math.abs(tgt.x - cur.x) + Math.abs(tgt.y - cur.y) + Math.abs(tgt.r - cur.r) > 0.3) raf = requestAnimationFrame(tick); else { raf = 0; last = 0; }
    };
    var kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    var size = () => Math.max(120, Math.min(200, Math.min(window.innerWidth, window.innerHeight) * 0.24));
    var move = (e) => {
      var b = self.root && self.root.getBoundingClientRect(); if (!b) return;
      tgt.x = e.clientX - b.left; tgt.y = e.clientY - b.top;
      if (!seen) { cur.x = tgt.x; cur.y = tgt.y; seen = true; } // first entry starts under the pointer, never sweeps in
      if (e.pointerType !== 'touch' || e.buttons) tgt.r = size();
      clearTimeout(upT); kick();
    };
    var down = (e) => { move(e); tgt.r = size(); kick(); };
    var up = (e) => { if (e.pointerType === 'touch') { clearTimeout(upT); upT = setTimeout(() => { tgt.r = 0; kick(); }, 500); } };
    var leave = (e) => { if (!e.relatedTarget) { tgt.r = 0; seen = false; kick(); } };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });
    window.addEventListener('pointercancel', up, { passive: true });
    document.addEventListener('mouseout', leave);
    this.spotStop = () => {
      cancelAnimationFrame(raf); clearTimeout(upT);
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
      document.removeEventListener('mouseout', leave);
    };
  }
  slider() {
    // 1:1 drag with the grab offset kept; on release the throw is projected forward (Apple's deceleration formula) and decides
    // enter vs. return, then a critically damped spring carries on at the finger's speed. A tap, Enter or the right arrow slides it through.
    var self = this, q = (s) => self.root && self.root.querySelector(s);
    var knob = q('[data-i=knob]'), track = q('[data-i=track]'), hint = q('[data-i=hint]');
    if (!knob || !track) return;
    var x = 0, v = 0, raf = 0, last = 0, target = null, grab = 0, hist = [], held = false, moved = 0, entered = false, dragged = false, sx = 0;
    var max = () => Math.max(0, track.clientWidth - knob.offsetWidth - 8);
    var reduced = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var band = (o, d) => (o * d * 0.55) / (d + 0.55 * Math.abs(o));
    var paint = () => { knob.style.transform = 'translateX(' + x.toFixed(2) + 'px) scale(' + (held ? 0.96 : 1) + ')'; if (hint) hint.style.opacity = String(Math.max(0, 1 - (x / (max() || 1)) * 1.6)); };
    var step = (t) => { // spring: damping ratio 1, response 0.34s
      var dt = Math.min(0.12, last ? (t - last) / 1000 : 0.016); last = t;
      var w = 2 * Math.PI / 0.34, n = Math.ceil(dt / 0.004), h = dt / n; // real elapsed time, in small steps, so slow frames don't slow the spring
      for (var i = 0; i < n; i++) { var a = -w * w * (x - target) - 2 * w * v; v += a * h; x += v * h; }
      paint();
      if (Math.abs(x - target) < 0.4 && Math.abs(v) < 8) { x = target; v = 0; paint(); raf = 0; last = 0; var done = self.knobDone; self.knobDone = null; if (done) done(); return; }
      raf = requestAnimationFrame(step);
    };
    var springTo = (to, vel, then) => { cancelAnimationFrame(raf); target = to; v = vel || 0; last = 0; self.knobDone = then || null; if (reduced()) { x = to; v = 0; paint(); self.knobDone = null; if (then) then(); return; } raf = requestAnimationFrame(step); };
    var enter = (vel) => {
      if (entered || self.done) return; entered = true;
      springTo(max(), Math.max(vel || 0, 900), () => {
        if (self.props.onDone) self.finish(reduced());
        else setTimeout(() => { entered = false; springTo(0, 0); self.play(); }, 450); // on its own artboard: slide again to replay
      });
    };
    var down = (e) => {
      if (entered || self.done || (e.button !== undefined && e.button !== 0)) return;
      cancelAnimationFrame(raf); raf = 0; held = true; moved = 0; knob.classList.add('held');
      try { knob.setPointerCapture(e.pointerId); } catch (er) {}
      dragged = false; sx = x; grab = e.clientX - x; hist = [{ x: x, t: performance.now() }]; paint();
    };
    var move = (e) => {
      if (!held) return;
      var m = max(), raw = e.clientX - grab; moved = Math.max(moved, Math.abs(raw - sx));
      x = raw < 0 ? band(raw, 60) : raw > m ? m + band(raw - m, 60) : raw;
      var now = performance.now(); hist.push({ x: x, t: now }); while (hist.length > 2 && now - hist[0].t > 100) hist.shift();
      paint();
    };
    var up = (e) => {
      if (!held) return; held = false; knob.classList.remove('held');
      var a = hist[0], b = hist[hist.length - 1], vel = a && b && b.t > a.t ? (b.x - a.x) / ((b.t - a.t) / 1000) : 0;
      if (moved < 6) { paint(); return; } // a tap: the click that follows slides it through
      dragged = true;
      var m = max(), proj = x + (vel / 1000) * 0.998 / (1 - 0.998);
      if (proj >= m * 0.62 && vel > -200) enter(vel); else springTo(0, vel);
    };
    var click = () => { if (dragged) { dragged = false; return; } enter(0); }; // tap, Enter or Space
    var key = (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); enter(0); } };
    knob.addEventListener('pointerdown', down);
    knob.addEventListener('pointermove', move);
    knob.addEventListener('pointerup', up);
    knob.addEventListener('pointercancel', up);
    knob.addEventListener('click', click);
    knob.addEventListener('keydown', key);
    this.resetKnob = () => { entered = false; held = false; cancelAnimationFrame(raf); raf = 0; x = 0; v = 0; paint(); };
    this.sliderStop = () => {
      cancelAnimationFrame(raf);
      knob.removeEventListener('pointerdown', down); knob.removeEventListener('pointermove', move);
      knob.removeEventListener('pointerup', up); knob.removeEventListener('pointercancel', up);
      knob.removeEventListener('click', click); knob.removeEventListener('keydown', key);
    };
  }
  interact() {
    // the name answers the pointer: the block tilts toward it, SINGH's letters lift under it, the star turns with it,
    // and a press flicks the star into a spin that winds down. Values ease from where they are, so any move can interrupt any other.
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var self = this, raf = 0, last = 0, spin = 0, vel = 0, inside = false;
    var cur = { rx: 0, ry: 0, sq: 0, ax: 0, lift: [] }, tgt = { rx: 0, ry: 0, sq: 0, ax: 0, lift: [] }, pt = null;
    var q = (sel) => self.root && self.root.querySelector(sel);
    var letters = () => { var w = q('[data-i=word] > span'); return w ? Array.prototype.slice.call(w.children) : []; };
    var aim = () => {
      var lock = q('[data-i=lock]'); if (!lock || !pt) { tgt.rx = tgt.ry = tgt.ax = 0; tgt.lift = []; inside = false; return; }
      var r = lock.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var dx = Math.max(-1, Math.min(1, (pt.x - cx) / (window.innerWidth / 2))), dy = Math.max(-1, Math.min(1, (pt.y - cy) / (window.innerHeight / 2)));
      tgt.ry = dx * 9; tgt.rx = -dy * 7; tgt.ax = dx * 70;
      inside = pt.x >= r.left && pt.x <= r.right && pt.y >= r.top && pt.y <= r.bottom;
      tgt.lift = letters().map((el) => {
        var b = el.getBoundingClientRect(), hx = Math.abs(pt.x - (b.left + b.width / 2)) / (b.width * 1.4), hy = Math.abs(pt.y - (b.top + b.height / 2)) / (b.height * 0.9);
        var h = Math.max(0, 1 - hx) * Math.max(0, 1 - hy); return h * h * (3 - 2 * h);
      });
    };
    var paint = () => {
      var lock = q('[data-i=lock]'); if (!lock) return;
      lock.style.transform = 'perspective(1100px) rotateX(' + cur.rx.toFixed(2) + 'deg) rotateY(' + cur.ry.toFixed(2) + 'deg) scale(' + (1 - cur.sq * 0.035).toFixed(4) + ')';
      letters().forEach((el, i) => { var l = cur.lift[i] || 0; el.style.transform = l > 0.001 ? 'translateY(' + (-l * 0.08).toFixed(3) + 'em) scale(' + (1 + l * 0.06).toFixed(3) + ')' : ''; });
      var poly = q('[data-i=star] polygon'); if (poly) poly.setAttribute('transform', 'rotate(' + ((cur.ax * 0.35 + spin) % 360).toFixed(2) + ')');
      var ast = q('[data-i=ast] path'); if (ast) ast.setAttribute('transform', 'rotate(' + cur.ax.toFixed(2) + ' 12 12)');
    };
    var tick = (t) => {
      var dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016); last = t;
      var k = 1 - Math.exp(-dt / 0.12), kl = 1 - Math.exp(-dt / 0.09), ks = 1 - Math.exp(-dt / 0.07), moving = 0;
      ['rx', 'ry', 'ax'].forEach((n) => { cur[n] += (tgt[n] - cur[n]) * k; moving += Math.abs(tgt[n] - cur[n]); });
      cur.sq += (tgt.sq - cur.sq) * ks; moving += Math.abs(tgt.sq - cur.sq) * 50;
      var n = Math.max(cur.lift.length, tgt.lift.length);
      for (var i = 0; i < n; i++) { var a = cur.lift[i] || 0, b = tgt.lift[i] || 0; cur.lift[i] = a + (b - a) * kl; moving += Math.abs(b - a) * 20; }
      spin += vel * dt; vel *= Math.exp(-dt / 0.7); moving += Math.abs(vel) / 30;
      paint();
      if (moving > 0.02) raf = requestAnimationFrame(tick); else { raf = 0; last = 0; }
    };
    var kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    var move = (e) => { if (e.pointerType === 'touch' && !e.buttons) return; pt = { x: e.clientX, y: e.clientY }; aim(); kick(); };
    var down = (e) => { pt = { x: e.clientX, y: e.clientY }; aim(); if (inside) { tgt.sq = 1; vel += 620; } kick(); };
    var up = (e) => { tgt.sq = 0; if (e.pointerType === 'touch') { pt = null; aim(); } kick(); };
    var leave = (e) => { if (!e.relatedTarget) { pt = null; aim(); tgt.sq = 0; kick(); } };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });
    window.addEventListener('pointercancel', up, { passive: true });
    document.addEventListener('mouseout', leave);
    this.interactStop = () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
      document.removeEventListener('mouseout', leave);
    };
  }
  fit() {
    var lock = this.root && this.root.querySelector('[data-i=lock]'); if (!lock) return;
    var W = lock.clientWidth; if (!W) return;
    Array.prototype.forEach.call(lock.querySelectorAll('[data-fit]'), (r) => {
      var t = r.firstElementChild; if (!t) return;
      t.style.fontSize = '100px'; t.style.transform = '';
      var w = t.offsetWidth, h = t.offsetHeight; if (!w) return;
      var f = 100 * W / w, k = +r.getAttribute('data-sy') || 1;
      t.style.fontSize = f.toFixed(2) + 'px';
      if (k !== 1) t.style.transform = 'scaleY(' + k + ')';
      r.style.height = (h * f / 100 * k).toFixed(1) + 'px';
    });
  }
  queueFit(ms) { clearTimeout(this.fT); this.fT = setTimeout(() => this.fit(), ms); }
  componentDidUpdate() {
    var p = this.props, fk = [p.word, p.word_size, p.show_signature].join('|');
    if (fk !== this.fitKey) { this.fitKey = fk; this.queueFit(30); } // the block's shape only changes with these, not on counter ticks
    clearTimeout(this.lqT); this.lqT = setTimeout(() => this.liquify(), 60);
  }
  mountRelief() {
    var R = window.OKAetherglint, cv = this.root && this.root.querySelector('[data-i=relief]');
    if (!R || !cv || this.reliefStop) return; // the opening is its own page: it always has its own grass, and Home stays hidden behind it
    var P = { background: '#060607', grassColor: '#303036', tipColor: '#9d9da5', flowerColor: '#fa7319', advanced: { litColor: '#66666e', hotColor: '#85858d', shadowColor: '#111113', rootColor: '#0b0b0d', stemColor: '#56565d', glowColor: '#18181b', rockColor: '#2b2b2e', rockLitColor: '#4a4a4f', rockDarkColor: '#131315' } };
    this.reliefStop = R.mount(cv, cv, () => P) || null;
  }
  componentWillUnmount() {
    clearTimeout(this.t); clearTimeout(this.t2); clearTimeout(this.gT); try { if (this.reliefStop) this.reliefStop(); } catch (e) {}
    try { if (this.spotStop) this.spotStop(); } catch (e) {}
    try { if (this.interactStop) this.interactStop(); } catch (e) {}
    try { if (this.sliderStop) this.sliderStop(); } catch (e) {}
    clearTimeout(this.fT); try { if (this.ro) this.ro.disconnect(); if (this.onFonts && document.fonts.removeEventListener) document.fonts.removeEventListener('loadingdone', this.onFonts); } catch (e) {}
    try { if (this.ctl) this.ctl.stop(); } catch (e) {}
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

  play() {
    var M = window.Motion, root = this.root;
    var q = (s) => Array.prototype.slice.call(root.querySelectorAll(s));
    var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    this.done = false; this.resetKnob && this.resetKnob();
    if (reduced) return; // everything is already in place; the opening still waits for the slide
    // no clip-path while it shows: a clip-path would cut the frosted layer off from the page behind it
    M.animate(root, { y: '0%', borderBottomLeftRadius: '0px', borderBottomRightRadius: '0px' }, { duration: 0 });
    M.animate(root.querySelector('[data-i=inner]'), { y: 0, opacity: 1 }, { duration: 0 });
    q('[data-i=star]').forEach((el, i) => M.animate(el, { scale: [0.35, 1], rotate: [i ? 30 : -30, 0], opacity: [0, 1] }, { duration: 1.1, delay: 0.05 + i * 0.12, ease: [0.22, 1, 0.36, 1] }));
    q('[data-fit]').forEach((el, i) => M.animate(el, { y: [36, 0], opacity: [0, 1] }, { duration: 0.85, delay: 0.12 + i * 0.1, ease: [0.22, 1, 0.36, 1] }));
    var ast = root.querySelector('[data-i=ast]'); if (ast) M.animate(ast, { rotate: [-120, 0], opacity: [0, 1] }, { duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] });
    var rules = q('[data-i=rule]'), subw = root.querySelector('[data-i=subw]');
    if (rules.length) M.animate(rules, { scaleX: [0, 1], opacity: [0, 1] }, { duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] });
    if (subw) M.animate(subw, { opacity: [0, 1], letterSpacing: ['1.1em', '0.62em'], paddingLeft: ['1.1em', '0.62em'] }, { duration: 1.2, delay: 0.45, ease: [0.22, 1, 0.36, 1] });
  }
  finish(instant) {
    if (this.done) return;
    this.done = true;
    clearTimeout(this.t2);
    var M = window.Motion, root = this.root;
    if (this.props.onReveal) this.props.onReveal();
    if (!M || !root || instant) { if (this.props.onDone) this.props.onDone(); return; }
    M.animate(root.querySelector('[data-i=inner]'), { y: [0, -90], opacity: [1, 0] }, { duration: 0.7, delay: 0.1, ease: [0.76, 0, 0.24, 1] });
    M.animate(root, { y: ['0%', '-100%'], borderBottomLeftRadius: ['0px', '56px'], borderBottomRightRadius: ['0px', '56px'] }, { duration: 1, delay: 0.25, ease: [0.76, 0, 0.24, 1] })
      .then(() => { if (this.props.onDone) this.props.onDone(); });
  }
  renderVals() {
    var alone = !this.props.onDone, p = this.props;
    var num = (v, d) => (typeof v === 'number' && isFinite(v) ? v : d);
    var wordText = (typeof p.word === 'string' && p.word.trim()) ? p.word.trim() : 'SINGH';
    var depth = [];
    for (var i = 6; i >= 1; i--) depth.push({ x: (i * 1.5) + 'px', y: (i * 2) + 'px' });
    return {
      setRoot: this.setRoot, word: wordText.split(''), letters: wordText.split('').map((c, i, a) => ({ ch: c, fs: (a.length > 1 ? 0.8 + 0.2 * i / (a.length - 1) : 1).toFixed(3) + 'em' })), wordText: wordText, depth: depth, accent: p.accent || '#fa7319',
      rootBg: '#060607',
      rootBlur: '',
      reliefBg: '#060607 url(assets/img/grass-still.jpg) center bottom / max(100%, 1200px) auto no-repeat',
      textColor: p.text_color || '#EDEDED', nameColor: p.name_color || '#fa7319', starColor: p.star_color || '#EFE6CF', starsShow: p.show_stars === false ? 'display: none' : '',
      wordSize: num(p.word_size, 1), textSize: num(p.text_size, 1), spacing: num(p.spacing, 1),
      labelsShow: p.show_labels === true ? '' : 'visibility: hidden',
      signatureShow: p.show_signature === false ? 'display: none' : '',
      counterShow: p.show_counter === false ? 'visibility: hidden' : '',
      subText: (typeof p.subtitle === 'string' && p.subtitle.trim()) ? p.subtitle.trim() : 'Portfolio',
      subShow: p.show_subtitle === false ? 'display: none' : '',
      enterLabel: (typeof p.enter_label === 'string' && p.enter_label.trim()) ? p.enter_label.trim() : 'slide to enter',
      enterAria: alone ? 'Slide right, or press Enter, to replay the opening' : 'Slide right, or press Enter, to enter the site',
      standalone: alone, notStandalone: !alone,
      skip: () => this.finish(),
      replay: () => this.play()
    };
  }
}
return Component;
});
DCLite.start();
