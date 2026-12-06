/* Preview behaviour (dizayn1). In a Shopify theme the rendering moves to Liquid. */
(() => {
  const P = window.PRODUCTS, CH = window.CHOCS, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const by = id => P.find(p => p.id === id), I = 'assets/images/', MAX = 6, LEN = 120, page = document.body.dataset.page, qs = new URLSearchParams(location.search);
  const gbp = n => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(n), esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`);
  const TYPES = { collections: 'Chocolate boxes', truffles: 'Truffles', shards: 'Shards and honeycomb', hot: 'Hot chocolate and drops', vouchers: 'Gift vouchers' };
  const DIET = { vegan: 'Vegan', noalc: 'No alcohol' }, PRICES = { low: ['Under £25', 0, 25], mid: ['£25 to £50', 25, 50.01], high: ['Over £50', 50.01, 999] };
  const SIZES = { 20: 70, 40: 85 }, TEL = '<a href="tel:+441971511233">01971 511233</a>';
  const url = p => 'product.html?id=' + p.id, from = p => p.v.some(v => v[1] !== p.v[0][1]), cost = p => (from(p) ? 'From ' : '') + gbp(p.v[0][1]);
  const pic = (p, w = 600, lazy = ' loading="lazy"') => `<img src="${I + p.imgs[0]}" alt="" width="${w}" height="${w}"${lazy}>`;
  const ic = { bag: '<path d="M4 9h16l-1.6 11H5.6zM8 9l3-6M16 9l-3-6M9.500 13v3.500M14.500 13v3.500"/>', menu: '<path d="M3 6h18M3 12h14M3 18h18"/>', l: '<path d="M15 5l-7 7 7 7"/>', r: '<path d="M9 5l7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', f: '<path d="M3 7h18M3 12h18M3 17h18M8 5v4M16 10v4M10 15v4"/>' };
  const svg = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ic[k]}</svg>`;

  /* trays */
  const choc = (i, cls = '') => `<img src="${I}c/${i}.webp" alt="" width="240" height="240"${cls}>`;
  const tray = (list, at = 0, o = {}) => `<div class="tray">${Array.from({ length: 20 }, (_, k) => { const c = list[at + k]; return o.edit && c != null ? `<button class="cell" data-out="${at + k}" aria-label="Take out ${esc(CH[c][0])}">${choc(c, at + k >= o.fresh ? ' class="new"' : '')}</button>` : `<div class="cell">${c != null ? choc(c) : ''}</div>`; }).join('')}</div>`;
  const trays = (list, size = 20) => `<div class="trays${size > 20 ? ' two' : ''}" role="img" aria-label="Box with ${list.length} of ${size} chocolates">${tray(list)}${size > 20 ? tray(list, 20) : ''}</div>`;
  const SAMPLE = [8, 25, 17, 6, 0, 20, 3, 13, 23, 9, 11, 5, 22, 29, 10, 28, 7, 21, 24, 15];
  const tally = l => { const m = new Map(); l.forEach(c => m.set(c, (m.get(c) || 0) + 1)); return [...m]; };

  /* bag lines: {id, v, msg, n} or {box: {size, c, msg}, n} */
  let cart = [], undo = null; const KEY = 'cocoa-bag', okBox = b => SIZES[b.size] && b.c.length === +b.size && b.c.every(c => CH[c]);
  try { cart = (JSON.parse(localStorage.getItem(KEY)) || []).filter(l => l.box ? okBox(l.box) : by(l.id)?.v[l.v]); } catch { cart = []; }
  const unit = l => l.box ? SIZES[l.box.size] : by(l.id).v[l.v][1];
  const count = () => { const n = cart.reduce((a, l) => a + l.n, 0); $('.bag b').textContent = n || ''; $('.bag').setAttribute('aria-label', `Bag, ${n} item${n === 1 ? '' : 's'}`); };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} count(); };

  /* frame */
  const cur = k => page === k ? ' aria-current="page"' : '', cat = (href, img, t) => `<a class="cat" href="${href}"><img src="${I + img}" alt="" width="400" height="300" loading="lazy"><span>${t}</span></a>`;
  const li = (o, k) => Object.entries(o).map(([a, b]) => `<li><a href="shop.html?${k}=${a}">${Array.isArray(b) ? b[0] : b}</a></li>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#main">Skip to content</a><div class="concept" role="note">Design concept. This isn’t Cocoa Mountain’s shop and no orders are taken.</div>
  <div class="usp pad"><span>UK delivery included in every price</span><span>Orders: ${TEL}</span><span>Gift card and wrapping included</span></div>
  <header class="top pad"><button class="burger" aria-label="Menu" aria-expanded="false">${svg('menu')}</button><a class="logo" href="index.html"><img src="${I}logo.png" width="900" height="144" alt="Cocoa Mountain, home"></a>
  <nav aria-label="Main"><button aria-expanded="false" aria-controls="mega">Shop</button><div class="mega pad" id="mega" hidden><div><h3>By type</h3><ul><li><a href="shop.html">Everything</a></li>${li(TYPES, 'type')}</ul></div><div><h3>Good to know</h3><ul>${li(DIET, 'diet')}${li(PRICES, 'price')}</ul></div><div class="two">${cat('build.html', 'th1s.jpg', 'Build your box')}${cat('product.html?id=hotchoc', 'hc_second.jpg', 'Hot chocolate')}</div></div>
  <a href="build.html"${cur('build')}>Build your box</a><a href="index.html#us">About us</a><a href="#visit">Visit</a></nav><a class="bag" href="bag.html">${svg('bag')}<b class="num"></b></a></header>`);
  document.body.insertAdjacentHTML('beforeend', `<section class="shops" id="visit"><article><img src="${I}balnakeil.jpg" width="600" height="314" alt="The Balnakeil chocolate bar" loading="lazy"><div><h2>Visit Balnakeil</h2><p>Craft Village, Durness IV27 4PT<br>Winter hours: daily, 10am to 4pm</p></div></article><article><img src="${I}dornoch.jpg" width="850" height="331" alt="The Dornoch shop lit up at dusk" loading="lazy"><div><h2>Visit Dornoch</h2><p>Castle Street, Dornoch IV25 3SN<br>Winter hours: Wednesday to Friday, 10am to 4pm. Saturday and Sunday, 9am to 5pm</p></div></article></section>
  <footer class="foot"><div class="g pad"><div><img class="logo" src="${I}logo.png" width="900" height="144" alt="Cocoa Mountain"><p>Chocolates made by hand in the Scottish Highlands.</p></div><div><h3>Shop</h3><ul>${li(TYPES, 'type')}</ul></div><div><h3>Cocoa Mountain</h3><ul><li><a href="build.html">Build your box</a></li><li><a href="index.html#us">About us</a></li><li><a href="#visit">Visit</a></li></ul></div><div><h3>Contact</h3><p>${TEL}<br><a href="mailto:info@cocoamountain.co.uk" style="overflow-wrap:anywhere">info@cocoamountain.co.uk</a></p></div></div><div class="end pad"><span>© 2026 Cocoa Mountain Ltd</span><span>Design concept, not the live shop</span></div></footer>
  <dialog class="side" id="bagd" aria-labelledby="bh"><div class="in"><div class="hd"><div><h2 id="bh">Your bag</h2><button class="round" data-close aria-label="Close bag">${svg('x')}</button></div></div><div class="body" data-lines></div><div class="ft" data-sum></div></div></dialog><div class="vh" aria-live="polite" id="live"></div>`);
  count();
  const bagd = $('#bagd'), say = t => { $('#live').textContent = t; }, mega = $('#mega'), shopBtn = $('nav>button');
  const setMega = o => { mega.hidden = !o; shopBtn.setAttribute('aria-expanded', o); }, setMenu = o => { document.body.classList.toggle('menu', o); $('.burger').setAttribute('aria-expanded', o); $('.burger').innerHTML = svg(o ? 'x' : 'menu'); if (!o) setMega(false); };
  shopBtn.onclick = () => setMega(mega.hidden); $('.burger').onclick = () => setMenu(!document.body.classList.contains('menu'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('dialog[open]')) { const o = !mega.hidden; setMenu(false); if (o && shopBtn.offsetParent) shopBtn.focus(); } });
  document.addEventListener('click', e => { if (e.target.closest('nav a')) setMenu(false); else if (!e.target.closest('header')) setMega(false); });

  const exi = p => `<div class="exi">${pic(p, 64)}<span>${esc(p.name)}<br><b class="num">${gbp(p.v[0][1])}</b></span><button data-add="${p.id}" aria-label="Add ${esc(p.name)} to bag">Add</button></div>`;
  const inside = b => `<dl class="opts">${tally(b.c).map(([c, n]) => `<dt>${esc(CH[c][0])}</dt><dd>${n}</dd>`).join('')}</dl>`;
  function drawBag() {
    const lines = (undo ? '<div class="undo"><span>Removed</span><button class="txt" data-undo>Undo</button></div>' : '') + (cart.length ? cart.map((l, i) => { const p = l.box ? null : by(l.id), nm = p ? p.name : 'Your own box', msg = p ? l.msg : l.box.msg;
      return `<div class="li">${p ? pic(p, 88, '') : `<div class="mini">${tray(l.box.c)}</div>`}${p ? `<a class="nm" href="${url(p)}">${esc(nm)}</a>` : `<span class="nm">${nm}</span>`}<b class="num">${gbp(unit(l) * l.n)}</b><div class="v">${p ? esc(p.v[l.v][0]) : `${l.box.size} chocolates<details class="sel"><summary>What’s inside</summary>${inside(l.box)}</details>`}${msg ? `<div style="overflow-wrap:anywhere">Card: “${esc(msg)}”</div>` : ''}</div><div class="q"><div class="qty"><button data-c="-1" data-i="${i}" aria-label="One fewer ${esc(nm)}"${l.n < 2 ? ' disabled' : ''}>−</button><output class="num">${l.n}</output><button data-c="1" data-i="${i}" aria-label="One more ${esc(nm)}"${l.n >= MAX ? ' disabled' : ''}>+</button></div><button class="txt" data-rm="${i}" aria-label="Remove ${esc(nm)}">Remove</button></div></div>`; }).join('') : '<p style="padding-top:16px">Your bag is empty.</p><a class="btn" href="shop.html">Shop all chocolate</a>');
    const t = cart.reduce((a, l) => a + unit(l) * l.n, 0), more = ['four', 'dropsmix'].map(by).filter(p => !cart.some(l => l.id === p.id));
    const sum = cart.length ? `${more.length ? `<b>Add something small</b><div class="ex">${more.map(exi).join('')}</div>` : ''}<div class="tot"><span>Total</span><span class="num">${gbp(t)}</span></div><button class="btn buy full num" data-pay>Checkout - ${gbp(t)}</button><p role="status">UK delivery, gift card and wrapping are included.</p>` : '';
    $$('[data-lines]').forEach(e => { e.innerHTML = lines; }); $$('[data-sum]').forEach(e => { e.innerHTML = sum; e.hidden = !sum; });
  }
  const openBag = () => { drawBag(); if (page !== 'bag' && !bagd.open) bagd.showModal(); };
  const put = line => { const k = l => JSON.stringify(l.box || [l.id, l.v, l.msg || '']), f = cart.find(l => k(l) === k(line)); if (f) f.n = Math.min(MAX, f.n + line.n); else cart.push(line); undo = null; save(); say('Added to your bag'); openBag(); };
  document.addEventListener('click', e => {
    const t = e.target, g = s => t.closest(s), root = g('.in,.bagpage') || document;
    if (g('.bag') && page !== 'bag' && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); undo = null; openBag(); }
    if (g('[data-close]')) g('dialog').close(); if (t.matches('dialog') && e.clientX < t.getBoundingClientRect().left) t.close();
    if (g('[data-add]')) { const b = g('[data-add]'), m = b.dataset.main; put({ id: b.dataset.add, v: m ? +$('[name=v]:checked').value : 0, msg: m ? ($('#msg')?.value || '').trim() : '', n: m ? +$('#q').value : 1 }); }
    if (g('[data-c]')) { const b = g('[data-c]'), { c, i } = b.dataset; cart[i].n = Math.max(1, Math.min(MAX, cart[i].n + +c)); undo = null; save(); drawBag(); const n = $(`[data-c="${c}"][data-i="${i}"]`, root); (n.disabled ? $(`[data-c="${-c}"][data-i="${i}"]`, root) : n).focus(); }
    if (g('[data-rm]')) { undo = JSON.stringify(cart); cart.splice(g('[data-rm]').dataset.rm, 1); save(); drawBag(); say('Removed'); $('[data-undo]', root).focus(); }
    if (g('[data-undo]')) { cart = JSON.parse(undo); undo = null; save(); drawBag(); $('[data-rm]', root).focus(); }
    if (g('[data-pay]')) g('[data-pay]').nextElementSibling.textContent = 'This is a design preview, so no order has been placed.';
    if (g('[data-q]')) $('#q').value = Math.max(1, Math.min(MAX, +$('#q').value + +g('[data-q]').dataset.q));
    if (g('[data-go]')) { const r = $('#' + g('[data-go]').dataset.rail); r.scrollBy({ left: g('[data-go]').dataset.go * r.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
  });
  if (page === 'bag') drawBag();

  const card = p => `<article class="card"><div class="im"><a class="ph" href="${url(p)}" tabindex="-1" aria-hidden="true">${pic(p)}</a>${p.tags.includes('vegan') ? '<span class="st">Vegan</span>' : ''}${p.v.length < 2 ? `<button class="round" data-add="${p.id}" aria-label="Add ${esc(p.name)} to bag">${svg('bag')}</button>` : ''}</div><h3><a href="${url(p)}">${esc(p.name)}</a></h3><div class="meta"><span>${p.v.length > 1 ? `${p.v.length} ${p.id === 'four' ? 'colours' : 'sizes'}` : esc(p.v[0][0])}</span></div><div class="price num">${cost(p)}</div></article>`;
  $$('[data-arrows]').forEach(e => { const id = e.dataset.arrows; e.outerHTML = `<div class="arrows"><button class="round" data-go="-1" data-rail="${id}" aria-label="Scroll back">${svg('l')}</button><button class="round" data-go="1" data-rail="${id}" aria-label="Scroll on">${svg('r')}</button></div>`; });
  $$('[data-tray]').forEach(e => { e.innerHTML = trays(SAMPLE); });

  if (page === 'home') {
    $('#fest').innerHTML = [['signature', 'Our most popular gift'], ['whisky', 'Scotland in a box'], ['caramels', 'Scottish double cream'], ['noalcohol', 'For everyone'], ['mints', 'For after dinner'], ['champagne', 'Time to celebrate']].map(([id, s]) => { const p = by(id); return `<a class="pick" href="${url(p)}">${pic(p)}<span><small>${s}</small><b>${esc(p.name)}</b><i class="num">${cost(p)}</i></span></a>`; }).join('');
    $('.cats').innerHTML = [['shop.html?type=collections', 'dsig.jpg', 'Chocolate boxes'], ['shop.html?type=truffles', 'fc.jpg', 'Truffles'], ['shop.html?type=shards', 'mta.jpg', 'Shards and honeycomb'], ['shop.html?type=hot', 'mix.jpg', 'Hot chocolate and drops'], ['shop.html?diet=vegan', 'ginger-close-up.jpg', 'Vegan'], ['shop.html?diet=noalc', 'sbcjpeg.jpg', 'No alcohol'], ['shop.html?price=low', 'cream4.jpg', 'Under £25'], ['shop.html?type=vouchers', 'mont.jpg', 'Gift vouchers']].map(a => cat(...a)).join('');
    const T = ['truffles', 'shards', 'hot'], tab = k => { $('#tabs').innerHTML = T.map(t => `<button class="tab" aria-pressed="${t === k}" data-t="${t}">${TYPES[t]}</button>`).join(''); $('#prod').innerHTML = P.filter(p => p.type === k).map(card).join(''); $('#prod').scrollLeft = 0; $('#all').href = 'shop.html?type=' + k; };
    tab('truffles'); $('#tabs').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { tab(b.dataset.t); $(`[data-t="${b.dataset.t}"]`).focus(); } };
  }

  if (page === 'shop') {
    const type = (qs.get('type') || '').split(',').filter(t => TYPES[t]), diet = (qs.get('diet') || '').split(',').filter(t => DIET[t]), price = PRICES[qs.get('price')] ? qs.get('price') : '', sort = ['low', 'high'].includes(qs.get('sort')) ? qs.get('sort') : '';
    const go = (t, d, p, s) => { const q = new URLSearchParams(); if (t.length) q.set('type', t.join()); if (d.length) q.set('diet', d.join()); if (p) q.set('price', p); if (s) q.set('sort', s); location.href = 'shop.html' + (q.size ? '?' + q : ''); };
    const one = type.length === 1 ? type[0] : '', H = { collections: ['Boxes of 4, 9, 20 or 40, packed with a gift card.', 'dc.jpg'], truffles: ['Champagne, toffee, French, and the one with the chilli.', 'to20600.jpg'], shards: ['Big broken slabs, 300g a bag, and double-coated honeycomb.', 'cc-001.jpg'], hot: ['The hot chocolate from our café, and giant drops to nibble.', 'hc_second.jpg'], vouchers: ['For a hot chocolate with us, or whatever they like.', 'mont.jpg'] }[one] || ['Boxes, truffles, shards and hot chocolate. UK delivery is included.', 'first.jpg'];
    $('h1').textContent = one ? TYPES[one] : !type.length && diet.length === 1 ? DIET[diet[0]] : !type.length && !diet.length && price ? PRICES[price][0] : 'All our chocolate';
    $('#intro').textContent = diet.includes('vegan') ? 'Made without milk, but we use milk and nuts in our other chocolates. If you have an allergy, call us on 01971 511233.' : H[0]; $('.hero img').src = I + H[1];
    const l = P.filter(p => (!type.length || type.includes(p.type)) && diet.every(d => p.tags.includes(d)) && (!price || p.v[0][1] >= PRICES[price][1] && p.v[0][1] < PRICES[price][2])); if (sort) l.sort((a, b) => (sort === 'low' ? 1 : -1) * (a.v[0][1] - b.v[0][1]));
    $('.shelf').innerHTML = l.length ? l.map(card).join('') : '<p>Nothing matches those filters. <a href="shop.html">Show everything</a></p>'; $('#n').textContent = `${l.length} product${l.length === 1 ? '' : 's'}`;
    $('#sort').value = sort; $('#sort').onchange = e => go(type, diet, price, e.target.value);
    const ck = (o, n, on) => Object.entries(o).map(([k, v]) => `<label><input type="checkbox" name="${n}" value="${k}"${on.includes(k) ? ' checked' : ''}>${v}</label>`).join('');
    document.body.insertAdjacentHTML('beforeend', `<dialog class="side" id="filt" aria-labelledby="fh"><form class="in"><div class="hd"><div><h2 id="fh">Filter by</h2><button type="button" class="round" data-close aria-label="Close filters">${svg('x')}</button></div></div><div class="body"><fieldset><legend>Type</legend>${ck(TYPES, 't', type)}</fieldset><fieldset><legend>Good to know</legend>${ck(DIET, 'd', diet)}</fieldset><fieldset><legend>Price</legend><label><input type="radio" name="p" value=""${price ? '' : ' checked'}>Any price</label>${Object.entries(PRICES).map(([k, v]) => `<label><input type="radio" name="p" value="${k}"${price === k ? ' checked' : ''}>${v[0]}</label>`).join('')}</fieldset></div><div class="ft"><button class="btn full">Show products</button></div></form></dialog>`);
    $('#fopen').insertAdjacentHTML('afterbegin', svg('f')); $('#fopen').onclick = () => $('#filt').showModal(); $('#filt form').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); go(f.getAll('t'), f.getAll('d'), f.get('p'), sort); };
  }

  const ac = (a, b) => `<details class="ac"><summary>${a}</summary><p>${b}</p></details>`, allergy = `Have an allergy? Call us on ${TEL} before you order.`, ship = 'Standard UK mainland delivery is included, by Royal Mail Tracked 24. Want it to arrive on a certain day? Tell us when you order.';
  const field = (id, v = '') => `<label class="field"><textarea id="${id}" maxlength="${LEN}" aria-label="Gift card message" placeholder="Add a message (optional)">${esc(v)}</textarea><span class="num cnt">${v.length}/${LEN}</span></label>`;
  if (page === 'product') {
    const p = by(qs.get('id')) || by('signature'), gift = ['collections', 'truffles', 'vouchers'].includes(p.type); document.title = `Design concept: ${p.name} | Cocoa Mountain`;
    const ex = ['four', 'dropsmix', 'hotchoc'].map(by).filter(x => x !== p).slice(0, 2);
    $('.pdp').innerHTML = `<div><img class="main" src="${I + p.imgs[0]}" alt="${esc(p.name)}" width="600" height="600" fetchpriority="high">${p.imgs.length > 1 ? `<div class="th">${p.imgs.map((f, i) => `<button aria-pressed="${!i}" aria-label="Show photo ${i + 1}" data-f="${f}"><img src="${I + f}" alt="" width="76" height="76"></button>`).join('')}</div>` : ''}</div><div class="info"><nav class="crumb" aria-label="Breadcrumb"><a href="shop.html">Shop</a> / <a href="shop.html?type=${p.type}">${TYPES[p.type]}</a></nav><h1>${esc(p.name)}</h1><div class="price num"></div><p>${esc(p.desc)}</p><div class="vars" role="radiogroup" aria-label="Choose"${p.v.length < 2 ? ' hidden' : ''}>${p.v.map((v, i) => `<label><input type="radio" name="v" value="${i}"${i ? '' : ' checked'}><span>${esc(v[0])}<small class="num">${gbp(v[1])}</small></span></label>`).join('')}</div>${gift ? `<div><span class="lab">Gift card message</span>${field('msg')}</div>` : ''}<div class="buyrow"><div class="qty"><button data-q="-1" aria-label="One fewer">−</button><output id="q" class="num">1</output><button data-q="1" aria-label="One more">+</button></div><button class="btn buy num" data-add="${p.id}" data-main="1"></button></div><p>${p.type === 'vouchers' ? 'Postage is included.' : 'UK delivery is included.'}${p.type === 'collections' ? ' Rather choose each chocolate yourself? <a href="build.html"><b>Build your box</b></a>' : ''}</p><b>Goes well with</b><div class="ex">${ex.map(exi).join('')}</div><div>${p.al ? ac('Allergens', esc(p.al) + ' ' + allergy) : ''}${ac('Delivery', ship)}${['collections', 'truffles'].includes(p.type) ? ac('Keeping them fresh', 'Keep them cool and dry, at 16°C or below. Eat them at room temperature.') : ''}</div></div>`;
    const pr = () => { const t = p.v[+$('[name=v]:checked').value][1]; $('.info .price').textContent = gbp(t); $('[data-main]').textContent = `Add to bag - ${gbp(t * +$('#q').value)}`; }; pr();
    $('.vars').onchange = pr; $('.info').addEventListener('input', e => { if (e.target.id === 'msg') $('.cnt').textContent = `${e.target.value.length}/${LEN}`; }); document.addEventListener('click', e => { if (e.target.closest('[data-q]')) pr(); });
    $('.pdp').addEventListener('click', e => { const t = e.target.closest('[data-f]'); if (t) { $('.main').src = I + t.dataset.f; $$('.th button').forEach(b => b.setAttribute('aria-pressed', b === t)); } });
    const same = P.filter(x => x.type === p.type && x !== p); $('#more').innerHTML = [...same, ...P.filter(x => x.type === 'truffles' && x !== p && !same.includes(x))].slice(0, 8).map(card).join('');
  }

  if (page === 'build') {
    const S = ['Choose your box', 'Fill your box', 'Write the gift card'], KIND = { '': 'All', milk: 'Milk', dark: 'Dark', white: 'White' };
    let at = 0, size = 0, c = [], msg = '', kind = '', done = false;
    document.body.insertAdjacentHTML('beforeend', `<dialog class="side" id="build" aria-labelledby="gh"><div class="in"><div class="hd"><div><h2 id="gh">Build your box</h2><button class="round" data-close aria-label="Close">${svg('x')}</button></div><span id="st"></span><div class="dots" aria-hidden="true"></div><div id="tr"></div></div><div class="body"></div><div class="ft"><p class="hint" role="status"></p><div class="nav"><button class="btn line" id="back">Back</button><button class="btn buy num" id="next"></button></div></div></div></dialog>`);
    const d = $('#build'), B = $('.body', d), left = () => size - c.length;
    const foot = () => { const ok = at === 0 ? size : at === 1 ? !left() : true; $('#next').setAttribute('aria-disabled', !ok); $('#next').textContent = (at === 2 ? 'Done' : 'Next') + (size ? ' - ' + gbp(SIZES[size]) : ''); $('#back').hidden = !at; $('.hint').textContent = at === 1 ? (left() ? `${left()} more to choose` : 'Your box is full') : ''; };
    const mini = (fresh = 99) => { $('#tr').innerHTML = at === 1 ? tray(c, 0, { edit: 1, fresh }) + (size > 20 ? tray(c, 20, { edit: 1, fresh }) : '') : ''; };
    const marks = () => $$('.ch', B).forEach(e => { const i = +e.dataset.k, n = c.filter(x => x === i).length; e.classList.toggle('on', n > 0); $('.n', e).hidden = $('.less', e).hidden = !n; $('.n', e).textContent = n; });
    const list = () => { $('#cl').innerHTML = CH.map(([n, k, s], i) => kind && k !== kind ? '' : `<div class="ch" data-k="${i}"><button class="add" data-in="${i}" aria-label="Add ${esc(n)}">${choc(i)}${esc(n)}${s ? `<small>${esc(s)}</small>` : ''}</button><span class="n num" hidden></span><button class="less" data-less="${i}" aria-label="Take out one ${esc(n)}" hidden><i>−</i></button></div>`).join(''); marks(); };
    const sync = fresh => { mini(fresh); marks(); foot(); paint(); };
    const note = () => { $('#nt').textContent = msg || 'Your message goes here'; $('#nt').style.color = msg ? '' : '#666'; };
    const draw = () => { $('#st').textContent = `Step ${at + 1} of 3`; $('.dots').innerHTML = S.map((_, i) => `<i class="${i < at ? 'was' : i === at ? 'now' : ''}"></i>`).join(''); mini();
      B.innerHTML = at === 0 ? `<h3 tabindex="-1">${S[0]}</h3><div class="tiles big">${Object.entries(SIZES).map(([n, p]) => `<button class="tile size" data-size="${n}" aria-pressed="${size === +n}"><span class="dots2" aria-hidden="true">${'<i></i>'.repeat(n)}</span><b>${n} chocolates</b><small class="num">${gbp(p)}</small></button>`).join('')}</div>`
        : at === 1 ? `<div class="ktools">${Object.entries(KIND).map(([k, v]) => `<button class="tab" data-kind="${k}" aria-pressed="${k === kind}">${v}</button>`).join('')}<button class="txt" data-fill>Fill the rest for me</button></div><h3 tabindex="-1">${S[1]}</h3><div class="tiles" id="cl"></div><p style="margin:16px 0 0">All may contain traces of nuts. The malt whiskies, whisky espresso and champagne truffle contain alcohol, and others may too. Call us on 01971 511233 to check.</p>`
          : `<h3 tabindex="-1">${S[2]}</h3>${field('bm', msg)}<div class="note" id="nt"></div>`;
      if (at === 1) list(); if (at === 2) note(); B.scrollTop = 0; foot(); $('h3', B).focus({ preventScroll: true }); };
    const out = i => { c.splice(i, 1); done = false; sync(); };
    d.addEventListener('click', e => { const g = s => e.target.closest(s);
      if (g('[data-size]')) { size = +g('[data-size]').dataset.size; if (c.length > size) c.length = size; done = false; $$('[data-size]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.size === size)); foot(); paint(); }
      if (g('[data-in]')) { if (!left()) { $('.hint').textContent = 'Your box is full. Take one out to swap it.'; return; } const i = +g('[data-in]').dataset.in; c.push(i); done = false; sync(c.length - 1); }
      if (g('[data-less]')) { const i = +g('[data-less]').dataset.less; out(c.lastIndexOf(i)); if (!c.includes(i)) $(`[data-in="${i}"]`).focus(); }
      if (g('[data-out]')) { const i = +g('[data-out]').dataset.out; out(i); ($(`[data-out="${Math.min(i, c.length - 1)}"]`) || $('[data-in]')).focus(); }
      if (g('[data-kind]')) { kind = g('[data-kind]').dataset.kind; $$('[data-kind]').forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === kind)); list(); }
      if (g('[data-fill]') && left()) { const at0 = c.length, pool = CH.map((x, i) => i).filter(i => !kind || CH[i][1] === kind); while (left()) { const n = i => c.filter(x => x === i).length, m = Math.min(...pool.map(n)), o = pool.filter(i => n(i) === m); c.push(o[Math.floor(Math.random() * o.length)]); } done = false; sync(at0); }
    });
    d.addEventListener('input', e => { if (e.target.id === 'bm') { msg = e.target.value; $('.cnt', d).textContent = `${msg.length}/${LEN}`; note(); } });
    $('#next').onclick = () => { if ($('#next').getAttribute('aria-disabled') === 'true') { $('.hint').textContent = at ? `Choose ${left()} more to carry on.` : 'Choose a box to carry on.'; return; } if (at < 2) { at++; draw(); } else { msg = msg.trim(); done = true; paint(); d.close(); } };
    $('#back').onclick = () => { at--; draw(); };
    const start = () => { at = size ? 1 : 0; d.showModal(); draw(); }, main = $('#main-btn');
    const paint = () => { const any = c.length; $('#stage').innerHTML = trays(any ? c : SAMPLE, any ? size : 20); $('#cap').textContent = any ? `Your box: ${c.length} of ${size} chocolates` : 'An example box of 20.'; $('.info .price').textContent = size ? gbp(SIZES[size]) : 'From ' + gbp(SIZES[20]); main.textContent = done ? `Add to bag - ${gbp(SIZES[size])}` : any ? 'Carry on with your box' : 'Start your box';
      const pl = $('.pills'); pl.hidden = !done; pl.innerHTML = done ? `<span>${size} chocolates</span><span>${tally(c).length} flavour${tally(c).length === 1 ? '' : 's'}</span><span>${msg ? 'Card written' : 'Blank gift card'}</span><button id="edit">Edit</button>` : ''; if (done) $('#edit').onclick = start; };
    d.addEventListener('close', paint); main.onclick = () => { if (!done) return start(); put({ box: { size, c: [...c], msg }, n: 1 }); c = []; size = 0; msg = ''; kind = ''; done = false; paint(); };
    $('#acs').innerHTML = ac('Allergens', 'The range contains milk, soya, almonds, hazelnuts, peanuts and pecans, and every chocolate may contain traces of nuts. ' + allergy) + ac('Delivery', ship) + ac('Keeping them fresh', 'Made with fresh cream, so eat them within 21 days. Keep them cool and dry, at 16°C or below.'); paint();
  }
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
})();
