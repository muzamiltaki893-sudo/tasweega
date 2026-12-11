'use strict';
/* Tasweega – static marketing storefront. Data lives in /data/*.json, orders go to WhatsApp. */
const $ = s => document.querySelector(s);
const P = {menu:'M3 6h18M3 12h18M3 18h18',bell:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0',search:'M21 21l-4.3-4.3M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16',heart:'M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.500 3c-1.800 0-3 .5-4.500 2-1.500-1.500-2.700-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7Z',cart:'M3 3h2l2.700 12.400a2 2 0 0 0 2 1.600h9.700a2 2 0 0 0 2-1.600L23 7H6M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2M20 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2',home:'M3 10.500 12 3l9 7.500V21H3zM9 21v-6h6v6',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',user:'M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',x:'M18 6 6 18M6 6l12 12',plus:'M12 5v14M5 12h14',minus:'M5 12h14',sun:'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400',moon:'M21 12.800A9 9 0 1 1 11.200 3a7 7 0 0 0 9.800 9.800z',globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18',phone:'M22 16.900v3a2 2 0 0 1-2.200 2 19.800 19.800 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1 1 .4 1.900.7 2.800a2 2 0 0 1-.5 2.100L8.100 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.3 1.800.6 2.800.7a2 2 0 0 1 1.700 2z',chat:'M21 11.500a8.400 8.400 0 0 1-12.400 7.400L3 21l1.900-5.400A8.400 8.400 0 1 1 21 11.500z',headset:'M3 14v-2a9 9 0 0 1 18 0v2M21 14v3a3 3 0 0 1-3 3h-2v-7h5zM3 14h5v7H6a3 3 0 0 1-3-3z',shirt:'M8 3 3 6l2 4 2-1v12h10V9l2 1 2-4-5-3a4 4 0 0 1-8 0z',bag:'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0',device:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM12 18h.01',zap:'M13 2 3 14h9l-1 8 10-12h-9z',check:'M20 6 9 17l-5-5'};
const ic = (n, c='') => `<svg class="${c}" viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`;
const T = {
  ar:{orderSvc:'اطلب الخدمة',svcOrder:'طلب خدمة',from:'ابتداءً من',profile:'ملفي الشخصي',contact:'طريقة التواصل المفضلة',cWa:'واتساب',cCall:'اتصال هاتفي',cSms:'رسالة نصية',saved:'تم حفظ بياناتك',favItems:'منتجاتي المفضلة',saveP:'حفظ البيانات',profHint:'حسابك محلي: بياناتك تُحفظ على جهازك فقط وتُضاف تلقائيًا إلى كل طلب أو استفسار.',forYou:'مرتبة حسب اهتماماتك',duration:'مدة التنفيذ',features:'ما تحصل عليه',clearData:'مسح بياناتي',svcNote:'اكتب تفاصيل الخدمة التي تريدها',cityOpt:'المدينة (اختياري)',search:'ابحث عن منتج، شركة أو خدمة...',add:'أضف للسلة',home:'الرئيسية',cats:'الأقسام',favs:'المفضلة',cart:'سلة التسوق',me:'حسابي',notifs:'التنبيهات',noNotifs:'لا توجد تنبيهات',products:'المنتجات',none:'لا توجد منتجات مطابقة',emptyCart:'سلتك فارغة',emptyFav:'لا توجد منتجات في المفضلة',orderNow:'اطلب هذا المنتج الآن',color:'اللون',size:'المقاس / الخيار',cities:'مدن التوصيل',store:'المتجر',qty:'الكمية',total:'الإجمالي',checkout:'إتمام الطلب عبر واتساب',name:'الاسم الكامل',tel:'رقم الهاتف',city:'المدينة',addr:'العنوان بالتفصيل',notes:'ملاحظات (اختياري)',send:'إرسال الطلب عبر واتساب',lang:'اللغة',theme:'الوضع الداكن / الفاتح',wa:'تواصل عبر واتساب',support:'اتصال بالدعم الفني',about:'منصة تسويقية تعرض منتجات المتاجر السودانية وتستقبل الطلبات عبر واتساب.',added:'تمت الإضافة للسلة',need:'يرجى تعبئة الاسم والهاتف والمدينة',pickC:'اختر المدينة',settings:'الإعدادات',clear:'تفريغ السلة',order:'طلب جديد',item:'المنتج',price:'السعر',phone:'الهاتف',address:'العنوان',note:'ملاحظات',cust:'بيانات العميل',desc:'الوصف'},
  en:{orderSvc:'Request service',svcOrder:'Service request',from:'From',profile:'My profile',contact:'Preferred contact',cWa:'WhatsApp',cCall:'Phone call',cSms:'SMS',saved:'Your details are saved',favItems:'My favorite products',saveP:'Save details',profHint:'Local account: your details stay on this device and are added to every order or inquiry.',forYou:'Sorted by your interests',duration:'Duration',features:'What you get',clearData:'Clear my data',svcNote:'Describe the service you need',cityOpt:'City (optional)',search:'Search products, stores or services...',add:'Add to cart',home:'Home',cats:'Categories',favs:'Favorites',cart:'Cart',me:'Account',notifs:'Notifications',noNotifs:'No notifications',products:'Products',none:'No matching products',emptyCart:'Your cart is empty',emptyFav:'No favorites yet',orderNow:'Order this product now',color:'Color',size:'Size / option',cities:'Delivery cities',store:'Store',qty:'Quantity',total:'Total',checkout:'Checkout via WhatsApp',name:'Full name',tel:'Phone number',city:'City',addr:'Detailed address',notes:'Notes (optional)',send:'Send order on WhatsApp',lang:'Language',theme:'Dark / Light mode',wa:'Chat on WhatsApp',support:'Call support',about:'A marketing platform showcasing Sudanese stores and taking orders on WhatsApp.',added:'Added to cart',need:'Please fill name, phone and city',pickC:'Select city',settings:'Settings',clear:'Clear cart',order:'New order',item:'Item',price:'Price',phone:'Phone',address:'Address',note:'Notes',cust:'Customer',desc:'Description'}
};
const ls = {get:(k,d)=>{try{return JSON.parse(localStorage.getItem('tw_'+k))??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem('tw_'+k,JSON.stringify(v))}catch{}}};
const S = {lang:'ar',theme:ls.get('theme',matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'),view:'home',cat:'all',q:'',cart:ls.get('cart',[]),fav:ls.get('fav',[]),seen:ls.get('seen',[]),sel:{},prof:ls.get('prof',{})};
let CFG, CATS, PRODS, NOTIFS, timer, slide = 0;
const t = k => T[S.lang][k] || k;
const L = o => o ? (typeof o === 'string' ? o : (o[S.lang] || o.ar || '')) : '';
const money = n => Number(n).toLocaleString('en-US') + ' ' + L(CFG.currency);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const prod = id => PRODS.find(p => p.id === id);

async function init() {
  try {
    const j = u => fetch(u).then(r => { if (!r.ok) throw u; return r.json(); });
    [CFG, CATS, PRODS, NOTIFS] = await Promise.all([j('data/config.json'), j('data/categories.json'), j('data/products.json'), j('data/notifications.json')]);
  } catch (e) { $('#main').innerHTML = `<p class="empty">تعذر تحميل البيانات. شغّل الموقع عبر GitHub Pages أو خادم محلي.<br>Could not load data. Use GitHub Pages or a local server.</p>`; return; }
  if (!CATS.some(c => c.id === 'all')) CATS.push({id:'all', icon:'grid', name:{ar:'جميع الأقسام', en:'All categories'}});
  PRODS.forEach(index);
  S.lang = ls.get('lang', CFG.defaultLang || 'ar');
  shell(); render();
}
function shell() {
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dataset.theme = S.theme;
  $('#b-menu').innerHTML = ic('menu');
  const unread = NOTIFS.filter(n => !S.seen.includes(n.id)).length;
  $('#b-bell').innerHTML = ic('bell') + `<span class="badge" data-n="${unread}">${unread || ''}</span>`;
  $('#drawer').innerHTML = menuHTML();
  $('#nav').innerHTML = [['home','home','home'],['cart','cart','cart'],['favs','heart','fav'],['cats','grid','cats'],['me','user','me']].map(([k,i,v]) => {
    const n = v==='cart' ? S.cart.reduce((a,c)=>a+c.qty,0) : v==='fav' ? S.fav.length : 0;
    return `<button data-act="go" data-v="${v}" class="${S.view===v?'on':''}">${ic(i)}<span>${t(k)}</span>${n?`<span class="badge">${n}</span>`:''}</button>`;
  }).join('');
}
function render() {
  shell();
  const m = $('#main'), v = S.view;
  if (v === 'home') {
    m.innerHTML = `<label class="search">${ic('search')}<input id="q" type="search" placeholder="${t('search')}" value="${esc(S.q)}"></label>
    <div class="slider" id="sl">${slidesHTML()}</div>
    <div class="cats">${catsHTML()}</div><h4 class="sec"><span>${S.cat==='all'?t('products'):L(CATS.find(c=>c.id===S.cat)?.name)}</span><small id="cnt"></small></h4><div class="grid" id="grid"></div>`;
    grid(); startSlider();
    $('#q').oninput = e => { S.q = e.target.value; grid(); };
  } else if (v === 'cats') {
    m.innerHTML = `<h4 class="sec">${t('cats')}</h4><div class="cgrid">${CATS.map(c=>`<button class="cat" data-act="cat" data-c="${c.id}"><span class="ci">${ic(c.icon)}</span>${L(c.name)}</button>`).join('')}</div>`;
  } else if (v === 'fav') {
    const l = S.fav.map(prod).filter(Boolean);
    m.innerHTML = `<h4 class="sec">${t('favs')}</h4>` + (l.length ? `<div class="grid">${l.map(card).join('')}</div>` : `<p class="empty">${t('emptyFav')}</p>`);
  } else if (v === 'cart') {
    m.innerHTML = cartHTML();
  } else {
    m.innerHTML = profileHTML();
  }
  if (v !== 'home') clearInterval(timer);
}
const catsHTML = () => CATS.map(c => `<button class="cat ${S.cat===c.id?'on':''}" data-act="cat" data-c="${c.id}"><span class="ci">${ic(c.icon)}</span>${L(c.name)}</button>`).join('');
function grid() {
  const toks = norm(S.q).split(' ').filter(Boolean); let l, boost = false;
  const base = PRODS.filter(p => S.cat === 'all' || p.category === S.cat);
  if (toks.length) l = PRODS.filter(p => S.cat === 'all' || p.category === S.cat).map(p => [p, score(p, toks)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  else { const f = affinity(); l = base.map((p, i) => [p, f(p), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map(x => x[0]); boost = S.fav.length + S.cart.length > 0; }
  $('#grid').innerHTML = l.length ? l.map(card).join('') : `<p class="empty" style="grid-column:1/-1">${t('none')}</p>`;
  $('#cnt').textContent = l.length + (boost ? ' • ' + t('forYou') : '');
}
const card = p => { const svc = isSvc(p); return `<article class="card" data-act="open" data-id="${p.id}"><div class="pic"><img src="${esc(p.images[0])}" alt="${esc(L(p.name))}" loading="lazy">${p.discount ? `<span class="disc">-${p.discount}%</span>` : ''}</div><h5>${esc(L(p.name))}</h5><div class="pr">${priceHTML(p)}</div><div class="row"><button class="hb ${S.fav.includes(p.id) ? 'on' : ''}" data-act="fav" data-id="${p.id}" aria-label="fav">${ic('heart')}</button><button class="btn" data-act="${svc ? 'open' : 'quick'}" data-id="${p.id}">${svc ? ic('chat') + t('orderSvc') : ic('cart') + t('add')}</button></div></article>`; };

function startSlider() {
  clearInterval(timer); slide = 0;
  timer = setInterval(() => { const s = document.querySelectorAll('.slide'), d = document.querySelectorAll('.dots i'); if (!s.length) return clearInterval(timer);
    s[slide].classList.remove('on'); d[slide].classList.remove('on'); slide = (slide+1) % s.length; s[slide].classList.add('on'); d[slide].classList.add('on'); }, 4500);
}
function menuHTML(page) {
  const wa = CFG.whatsapp;
  return `${page ? '' : `<img src="assets/logo.png" alt="" style="height:60px;margin-bottom:10px;background:#fff;border-radius:10px">`}
  ${page ? '' : `<button data-act="go" data-v="me">${ic('user')}${t('profile')}</button>`}
  <button data-act="lang">${ic('globe')}${t('lang')}: ${S.lang==='ar'?'English':'العربية'}</button>
  <button data-act="theme">${ic(S.theme==='dark'?'sun':'moon')}${t('theme')}</button>
  <button data-act="wa">${ic('chat')}${t('wa')}</button>
  <a href="tel:+${wa}" style="text-decoration:none;color:inherit"><button type="button">${ic('phone')}${t('support')} (+${wa})</button></a>
  <p class="muted">${t('about')}</p>`;
}
function cartHTML() {
  if (!S.cart.length) return `<h4 class="sec">${t('cart')}</h4><p class="empty">${t('emptyCart')}</p>`;
  const tot = S.cart.reduce((a,c) => a + prod(c.id).price * c.qty, 0);
  return `<h4 class="sec"><span>${t('cart')}</span><button data-act="clear" class="muted">${t('clear')}</button></h4>` + S.cart.map((c,i) => { const p = prod(c.id);
    return `<div class="ci2"><img src="${esc(p.images[0])}" alt=""><div><b>${esc(L(p.name))}</b><div class="muted">${[c.color && L(p.colors.find(x=>L(x.name)===c.color||x.name.ar===c.color)?.name)||c.color, c.size].filter(Boolean).join(' • ')}</div><div class="pr" style="text-align:start">${money(p.price*c.qty)}</div>
    <div class="row"><span class="qty"><button data-act="cq" data-i="${i}" data-d="1">${ic('plus')}</button><b>${c.qty}</b><button data-act="cq" data-i="${i}" data-d="-1">${ic('minus')}</button></span></div></div></div>`; }).join('')
    + `<div class="line"><b>${t('total')}</b><b class="pr">${money(tot)}</b></div><button class="btn wa full" data-act="checkout">${ic('chat')}${t('checkout')}</button>`;
}
/* ---------- sheets ---------- */
function sheet(html) { const s = $('#sheet'); s.innerHTML = `<div class="sh">${html}</div>`; s.hidden = false; document.body.style.overflow = 'hidden'; }
function closeAll() { $('#sheet').hidden = true; $('#overlay').hidden = true; $('#drawer').classList.remove('open'); document.body.style.overflow = ''; }
const isSvc = p => p.type === 'service' || !!CATS.find(c => c.id === p.category)?.service;
const CM = {wa:'cWa', call:'cCall', sms:'cSms'};
const norm = s => String(s ?? '').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
const both = o => o ? (typeof o === 'string' ? o : [o.ar, o.en].flat().join(' ')) : '';
function lev(a, b) { if (Math.abs(a.length - b.length) > 1) return 9; const m = []; for (let i = 0; i <= a.length; i++) { m[i] = [i]; } for (let j = 0; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i-1][j]+1, m[i][j-1]+1, m[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)); return m[a.length][b.length]; }
function index(p) { const c = CATS.find(x => x.id === p.category);
  p._i = {name:norm(both(p.name)), tags:norm(both(p.tags)), store:norm(both(p.store)), cat:norm(both(c?.name)), desc:norm(both(p.description) + ' ' + both(p.features))}; }
function score(p, toks) { let tot = 0;
  for (const t0 of toks) { const t = t0.replace(/^ال/, '') || t0; let best = 0;
    for (const [f, w] of [['name',6],['tags',4],['store',3],['cat',2],['desc',1]]) { const v = p._i[f]; if (v.includes(t)) best = Math.max(best, w + (v.split(' ').some(x => x.startsWith(t)) ? 1 : 0)); }
    if (!best && t.length >= 4) { const ws = (p._i.name + ' ' + p._i.tags).split(' '); if (ws.some(x => lev(x.replace(/^ال/, ''), t) <= 1)) best = 2; }
    if (!best) return 0; tot += best; }
  return tot; }
function affinity() { const w = {}, add = (k, n) => w[k] = (w[k] || 0) + n;
  [...S.fav, ...S.cart.map(c => c.id)].forEach(id => { const p = prod(id); if (p) { add('c:' + p.category, 2); add('s:' + (p.store?.ar || ''), 1); } });
  return p => (w['c:' + p.category] || 0) + (w['s:' + (p.store?.ar || '')] || 0) + (S.fav.includes(p.id) ? 3 : 0); }
const priceHTML = p => p.price != null ? `${money(p.price)}${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ''}` : p.priceFrom != null ? `${t('from')} ${money(p.priceFrom)}` : '';
function slides() { const b = CFG.banners.map(x => ({...x}));
  if (CFG.autoDiscountBanners) PRODS.filter(p => p.discount >= (CFG.autoDiscountMin || 20) && !isSvc(p)).sort((x, y) => y.discount - x.discount).slice(0, CFG.autoDiscountMax || 3)
    .forEach(p => b.push({auto:1, product:p.id, image:p.images[0], title:p.name, highlight:{ar:`خصم ${p.discount}%`, en:`${p.discount}% off`}, sub:p.store, button:{ar:'اطلب الآن', en:'Order now'}}));
  return b; }
function slidesHTML() { const b = slides();
  return b.map((x, i) => `<div class="slide ${i ? '' : 'on'}"><div class="bg" style="${x.image && !x.auto ? `background-image:url('${esc(x.image)}')` : ''}"></div><div class="ov"></div>${x.auto ? `<img class="pimg" src="${esc(x.image)}" alt="">` : ''}<div class="c ${x.auto ? 'side' : ''}"><h3>${esc(L(x.title))}</h3><h2>${esc(L(x.highlight))}</h2><p>${esc(L(x.sub))}</p><button data-act="banner" data-c="${esc(x.category || 'all')}" data-id="${esc(x.product || '')}">${esc(L(x.button))}</button></div></div>`).join('')
    + `<div class="fl"><i></i><i></i><i></i></div><div class="dots">${b.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>`; }
function profileHTML() { const p = S.prof, cm = p.contact || 'wa', fav = S.fav.map(prod).filter(Boolean), cl = [...new Set(PRODS.flatMap(x => x.cities?.[S.lang] || []))];
  return `<h4 class="sec">${t('profile')}</h4><p class="muted">${t('profHint')}</p><div class="form"><input data-f="name" placeholder="${t('name')}" value="${esc(p.name)}" autocomplete="name"><input data-f="tel" type="tel" placeholder="${t('tel')}" value="${esc(p.tel)}" autocomplete="tel"><input data-f="city" list="cl" placeholder="${t('city')}" value="${esc(p.city)}"><datalist id="cl">${cl.map(c => `<option value="${esc(c)}">`).join('')}</datalist><textarea data-f="addr" rows="2" placeholder="${t('addr')}">${esc(p.addr)}</textarea></div>
  <div class="lbl">${t('contact')}</div><div class="opts">${Object.keys(CM).map(k => `<button class="pill ${cm === k ? 'on' : ''}" data-act="contact" data-v="${k}">${t(CM[k])}</button>`).join('')}</div>
  <button class="btn full" style="margin-top:14px" data-act="saveprof">${ic('check')}${t('saveP')}</button>
  <div class="lbl">${t('favItems')} (${fav.length})</div>${fav.length ? `<div class="th">${fav.map(x => `<img src="${esc(x.images[0])}" data-act="open" data-id="${x.id}" alt="">`).join('')}</div>` : `<p class="muted">${t('emptyFav')}</p>`}
  <div class="menu" style="margin-top:14px">${menuHTML(true)}<button data-act="cleardata">${ic('x')}${t('clearData')}</button></div>`; }
function openProduct(id) {
  const p = prod(id); S.sel = {id, img:0, color:p.colors?.[0]?.name.ar || '', size:p.sizes?.[0] || '', qty:1, city:''};
  drawProduct();
}
function drawProduct() {
  const s = S.sel, p = prod(s.id), svc = isSvc(p), cities = p.cities?.[S.lang] || p.cities?.ar || [], feats = p.features?.[S.lang] || p.features?.ar || [];
  sheet(`<div class="hd"><h3>${esc(L(p.name))}</h3><button data-act="close" class="ib">${ic('x')}</button></div>
  <div class="gal"><div class="big"><img src="${esc(p.images[s.img])}" alt=""></div>${p.images.length > 1 ? `<div class="th">${p.images.map((u, i) => `<img src="${esc(u)}" class="${i === s.img ? 'on' : ''}" data-act="img" data-i="${i}" alt="">`).join('')}</div>` : ''}</div>
  <div class="pr" style="text-align:start;font-size:22px">${priceHTML(p).replace(/<s>/g, '<s style="display:inline;margin-inline-start:8px">')} ${p.discount ? `<span class="disc" style="position:static;margin-inline-start:6px">-${p.discount}%</span>` : ''}</div>
  <div class="muted">${t('store')}: <b>${esc(L(p.store))}</b></div>
  <div class="lbl">${t('desc')}</div><div class="muted">${esc(L(p.description))}</div>
  ${p.duration ? `<div class="lbl">${t('duration')}</div><div class="muted">${esc(L(p.duration))}</div>` : ''}
  ${feats.length ? `<div class="lbl">${t('features')}</div><div class="opts">${feats.map(f => `<span class="pill">${esc(f)}</span>`).join('')}</div>` : ''}
  ${!svc && p.colors?.length ? `<div class="lbl">${t('color')}: ${esc(L(p.colors.find(c => c.name.ar === s.color)?.name))}</div><div class="opts">${p.colors.map(c => `<button class="sw ${c.name.ar === s.color ? 'on' : ''}" style="background:${esc(c.hex)}" data-act="color" data-v="${esc(c.name.ar)}" aria-label="${esc(L(c.name))}"></button>`).join('')}</div>` : ''}
  ${!svc && p.sizes?.length ? `<div class="lbl">${t('size')}</div><div class="opts">${p.sizes.map(z => `<button class="pill ${z === s.size ? 'on' : ''}" data-act="size" data-v="${esc(z)}">${esc(z)}</button>`).join('')}</div>` : ''}
  ${!svc && cities.length ? `<div class="lbl">${t('cities')}</div><div class="opts">${cities.map(c => `<span class="pill">${esc(c)}</span>`).join('')}</div>` : ''}
  ${svc ? '' : `<div class="lbl">${t('qty')}</div><span class="qty"><button data-act="pq" data-d="1">${ic('plus')}</button><b>${s.qty}</b><button data-act="pq" data-d="-1">${ic('minus')}</button></span>`}
  <div class="row" style="margin-top:18px"><button class="hb ${S.fav.includes(p.id) ? 'on' : ''}" data-act="fav" data-id="${p.id}" data-redraw="1" style="height:46px">${ic('heart')}</button>${svc ? '' : `<button class="btn out" style="flex:1" data-act="addsel">${ic('cart')}${t('add')}</button>`}</div>
  <button class="btn wa full" style="margin-top:10px" data-act="ordernow">${ic('chat')}${svc ? t('orderSvc') : t('orderNow')}</button>`);
}
function checkout(items) {
  const svc = items.every(i => isSvc(prod(i.id))), sv = S.prof, cities = [...new Set(items.flatMap(i => prod(i.id).cities?.[S.lang] || []))];
  if (sv.city && cities.length && !cities.includes(sv.city)) cities.push(sv.city);
  const tot = items.reduce((a, c) => a + (prod(c.id).price || 0) * c.qty, 0);
  sheet(`<div class="hd"><h3>${svc ? t('orderSvc') : t('checkout')}</h3><button data-act="close" class="ib">${ic('x')}</button></div>
  ${items.map(c => { const p = prod(c.id); return `<div class="line"><span>${esc(L(p.name))}${isSvc(p) ? '' : ' × ' + c.qty}</span><b>${p.price != null ? money(p.price * c.qty) : p.priceFrom != null ? t('from') + ' ' + money(p.priceFrom) : ''}</b></div>`; }).join('')}
  ${tot ? `<div class="line"><b>${t('total')}</b><b>${money(tot)}</b></div>` : ''}<br>
  <div class="form"><input id="f-name" placeholder="${t('name')}" value="${esc(sv.name)}" autocomplete="name"><input id="f-tel" type="tel" placeholder="${t('tel')}" value="${esc(sv.tel)}" autocomplete="tel">
  ${cities.length && !svc ? `<select id="f-city"><option value="">${t('pickC')}</option>${cities.map(c => `<option ${sv.city === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>` : `<input id="f-city" placeholder="${svc ? t('cityOpt') : t('city')}" value="${esc(sv.city)}">`}
  ${svc ? '' : `<textarea id="f-addr" rows="2" placeholder="${t('addr')}">${esc(sv.addr)}</textarea>`}<textarea id="f-note" rows="2" placeholder="${svc ? t('svcNote') : t('notes')}"></textarea></div>
  <button class="btn wa full" data-act="send">${ic('chat')}${t('send')}</button>`);
  window._items = items;
}
function sendOrder() {
  const v = id => ($('#' + id)?.value || '').trim(), items = window._items, svc = items.every(i => isSvc(prod(i.id)));
  const c = {name:v('f-name'), tel:v('f-tel'), city:v('f-city'), addr: $('#f-addr') ? v('f-addr') : S.prof.addr}, note = v('f-note');
  if (!c.name || !c.tel || (!svc && !c.city)) return toast(t('need'));
  S.prof = {...S.prof, ...c}; ls.set('prof', S.prof);
  const tot = items.reduce((a, i) => a + (prod(i.id).price || 0) * i.qty, 0), d = new Date().toLocaleDateString('en-GB');
  let m = `${svc ? '🛠️' : '🛒'} *${svc ? t('svcOrder') : t('order')}* — ${L(CFG.storeName)}\n${d}\n━━━━━━━━━━\n`;
  items.forEach((i, n) => { const p = prod(i.id), col = p.colors?.find(x => x.name.ar === i.color), sp = isSvc(p);
    m += `*${n + 1}. ${L(p.name)}*\n${t('store')}: ${L(p.store)}\n${sp ? (p.priceFrom != null ? `${t('from')} ${money(p.priceFrom)}\n` : '') : `${t('qty')}: ${i.qty} × ${money(p.price)}\n`}${col ? `${t('color')}: ${L(col.name)}\n` : ''}${i.size ? `${t('size')}: ${i.size}\n` : ''}\n`; });
  m += `━━━━━━━━━━\n${tot ? `💰 *${t('total')}: ${money(tot)}*\n\n` : ''}👤 *${t('cust')}*\n${t('name')}: ${c.name}\n${t('phone')}: ${c.tel}\n${c.city ? `${t('city')}: ${c.city}\n` : ''}${c.addr ? `${t('address')}: ${c.addr}\n` : ''}${t('contact')}: ${t(CM[S.prof.contact || 'wa'])}\n${note ? `${t('note')}: ${note}\n` : ''}`;
  if (items === S.cart) { S.cart = []; ls.set('cart', []); }
  closeAll(); render();
  location.href = `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(m)}`;
}

function notifs() {
  sheet(`<div class="hd"><h3>${t('notifs')}</h3><button data-act="close" class="ib">${ic('x')}</button></div>` + (NOTIFS.length ? NOTIFS.map(n=>`<div class="ci2"><div><b>${esc(L(n.title))}</b><div class="muted">${esc(L(n.body))}</div><small class="muted">${esc(n.date||'')}</small></div></div>`).join('') : `<p class="empty">${t('noNotifs')}</p>`));
  S.seen = NOTIFS.map(n => n.id); ls.set('seen', S.seen); shell();
}
function toast(msg) { const e = $('#toast'); e.textContent = msg; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 1800); }
function addCart(id, color, size, qty) {
  const k = S.cart.find(c => c.id===id && c.color===color && c.size===size);
  k ? k.qty += qty : S.cart.push({id, color, size, qty}); ls.set('cart', S.cart); shell(); toast(t('added'));
}
/* ---------- events ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) { if (e.target.id==='sheet') closeAll(); if (e.target.id==='overlay') closeAll(); return; }
  const a = el.dataset.act, d = el.dataset, s = S.sel;
  if (a !== 'open' || !e.target.closest('[data-act="fav"],[data-act="quick"]')) e.stopPropagation();
  switch (a) {
    case 'go': S.view = d.v; closeAll(); render(); scrollTo(0,0); break;
    case 'home': S.view = 'home'; render(); break;
    case 'cat': S.cat = d.c; S.view = 'home'; render(); break;
    case 'banner': if (d.id) openProduct(d.id); else { S.cat = d.c; S.view = 'home'; render(); } break;
    case 'contact': S.prof.contact = d.v; ls.set('prof', S.prof); render(); break;
    case 'saveprof': ls.set('prof', S.prof); toast(t('saved')); break;
    case 'cleardata': S.prof = {}; ls.set('prof', {}); render(); break;
    case 'open': openProduct(d.id); break;
    case 'close': closeAll(); break;
    case 'drawer': $('#overlay').hidden = false; $('#drawer').classList.add('open'); break;
    case 'notifs': notifs(); break;
    case 'fav': { const i = S.fav.indexOf(d.id); i<0 ? S.fav.push(d.id) : S.fav.splice(i,1); ls.set('fav', S.fav); d.redraw ? (drawProduct(), shell()) : render(); break; }
    case 'quick': { const p = prod(d.id); if (isSvc(p)) { openProduct(p.id); break; } addCart(p.id, p.colors?.[0]?.name.ar||'', p.sizes?.[0]||'', 1); break; }
    case 'img': s.img = +d.i; drawProduct(); break;
    case 'color': s.color = d.v; drawProduct(); break;
    case 'size': s.size = d.v; drawProduct(); break;
    case 'pq': s.qty = Math.max(1, s.qty + +d.d); drawProduct(); break;
    case 'addsel': addCart(s.id, s.color, s.size, s.qty); closeAll(); break;
    case 'ordernow': checkout([{id:s.id, color:s.color, size:s.size, qty:s.qty}]); break;
    case 'cq': { const c = S.cart[+d.i]; c.qty += +d.d; if (c.qty < 1) S.cart.splice(+d.i,1); ls.set('cart', S.cart); render(); break; }
    case 'clear': S.cart = []; ls.set('cart', []); render(); break;
    case 'checkout': checkout(S.cart); break;
    case 'send': sendOrder(); break;
    case 'lang': S.lang = S.lang==='ar'?'en':'ar'; ls.set('lang', S.lang); closeAll(); render(); break;
    case 'theme': S.theme = S.theme==='dark'?'light':'dark'; ls.set('theme', S.theme); render(); break;
    case 'wa': location.href = `https://wa.me/${CFG.whatsapp}`; break;
  }
}, true);
document.addEventListener('input', e => { const f = e.target.dataset?.f; if (f) { S.prof[f] = e.target.value; ls.set('prof', S.prof); } });
init();
