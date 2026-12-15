/* Wow prvky stránek Riziko, Krize a Byt (web-z-inspirace, 15. 12. 2026).
   Načítá se po model/riziko.js. Canvas běží jen když je vidět, prefers-reduced-motion vypne pohyb. */
(() => {
  const D = window.RIZIKO_D, R = D.risk, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = id => document.getElementById(id);
  const CZ = (v, d = 0) => Number(v).toLocaleString('cs-CZ', {minimumFractionDigits: d, maximumFractionDigits: d}).replace(/-/g, '−');
  const kc = v => CZ(Math.round(v)) + ' Kč', mil = v => CZ(v, 2) + ' mil. Kč';
  const onVisible = (node, cb) => new IntersectionObserver(([e]) => cb(e.isIntersecting)).observe(node);

  /* čísla v hero: kawai Shuffle, pokaždé když se stránka ukáže */
  const shuf = root => { if (window.FX) root.querySelectorAll('.shf').forEach(FX.shuffle); };
  document.querySelectorAll('.mpt .mhero').forEach(h => onVisible(h, v => v && shuf(h)));

  /* Riziko: puls portfolia, skutečné denní zisky a ztráty (originkit Data Pixel Arc / EKG) */
  (() => {
    const c = el('pulse'); if (!c) return;
    const x = c.getContext('2d'), V = R.res.var_es.hist_99_1d.VaR, W0 = R.res.portfolio_value_czk || 1e6;
    const pnl = R.ret.map(r => r.reduce((s, v, i) => s + v * R.w[i], 0) * W0);
    console.assert(pnl.length === R.res.observations || pnl.length > 1000, 'pulse: čekám ~1 505 dní');
    const N = 140, hi = 2.1 * V, lo = -hi; /* rozsah ±2,1 VaR: nejhorší den (~2× VaR) se vejde a běžné dny nejsou plochá čára */
    let w = 0, h = 0, pos = N, hits = 0, flash = 0, run = !RM, vis = false, raf = 0, last = 0;
    const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); };
    const Y = v => 10 + (hi - Math.max(lo, Math.min(hi, v))) / (hi - lo) * (h - 20);
    const draw = () => {
      x.clearRect(0, 0, w, h);
      const a = Math.max(0, Math.floor(pos) - N), sl = pnl.slice(a, Math.floor(pos)), dx = w / N;
      x.strokeStyle = 'rgba(255,255,255,.12)'; x.beginPath(); x.moveTo(0, Y(0)); x.lineTo(w, Y(0)); x.stroke();
      x.setLineDash([6, 5]); x.strokeStyle = '#ff5a4e'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(0, Y(-V)); x.lineTo(w, Y(-V)); x.stroke(); x.setLineDash([]);
      x.lineWidth = 2; x.strokeStyle = '#C6F432'; x.shadowColor = '#C6F432'; x.shadowBlur = 8; x.beginPath();
      sl.forEach((v, i) => { const px = i * dx, py = Y(v); i ? x.lineTo(px, py) : x.moveTo(px, py); }); x.stroke(); x.shadowBlur = 0;
      sl.forEach((v, i) => { if (v < -V) { x.fillStyle = '#ff5a4e'; x.beginPath(); x.arc(i * dx, Y(v), 4, 0, 7); x.fill(); } });
      const lv = sl[sl.length - 1];
      if (lv != null) { const px = (sl.length - 1) * dx; x.fillStyle = '#fff'; x.beginPath(); x.arc(px, Y(lv), 3.5, 0, 7); x.fill();
        x.font = '600 12px ui-monospace,monospace'; x.textAlign = px > w - 90 ? 'right' : 'left'; x.fillStyle = lv < -V ? '#ff9a92' : '#fff';
        x.fillText((lv > 0 ? '+' : '') + kc(lv), px + (px > w - 90 ? -8 : 8), Math.min(h - 6, Math.max(14, Y(lv) - 8))); }
      el('pulseD').textContent = 'den ' + CZ(Math.floor(pos)) + ' z ' + CZ(pnl.length);
      el('pulseN').textContent = 'přestřeleno ' + hits + '×';
      c.parentNode.classList.toggle('hit', flash > 0);
    };
    const step = now => {
      if (now - last > 70) { last = now; const before = Math.floor(pos); pos += 1;
        if (pos > pnl.length) { pos = N; hits = 0; }
        if (Math.floor(pos) !== before && pnl[Math.floor(pos) - 1] < -V) { hits++; flash = 6; }
        if (flash > 0) flash--; draw(); }
      if (vis && run) raf = requestAnimationFrame(step);
    };
    if (RM) { pos = pnl.length; hits = pnl.filter(v => v < -V).length; }
    new ResizeObserver(() => { fit(); draw(); }).observe(c);
    onVisible(c, v => { vis = v; cancelAnimationFrame(raf); if (v && run) raf = requestAnimationFrame(step); });
    c.addEventListener('click', () => { run = !run; if (run && vis) raf = requestAnimationFrame(step); });
    c.title = 'Klikni pro pauzu nebo pokračování';
  })();

  /* Krize: tlačítko Spusť krach = hotový scénář Krach akcií z modelu + otřes a RGB glitch (kawai) */
  (() => {
    const b = el('crashBtn'); if (!b) return;
    const view = el('v-krize').querySelector('.mhero'), t = view.querySelector('h1'); /* třesu jen hero: .view má vlastní vstupní animaci */
    b.addEventListener('click', () => {
      const p = document.querySelector('#preS button[data-k^="Equity crash"]'); if (p) p.click();
      if (!RM) {
        view.classList.remove('quake'); t.classList.remove('glitch'); void view.offsetWidth; view.classList.add('quake'); t.classList.add('glitch');
        const a = document.createElement('div'); a.id = 'alarm'; document.body.append(a); setTimeout(() => a.remove(), 950);
        setTimeout(() => { view.classList.remove('quake'); t.classList.remove('glitch'); }, 1600);
      }
      setTimeout(() => el('sOut').closest('.result').scrollIntoView({behavior: RM ? 'auto' : 'smooth', block: 'center'}), RM ? 0 : 650);
    });
  })();

  /* Byt: závod byt vs. ETF na řadách z eqChart (riziko.js posílá window.MPT_EQ) */
  (() => {
    const L = el('rcL'), go = el('rcGo'); if (!L || !go) return;
    const ICON = ['🏠', '📈', '🚀'];
    let anim = 0;
    const lanes = () => {
      const S = window.MPT_EQ; if (!S) return null;
      L.innerHTML = S.map((s, i) => `<div class="lane"><span style="color:${s.c === '#ff5a4e' ? '#ff9a92' : s.c === '#00b86b' ? '#3ddc84' : '#9db4ff'}">${s.name}</span><div class="tr"><i class="fill" style="background:${s.c}"></i><span class="run" aria-hidden="true">${ICON[i] || '●'}</span></div><span class="val">–</span></div>`).join('');
      return S;
    };
    const show = (S, t) => { /* t = roky 0..10, desetinné */
      const mx = Math.max(...S.flatMap(s => s.v)), k = Math.floor(t), f = t - k;
      [...L.children].forEach((ln, i) => { const v = S[i].v, val = v[Math.min(k, v.length - 1)] + ((v[Math.min(k + 1, v.length - 1)] - v[Math.min(k, v.length - 1)]) * f), p = Math.max(0, val) / mx * 100;
        ln.querySelector('.fill').style.width = p + '%'; ln.querySelector('.run').style.left = `max(18px, ${p}%)`; ln.querySelector('.val').textContent = mil(val); });
      el('rcY').textContent = Math.floor(t);
    };
    const finish = S => { /* hlavní srovnání je s ETF 7 % (konzervativní), historický výnos jen jako doplněk */
      const end = S.map(s => s.v[s.v.length - 1]), flat = end[0], e7 = end[1], win = flat >= e7 ? 0 : 1;
      el('rcW').innerHTML = (win ? `Vyhrává <b>ETF se 7 % ročně</b> o ${mil(e7 - flat)}: ${mil(e7)} proti ${mil(flat)} z bytu.` : `Vyhrává <b>byt</b>: ${mil(flat)} proti ${mil(e7)} v ETF se 7 % ročně.`) + (S[2] ? ` S výnosem let 2020–2026 by ETF mělo ${mil(end[2])}.` : '');
      const r = L.children[win].querySelector('.run').getBoundingClientRect();
      if (window.FX && FX.coins) FX.coins(r.left + r.width / 2, r.top);
    };
    const play = () => {
      const S = lanes(); if (!S) return; cancelAnimationFrame(anim);
      const yrs = S[0].v.length - 1, T = RM ? 0 : 4200, t0 = performance.now();
      const tick = now => { const p = T ? Math.min(1, (now - t0) / T) : 1; show(S, p * yrs); if (p < 1) anim = requestAnimationFrame(tick); else finish(S); };
      anim = requestAnimationFrame(tick);
    };
    go.addEventListener('click', play);
    document.querySelectorAll('[data-go="byt-race"]').forEach(b => b.addEventListener('click', () => setTimeout(play, RM ? 0 : 500)));
    const reset = () => { const S = lanes(); if (S) { show(S, 0); el('rcW').textContent = 'Pusť závod a uvidíš, kdo má po 10 letech víc.'; } };
    let auto = false, vis = false; /* první závod se pustí sám, jakmile je vidět a model má data */
    const autoplay = () => { if (vis && !auto && window.MPT_EQ) { auto = true; play(); } };
    addEventListener('mpt:eq', () => { cancelAnimationFrame(anim); reset(); autoplay(); });
    reset();
    onVisible(L, v => { vis = v; autoplay(); });
  })();

  /* odkaz na blok v jiné stránce (Další: Investiční byt) */
  document.addEventListener('click', e => { const a = e.target.closest('a[data-scroll]'); if (!a) return;
    setTimeout(() => { const t = el(a.dataset.scroll); if (t) t.scrollIntoView({behavior: RM ? 'auto' : 'smooth', block: 'start'}); }, 120); });
})();
