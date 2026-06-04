/* =====================================================
   TURPOTIC GALLERY — Application Logic
   Cart · Search · Filters · Sorting · Auth
   ===================================================== */

/* ---------- DATA ---------- */
const VEHICLES = [
  // ---- BUY (cars) ----
  { id:'car-911',     name:'911 Carrera S', sub:'Heritage Silver · 2024', price:149000, type:'buy', cat:'grand-touring', brand:'Porsche', hp:'443 HP', speed:'3.5s', img:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80', grad:'linear-gradient(120deg,#d9dde6,#8b93a8)' },
  { id:'car-f8',      name:'F8 Tributo',    sub:'Rosso Corsa · 2024',     price:276000, type:'buy', cat:'super-sport',  brand:'Ferrari', hp:'710 HP', speed:'2.9s', img:'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=900&q=80', grad:'linear-gradient(120deg,#c0392b,#7b1f17)' },
  { id:'car-etron',   name:'RS E-Tron GT',  sub:'Tactical Grey · 2024',   price:139900, type:'buy', cat:'electric',     brand:'Audi',    hp:'637 HP', speed:'3.1s', img:'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=900&q=80', grad:'linear-gradient(120deg,#5d6470,#2c303a)' },
  { id:'car-vantage', name:'Vantage V8',    sub:'Atlantic Blue · 2024',   price:165900, type:'buy', cat:'grand-touring', brand:'Aston Martin', hp:'503 HP', speed:'3.6s', img:'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&q=80', grad:'linear-gradient(120deg,#2f6fb0,#163a66)' },
  { id:'car-cayman',  name:'Cayman GT4',    sub:'Racing Yellow · 2024',   price:102900, type:'buy', cat:'super-sport',  brand:'Porsche', hp:'414 HP', speed:'4.2s', img:'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=900&q=80', grad:'linear-gradient(120deg,#f1c40f,#c08a00)' },
  { id:'car-huracan', name:'Huracán ST',    sub:'Bianco Icarus · 2024',   price:104500, type:'buy', cat:'luxury-suv',   brand:'Lamborghini', hp:'631 HP', speed:'2.8s', img:'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=900&q=80', grad:'linear-gradient(120deg,#e8eaee,#aab0bd)' },
  { id:'car-taycan',  name:'Taycan Turbo',  sub:'Frozen Berry · 2024',    price:185000, type:'buy', cat:'electric',     brand:'Porsche', hp:'670 HP', speed:'3.0s', img:'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=900&q=80', grad:'linear-gradient(120deg,#7d5ba6,#3d2b5c)' },
  { id:'car-urus',    name:'Urus Performante', sub:'Verde Mantis · 2024', price:264000, type:'buy', cat:'luxury-suv',   brand:'Lamborghini', hp:'657 HP', speed:'3.3s', img:'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900&q=80', grad:'linear-gradient(120deg,#3c8c5a,#1d4a30)' },
  { id:'car-gt',      name:'Continental GT', sub:'Glacier White · 2024',  price:241000, type:'buy', cat:'grand-touring', brand:'Bentley', hp:'650 HP', speed:'3.6s', img:'https://images.unsplash.com/photo-1542362567-b07e54358753?w=900&q=80', grad:'linear-gradient(120deg,#e4e7ed,#9aa1b0)' },

  // ---- MOTORCYCLES ----
  { id:'moto-pano',   name:'Panigale V4',   sub:'Ducati Red · 2024',      price:148500, type:'moto', cat:'super-sport',  brand:'Ducati', hp:'215 HP', speed:'2.6s', img:'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=900&q=80', grad:'linear-gradient(120deg,#7d3c98,#4a235a)' },
  { id:'moto-f8m',    name:'F8 Brutale',    sub:'Rosso Corsa · 2024',     price:276000, type:'moto', cat:'super-sport',  brand:'MV Agusta', hp:'208 HP', speed:'2.8s', img:'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=900&q=80', grad:'linear-gradient(120deg,#c0392b,#7b1f17)' },
  { id:'moto-etron',  name:'LiveWire One',  sub:'Storm Grey · 2024',      price:139900, type:'moto', cat:'electric',     brand:'Harley', hp:'105 HP', speed:'3.0s', img:'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=900&q=80', grad:'linear-gradient(120deg,#5d6470,#2c303a)' },
  { id:'moto-v8',     name:'Ninja H2',      sub:'Mirror Black · 2024',    price:165900, type:'moto', cat:'super-sport',  brand:'Kawasaki', hp:'231 HP', speed:'2.5s', img:'images/screenshot 2026-05-31 142250.png', grad:'linear-gradient(120deg,#2f6fb0,#163a66)' },
  { id:'moto-gt4',    name:'BMW S1000RR',   sub:'Racing Yellow · 2024',   price:102500, type:'moto', cat:'grand-touring', brand:'BMW', hp:'205 HP', speed:'3.1s', img:'images/screenshot 2026-05-31 142446.png', grad:'linear-gradient(120deg,#f1c40f,#c08a00)' },
  { id:'moto-st',     name:'Diavel V4',     sub:'Ducati Red · 2024',      price:104500, type:'moto', cat:'luxury-suv',   brand:'Ducati', hp:'168 HP', speed:'3.4s', img:'images/screenshot 2026-05-31 142341.png', grad:'linear-gradient(120deg,#c0392b,#7b1f17)' },

  // ---- RENTALS ----
  { id:'rent-911',     name:'911 Carrera S', sub:'Heritage Silver · 2024', price:450, type:'rent', cat:'sport',     brand:'Porsche', hp:'443 HP', tr:'PDK Auto', img:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80', grad:'linear-gradient(120deg,#d9dde6,#8b93a8)' },
  { id:'rent-f8',      name:'F8 Tributo',    sub:'Rosso Corsa · 2024',     price:850, type:'rent', cat:'sport',     brand:'Ferrari', hp:'710 HP', tr:'DCT Auto', img:'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=900&q=80', grad:'linear-gradient(120deg,#c0392b,#7b1f17)' },
  { id:'rent-vantage', name:'Vantage V8',    sub:'Atlantic Blue · 2024',   price:750, type:'rent', cat:'executive', brand:'Aston Martin', hp:'503 HP', tr:'ZF Auto', img:'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&q=80', grad:'linear-gradient(120deg,#2f6fb0,#163a66)' },
  { id:'rent-gwagon',  name:'G63 AMG',       sub:'Obsidian Black · 2024',  price:680, type:'rent', cat:'off-road',  brand:'Mercedes', hp:'577 HP', tr:'9G Auto', img:'https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=900&q=80', grad:'linear-gradient(120deg,#2c2c2c,#0a0a0a)' },
  { id:'rent-urus',    name:'Urus S',        sub:'Verde Mantis · 2024',    price:920, type:'rent', cat:'off-road',  brand:'Lamborghini', hp:'657 HP', tr:'Auto', img:'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900&q=80', grad:'linear-gradient(120deg,#3c8c5a,#1d4a30)' },
  { id:'rent-conti',   name:'Continental GT', sub:'Glacier White · 2024',  price:790, type:'rent', cat:'executive', brand:'Bentley', hp:'650 HP', tr:'Auto', img:'https://images.unsplash.com/photo-1542362567-b07e54358753?w=900&q=80', grad:'linear-gradient(120deg,#e4e7ed,#9aa1b0)' },
];

/* ---------- STORAGE HELPERS ---------- */
const STORE = {
  cart: 'turpotic_cart',
  user: 'turpotic_user',
  checkout: 'turpotic_checkout'
};
function readStore(key, fallback){ try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch(e){ return fallback; } }
function writeStore(key, val){ try { localStorage.setItem(key, JSON.stringify(val)); } catch(e){} }

function getCart(){ return readStore(STORE.cart, []); }
function setCart(c){ writeStore(STORE.cart, c); updateCartBadge(); }
function findVehicle(id){ return VEHICLES.find(v => v.id === id); }
function money(n){ return '$' + Number(n).toLocaleString('en-US'); }

/* ---------- CART ---------- */
function addToCart(id){
  const cart = getCart();
  const v = findVehicle(id); if(!v) return;
  const existing = cart.find(i => i.id === id);
  if(existing){ existing.qty += 1; }
  else { cart.push({ id, qty: 1 }); }
  setCart(cart);
  toast(`${v.name} added to cart`);
  pulseBadge();
}
function removeFromCart(id){ setCart(getCart().filter(i => i.id !== id)); renderCartDrawer(); }
function changeQty(id, delta){
  const cart = getCart();
  const item = cart.find(i => i.id === id); if(!item) return;
  item.qty += delta;
  if(item.qty < 1) return removeFromCart(id);
  setCart(cart); renderCartDrawer();
}
function cartCount(){ return getCart().reduce((s,i)=> s + i.qty, 0); }
function cartTotal(){ return getCart().reduce((s,i)=> { const v = findVehicle(i.id); return s + (v ? v.price * i.qty : 0); }, 0); }

function updateCartBadge(){
  const n = cartCount();
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = n;
    el.classList.toggle('show', n > 0);
  });
}
function pulseBadge(){
  document.querySelectorAll('.cart-count').forEach(el => {
    el.style.animation = 'none'; void el.offsetWidth;
    el.style.transform = 'scale(1.4)';
    setTimeout(()=> el.style.transform = '', 200);
  });
}

/* ---------- CART DRAWER ---------- */
function renderCartDrawer(){
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');
  if(!body) return;
  const cart = getCart();
  if(cart.length === 0){
    body.innerHTML = `<div class="drawer-empty">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>
      <p>Your collection is empty.</p>
      <a href="buy.html" class="btn btn-blue" style="margin-top:18px;">Browse Inventory</a>
    </div>`;
    if(foot) foot.style.display = 'none';
    return;
  }
  body.innerHTML = cart.map(item => {
    const v = findVehicle(item.id); if(!v) return '';
    const suffix = v.type === 'rent' ? '<span style="font-size:11px;color:var(--muted)">/day</span>' : '';
    return `<div class="cart-item">
      <div class="cart-thumb"><img src="${v.img}" alt="${v.name}" onerror="this.style.display='none'"></div>
      <div class="cart-item-info">
        <h4>${v.name}</h4>
        <div class="ci-sub">${v.brand} · ${v.type === 'rent' ? 'Rental' : 'Purchase'}</div>
        <div class="ci-price">${money(v.price)} ${suffix}</div>
        <div class="qty">
          <button onclick="changeQty('${v.id}',-1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty('${v.id}',1)">+</button>
        </div>
        <div class="ci-remove" onclick="removeFromCart('${v.id}')">Remove</div>
      </div>
    </div>`;
  }).join('');
  if(foot){
    foot.style.display = 'block';
    document.getElementById('cartTotal').textContent = money(cartTotal());
  }
}
function openCart(){ renderCartDrawer(); document.getElementById('cartDrawer')?.classList.add('open'); document.getElementById('overlay')?.classList.add('open'); document.body.style.overflow='hidden'; }
function closeCart(){ document.getElementById('cartDrawer')?.classList.remove('open'); document.getElementById('overlay')?.classList.remove('open'); document.body.style.overflow=''; }
function goCheckout(){
  if(getCart().length === 0){ toast('Your cart is empty'); return; }
  writeStore(STORE.checkout, { items: getCart(), total: cartTotal() });
  window.location.href = 'payment.html';
}

/* ---------- SEARCH OVERLAY ---------- */
function openSearch(){ const m = document.getElementById('searchModal'); if(!m) return; m.classList.add('open'); setTimeout(()=> document.getElementById('searchInput')?.focus(), 100); }
function closeSearch(){ document.getElementById('searchModal')?.classList.remove('open'); }
function runSearch(q){
  const box = document.getElementById('searchResults');
  if(!box) return;
  q = q.trim().toLowerCase();
  if(!q){ box.innerHTML=''; return; }
  const matches = VEHICLES.filter(v =>
    v.name.toLowerCase().includes(q) ||
    v.brand.toLowerCase().includes(q) ||
    v.cat.toLowerCase().includes(q) ||
    v.type.toLowerCase().includes(q)
  );
  if(matches.length === 0){ box.innerHTML = `<div class="sr-empty">No vehicles match “${q}”.</div>`; return; }
  const pageFor = t => t === 'moto' ? 'motorcycles.html' : t === 'rent' ? 'rent.html' : 'buy.html';
  box.innerHTML = matches.slice(0,8).map(v => `
    <a class="sr-item" href="${pageFor(v.type)}#${v.id}">
      <div class="sr-thumb"><img src="${v.img}" onerror="this.style.display='none'"></div>
      <div class="sr-info"><h4>${v.name}</h4><span>${v.brand}</span></div>
      <span class="sr-cat">${v.type === 'rent' ? 'Rent' : v.type === 'moto' ? 'Moto' : 'Buy'}</span>
      <span class="sr-price">${money(v.price)}${v.type==='rent'?'/d':''}</span>
    </a>`).join('');
}

/* ---------- CATALOG (grid pages) ---------- */
const CatalogState = { type:'buy', cat:'all', sort:'featured', brand:'all', q:'' };

function initCatalog(type){
  CatalogState.type = type;
  CatalogState.cat = 'all'; CatalogState.sort='featured'; CatalogState.brand='all'; CatalogState.q='';
  renderCatalog();

  document.querySelectorAll('.filter-pills .pill').forEach(p => {
    p.addEventListener('click', () => {
      document.querySelectorAll('.filter-pills .pill').forEach(x => x.classList.remove('active'));
      p.classList.add('active');
      CatalogState.cat = p.dataset.cat;
      renderCatalog();
    });
  });
  const sortSel = document.getElementById('sortSelect');
  if(sortSel) sortSel.addEventListener('change', e => { CatalogState.sort = e.target.value; renderCatalog(); });
  const brandSel = document.getElementById('brandSelect');
  if(brandSel){
    const brands = [...new Set(VEHICLES.filter(v=>v.type===type).map(v=>v.brand))].sort();
    brandSel.innerHTML = '<option value="all">Brand: All</option>' + brands.map(b=>`<option value="${b}">${b}</option>`).join('');
    brandSel.addEventListener('change', e => { CatalogState.brand = e.target.value; renderCatalog(); });
  }
  const catSearch = document.getElementById('catSearchInput');
  if(catSearch) catSearch.addEventListener('input', e => { CatalogState.q = e.target.value.toLowerCase(); renderCatalog(); });
}

function filteredVehicles(){
  let list = VEHICLES.filter(v => v.type === CatalogState.type);
  if(CatalogState.cat !== 'all') list = list.filter(v => v.cat === CatalogState.cat);
  if(CatalogState.brand !== 'all') list = list.filter(v => v.brand === CatalogState.brand);
  if(CatalogState.q) list = list.filter(v => (v.name+v.brand+v.cat).toLowerCase().includes(CatalogState.q));
  if(CatalogState.sort === 'low')  list = [...list].sort((a,b)=> a.price - b.price);
  if(CatalogState.sort === 'high') list = [...list].sort((a,b)=> b.price - a.price);
  if(CatalogState.sort === 'name') list = [...list].sort((a,b)=> a.name.localeCompare(b.name));
  return list;
}

function specSvg(kind){
  if(kind==='hp') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
  if(kind==='speed') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>';
}

function renderCatalog(){
  const grid = document.getElementById('prodGrid');
  if(!grid) return;
  const list = filteredVehicles();
  const countEl = document.getElementById('resultsCount');
  if(countEl) countEl.innerHTML = `Showing <b>${list.length}</b> result${list.length!==1?'s':''}`;

  if(list.length === 0){
    grid.innerHTML = `<div class="empty-state">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <p>No vehicles match your filters. Try adjusting your selection.</p>
    </div>`;
    return;
  }

  grid.innerHTML = list.map((v,i) => {
    const isRent = v.type === 'rent';
    const priceTag = isRent
      ? ''
      : `<div class="price-tag">${money(v.price)}</div>`;

    if(isRent){
      return `<div class="card" id="${v.id}" style="animation-delay:${i*0.05}s">
        <div class="card-media">
          <div class="cm-grad" style="background:${v.grad}"></div>
          <img src="${v.img}" alt="${v.name}" onerror="this.style.display='none';this.parentElement.querySelector('.veh-label').style.opacity=1">
          <div class="veh-label">${v.name}</div>
        </div>
        <div class="card-body">
          <div style="display:flex;justify-content:space-between;align-items:start;">
            <div><h3>${v.name}</h3><div class="card-sub">${v.sub}</div></div>
            <div style="text-align:right"><div class="price-day" style="font-family:var(--font-d);font-weight:800;font-size:20px">${money(v.price)}</div><div style="font-size:10px;color:var(--muted)">per day</div></div>
          </div>
          <div class="rent-meta">
            <div>Power<b>${v.hp}</b></div>
            <div>Transmission<b>${v.tr}</b></div>
          </div>
          <div class="duration-toggle" data-id="${v.id}">
            <button class="active" data-mult="1">Daily</button>
            <button data-mult="6">Weekly</button>
            <button data-mult="24">Monthly</button>
          </div>
          <div class="card-actions">
            <button class="btn btn-dark" style="flex:1" onclick="addToCart('${v.id}')">Rent Now</button>
            <button class="add-cart" title="Add to cart" onclick="addToCart('${v.id}')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg></button>
          </div>
        </div>
      </div>`;
    }

    return `<div class="card" id="${v.id}" style="animation-delay:${i*0.05}s">
      <div class="card-media">
        <div class="cm-grad" style="background:${v.grad}"></div>
        <img src="${v.img}" alt="${v.name}" onerror="this.style.display='none';this.parentElement.querySelector('.veh-label').style.opacity=1">
        <div class="veh-label">${v.name}</div>
        ${priceTag}
      </div>
      <div class="card-body">
        <h3>${v.name}</h3>
        <div class="card-sub">${v.sub}</div>
        <div class="card-specs">
          <div class="spec">${specSvg('hp')}${v.hp}</div>
          <div class="spec">${specSvg('speed')}0-60 ${v.speed}</div>
        </div>
        <div class="card-actions">
          <button class="btn btn-dark" style="flex:1" onclick="viewDetails('${v.id}')">View Details</button>
          <button class="add-cart" title="Add to cart" onclick="addToCart('${v.id}')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg></button>
        </div>
      </div>
    </div>`;
  }).join('');

  // rental duration toggles
  grid.querySelectorAll('.duration-toggle').forEach(tg => {
    tg.querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => {
        tg.querySelectorAll('button').forEach(x=>x.classList.remove('active'));
        b.classList.add('active');
      });
    });
  });

  // deep link highlight
  if(location.hash){
    const target = document.getElementById(location.hash.slice(1));
    if(target){ target.scrollIntoView({behavior:'smooth', block:'center'}); target.style.boxShadow='0 0 0 3px var(--blue)'; setTimeout(()=>target.style.boxShadow='',2000); }
  }
}

function viewDetails(id){
  const v = findVehicle(id); if(!v) return;
  addToCart(id);
}

/* ---------- TOAST ---------- */
function toast(msg){
  let wrap = document.querySelector('.toast-wrap');
  if(!wrap){ wrap = document.createElement('div'); wrap.className='toast-wrap'; document.body.appendChild(wrap); }
  const t = document.createElement('div');
  t.className='toast';
  t.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> ${msg}`;
  wrap.appendChild(t);
  setTimeout(()=>{ t.style.animation='toastOut .3s forwards'; setTimeout(()=>t.remove(),300); }, 2600);
}

/* ---------- AUTH ---------- */
function isLoggedIn(){ return !!readStore(STORE.user, null); }
function currentUser(){ return readStore(STORE.user, null); }
function logout(){ localStorage.removeItem(STORE.user); window.location.href='login.html'; }

/* ---------- HEADER (build + wire) ---------- */
function buildHeader(active){
  const links = [
    { href:'index.html', label:'Home', key:'home' },
    { href:'buy.html', label:'Car', key:'buy' },
    { href:'rent.html', label:'Rent', key:'rent' },
    { href:'motorcycles.html', label:'Motorcycles', key:'moto' },
  ];
  return `<header class="site-header"><div class="wrap"><nav class="nav">
    <a href="index.html" class="logo">TURPO<span>TIC</span></a>
    <div class="nav-links" id="navLinks">
      ${links.map(l=>`<a href="${l.href}" class="${active===l.key?'active':''}">${l.label}</a>`).join('')}
    </div>
    <div class="nav-actions">
      <button class="icon-btn" onclick="openSearch()" aria-label="Search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></button>
      <button class="icon-btn cart-wrap" onclick="openCart()" aria-label="Cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg><span class="cart-count">0</span></button>
      <a href="${isLoggedIn()?'profile.html':'login.html'}" class="icon-btn" aria-label="Account"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></a>
      <button class="icon-btn menu-toggle" onclick="toggleMenu()" aria-label="Menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg></button>
    </div>
  </nav></div></header>`;
}
function toggleMenu(){ document.getElementById('navLinks')?.classList.toggle('open'); }

function buildFooter(){
  return `<footer class="site-footer"><div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="logo">TURPO<span>TIC</span></a>
        <p>Redefining the automotive experience through curated excellence and technical precision.</p>
      </div>
      <div class="footer-col">
        <h5>Gallery</h5>
        <a href="buy.html">Buy</a>
        <a href="rent.html">Rent</a>
        <a href="motorcycles.html">Motorcycles</a>
      </div>
      <div class="footer-col">
        <h5>Support</h5>
        <a href="#">Contact</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Turpotic Gallery. Precision Motion Defined.</span>
      <span>Crafted for the discerning collector.</span>
    </div>
  </div></footer>`;
}

function buildOverlays(){
  return `
  <div class="overlay" id="overlay" onclick="closeCart()"></div>
  <aside class="drawer" id="cartDrawer">
    <div class="drawer-head">
      <h3>Your Collection</h3>
      <button class="drawer-close" onclick="closeCart()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
    </div>
    <div class="drawer-body" id="cartBody"></div>
    <div class="drawer-foot" id="cartFoot">
      <div class="drawer-total"><span>Total</span><b id="cartTotal">$0</b></div>
      <button class="btn btn-blue btn-block" onclick="goCheckout()">Proceed to Checkout</button>
    </div>
  </aside>
  <div class="search-modal" id="searchModal" onclick="if(event.target===this)closeSearch()">
    <div class="search-box">
      <div class="search-input-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input id="searchInput" type="text" placeholder="Search vehicles, brands, categories…" oninput="runSearch(this.value)">
        <kbd>ESC</kbd>
      </div>
      <div class="search-results" id="searchResults"></div>
    </div>
  </div>`;
}

/* ---------- BOOT ---------- */
function mountChrome(active){
  const h = document.getElementById('header-mount');
  const f = document.getElementById('footer-mount');
  if(h) h.innerHTML = buildHeader(active);
  if(f) f.innerHTML = buildFooter();
  document.body.insertAdjacentHTML('beforeend', buildOverlays());
  updateCartBadge();
}

document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){ closeCart(); closeSearch(); }
  if((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); openSearch(); }
});