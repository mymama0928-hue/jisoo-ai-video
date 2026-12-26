(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const flow = matchMedia('(max-width:899px),(max-height:539px),(max-aspect-ratio:1/1)');   // 아래로 읽는 화면
  const deck = $('#deck'), works = WORKS.filter(w => !w.hold), name = w => w.label || w.title.join(' ');
  document.documentElement.classList.add('js');

  /* ---------- 작품 장 만들기 ---------- */
  const vid = (id, cls = '') => `<video class="${cls}" data-src="media/${id}.mp4" poster="media/${id}.jpg" controls playsinline preload="none" controlslist="nodownload"></video>`;
  const veil = '<p class="veil"><b>비공개</b>제작 중인 작품이라<br>장면을 가려 두었습니다</p>', dim = (f, c = '') => `<img class="${c}" src="media/${f}.jpg" alt="" loading="lazy">`;
  works.forEach(w => {
    const s = document.createElement('section'); s.id = w.id;
    s.className = 'slide work ' + (w.pages ? 'pages' : w.set ? 'croc' + (w.set[0][2] ? ' hand' : '') : w.stills || w.secret > 0 ? 'stills' : w.sheet ? 'duo' : w.ratio === '16/9' ? 'flat' : 'tall'); if (w.ratio) s.style.setProperty('--r', w.ratio);
    const media = w.secret === 'main' ? dim('veil_main', 'main') + [1, 2, 3].map(i => `<div class="cut">${dim('veil_main_' + i)}</div>`).join('') + veil
      : w.secret ? Array.from({ length: w.secret }, (_, i) => `<div class="shut">${dim('veil_' + i)}</div>`).join('') + veil
      : w.pages ? w.pages.map(([id, t, d, href]) => `<a href="${href}" target="_blank" rel="noopener"><img src="media/page_${id}.jpg" alt="${t} 첫 화면" loading="lazy"><b>${t}</b><span>${d}</span></a>`).join('')
      : w.set ? w.set.map(([id, t, art]) => `<figure>${art ? `<img src="media/${id}_hand.jpg" alt="${art}" loading="lazy">` : ''}${vid(id)}<figcaption>${t}</figcaption></figure>`).join('') + (w.cast ? `<ul class="cast">${w.cast.map((c, i) => `<li><img src="media/scene_${i + 1}.jpg" alt="" loading="lazy">${c}</li>`).join('')}</ul>` : '')
      : w.stills ? w.stills.map(([c, alt], i) => `<button data-i="${i}" aria-label="${c} 크게 보기"><img src="media/${w.id}_${i}.jpg" alt="${alt}" loading="lazy"></button>`).join('')
      : w.sheet ? `<img class="sheet" src="media/${w.id}_sheet.jpg" alt="${w.sheet}" loading="lazy">${vid(w.id, 'main')}`
      : vid(w.id, 'main') + w.cuts.map((t, i) => `<button class="cut" data-t="${t}" aria-label="${t}초 장면부터 보기"><img src="media/${w.id}_${i + 1}.jpg" alt="" loading="lazy"></button>`).join('');
    s.innerHTML = `<p class="tag"><b>02</b> 작품</p><div class="words"><div class="copy"><h2>${w.title.join('<br>')}</h2><p class="sub">${w.sub}</p><i class="rule"></i><p>${w.text}</p>`
      + (w.facts.length ? `<dl class="facts">${w.facts.map(f => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>` : '') + (w.note ? `<p class="note">${w.note}</p>` : '') + (w.link ? `<a class="more" href="${w.link[1]}" target="_blank" rel="noopener">${w.link[0]}</a>` : '') + '</div>'
      + (w.tools ? `<div class="used"><h3>사용 도구</h3><ul>${w.tools.map(t => `<li>${t}</li>`).join('')}</ul></div>` : '') + `</div><div class="media">${media}</div>`;
    $('#process').before(s);
  });
  $('#toc').innerHTML = works.map(w => `<a href="#${w.id}">${name(w)}</a>`).join('');

  /* ---------- 도구 막대: 이 포트폴리오에서 쓴 작품 수 ---------- */
  const n = {}; works.forEach(w => (w.tools || []).forEach(t => { n[t] = (n[t] || 0) + (w.count?.[t] || 1); }));
  const list = Object.entries(n).sort((a, b) => b[1] - a[1]), max = list[0][1];
  $('#bars').innerHTML = list.map(([t, c]) => `<div class="bar"><span>${t}</span><i style="--w:${c / max * 100}%"></i><span>${c}편</span></div>`).join('');

  /* ---------- 영상 ---------- */
  const ready = v => { if (!v.src) v.src = v.dataset.src; };
  $$('.media video').forEach(v => {
    v.addEventListener('play', () => $$('video').forEach(o => { if (o !== v && !o.closest('.avatar')) o.pause(); }));
    v.addEventListener('pointerdown', () => ready(v)); v.addEventListener('focus', () => ready(v));
  });
  // 소리를 켠 채 재생한다. 브라우저가 막으면 소리 없이 시작하고, 화면을 한 번 누르면 소리가 켜진다
  let hush = false, wait = null; const snd = $('#sound');
  const hold = v => { wait = v; snd.hidden = !v; };
  const play = v => {
    ready(v); v.muted = hush; hold(null);
    v.play().catch(e => { if (e.name !== 'NotAllowedError') return; hold(v); v.muted = true; v.play().catch(() => {}); });
  };
  $$('.media video').forEach(v => {
    v.addEventListener('volumechange', () => { if (v === wait) { if (!v.muted) { hold(null); hush = false; } } else if (!v.paused) hush = v.muted; });
    v.addEventListener('pause', () => { if (v === wait) hold(null); });
  });
  ['pointerup', 'click', 'keydown'].forEach(t => document.addEventListener(t, e => { if (wait && e.target !== wait && e.key !== 'Escape') { const v = wait; hold(null); v.muted = false; } }, true));
  $$('.cut').forEach(b => b.onclick = () => {
    const v = b.parentElement.querySelector('video'), t = +b.dataset.t; ready(v);
    const go = () => { v.currentTime = t; play(v); };
    v.readyState ? go() : (v.addEventListener('loadedmetadata', go, { once: true }), v.load());
  });
  const face = $('#avatar video'), smile = () => { face.currentTime = 0; face.play().catch(() => {}); };
  $('#avatar').onclick = smile;

  /* ---------- 장면 사진 크게 보기 ---------- */
  const box = $('#box'), bi = box.querySelector('img'), bc = box.querySelector('p'); let at = 0, shots = [];
  const show = i => { at = (i + shots.length) % shots.length; const im = shots[at].querySelector('img'); bi.src = im.src; bi.alt = im.alt; bc.textContent = shots[at].getAttribute('aria-label').replace(' 크게 보기', ''); };
  $$('.stills .media button').forEach(b => b.onclick = () => { shots = [...b.parentElement.children]; show(+b.dataset.i); box.showModal(); });
  box.onclick = e => { const d = e.target.closest('button')?.dataset.d; d ? show(at + +d) : box.close(); };
  box.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) show(at + d); e.stopPropagation(); };

  /* ---------- 제작 과정 ---------- */
  const sv = $('#stepvideo'); let stepNow = 0;
  function step(i) {
    stepNow = i; $$('#steps button').forEach((b, k) => k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    sv.poster = `media/${STEPS[i].v}.jpg`; sv.src = `media/${STEPS[i].v}.mp4`; if (!calm) sv.play().catch(() => {});
  }
  STEPS.forEach((s, i) => { const li = document.createElement('li'), b = document.createElement('button'); b.textContent = s.plan; b.onclick = () => step(i); li.append(b); $('#steps').append(li); });
  $('#steps button').setAttribute('aria-current', 'true'); sv.poster = `media/${STEPS[0].v}.jpg`;

  /* ---------- 장 넘기기 ---------- */
  const slides = $$('.slide'); let cur = -1;
  const part = i => { const s = slides[i]; return s.classList.contains('work') ? 'reel' : s.id === 'contents' ? '' : s.id; };
  const first = works[0].id; $$('.top a').forEach(a => { if (a.hash === '#reel') a.href = '#' + first; });
  function enter(i) {
    if (i === cur) return; cur = i; const s = slides[i]; s.classList.add('on');
    document.body.dataset.tone = s.classList.contains('cover') ? 'dark' : 'light';
    $('#count').textContent = `${i + 1} / ${slides.length}`; $('#prev').disabled = !i; $('#next').disabled = i === slides.length - 1; $('#totop').hidden = !i;
    const p = part(i) === 'reel' ? first : part(i);
    $$('.top a').forEach(a => a.hash === '#' + p ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    $$('#deck video').forEach(v => { if (!s.contains(v)) v.pause(); });
    [s, slides[i + 1]].forEach(e => e && e.querySelectorAll('img[loading]').forEach(m => m.loading = 'eager'));
    s.querySelectorAll('.media video').forEach(v => { v.preload = 'metadata'; ready(v); });
    if (!calm) { const v = s.querySelector('.media video'); if (v) play(v); if (s.id === 'process') step(stepNow); if (s.id === 'profile') smile(); }
    history.replaceState(null, '', i ? '#' + s.id : location.pathname); paint();
  }
  // 화면 가운데에 걸린 장이 지금 장이다
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) enter(slides.indexOf(e.target)); }), { root: deck, rootMargin: '-50% 0px -49.9% 0px' });
  let lock = 0;
  function go(i, jump) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    deck.scrollTo({ top: slides[i].offsetTop, behavior: calm || jump || Math.abs(i - cur) > 1 ? 'instant' : 'smooth' });
  }
  $('#prev').onclick = () => go(cur - 1); $('#next').onclick = () => go(cur + 1); $('#totop').onclick = () => { go(0); deck.focus({ preventScroll: true }); };
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); go(slides.findIndex(s => '#' + s.id === a.hash)); });
  deck.addEventListener('wheel', e => {
    if (flow.matches || e.ctrlKey) return; e.preventDefault();
    const now = performance.now(); if (now < lock || Math.abs(e.deltaY) < 8) { return; }
    lock = now + 750; go(cur + Math.sign(e.deltaY));
  }, { passive: false });
  addEventListener('keydown', e => {
    if (flow.matches || e.target.closest?.('video') || e.ctrlKey || e.altKey || e.metaKey) return;
    const d = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (d) { e.preventDefault(); go(cur + d); } else if (e.key === 'Home') { e.preventDefault(); go(0); } else if (e.key === 'End') { e.preventDefault(); go(slides.length - 1); }
    else if (e.key === ' ' && !e.target.closest?.('button,a')) { e.preventDefault(); go(cur + (e.shiftKey ? -1 : 1)); }
  });
  let rz; addEventListener('resize', () => { const keep = cur; clearTimeout(rz); rz = setTimeout(() => { if (!flow.matches) go(keep, true); paint(); }, 120); });

  /* ---------- 표지 배경: 비단처럼 흐르는 색 ---------- */
  const cv = $('#silk'), gl = cv.getContext('webgl', { antialias: false, depth: false }); let draw, raf, px = .5, py = .5, mx = .5, my = .5;
  if (gl) {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `precision highp float;uniform vec2 r,m;uniform float t;
      vec3 mixc(vec3 a,vec3 b,float x){return mix(a,b,smoothstep(0.,1.,x));}
      void main(){vec2 u=gl_FragCoord.xy/r;float asp=min(r.x/r.y,1.8);vec2 q=vec2(u.x*asp,u.y);
        q+=.07*(m-.5);
        float a=sin(q.x*1.9+t*.22+1.6*sin(q.y*1.5-t*.13));
        float b=sin(q.y*2.6-t*.17+1.9*sin(q.x*1.25+t*.1)+a*.9);
        float c=sin((q.x-q.y)*2.1+b*1.3+t*.12);
        float ridge=u.y-(.30+.36*smoothstep(.1,.95,u.x)+.10*a);
        vec3 red=vec3(.74,.15,.27),crim=vec3(.82,.22,.28),pur=vec3(.25,.11,.30),ora=vec3(.93,.50,.32),cream=vec3(.95,.80,.74);
        vec3 low=mixc(crim,red,.5+.5*c);
        low=mixc(low,vec3(.84,.30,.22),smoothstep(.5,1.,u.x)*(.35+.35*b));
        vec3 hi=mixc(pur,vec3(.62,.17,.30),.45+.4*b+.5*(u.x-.45));
        hi=mixc(hi,ora,smoothstep(.50,.88,u.x-.42*(.8-u.y)+.09*c));
        hi=mixc(hi,cream,smoothstep(.62,1.05,u.x*.7+u.y*.45+.12*a)*smoothstep(.5,.8,u.x));
        vec3 col=mix(low,hi,smoothstep(-.10,.16,ridge));
        col=mix(col,ora,.55*exp(-ridge*ridge*70.)*smoothstep(.4,.9,u.x));
        col*=mix(1.,.80,smoothstep(.55,0.,u.x)*.6);
        col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)*.012;
        gl_FragColor=vec4(col,1.);}`));
    gl.linkProgram(p);
    if (gl.getProgramParameter(p, gl.LINK_STATUS)) {
      gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'a'), 2, gl.FLOAT, false, 0, 0);
      const U = k => gl.getUniformLocation(p, k), ur = U('r'), um = U('m'), ut = U('t');
      draw = ms => {
        const w = Math.round(innerWidth * .6), h = Math.round(innerHeight * .6); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
        mx += (px - mx) * .04; my += (py - my) * .04; gl.uniform2f(ur, w, h); gl.uniform2f(um, mx, my); gl.uniform1f(ut, ms / 1000); gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      addEventListener('pointermove', e => { px = e.clientX / innerWidth; py = 1 - e.clientY / innerHeight; });
    }
  }
  function paint() {                                   // 표지가 보일 때만 움직인다
    cancelAnimationFrame(raf); if (!draw) return; const t0 = calm ? 6000 : performance.now(); draw(t0);
    if (!calm && document.body.dataset.tone === 'dark') raf = requestAnimationFrame(function f(t) { draw(t); raf = requestAnimationFrame(f); });
  }

  const start = Math.max(0, slides.findIndex(s => '#' + s.id === location.hash));
  if (start) go(start, true); enter(start); slides.forEach(s => io.observe(s));
  window.__app = { go, slides, get cur() { return cur; } };
})();
