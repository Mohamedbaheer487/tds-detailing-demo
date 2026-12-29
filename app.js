/* TDS website. No booking: services, past work, reviews, where to find the studio. */
(() => {
  const ar = document.documentElement.lang === 'ar', i = ar ? 1 : 0, T = (e, a) => ar ? a : e, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, S = DB.s, site = S.site;
  const services = SERVICES.filter(s => S.services[s.id]?.on !== false).map(s => ({ ...s, n: [S.services[s.id]?.n?.[0] || s.n[0], S.services[s.id]?.n?.[1] || s.n[1]], t: [S.services[s.id]?.t?.[0] || s.t[0], S.services[s.id]?.t?.[1] || s.t[1]] }));
  const work = (site.order || []).map(id => WORK.find(w => w.id === id)).concat(WORK).filter((w, k, a) => w && a.indexOf(w) === k && !site.hideWork.includes(w.id));
  const reviews = REVIEWS.filter(r => !site.hideRev.includes(r.id)), sv = id => services.find(s => s.id === id), wk = id => work.find(w => w.id === id);
  const wa = (m, k) => `<a class="ln" href="https://wa.me/${STUDIO.wa}?text=${encodeURIComponent(m)}" target="_blank" rel="noopener" data-tap="wa" data-of="${k || ''}">`;
  const ask = s => T(`Hello TDS, I would like to ask about ${s.n[0].toLowerCase()} for my car.`, `مرحبًا TDS، أود الاستفسار عن خدمة ${s.n[1]} لسيارتي.`);
  const pic = (n, alt = '', sizes = '100vw', eager) => `<img src="img/${n}-s.webp" srcset="img/${n}-s.webp 640w, img/${n}.webp 1440w" sizes="${sizes}" alt="${esc(alt)}" ${eager ? '' : 'loading="lazy"'} decoding="async">`;
  const film = (f, alt) => `<video muted loop playsinline preload="none" poster="img/v-${f}.webp" data-src="vid/${f}.mp4" aria-label="${esc(alt)}"></video>`;
  const BA = [T('Before', 'قبل'), T('After', 'بعد')];
  const slider = (p, alt) => `<figure class="ba" dir="ltr" style="--p:50%"><img src="img/p-${p}-a.webp" alt="${esc(alt)}, ${T('after', 'بعد')}" loading="lazy"><img class="b" src="img/p-${p}-b.webp" alt="${esc(alt)}, ${T('before', 'قبل')}" loading="lazy"><i></i><input type="range" min="0" max="100" value="50" step=".1" aria-label="${T('Slide between before and after', 'حرّك بين قبل وبعد')}"><figcaption><span>${BA[0]}</span><span>${BA[1]}</span></figcaption></figure>`;
  const doors = DOORS.map(r => r.filter(d => !d[3] || !site.hideWork.includes(d[3]))).filter(r => r.length), dpic = (p, x, alt, r) => `<img src="img/p-${p}-${x}-s.webp" srcset="img/p-${p}-${x}-s.webp 560w, img/p-${p}-${x}.webp 1100w" sizes="(max-width:760px) 100vw, ${Math.round(r * 36)}vw" alt="${esc(alt)}" loading="lazy" decoding="async">`;
  const mark = '<svg viewBox="15 15 1158 389" role="img" aria-label="TDS"><path d="M42 15h68l-25 97H15zM137 15h53l-23 97h-56zM213 15h452c80 0 122 55 122 170v72h-91v-72c0-55-6-73-56-73H190zM223 165h89v239h-89z"/><path d="M401 165h89v142h570c18 0 24-7 24-25 0-27-4-39-22-39l-182-4c-45-2-68-34-68-109 0-80 38-115 113-115h235l-13 97H925c-17 0-23 10-23 26 0 17 8 26 28 26h150c70 2 93 41 93 121 0 80-33 119-88 119H401z"/></svg>';
  /* cars sit two by two: a wide one next to a tall one, or two of the same */
  const span = (w, k) => { if (!k) return 'first'; const o = work[k % 2 ? k + 1 : k - 1]; if (!o) return 'first'; const a = w.shape === 'w', b = o.shape === 'w'; return a === b ? (a ? 'h2 w' : 'h2') : a ? 'w7' : 't5'; };
  const arw = '<svg class="ar" viewBox="0 0 24 10" aria-hidden="true"><path d="M0 5h22M18 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
  const now = new Date(), h = now.getHours(), openNow = h >= STUDIO.open && h < STUDIO.close;

  const nav = [['services', T('Services', 'الخدمات')], ['work', T('Past work', 'أعمالنا')], ['reviews', T('Reviews', 'التقييمات')], ['visit', T('Visit', 'زورونا')]];
  $('#app').innerHTML = `
  <a class="skip" href="#services">${T('Skip to services', 'انتقل إلى الخدمات')}</a>
  <header id="top"><a class="mk" href="#hero" aria-label="TDS">${mark}</a><nav aria-label="${T('Main', 'الرئيسية')}">${nav.map(n => `<a href="#${n[0]}">${n[1]}</a>`).join('')}</nav><a class="lang" href="${ar ? './' : 'ar.html'}" lang="${ar ? 'en' : 'ar'}">${ar ? 'English' : 'العربية'}</a><button class="menu" aria-expanded="false" aria-controls="sheet">${T('Menu', 'القائمة')}</button></header>
  <div id="sheet" hidden>${nav.map(n => `<a href="#${n[0]}">${n[1]}</a>`).join('')}<p>${wa(T('Hello TDS', 'مرحبًا TDS'), 'menu')}${T('WhatsApp', 'واتساب')}</a><a class="ln" href="${ar ? './' : 'ar.html'}">${ar ? 'English' : 'العربية'}</a></p></div>
  <main>
  <section id="hero"><picture><source media="(max-width:760px)" srcset="img/herop.webp"><img src="img/hero.webp" srcset="img/hero-s.webp 900w, img/hero.webp 2400w" sizes="(min-aspect-ratio:5/4) 100vw, 125vh" alt="${T('Two TDS detailers finishing a grey BMW under the studio sign', 'اثنان من فريق TDS ينهيان العمل على سيارة BMW رمادية تحت لافتة الاستوديو')}" fetchpriority="high"></picture>
    <div class="cap"><h1>${T('We don’t wash cars. <span>We perfect them.</span>', 'نحن لا نغسل السيارات. <span>نحن نُتقنها.</span>')}</h1><p>${T('Clinico Mall, New Cairo', 'كلينيكو مول، القاهرة الجديدة')}<br>${openNow ? T('Open now, until midnight', 'مفتوح الآن حتى منتصف الليل') : T('Open today from 2 PM', 'مفتوح اليوم من الساعة 2 ظهرًا')}</p></div></section>
  <section id="line" dir="ltr" aria-label="${T('Before and after', 'قبل وبعد')}"><div class="pin"><div><img src="img/wipea-s.webp" srcset="img/wipea-s.webp 900w, img/wipea.webp 1800w" sizes="(max-aspect-ratio:1/1) 100vh, 100vw" alt="${T('The same BMW after washing and polishing, deep blue', 'السيارة نفسها بعد الغسيل والتلميع بلون أزرق عميق')}" fetchpriority="low"><p>${BA[1]}</p></div><div class="b"><img src="img/wipeb-s.webp" srcset="img/wipeb-s.webp 900w, img/wipeb.webp 1800w" sizes="(max-aspect-ratio:1/1) 100vh, 100vw" alt="${T('A dusty blue BMW before detailing', 'سيارة BMW زرقاء مغطاة بالغبار قبل العناية')}" fetchpriority="low"><p>${BA[0]}</p></div><i></i></div></section>
  <section id="services" class="mat"><div class="lst"><h2>${T('Services', 'الخدمات')}</h2><ol>${services.map(s => `<li><a href="#s-${s.id}" data-go="${s.id}">${esc(s.n[i])}</a></li>`).join('')}</ol></div>
    <div class="svs">${services.map(s => `<article id="s-${s.id}" data-sv="${s.id}"><a class="md" href="#/service/${s.id}" tabindex="-1" aria-hidden="true">${s.film ? film(s.film, s.n[i]) : pic(s.cover, s.n[i], '(max-width:760px) 100vw, 34vw')}</a><div class="tx"><h3>${esc(s.n[i])}</h3><p>${esc(s.t[i])}</p><ul>${s.d[i].map(d => `<li>${d}</li>`).join('')}</ul><p class="go"><a class="ln" href="#/service/${s.id}">${s.ba.length ? T('See before and after', 'شاهد قبل وبعد') : T('See more', 'شاهد المزيد')}</a>${wa(ask(s), s.id)}${T('Ask on WhatsApp', 'اسأل على واتساب')}</a></p></div></article>`).join('')}</div></section>
  <section id="doors"><header><h2>${T('Before and after', 'قبل وبعد')}</h2><p>${T('Slide any picture like a door. Or pull the red line below and open them all.', 'حرّك أي صورة مثل باب منزلق. أو اسحب الخط الأحمر في الأسفل لتفتحها كلها.')}</p></header>
    <div class="wall" dir="ltr">${doors.map(r => `<div class="dr">${r.map(d => `<figure class="door" style="--r:${d[2]}">${dpic(d[0], 'a', `${d[1]}, ${T('after', 'بعد')}`, d[2])}<div class="b">${dpic(d[0], 'b', `${d[1]}, ${T('before', 'قبل')}`, d[2])}</div><i></i><input type="range" min="0" max="100" step=".5" value="0" aria-label="${esc(d[1])}: ${T('slide from before to after', 'حرّك من قبل إلى بعد')}"><figcaption>${esc(d[1])}</figcaption></figure>`).join('')}</div>`).join('')}</div>
    <div class="pull" dir="ltr"><span>${BA[0]}</span><div><i></i><input type="range" min="0" max="100" step=".5" value="50" aria-label="${T('Open every picture at once', 'افتح كل الصور معًا')}"></div><span>${BA[1]}</span></div></section>
  <section id="work"><h2>${T('Past work', 'أعمالنا')}</h2><div class="grid">${work.map((w, k) => `<a class="car ${span(w, k)}${k > 8 ? ' more' : ''}" href="#/car/${w.id}"><span class="ph">${pic(w.c, w.n, k ? '(max-width:760px) 100vw, 56vw' : '100vw')}${w.b ? `<span class="bf">${pic(w.b, '', '40vw')}</span><i></i>` : ''}</span><b dir="ltr">${esc(w.n)}</b><em>${w.s.map(x => sv(x)?.n[i]).filter(Boolean).join(ar ? '، ' : ', ')}</em></a>`).join('')}</div>${work.length > 9 ? `<button class="all">${T(`Show all ${work.length} cars`, `عرض كل السيارات (${work.length})`)}</button>` : ''}</section>
  <section id="reviews" class="mat"><header><h2>${T('Reviews', 'التقييمات')}</h2><p><strong>${STUDIO.rate}</strong><span>${T(`from ${STUDIO.count} reviews on Google`, `من ${STUDIO.count} تقييمًا على جوجل`)}</span></p><div class="ctl"><button data-r="-1" aria-label="${T('Previous reviews', 'التقييمات السابقة')}">${arw}</button><button data-r="1" aria-label="${T('More reviews', 'المزيد من التقييمات')}">${arw}</button></div></header>
    <div class="trk" tabindex="0" role="group" aria-label="${T('Google reviews, slide for more', 'تقييمات جوجل، اسحب للمزيد')}">${(ar ? reviews.filter(r => r.ar).concat(reviews.filter(r => !r.ar)) : reviews.filter(r => !r.ar)).map(r => `<blockquote><p dir="${r.ar ? 'rtl' : 'ltr'}" lang="${r.ar ? 'ar' : 'en'}">${esc(r.t)}</p><footer><b dir="auto">${esc(r.n)}</b><span class="st" role="img" aria-label="${T('5 out of 5 stars', '5 من 5 نجوم')}">${'<svg viewBox="0 0 20 19"><path d="M10 0l3 6.3 7 .9-5.1 4.8 1.3 6.9L10 15.5 3.8 18.9l1.3-6.9L0 7.2l7-.9z"/></svg>'.repeat(5)}</span></footer></blockquote>`).join('')}</div>
    <div class="bar"><i></i></div><a class="ln gg" href="${STUDIO.google}" target="_blank" rel="noopener" data-tap="google">${T('Read all of them on Google', 'اقرأها كلها على جوجل')}</a></section>
  <section id="visit"><div class="vp">${pic('c911-1', 'Porsche 911 Carrera S', '(max-width:760px) 100vw, 50vw')}</div><div class="vt"><h2>${T('Clinico Mall,<br>New Cairo', 'كلينيكو مول،<br>القاهرة الجديدة')}</h2><p>${T('El Banafsej Buildings, First Settlement.<br>Every day, 2 PM to midnight.', 'عمارات البنفسج، التجمع الأول.<br>يوميًا من 2 ظهرًا حتى منتصف الليل.')}</p>
    <ul>${[[STUDIO.map, T('Directions', 'الاتجاهات'), T('Google Maps', 'خرائط جوجل'), 'map'], [`https://wa.me/${STUDIO.wa}`, T('WhatsApp', 'واتساب'), STUDIO.telShow, 'wa'], [`tel:${STUDIO.tel}`, T('Call', 'اتصال'), STUDIO.telShow, 'call'], [STUDIO.ig, 'Instagram', '@thedetailingstudio.eg', 'ig'], [STUDIO.fb, 'Facebook', 'The Detailing Studio Egypt', 'fb'], [STUDIO.tt, 'TikTok', '@thedetailingstudio.eg', 'tt']].map(l => `<li><a href="${l[0]}" ${l[3] === 'call' ? '' : 'target="_blank" rel="noopener"'} data-tap="${l[3]}"><b>${l[1]}</b><bdi dir="ltr">${l[2]}</bdi></a></li>`).join('')}</ul></div></section>
  </main>
  <footer id="end"><span class="mk">${mark}</span><p>${T('Free demo made by Nova Digital Foundry for TDS. Photos and films are from the studio’s Instagram, reviews from Google.', 'نسخة تجريبية مجانية من Nova Digital Foundry لاستوديو TDS. الصور والأفلام من إنستجرام الاستوديو والتقييمات من جوجل.')} <a href="${ar ? 'admin-ar.html' : 'admin.html'}">${T('Open the studio dashboard', 'افتح لوحة تحكم الاستوديو')}</a></p></footer>
  <dialog id="view" aria-labelledby="vh"></dialog>`;

  /* smooth scroll on desktop only */
  let lenis = null; if (!calm && matchMedia('(pointer:fine)').matches && window.Lenis) { lenis = new Lenis({ lerp: .12 }); lenis.on('scroll', () => window.ScrollTrigger?.update()); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  const to = (el, o = 0) => { const y = el.getBoundingClientRect().top + scrollY + o; lenis ? lenis.scrollTo(y, { duration: 1.1 }) : scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' }); };

  /* films only load and play while they are on screen */
  const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!calm) v.play().catch(() => { }); } else if (v.src) v.pause(); }), { rootMargin: '110% 0px' }), films = r => $$('video', r).forEach(v => { if (calm) v.controls = true; vio.observe(v); }); films(document);

  /* header gets a ground once the opening picture is gone; the wall already carries the logo */
  const top = $('#top'); new IntersectionObserver(e => top.classList.toggle('on', !e[0].isIntersecting), { rootMargin: '-90px 0px 0px' }).observe($('#hero'));
  const tone = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { top.classList.toggle('lt', e.target.classList.contains('mat')); top.classList.toggle('cl', e.target.id === 'line'); } }), { rootMargin: '-30px 0px -96% 0px' }); $$('main>section').forEach(s => tone.observe(s));
  const sheet = $('#sheet'), mb = $('.menu'), menu = o => { sheet.hidden = !o; mb.setAttribute('aria-expanded', o); mb.textContent = o ? T('Close', 'إغلاق') : T('Menu', 'القائمة'); document.body.classList.toggle('mo', o); }; mb.onclick = () => menu(sheet.hidden);

  /* the red line: scrolling pulls it across the car and the dust goes with it */
  const pin = $('#line .pin');
  if (!calm && window.gsap) { gsap.registerPlugin(ScrollTrigger); const st = { p: 3 }; gsap.to(st, { p: 97, ease: 'none', onUpdate: () => pin.style.setProperty('--p', st.p + '%'), scrollTrigger: { trigger: '#line', start: 'top top', end: 'bottom bottom', scrub: .4 } }); pin.style.setProperty('--p', '3%'); gsap.from('#hero img', { scale: 1.05, duration: 2.2, ease: 'power2.out' }); }
  else { $('#line').classList.add('still'); pin.style.setProperty('--p', '50%'); }

  /* service list follows the films */
  const links = new Map($$('.lst a').map(a => [a.dataset.go, a])), seen = new Set(), sio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const id = e.target.dataset.sv; links.forEach((a, k) => k === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); if (!seen.has(id)) { seen.add(id); DB.hit('service', id); } }), { rootMargin: '-45% 0px -50% 0px' }); $$('.svs article').forEach(a => sio.observe(a)); links.values().next().value?.setAttribute('aria-current', 'true');

  /* before and after sliders */
  document.addEventListener('input', e => { if (e.target.matches('.ba input')) e.target.parentElement.style.setProperty('--p', e.target.value + '%'); });

  /* the wall: each picture opens like a sliding door, left to right; the long line opens them all, one after the other */
  const wall = $$('.door').map((el, n) => ({ el, n, inp: $('input', el), at: 0, to: 0, v: .12 })), pull = $('.pull input'); let tick = 0;
  const draw = () => { let on = false; wall.forEach(d => { const x = d.to - d.at; if (!x) return; if (calm || Math.abs(x) < .08) d.at = d.to; else { d.at += x * d.v; on = true; } d.el.style.setProperty('--p', d.at.toFixed(2) + '%'); }); tick = on ? requestAnimationFrame(draw) : 0; };
  const slide = (d, p, v) => { d.to = Math.max(0, Math.min(100, p)); d.v = v; d.inp.value = d.to; if (!tick) tick = requestAnimationFrame(draw); };
  const door = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; door.unobserve(e.target); wall.filter(d => e.target.contains(d.el)).forEach((d, k) => setTimeout(() => { if (!d.used) slide(d, 50 + 16 * Math.sin(d.n * .9), .055); }, 160 + k * 170)); }), { threshold: .3 }); $$('.dr').forEach(r => door.observe(r));
  wall.forEach(d => { d.inp.addEventListener('input', () => { d.used = 1; slide(d, +d.inp.value, .5); }); d.el.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; d.used = 1; const b = d.el.getBoundingClientRect(); slide(d, (e.clientX - b.left) / b.width * 100, .28); }); });
  if (pull) pull.addEventListener('input', () => { pull.parentElement.style.setProperty('--p', pull.value + '%'); wall.forEach(d => { d.used = 1; slide(d, +pull.value, .3 - (d.n % 5) * .045); }); });

  /* reviews: swipe, drag, arrows, keyboard */
  const trk = $('.trk'), bar = $('.bar i'), dir = ar ? -1 : 1, pos = () => { const m = trk.scrollWidth - trk.clientWidth, w = trk.clientWidth / trk.scrollWidth; bar.style.width = w * 100 + '%'; bar.style.insetInlineStart = (m ? Math.abs(trk.scrollLeft) / m : 0) * (1 - w) * 100 + '%'; }; trk.addEventListener('scroll', pos, { passive: true }); addEventListener('resize', pos); pos();
  const step = n => trk.scrollBy({ left: n * dir * (trk.firstElementChild.offsetWidth + 1) * (innerWidth > 1000 ? 2 : 1), behavior: calm ? 'auto' : 'smooth' }); $$('.ctl button').forEach(b => b.onclick = () => step(+b.dataset.r)); trk.onkeydown = e => { if (e.key === 'ArrowRight') { step(dir); e.preventDefault(); } if (e.key === 'ArrowLeft') { step(-dir); e.preventDefault(); } };
  let dx = null; trk.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; dx = [e.clientX, trk.scrollLeft]; trk.classList.add('dr'); trk.setPointerCapture(e.pointerId); }); trk.addEventListener('pointermove', e => { if (dx) trk.scrollLeft = dx[1] - (e.clientX - dx[0]); }); ['pointerup', 'pointercancel'].forEach(k => trk.addEventListener(k, () => { dx = null; trk.classList.remove('dr'); }));

  $('.all')?.addEventListener('click', e => { $$('.car.more').forEach(c => c.classList.remove('more')); const f = $$('.car')[9]; e.target.remove(); f?.focus({ preventScroll: true }); window.ScrollTrigger?.refresh(); });

  /* one service or one car, full screen, each with its own address */
  const view = $('#view'); let back = null;
  const row = a => a.length ? `<div class="pics">${a.join('')}</div>` : '', carLink = w => `<a class="mini" href="#/car/${w.id}">${pic(w.c, w.n, '(max-width:760px) 46vw, 22vw')}<b dir="ltr">${esc(w.n)}</b></a>`;
  const ratio = {}, one = (n, alt) => `<figure>${pic(n, alt, '(max-width:760px) 100vw, 46vw')}</figure>`;
  function open(kind, id) {
    const s = kind === 'service' ? sv(id) : null, w = kind === 'car' ? wk(id) : null; if (!s && !w) return shut();
    const list = s ? services : work, k = list.indexOf(s || w), nx = list[(k + 1) % list.length], n = s ? s.n[i] : w.n;
    const media = [];
    if (s) { s.ba.forEach(p => media.push(slider(p, n))); if (s.film2) media.push(`<figure class="fl">${film(s.film2, n)}</figure>`); s.pics.forEach(p => media.push(one(p, n))); }
    else { (w.side || []).forEach(p => media.push(`<figure class="sd">${p.map((x, j) => `<span>${pic(x, n + ', ' + BA[j], '(max-width:760px) 50vw, 46vw')}<u>${BA[j]}</u></span>`).join('')}</figure>`)); (w.ba || []).forEach(p => media.push(slider(p, n))); if (w.film) media.push(`<figure class="fl">${film(w.film, n)}</figure>`); (w.pics || []).forEach(p => media.push(one(p, n))); }
    view.innerHTML = `<div class="vb"><button class="x" autofocus>${T('Close', 'إغلاق')}</button></div>
      <div class="vh ${s ? 'sv' : w.shape}"><div class="vm">${s ? (s.film ? film(s.film, n) : pic(s.cover, n, '(max-width:760px) 100vw, 50vw')) : pic(w.c, n, '100vw')}</div><div class="vx"><h2 id="vh" ${w ? 'dir="ltr"' : ''}>${esc(n)}</h2><p>${esc((s || w).t[i])}</p>${s ? `<ul>${s.d[i].map(d => `<li>${d}</li>`).join('')}</ul>` : `<p class="with">${w.s.map(x => sv(x) ? `<a class="ln" href="#/service/${x}">${esc(sv(x).n[i])}</a>` : '').join('')}</p>`}${s ? `<p class="go">${wa(ask(s), s.id)}${T('Ask on WhatsApp', 'اسأل على واتساب')}</a><a class="ln" href="tel:${STUDIO.tel}" data-tap="call">${T('Call', 'اتصال')} <bdi dir="ltr">${STUDIO.telShow}</bdi></a></p>` : ''}</div></div>
      ${media.length ? `<div class="mg n${Math.min(media.length, 4)}">${media.join('')}</div>` : ''}
      ${s && s.cars.some(wk) ? `<div class="rel"><h3>${T('Cars we did this on', 'سيارات نفذنا عليها هذه الخدمة')}</h3><div>${s.cars.filter(wk).map(c => carLink(wk(c))).join('')}</div></div>` : ''}
      <a class="nx" href="#/${kind}/${nx.id}"><span>${s ? T('Next service', 'الخدمة التالية') : T('Next car', 'السيارة التالية')}</span><b ${w ? 'dir="ltr"' : ''}>${esc(s ? nx.n[i] : nx.n)}</b></a>`;
    if (!view.open) { back = scrollY; view.showModal(); lenis?.stop(); document.documentElement.classList.add('lock'); } view.scrollTop = 0; films(view); $('.x', view).onclick = () => { history.replaceState(null, '', location.pathname + location.search); shut(); };
    DB.hit(kind, id);
  }
  function shut() { if (!view.open) return; view.close(); }
  view.addEventListener('close', () => { $$('video', view).forEach(v => { v.pause(); vio.unobserve(v); }); view.innerHTML = ''; document.documentElement.classList.remove('lock'); lenis?.start(); if (location.hash.startsWith('#/')) history.replaceState(null, '', location.pathname + location.search); });
  const route = () => { const m = location.hash.match(/^#\/(service|car)\/(\w+)/); m ? open(m[1], m[2]) : shut(); }; addEventListener('hashchange', route);

  document.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return; if (a.dataset.tap) DB.hit(a.dataset.tap, a.dataset.of || '');
    const hs = a.getAttribute('href'); if (/^#[\w-]+$/.test(hs)) { const t = $(hs); if (t) { e.preventDefault(); menu(false); to(t, t.id.startsWith('s-') ? -96 : 0); history.replaceState(null, '', hs); } }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) menu(false); });
  DB.hit('visit', ar ? 'ar' : 'en'); route(); document.fonts?.ready.then(() => { window.ScrollTrigger?.refresh(); pos(); });
  if (location.hash && !location.hash.startsWith('#/')) { const t = $(location.hash); if (t) setTimeout(() => scrollTo(0, t.getBoundingClientRect().top + scrollY - (t.id.startsWith('s-') ? 96 : 0)), 60); }
})();
