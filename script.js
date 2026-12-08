const { business, products, money, orderTotal, orderMessage } = window.SavorData;
function mountSite(root, assets) {
  const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem('savor-' + k)); return v ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('savor-' + k, JSON.stringify(v)); } catch {} } };
  let cart = store.get('cart', {}), category = 'All', toastTimer;
  const favs = new Set(store.get('favs', []));
  const validIds = new Set(products.map(p => p.id));
  Object.keys(cart).forEach(k => { if (!validIds.has(k) || !(cart[k] > 0)) delete cart[k]; });
  const $ = selector => root.querySelector(selector);
  const icons = { ARROW:'<path d="M4 12h15m-6-6 6 6-6 6"/>', CHECK:'<path d="m5 12 4 4L19 6"/>', MENU:'<path d="M4 7h16M4 12h16M4 17h16"/>', CLOSE:'<path d="m6 6 12 12M6 18 18 6"/>', BAG:'<path d="M5 7h14l1 14H4L5 7Z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>', FOOD:'<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18M19 3c-4 3-4 10 0 10V3Zm0 10v8"/>', CHAT:'<path d="M21 11.5a9 9 0 0 1-13.5 8L3 21l1.5-4.5A9 9 0 1 1 21 11.5Z"/><path d="M8 8c0 4 4 8 8 8l1-3-3-1-1 1-2-2 1-1-1-3-3 1Z"/>', CAKE:'<path d="M4 13h16v8H4zM4 17c2 2 3-2 5 0s3-2 5 0 4-2 6 0M7 13V8h10v5M12 8V4"/><path d="M12 1v1"/>', PEOPLE:'<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M18 13a5 5 0 0 1 3 5v3"/>', TRUCK:'<path d="M2 5h12v12H2zM14 9h4l4 4v4h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>', HEART:'<path d="M20 4c-4-3-8 2-8 2s-4-5-8-2c-6 5 8 16 8 16S26 9 20 4Z"/>', };
  root.innerHTML = root.innerHTML.replace(/ICON_([A-Z]+)/g, (_, name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${icons[name] || ''}</svg>`);
  root.querySelectorAll('[data-phone-link]').forEach(link => {
    link.href = `tel:${business.phone}`;
    link.querySelector('[data-phone-number]').textContent = business.phone.replace(/^\+234/, '0');
  });
  const modal = $('#site-modal');
  function toast(text) { $('.toast').textContent = text; $('.toast').classList.add('visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('.toast').classList.remove('visible'), 4000); }
  function open(title, html, eyebrow = 'SAVOR & CRUMB') { $('#modal-title').textContent = title; $('#modal-eyebrow').textContent = eyebrow; $('#modal-body').innerHTML = html; if (!modal.open) modal.showModal(); document.body.classList.add('dialog-open'); }
  function close() { modal.close(); document.body.classList.remove('dialog-open'); }
  function messagePreview(message, title = 'Your message is ready') { open(title, `<p class="modal-intro">The business WhatsApp number hasn’t been added yet. Copy your message to share once contact details are available.</p><textarea class="message-preview" id="ready-message" readonly></textarea><button class="button primary wide" data-copy>Copy message</button>`); $('#ready-message').value = message; }
  function send(message) { if (!business.whatsapp) return messagePreview(message); window.open(`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer'); }
  function updateDots(track) {
    const i = Math.round(track.scrollLeft / (track.clientWidth || 1));
    track.parentElement.querySelectorAll('.slide-dots i').forEach((d, n) => d.classList.toggle('on', n === i));
  }
  function productCard(p) {
    const multi = p.images.length > 1, saved = favs.has(p.id);
    const slides = p.images.map((src, i) => `<button class="slide" data-view="${p.id}" data-index="${i}" aria-label="View ${p.name} photos (photo ${i + 1} of ${p.images.length})"><img src="${src}" width="1024" height="1024" loading="lazy" alt="${p.name}, photo ${i + 1}"></button>`).join('');
    const controls = multi ? `<button class="slide-nav prev" data-slide="-1" aria-label="Previous photo of ${p.name}">‹</button><button class="slide-nav next" data-slide="1" aria-label="Next photo of ${p.name}">›</button><div class="slide-dots" aria-hidden="true">${p.images.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : '';
    return `<article class="product-card"><div class="product-image"><div class="slides">${slides}</div><span class="product-badge">${p.tags[0]}</span><button class="product-heart icon-button" data-favourite="${p.id}" aria-label="Save ${p.name}" aria-pressed="${saved}">${saved ? '♥' : '♡'}</button>${controls}</div><div class="product-content"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><div class="product-meta"><span>${p.serves}</span><button class="text-link" data-view="${p.id}" data-index="0">${multi ? p.images.length + ' photos' : 'Quick look'} ↗</button></div><div class="product-bottom"><div><strong>${p.custom ? '<small>from </small>' : ''}${money(p.price)}</strong><span class="availability">${p.custom ? 'Made to order' : 'Available to request'}</span></div><button class="button add-button" ${p.custom ? 'data-inquiry="cake"' : `data-add="${p.id}"`} ${p.available ? '' : 'disabled'}>${p.custom ? 'Custom order ↗' : 'Add to order +'}</button></div></div></article>`;
  }
  function renderProducts() {
    const sort = $('#menu-sort').value, term = $('#menu-search').value.trim().toLowerCase();
    let list = products.filter(p => (category === 'All' || p.category === category) && (!term || `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(term)));
    if (sort === 'popular') list = list.filter(p => p.popular);
    if (sort === 'available') list = list.filter(p => p.available);
    if (sort === 'featured') list.sort((a, b) => Number(b.featured) - Number(a.featured));
    if (sort === 'low' || sort === 'high') list.sort((a, b) => sort === 'low' ? a.price - b.price : b.price - a.price);
    $('#products').innerHTML = list.length ? list.map(productCard).join('') : '<p class="empty-state">No dishes match this selection. Try another category or search.</p>';
    root.querySelectorAll('.slides').forEach(track => track.addEventListener('scroll', () => updateDots(track), { passive: true }));
  }
  function quickView(id, index = 0) {
    const p = products.find(x => x.id === id); if (!p) return;
    const thumbs = p.images.length > 1 ? `<div class="qv-thumbs">${p.images.map((src, i) => `<button class="${i === index ? 'selected' : ''}" data-thumb="${i}" data-dish="${p.id}" aria-label="Show photo ${i + 1} of ${p.images.length}"><img src="${src}" alt="" loading="lazy"></button>`).join('')}</div>` : '';
    open(p.name, `<div class="qv"><div class="qv-gallery"><img class="qv-main" src="${p.images[index]}" alt="${p.name}, photo ${index + 1}">${thumbs}</div><div class="qv-info"><p class="qv-desc">${p.description}</p><ul class="qv-list">${p.includes.map(i => `<li>${i}</li>`).join('')}</ul><div class="qv-meta"><strong>${p.custom ? '<small>from </small>' : ''}${money(p.price)}</strong><span>${p.serves}</span></div><button class="button primary wide" ${p.custom ? 'data-inquiry="cake"' : `data-add="${p.id}"`}>${p.custom ? 'Request a custom cake ↗' : 'Add to order +'}</button><p class="form-note">Sample price. Availability is confirmed when you order.</p></div></div>`, p.category.toUpperCase());
  }
  function count() { const n = Object.values(cart).reduce((a,b)=>a+b,0); root.querySelectorAll('.cart-count').forEach(el => { el.textContent = n; el.classList.remove('bump'); void el.offsetWidth; if (n) el.classList.add('bump'); }); store.set('cart', cart); }
  function renderCart() {
    const selected = products.filter(p=>cart[p.id]);
    open('Your delicious little order', selected.length ? `<div class="cart-items">${selected.map(p=>`<div class="cart-row"><img src="${p.images[0]}" alt="${p.name}"><div><h3>${p.name}</h3><span>${money(p.price)}</span><div class="quantity"><button data-quantity="${p.id}" data-change="-1" aria-label="Remove one ${p.name}">−</button><span>${cart[p.id]}</span><button data-quantity="${p.id}" data-change="1" aria-label="Add one ${p.name}">+</button></div></div><strong>${money(p.price*cart[p.id])}</strong></div>`).join('')}</div><div class="order-total"><span>Estimated food total</span><strong>${money(orderTotal(cart))}</strong></div><p class="modal-intro">Sample prices. Availability, final pricing and delivery fees will be confirmed before payment.</p><form id="order-form" class="site-form"><label>Your name<input name="name" autocomplete="name" required></label><label>Phone / WhatsApp<input name="phone" type="tel" autocomplete="tel" required></label><label>How would you like your order?<select name="fulfilment" id="fulfilment"><option>Delivery</option><option>Pickup</option></select></label><label id="location-label">Delivery address<input name="location" autocomplete="street-address" required></label><label>Special requests<textarea name="notes" placeholder="Any preferences or dietary requirements?"></textarea></label><button class="button primary wide" type="submit">Send order on WhatsApp ↗</button></form>` : `<div class="empty-state"><h3>A good meal starts here.</h3><p>Your order is empty. Let’s find you something delicious.</p><button class="button primary" data-browse>Explore the menu →</button></div>`, 'A LITTLE SOMETHING FOR YOU');
  }
  const field = (label, name, type='text', required=false) => `<label>${label}<input name="${name}" type="${type}" ${required?'required':''}></label>`;
  function inquiry(type, pack='') {
    const titles = { cake:'Tell us about your dream cake', catering:'Let’s plan something delicious', bulk:'Good food for your whole group', general:'Tell us what you need' };
    const isCake = type==='cake', isEvent = type==='catering'||type==='bulk';
    const body = `${field('Your name','Name','text',true)}${field('Phone / WhatsApp','Phone','tel',true)}${type==='general'?field('Email (optional)','Email','email')+'<label>What are you interested in?<select name="Interest"><option>Food order</option><option>Cake</option><option>Pastries</option><option>Catering</option><option>Bulk order</option><option>General inquiry</option></select></label>':''}${isCake||isEvent?field('Event type','Event type','text',true)+field('Event date','Event date','date',true)+field(isCake?'Number of people':'Number of guests','Guests','number',true):''}${isCake?'<label>Cake flavour<select name="Flavour"><option>Vanilla</option><option>Chocolate</option><option>Red velvet</option><option>Other / discuss with us</option></select></label>'+field('Cake size (optional)','Cake size')+field('Preferred design','Design')+field('Colour theme','Colour theme')+field('Inspiration image (optional)','Inspiration','file'):''}${isEvent?field('Event location','Location','text',true)+field('Food requirements','Food requirements','text',true):''}${field('Budget in ₦ (optional)','Budget','number')}<label>${type==='general'?'Your message':'Additional instructions'}<textarea name="Notes" ${type==='general'?'required':''}></textarea></label><p class="form-note">${isCake?'Inspiration images cannot be attached automatically; share your selected image in the WhatsApp conversation. ':''}Your request is sent for a quote, not a confirmed booking.</p><button class="button primary wide" type="submit">${isCake?'Request cake quote':isEvent?'Request a quote':'Prepare inquiry'} ↗</button>`;
    open(titles[type] || titles.general, `<form id="inquiry-form" class="site-form" data-type="${type}">${pack?'<p class="package-selection"></p>':''}${body}</form>`);
    const selection = $('.package-selection'); if(selection) selection.textContent=pack;
    const form=$('#inquiry-form'); form.dataset.package=pack;
    form.querySelectorAll('input[type=number]').forEach(el=>el.min='1');
    const date=form.querySelector('input[type=date]'); if(date) { const now=new Date(); date.min=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`; }
  }
  const onClick = async e => {
    const el=e.target.closest('button,a'); if(!el) return;
    if(el.matches('.menu-toggle')) { const active=$('.header').classList.toggle('nav-open'); el.setAttribute('aria-expanded',String(active)); el.setAttribute('aria-label', active?'Close navigation':'Open navigation'); }
    if(el.matches('nav a')) { $('.header').classList.remove('nav-open'); $('.menu-toggle').setAttribute('aria-expanded','false'); root.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a===el)); }
    if(el.dataset.category) { category=el.dataset.category; root.querySelectorAll('[data-category]').forEach(b=>b.classList.toggle('selected',b.dataset.category===category)); renderProducts(); }
    if(el.hasAttribute('data-all')||el.hasAttribute('data-cakes')) { category=el.hasAttribute('data-cakes')?'Cakes & Desserts':'All'; $('#menu-sort').value='featured'; $('#menu-search').value=''; root.querySelectorAll('[data-category]').forEach(b=>b.classList.toggle('selected',b.dataset.category===category)); renderProducts(); }
    if(el.dataset.add) { cart[el.dataset.add]=(cart[el.dataset.add]||0)+1; count(); if(el.closest('dialog')) el.textContent='Added ✓ Add another'; else toast('Added to your order. A delicious choice!'); }
    if(el.dataset.view) quickView(el.dataset.view,Number(el.dataset.index)||0);
    if(el.dataset.slide) { const track=el.closest('.product-image').querySelector('.slides'); const last=track.children.length-1; const i=Math.round(track.scrollLeft/track.clientWidth)+Number(el.dataset.slide); track.scrollTo({left:(i<0?last:i>last?0:i)*track.clientWidth,behavior:'smooth'}); }
    if(el.dataset.thumb!==undefined) { const p=products.find(x=>x.id===el.dataset.dish), i=Number(el.dataset.thumb), main=$('.qv-main'); main.src=p.images[i]; main.alt=`${p.name}, photo ${i+1}`; el.parentElement.querySelectorAll('button').forEach(b=>b.classList.toggle('selected',b===el)); }
    if(el.dataset.favourite) { const saved=el.getAttribute('aria-pressed')!=='true'; el.setAttribute('aria-pressed',String(saved)); el.textContent=saved?'♥':'♡'; saved?favs.add(el.dataset.favourite):favs.delete(el.dataset.favourite); store.set('favs',[...favs]); }
    if(el.hasAttribute('data-cart')) renderCart();
    if(el.dataset.quantity) { const id=el.dataset.quantity; cart[id]=Math.max(0,(cart[id]||0)+Number(el.dataset.change)); if(!cart[id]) delete cart[id]; count(); renderCart(); }
    if(el.hasAttribute('data-close')) close();
    if(el.hasAttribute('data-browse')) { close(); $('#menu').scrollIntoView({behavior:'smooth'}); }
    if(el.dataset.inquiry) inquiry(el.dataset.inquiry,el.dataset.package);
    if(el.dataset.chat) send(el.dataset.chat);
    if(el.hasAttribute('data-copy')) { try { await navigator.clipboard.writeText($('#ready-message').value); el.textContent='Message copied ✓'; } catch { $('#ready-message').select(); toast('Select and copy the message to share it.'); } }
    if(el.dataset.gallery) { open('A closer look',`<img class="gallery-preview" src="${assets[el.dataset.gallery]}" alt="${el.getAttribute('aria-label')}">`,'FROM THE SAVOR & CRUMB KITCHEN'); }
    if(el.hasAttribute('data-call')) { if(business.phone) window.location.href=`tel:${business.phone}`; else toast('The business phone number has not been added yet.'); }
    if(el.hasAttribute('data-directions')) { if(business.address) window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`,'_blank','noopener,noreferrer'); else toast('The pickup address has not been added yet.'); }
  };
  const onSubmit=e=>{ if(e.target.id==='order-form') { e.preventDefault(); const fields=Object.fromEntries(new FormData(e.target)); send(orderMessage(cart,fields)); } if(e.target.id==='inquiry-form') { e.preventDefault(); const form=e.target; const rows=Array.from(new FormData(form).entries()).filter(([k,v])=>typeof v==='string'&&v.trim()).map(([k,v])=>`${k}: ${v}`); send(`Hello Savor & Crumb, I would like to make a ${form.dataset.type} request.\n\n${form.dataset.package?'Package: '+form.dataset.package+'\n':''}${rows.join('\n')}\n\nPlease confirm availability and provide a quotation.`); } };
  const onChange=e=>{if(e.target.id==='menu-sort')renderProducts();if(e.target.id==='fulfilment'){const input=$('#location-label input');input.required=e.target.value==='Delivery';$('#location-label').hidden=e.target.value==='Pickup';}};
  const onInput=e=>{if(e.target.id==='menu-search')renderProducts();};
  const onKey=e=>{if(e.key==='Escape'&&$('.header').classList.contains('nav-open')){$('.header').classList.remove('nav-open');$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').focus();}};
  const onImgError=e=>{const img=e.target;if(!img||img.tagName!=='IMG')return;const slide=img.closest('.slide');if(!slide)return;const track=slide.parentElement,wrap=track.parentElement;slide.remove();const n=track.children.length;wrap.querySelectorAll('.slide-dots i').forEach((d,i)=>{if(i>=n)d.remove();});if(n<2)wrap.querySelectorAll('.slide-nav,.slide-dots').forEach(x=>x.remove());if(!n)track.innerHTML='<div class="no-photo">Photo coming soon</div>';};
  const onCancel=()=>document.body.classList.remove('dialog-open');
  const onBackdrop=e=>{if(e.target===modal)close();};
  root.addEventListener('click',onClick); root.addEventListener('submit',onSubmit); root.addEventListener('change',onChange); root.addEventListener('input',onInput); root.addEventListener('error',onImgError,true); document.addEventListener('keydown',onKey); modal.addEventListener('cancel',onCancel); modal.addEventListener('pointerdown',onBackdrop);
  root.querySelectorAll('dt').forEach(dt=>{ if(dt.textContent==='Opening hours'&&business.hours) dt.nextElementSibling.textContent=business.hours; if(dt.textContent==='Pickup location'&&business.address) dt.nextElementSibling.textContent=business.address; });
  renderProducts(); count();
  const navLinks=[...root.querySelectorAll('.header nav a')];
  if('IntersectionObserver' in window) {
    const spy=new IntersectionObserver(entries=>entries.forEach(en=>{ if(en.isIntersecting) navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+en.target.id)); }),{rootMargin:'-35% 0px -60% 0px'});
    ['home','menu','cakes','catering','about'].forEach(id=>{ const sec=root.querySelector('#'+id); if(sec) spy.observe(sec); });
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('js-reveal');
      const reveal=new IntersectionObserver(items=>items.forEach(item=>{ if(item.isIntersecting){ item.target.classList.add('in'); reveal.unobserve(item.target); } }),{threshold:.06});
      root.querySelectorAll('.section,.catering-inner,.contact-band').forEach(el=>reveal.observe(el));
    }
  }
  return ()=>{ root.removeEventListener('click',onClick);root.removeEventListener('submit',onSubmit);root.removeEventListener('change',onChange);root.removeEventListener('input',onInput);root.removeEventListener('error',onImgError,true);document.removeEventListener('keydown',onKey);modal.removeEventListener('cancel',onCancel);modal.removeEventListener('pointerdown',onBackdrop);document.body.classList.remove('dialog-open'); };
}


mountSite(document.querySelector('.site'), {
  jollof: 'images/jollof-hero.jpg',
  cake: 'images/cake.jpg',
  chops: 'images/small-chops.jpg',
  suya: 'images/suya.jpg',
  mealsPhoto: 'images/jollof-platter.jpg',
  chopsPhoto: 'images/chops-spread.jpg',
  grillsPhoto: 'images/grill-platter.jpg',
  bakesPhoto: 'images/cakes-pastries.jpg',
});
