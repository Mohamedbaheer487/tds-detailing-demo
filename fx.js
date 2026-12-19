(() => {
const AR = S.AR, X = (e, a) => AR ? a : e, L = S.L;
const mk = h => { const s = document.createElement('section'); s.id = 'fx'; s.innerHTML = `<div class="wrap">${h}</div>`; document.getElementById('book').before(s); return s; };
const chips = (el, opts, cur) => el.innerHTML = opts.map(o => `<button type="button" data-v="${o[0]}" class="${o[0] === cur ? 'on' : ''}">${o[1]}</button>`).join('');
const st = { size: 'sedan', sv: { ext: 1 } };
const s = mk(`<div class="fxw"><div><span class="kick">${X('Build your detail', 'ابني الخدمة')}</span><h2>${X('Light up <em>what we clean.</em>', 'نوّر <em>اللي هننضفه.</em>')}</h2><p class="sub">${X('Choose the car and the services. The car shows exactly what is covered.', 'اختار العربية والخدمات، والعربية بتوريك بالظبط هننضف إيه.')}</p>
<div class="fq"><b>${X('Car', 'العربية')}</b><div class="chips" id="tdc"></div></div><div class="fq"><b>${X('Services', 'الخدمات')}</b><div class="chips" id="tdsv"></div></div><div class="res" id="tdres"></div></div>
<div class="stage" style="background:#111;border-radius:var(--cr2,24px);padding:20px"><svg viewBox="0 0 420 220" id="tdsvg" role="img" aria-label="Car" dir="ltr"></svg></div></div>`);
const SV = [['ext', X('Exterior', 'خارجي')], ['int', X('Interior', 'داخلي')], ['full', X('Full detail', 'كامل')], ['polish', X('Polish', 'تلميع')]];
const glow = 'drop-shadow(0 0 8px #ff3b3b)';
function car() {
  const suv = st.size === 'suv', on = k => st.sv[k] || st.sv.full, ext = on('ext') || on('polish'), int = on('int'), pol = on('polish');
  const body = suv ? 'M30 150 L40 100 Q50 85 80 82 L130 80 L160 45 Q170 38 190 38 L320 38 Q345 38 355 60 L372 92 Q392 98 392 118 L395 150 Z' : 'M25 150 L32 118 Q40 100 75 96 L130 92 L175 55 Q185 48 205 48 L290 48 Q310 48 325 62 L360 96 Q392 102 394 125 L396 150 Z';
  const win = suv ? 'M168 50 L188 46 L250 46 L250 82 L140 82 Z M260 46 L318 46 Q336 46 344 64 L356 82 L260 82 Z' : 'M182 60 L205 56 L245 56 L245 92 L145 92 Z M255 56 L290 56 Q305 56 316 68 L340 92 L255 92 Z';
  tdsvg.innerHTML = `<path d="${body}" fill="${ext ? (pol ? '#eeeef2' : '#cfd3da') : '#3a3d44'}" style="filter:${ext ? glow : 'none'};transition:all .4s"/><path d="${win}" fill="${int ? '#ff5a5a' : ext ? '#9fb4c8' : '#1d2026'}" opacity=".9" style="transition:all .4s"/>
  ${int ? `<rect x="200" y="${suv ? 58 : 68}" width="16" height="22" rx="4" fill="#fff" opacity=".85"/><rect x="290" y="${suv ? 58 : 68}" width="16" height="22" rx="4" fill="#fff" opacity=".85"/>` : ''}
  ${[95, 320].map(x => `<circle cx="${x}" cy="152" r="30" fill="#0b0b0d"/><circle cx="${x}" cy="152" r="17" fill="${ext ? '#d9d9de' : '#555'}" style="filter:${ext ? glow : 'none'}"/>`).join('')}
  ${pol ? '<path d="M120 70 l6 -14 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6 z" fill="#fff"/><path d="M300 110 l4 -9 l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 z" fill="#fff"/>' : ''}<text x="210" y="210" text-anchor="middle" fill="#888" font-size="12" letter-spacing="3">TDS · ${suv ? 'SUV' : 'SEDAN'}</text>`;
}
function draw() {
  chips(tdc, [['sedan', X('Sedan', 'سيدان')], ['suv', 'SUV']], st.size);
  tdsv.innerHTML = SV.map(o => `<button type="button" data-v="${o[0]}" class="${st.sv[o[0]] ? 'on' : ''}">${o[1]}</button>`).join(''); car();
  const ids = Object.keys(st.sv);
  tdres.innerHTML = ids.length ? `<h3>${X('Your detail', 'خدمتك')}</h3><ul>${ids.map(i => `<li>${L(S.item(i))}</li>`).join('')}</ul><button class="btn bp" id="tdgo">${X('Book this detail', 'احجز الخدمة دي')}</button>` : `<p>${X('Choose at least one service.', 'اختار خدمة واحدة على الأقل.')}</p>`;
  if (ids.length) tdgo.onclick = () => window.BOOK.pick(ids, '', st.size);
}
tdc.onclick = e => { const b = e.target.closest('button'); if (b) { st.size = b.dataset.v; draw(); } };
tdsv.onclick = e => { const b = e.target.closest('button'); if (!b) return; const v = b.dataset.v; if (v === 'full') st.sv = st.sv.full ? {} : { full: 1 }; else { delete st.sv.full; if (st.sv[v]) delete st.sv[v]; else st.sv[v] = 1; } draw(); }; draw();
})();
