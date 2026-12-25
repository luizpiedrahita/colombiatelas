/* Colombia Telas SAS — tela en movimiento en la portada.
   «Tejido de regiones»: franjas inspiradas en fibras y oficios de Colombia, sin wayuu y sin bandera.
   Caribe: caña flecha zenú (negro y crema, greca escalonada) · Santanderes: fique (canasta) ·
   Amazonas: chambira (sarga diagonal) · Andes: ruana de lana (franjas de tierra) ·
   Pacífico: rombos concéntricos en tierra roja · Orinoquía: franjas de atardecer llanero. */
(() => {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches && !/[?&]mover/.test(location.search);
  const debil = (navigator.deviceMemory && navigator.deviceMemory < 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 3);

  function tejido(W = 1024, H = 768) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    const HONDO = '#06124f', AZUL = '#0b1f8c', ORO = '#f5b301', CREMA = '#f3e6c8', NEGRO = '#15110d',
      FIQUE = '#c9a66b', CAFE = '#6b4a2b', TIERRA = '#a8452a', OCRE = '#d98a2b', MUSGO = '#5d6b3a', LANA = '#8a7f74';
    g.fillStyle = HONDO; g.fillRect(0, 0, W, H);
    const hilo = (y) => { g.fillStyle = ORO; g.fillRect(0, y, W, 3); };

    // Caribe — caña flecha: greca escalonada negro/crema
    const canaFlecha = (y, h) => {
      g.fillStyle = CREMA; g.fillRect(0, y, W, h);
      const s = h / 4; g.fillStyle = NEGRO;
      for (let x = 0; x < W + h * 2; x += h * 2) {
        for (let k = 0; k < 4; k++) { g.fillRect(x + k * s, y + k * s, s * 2, s); g.fillRect(x + h * 2 - (k + 2) * s, y + k * s, s * 2, s); }
      }
    };
    // Santanderes — fique: tejido de canasta
    const fique = (y, h) => {
      g.fillStyle = FIQUE; g.fillRect(0, y, W, h);
      const s = h / 2;
      for (let x = 0, i = 0; x < W; x += s, i++) for (let r = 0; r < 2; r++) {
        g.fillStyle = (i + r) % 2 ? CAFE : FIQUE;
        for (let k = 0; k < 3; k++) {
          if ((i + r) % 2) g.fillRect(x + 2, y + r * s + 3 + k * (s / 3), s - 4, s / 3 - 4);
          else g.fillRect(x + 3 + k * (s / 3), y + r * s + 2, s / 3 - 4, s - 4);
        }
      }
    };
    // Amazonas — chambira: sarga diagonal fibra natural y musgo
    const chambira = (y, h) => {
      g.fillStyle = '#d8c39a'; g.fillRect(0, y, W, h);
      g.save(); g.beginPath(); g.rect(0, y, W, h); g.clip();
      g.strokeStyle = MUSGO; g.lineWidth = 5;
      for (let x = -h; x < W + h; x += 14) { g.beginPath(); g.moveTo(x, y + h); g.lineTo(x + h, y); g.stroke(); }
      g.restore();
    };
    // Andes — ruana: franjas de lana
    const ruana = (y, h) => {
      const cs = [LANA, CAFE, CREMA, LANA, '#4a3f37'];
      const p = h / cs.length; cs.forEach((col, k) => { g.fillStyle = col; g.fillRect(0, y + k * p, W, p); });
    };
    // Pacífico — rombos concéntricos en tierra roja
    const pacifico = (y, h) => {
      g.fillStyle = NEGRO; g.fillRect(0, y, W, h);
      for (let x = h / 2; x < W + h; x += h) {
        [[h * .48, TIERRA], [h * .34, OCRE], [h * .2, TIERRA], [h * .08, CREMA]].forEach(([r, col]) => {
          g.fillStyle = col; g.beginPath(); g.moveTo(x, y + h / 2 - r); g.lineTo(x + r, y + h / 2); g.lineTo(x, y + h / 2 + r); g.lineTo(x - r, y + h / 2); g.closePath(); g.fill();
        });
      }
    };
    // Orinoquía — atardecer llanero
    const llano = (y, h) => {
      const cs = [OCRE, '#c2622a', TIERRA, '#7a2f22'];
      const p = h / cs.length; cs.forEach((col, k) => { g.fillStyle = col; g.fillRect(0, y + k * p, W, p); });
      g.fillStyle = ORO; for (let x = 20; x < W; x += 64) g.fillRect(x, y + h / 2 - 2, 26, 4);
    };

    const filas = [[canaFlecha, 48], [fique, 52], [chambira, 40], [pacifico, 56], [ruana, 46], [llano, 40], [AZUL, 18]];
    let y = 0, i = 0;
    while (y < H) {
      const [f, h] = filas[i % filas.length];
      if (typeof f === 'string') { g.fillStyle = f; g.fillRect(0, y, W, h); } else f(y, h);
      y += h; hilo(y); y += 3; i++;
    }
    g.globalAlpha = .07; g.fillStyle = '#000';
    for (let k = 0; k < H; k += 3) g.fillRect(0, k, W, 1);
    for (let k = 0; k < W; k += 3) g.fillRect(k, 0, 1, H);
    g.globalAlpha = 1;
    return c;
  }
  window.__tejidoCT = tejido;

  const hero = document.querySelector('.hero');
  if (!hero) return;
  const capa = document.createElement('div');
  capa.className = 'tela3d'; capa.setAttribute('aria-hidden', 'true');
  capa.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;opacity:.5;overflow:hidden';
  const velo = document.createElement('div');
  velo.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;background:linear-gradient(90deg,#06124ff0 0%,#06124fd9 40%,#0b1f8c80 72%,#0b1f8c55 100%)';
  hero.prepend(velo); hero.prepend(capa);
  hero.querySelectorAll(':scope > .wrap').forEach(w => { w.style.position = 'relative'; w.style.zIndex = 1; });

  const plano = () => {
    const img = document.createElement('div');
    img.style.cssText = `position:absolute;inset:-10%;background:url(${tejido().toDataURL('image/jpeg', .85)}) center/cover;transform:perspective(900px) rotateY(-14deg) rotateX(6deg) scale(1.1)`;
    capa.appendChild(img);
  };
  const conWebGL = () => { try { const t = document.createElement('canvas'); return !!(t.getContext('webgl') || t.getContext('experimental-webgl')); } catch (e) { return false; } };
  if (quieto || debil || !conWebGL()) { plano(); return; }

  const s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  s.onerror = plano;
  s.onload = () => {
    try {
      const T = window.THREE;
      const r = new T.WebGLRenderer({ antialias: true, alpha: true });
      r.setPixelRatio(Math.min(devicePixelRatio, 1.75));
      capa.appendChild(r.domElement); r.domElement.style.cssText = 'width:100%;height:100%;display:block';
      const escena = new T.Scene();
      const cam = new T.PerspectiveCamera(38, 1, .1, 100); cam.position.set(0, 0, 6.2);
      const tex = new T.CanvasTexture(tejido()); tex.anisotropy = 4;
      const geo = new T.PlaneGeometry(8.4, 6.3, 96, 72);
      const mat = new T.ShaderMaterial({
        uniforms: { mapa: { value: tex }, t: { value: 0 }, mx: { value: 0 }, my: { value: 0 } },
        vertexShader: `uniform float t, mx, my; varying vec2 vUv; varying float vLuz;
          float ola(vec2 p){ return .22*sin(p.x*1.5 + t*1.1) + .12*sin(p.y*2.1 + t*1.5 + p.x*.8) + .05*sin(p.x*3.9 - t*1.9); }
          void main(){ vUv = uv; vec3 p = position;
            float amarre = smoothstep(-4.2, -1.4, p.x);
            float z = ola(p.xy + vec2(mx, my)) * amarre; float e = .03;
            float dx = (ola(p.xy + vec2(e,0.) + vec2(mx,my)) - ola(p.xy - vec2(e,0.) + vec2(mx,my))) * amarre / (2.*e);
            float dy = (ola(p.xy + vec2(0.,e) + vec2(mx,my)) - ola(p.xy - vec2(0.,e) + vec2(mx,my))) * amarre / (2.*e);
            vec3 n = normalize(vec3(-dx, -dy, 1.)); vLuz = .55 + .45*dot(n, normalize(vec3(-.5, .6, 1.)));
            p.z += z; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
        fragmentShader: `uniform sampler2D mapa; varying vec2 vUv; varying float vLuz;
          void main(){ vec4 c = texture2D(mapa, vUv); gl_FragColor = vec4(c.rgb * vLuz, 1.); }`,
        side: T.DoubleSide
      });
      const tela = new T.Mesh(geo, mat);
      tela.rotation.set(-.16, -.42, .06); tela.position.set(1.2, 0, 0); escena.add(tela);
      const medir = () => { const w = hero.clientWidth, h = hero.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); tela.position.x = w < 820 ? .3 : 1.2; tela.scale.setScalar(w < 820 ? 1.35 : 1); };
      medir(); addEventListener('resize', medir);
      let visible = true, mx = 0, my = 0;
      new IntersectionObserver(e => visible = e[0].isIntersecting).observe(hero);
      addEventListener('pointermove', e => { mx = (e.clientX / innerWidth - .5) * .8; my = (e.clientY / innerHeight - .5) * .5; }, { passive: true });
      const t0 = performance.now();
      const ciclo = now => { requestAnimationFrame(ciclo); if (!visible || document.hidden) return;
        mat.uniforms.t.value = (now - t0) / 1000; mat.uniforms.mx.value += (mx - mat.uniforms.mx.value) * .05; mat.uniforms.my.value += (my - mat.uniforms.my.value) * .05; r.render(escena, cam); };
      requestAnimationFrame(ciclo);
    } catch (e) { plano(); }
  };
  document.head.appendChild(s);
})();
