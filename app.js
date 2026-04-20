// ===== STATE =====
let cart = [];
let activeCategory = 'all';

// ===== DOM REFS =====
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartFooter = document.getElementById('cartFooter');
const cartCountEl = document.getElementById('cartCount');
const floatCount = document.getElementById('floatCount');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartTotal = document.getElementById('cartTotal');
const menuGrid = document.getElementById('menuGrid');
const dealsGrid = document.getElementById('dealsGrid');
const catTabs = document.getElementById('catTabs');
const navbar = document.getElementById('navbar');
const modalOverlay = document.getElementById('modalOverlay');

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderMenu('all');
  renderDeals();
  setupEventListeners();
});

// ===== RENDER MENU =====
function renderMenu(cat) {
  const items = cat === 'all' ? MENU_ITEMS : MENU_ITEMS.filter(i => i.cat === cat);
  menuGrid.innerHTML = items.map((item, idx) => `
    <div class="menu-card" style="animation-delay:${idx * 0.05}s">
      <div class="menu-card-img">
        <img src="${item.img}" alt="${item.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80'"/>
        ${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ''}
      </div>
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="menu-card-footer">
          <span class="price">Rs. ${item.price}</span>
          <button class="add-btn" onclick="addToCart(${item.id})">
            <i class="fas fa-plus"></i> Add
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== RENDER DEALS =====
function renderDeals() {
  dealsGrid.innerHTML = DEALS.map(deal => `
    <div class="deal-card">
      <div class="deal-num">${deal.num}</div>
      <h3>Combo Pack</h3>
      <div class="deal-items">
        ${deal.items.map(i => `<div class="deal-item"><i class="fas fa-circle"></i>${i}</div>`).join('')}
      </div>
      <div class="deal-footer">
        <div class="deal-price-wrap">
          <span class="deal-old-price">Rs. ${deal.oldPrice}</span>
          <span class="deal-price">Rs. ${deal.price}</span>
        </div>
        <button class="deal-add-btn" onclick="addDealToCart('${deal.id}')">
          <i class="fas fa-plus"></i> Add Deal
        </button>
      </div>
    </div>
  `).join('');
}

// ===== CART FUNCTIONS =====
function addToCart(itemId) {
  const item = MENU_ITEMS.find(i => i.id === itemId);
  if (!item) return;
  const existing = cart.find(c => c.id === itemId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCart();
  showToast(`<i class="fas fa-check"></i> ${item.name} added!`);
}

function addDealToCart(dealId) {
  const deal = DEALS.find(d => d.id === dealId);
  if (!deal) return;
  const cartItem = {
    id: 'deal_' + dealId,
    name: deal.num,
    desc: deal.items.join(', '),
    price: deal.price,
    img: deal.img,
    qty: 1
  };
  const existing = cart.find(c => c.id === 'deal_' + dealId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push(cartItem);
  }
  updateCart();
  showToast(`<i class="fas fa-check"></i> ${deal.num} added!`);
}

function removeFromCart(itemId) {
  cart = cart.filter(c => c.id !== itemId);
  updateCart();
}

function changeQty(itemId, delta) {
  const item = cart.find(c => c.id === itemId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(itemId);
  else updateCart();
}

function updateCart() {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  cartCountEl.textContent = count;
  floatCount.textContent = count;

  if (cart.length === 0) {
    cartItems.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-bag"></i><p>Your cart is empty</p></div>`;
    cartFooter.style.display = 'none';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" class="cart-item-img" onerror="this.src='https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80'"/>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>Rs. ${item.price}</p>
        </div>
        <div class="cart-qty">
          <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
        </div>
      </div>
    `).join('');
    cartFooter.style.display = 'block';
    cartSubtotal.textContent = `Rs. ${total}`;
    cartTotal.textContent = `Rs. ${total + 250}`;
  }
}

// ===== CART OPEN/CLOSE =====
function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// ===== CHECKOUT =====
function openCheckout() {
  if (cart.length === 0) { showToast('Your cart is empty!'); return; }
  closeCart();
  modalOverlay.classList.add('active');
}

function sendWhatsApp() {
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();

  if (!name || !address) {
    showToast('<i class="fas fa-exclamation-circle"></i> Please fill name & address');
    return;
  }

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const total = subtotal + 250;

  let msg = `🍔 *NEW ORDER – Foods Carnival*\n\n`;
  msg += `👤 *Customer:* ${name}\n`;
  if (phone) msg += `📞 *Phone:* ${phone}\n`;
  msg += `📍 *Address:* ${address}\n\n`;
  msg += `🛒 *Order Details:*\n`;
  msg += `──────────────────\n`;
  cart.forEach(item => {
    msg += `• ${item.name} × ${item.qty}  →  Rs. ${item.price * item.qty}\n`;
  });
  msg += `──────────────────\n`;
  msg += `💰 Subtotal: Rs. ${subtotal}\n`;
  msg += `🚚 Delivery: Rs. 250\n`;
  msg += `✅ *TOTAL: Rs. ${total}*\n\n`;
  msg += `_Thank you for ordering from Foods Carnival! 🎪_`;

  const waLink = `https://wa.me/923164640160?text=${encodeURIComponent(msg)}`;
  window.open(waLink, '_blank');

  // Clear cart after order
  cart = [];
  updateCart();
  modalOverlay.classList.remove('active');
  showToast('<i class="fas fa-check-circle"></i> Order sent! We\'ll confirm shortly.');
}

// ===== LOCATION =====
document.getElementById('getLocationBtn').addEventListener('click', () => {
  const status = document.getElementById('locationStatus');
  if (!navigator.geolocation) {
    status.textContent = 'Location not supported';
    return;
  }
  status.textContent = 'Getting location...';
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`);
        const data = await res.json();
        document.getElementById('custAddress').value = data.display_name || `${latitude}, ${longitude}`;
        status.textContent = '✅ Location set!';
      } catch {
        document.getElementById('custAddress').value = `Lat: ${latitude.toFixed(5)}, Lng: ${longitude.toFixed(5)}`;
        status.textContent = '✅ Location set!';
      }
    },
    () => { status.textContent = '❌ Could not get location'; }
  );
});

// ===== TOAST =====
function showToast(msg) {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.id = 'globalToast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = msg;
  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
  // Cart open/close
  document.getElementById('cartNavBtn').addEventListener('click', e => { e.preventDefault(); openCart(); });
  document.getElementById('floatCart').addEventListener('click', openCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  // Checkout
  document.getElementById('checkoutBtn').addEventListener('click', openCheckout);
  document.getElementById('sendWhatsApp').addEventListener('click', sendWhatsApp);
  document.getElementById('modalClose').addEventListener('click', () => modalOverlay.classList.remove('active'));
  modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) modalOverlay.classList.remove('active'); });

  // Category tabs
  catTabs.addEventListener('click', e => {
    const tab = e.target.closest('.cat-tab');
    if (!tab) return;
    document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeCategory = tab.dataset.cat;
    renderMenu(activeCategory);
  });

  // Navbar scroll
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Hamburger
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'));
  });
}

// Make global
window.addToCart = addToCart;
window.addDealToCart = addDealToCart;
window.changeQty = changeQty;
window.removeFromCart = removeFromCart;