const products = [
  { id: 1, name: "Sahara Tote", category: "tote", price: 89000, oldPrice: null, img: "images/tote-sahara.jpg", badge: "new", desc: "Handwoven from premium Ethiopian cotton with genuine leather straps. Roomy enough for your whole world — laptop, notebook, and then some." },
  { id: 2, name: "Nomad Crossbody", category: "crossbody", price: 65000, oldPrice: 78000, img: "images/crossbody-nomad.jpg", badge: "sale", desc: "Full-grain leather with an adjustable strap and three interior pockets. Your everyday essential, elevated." },
  { id: 3, name: "Amber Shoulder Bag", category: "shoulder", price: 72000, oldPrice: null, img: "images/shoulder-amber.jpg", badge: null, desc: "Soft structured silhouette in cognac pebbled leather. Gold-toned hardware throughout." },
  { id: 4, name: "Kaya Bucket Bag", category: "bucket", price: 78000, oldPrice: null, img: "images/bucket-kaya.jpg", badge: "new", desc: "A modern twist on a classic. Drawstring closure with a detachable pouch inside. Crafted from soft suede." },
  { id: 5, name: "Zuri Mini Bag", category: "crossbody", price: 52000, oldPrice: 62000, img: "images/crossbody-zuri.jpg", badge: "sale", desc: "Compact but mighty. Fits your essentials with a sleek chain strap for night or day." },
  { id: 6, name: "Mara Weekender", category: "tote", price: 120000, oldPrice: null, img: "images/tote-mara.jpg", badge: null, desc: "Your travel companion. Durable waxed canvas with leather trim. Spacious main compartment and shoe bag included." },
  { id: 7, name: "Sena Clutch", category: "clutch", price: 48000, oldPrice: null, img: "images/clutch-sena.jpg", badge: null, desc: "Evening elegance in textured satin. Magnetic closure with an interior mirror. Fits phone, lipstick, and cards." },
  { id: 8, name: "Bahar Backpack", category: "backpack", price: 95000, oldPrice: 110000, img: "images/backpack-bahar.jpg", badge: "sale", desc: "Ethical leather backpack with padded laptop sleeve and brass zip hardware. Built for the daily commute." },
  { id: 9, name: "Layla Tote", category: "tote", price: 85000, oldPrice: null, img: "images/tote-layla.jpg", badge: "new", desc: "Structured tote in rich olive nubuck. Features a detachable wristlet inside. Work or weekend." },
  { id: 10, name: "Dalia Saddle Bag", category: "crossbody", price: 68000, oldPrice: null, img: "images/saddle-dalia.jpg", badge: null, desc: "Inspired by classic equestrian shapes. Vegetable-tanned leather that ages beautifully." },
  { id: 11, name: "Raya Belt Bag", category: "bucket", price: 55000, oldPrice: null, img: "images/belt-raya.jpg", badge: null, desc: "Hands-free elegance. Wear as belt bag or crossbody with the removable strap. Three zip compartments." },
  { id: 12, name: "Nia Hobo", category: "shoulder", price: 76000, oldPrice: null, img: "images/hobo-nia.jpg", badge: null, desc: "Slouchy crescent silhouette in buttery-soft lambskin. Fits a tablet and then some. Effortlessly chic." }
];

let cart = JSON.parse(localStorage.getItem('meelaCart')) || [];
let currentFilter = 'all';

function formatPrice(price) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  const filtered = currentFilter === 'all' ? products : products.filter(p => p.category === currentFilter);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card reveal" data-id="${p.id}" onclick="openModal(${p.id})">
      <div class="img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='images/Gemini_Generated_Image_jdykt2jdykt2jdyk.jpg'">
        ${p.badge ? `<span class="badge badge-${p.badge}">${p.badge === 'new' ? 'New In' : 'Sale'}</span>` : ''}
      </div>
      <div class="card-body">
        <div class="cat">${p.category}</div>
        <h3>${p.name}</h3>
        <div class="price">
          ₦${formatPrice(p.price)}
          ${p.oldPrice ? `<span class="old">₦${formatPrice(p.oldPrice)}</span>` : ''}
        </div>
      </div>
      <button class="add-cart-btn" onclick="event.stopPropagation(); addToCart(${p.id})" title="Add to cart">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
      </button>
    </div>
  `).join('');

  setTimeout(revealAll, 100);
}

function revealAll() {
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
}

function filterProducts(cat) {
  currentFilter = cat;
  document.querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p.dataset.cat === cat));
  renderProducts();
}

function addToCart(id) {
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast('Added to cart');
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('meelaCart', JSON.stringify(cart));
}

function updateCartUI() {
  const count = cart.reduce((sum, c) => sum + c.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });

  const itemsEl = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');

  if (cart.length === 0) {
    itemsEl.innerHTML = `<div class="empty-cart"><div class="empty-icon">👜</div><p>Your cart is empty</p></div>`;
    totalEl.textContent = '₦0';
    return;
  }

  itemsEl.innerHTML = cart.map(c => `
    <div class="cart-item">
      <img src="${c.img}" alt="${c.name}" class="cart-item-img" onerror="this.src='images/Gemini_Generated_Image_jdykt2jdykt2jdyk.jpg'">
      <div class="cart-item-info">
        <h4>${c.name}</h4>
        <div class="item-price">₦${formatPrice(c.price)}</div>
        <div class="cart-item-qty">
          <button onclick="changeQty(${c.id}, -1)">−</button>
          <span>${c.qty}</span>
          <button onclick="changeQty(${c.id}, 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${c.id})">✕</button>
    </div>
  `).join('');

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  totalEl.textContent = `₦${formatPrice(total)}`;
}

function toggleCart() {
  document.getElementById('cartOverlay').classList.toggle('open');
  document.getElementById('cartSidebar').classList.toggle('open');
  document.body.style.overflow = document.getElementById('cartOverlay').classList.contains('open') ? 'hidden' : '';
}

function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.add('open');
  overlay.innerHTML = `
    <div class="modal" onclick="event.stopPropagation()">
      <button class="modal-close-btn" onclick="closeModal()">✕</button>
      <img src="${p.img}" alt="${p.name}" class="modal-img" onerror="this.src='images/Gemini_Generated_Image_jdykt2jdykt2jdyk.jpg'">
      <div class="modal-body">
        <div class="cat-tag">${p.category}</div>
        <h2>${p.name}</h2>
        <div class="price">₦${formatPrice(p.price)}${p.oldPrice ? `<span class="old">₦${formatPrice(p.oldPrice)}</span>` : ''}</div>
        <p class="desc">${p.desc}</p>
        <button class="modal-add-btn" onclick="addToCart(${p.id}); closeModal();">Add to Cart — ₦${formatPrice(p.price)}</button>
      </div>
    </div>
  `;
  overlay.style.pointerEvents = 'all';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('open');
  overlay.style.pointerEvents = 'none';
  document.body.style.overflow = '';
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._hide);
  t._hide = setTimeout(() => t.classList.remove('show'), 2200);
}

function handleScroll() {
  revealAll();
  const nav = document.querySelector('nav');
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}

function handleNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  if (input.value.trim()) {
    showToast('Thanks for subscribing');
    input.value = '';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
});
