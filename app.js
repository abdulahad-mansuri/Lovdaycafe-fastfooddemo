'use strict';

const CAFE_WHATSAPP = '917765874433';
const CAFE_DISPLAY_PHONE = '077658 74433';

const MENU_ITEMS = [
  {
    id: 'zinger-classic',
    name: 'Classic Zinger Chicken Burger',
    category: 'burgers',
    diet: 'nonveg',
    price: 250,
    mrp: 299,
    bestseller: true,
    image: 'assets/burger-special.jpg',
    desc: 'Crispy golden-fried chicken zinger fillet with creamy mayo & signature thousand island sauce.'
  },
  {
    id: 'chicken-cheesy',
    name: 'Classic Chicken Cheesy Burger',
    category: 'burgers',
    diet: 'nonveg',
    price: 270,
    mrp: 320,
    bestseller: true,
    image: 'assets/hero-cafe.jpg',
    desc: 'Crunchy zinger fillet loaded with warm cheddar cheese dressing, cheese slice & crisp lettuce.'
  },
  {
    id: 'lovday-double-cheesy',
    name: 'Lovday Special Double Cheesy Burger',
    category: 'burgers',
    diet: 'nonveg',
    price: 310,
    mrp: 375,
    bestseller: true,
    image: 'assets/burger-special.jpg',
    desc: 'Double crispy chicken patty stacked with double melted cheese, smoky chipotle & jalapenos.'
  },
  {
    id: 'hot-tandoori-burger',
    name: 'Hot Tandoori Chicken Burger',
    category: 'burgers',
    diet: 'nonveg',
    price: 265,
    mrp: 315,
    bestseller: false,
    image: 'assets/hero-cafe.jpg',
    desc: 'Crispy chicken fillet glazed with smoky Ahmedabad-style tandoori mayo, crunchy onion & melted cheese.'
  },
  {
    id: 'crispy-veg-zinger',
    name: 'Crispy Veg Supreme Zinger',
    category: 'burgers',
    diet: 'veg',
    price: 169,
    mrp: 210,
    bestseller: false,
    image: 'assets/burger-special.jpg',
    desc: 'Herb-spiced crunchy veg patty, melted cheddar slice, fresh onion rings & thousand island.'
  },
  {
    id: 'paneer-peri-burger',
    name: 'Peri-Peri Paneer Crunch Burger',
    category: 'burgers',
    diet: 'veg',
    price: 199,
    mrp: 245,
    bestseller: false,
    image: 'assets/hero-cafe.jpg',
    desc: 'Crispy panko-crusted paneer slab tossed in fiery peri-peri glaze with cool mint mayo.'
  },
  {
    id: 'chicken-tikka-sandwich',
    name: 'Chicken Tikka Grilled Sandwich',
    category: 'sandwiches',
    diet: 'nonveg',
    price: 176,
    mrp: 215,
    bestseller: true,
    image: 'assets/sandwich-pizza.jpg',
    desc: 'Tender smoky grilled chicken tikka chunks, onions, capsicum & melted cheese in toasted bread.'
  },
  {
    id: 'chicken-spicy-sandwich',
    name: 'Chicken Spicy Peri-Peri Sandwich',
    category: 'sandwiches',
    diet: 'nonveg',
    price: 190,
    mrp: 230,
    bestseller: false,
    image: 'assets/sandwich-pizza.jpg',
    desc: 'Fiery shredded chicken tossed in red chilli garlic sauce with mozzarella pull.'
  },
  {
    id: 'lovday-3layer-club',
    name: 'Lovday 3-Layer Special Sandwich',
    category: 'sandwiches',
    diet: 'nonveg',
    price: 286,
    mrp: 345,
    bestseller: true,
    image: 'assets/sandwich-pizza.jpg',
    desc: 'Iconic triple-decker club loaded with grilled chicken, coleslaw, cheese slice & house sauces.'
  },
  {
    id: 'veg-cheese-club',
    name: 'Mumbai Masala Cheese Grill',
    category: 'sandwiches',
    diet: 'veg',
    price: 155,
    mrp: 190,
    bestseller: false,
    image: 'assets/sandwich-pizza.jpg',
    desc: 'Triple-layered spiced potato, fresh veggies, green chutney & double Amul cheese.'
  },
  {
    id: 'chicken-popcorn-bowl',
    name: 'Chicken Popcorn Cheesy Bowl',
    category: 'sides',
    diet: 'nonveg',
    price: 220,
    mrp: 270,
    bestseller: true,
    image: 'assets/popcorn-fries.jpg',
    desc: 'Bite-sized crispy chicken popcorn drenched in rich liquid cheddar & peri-peri seasoning.'
  },
  {
    id: 'loaded-peri-fries',
    name: 'Loaded Peri-Peri Cheese Fries',
    category: 'sides',
    diet: 'veg',
    price: 160,
    mrp: 205,
    bestseller: true,
    image: 'assets/popcorn-fries.jpg',
    desc: 'Golden crisp French fries topped with warm jalapeno cheese sauce & tangy chipotle drizzle.'
  },
  {
    id: 'cheesy-garlic-bread',
    name: 'Stuffed Cheesy Garlic Bread',
    category: 'sides',
    diet: 'veg',
    price: 149,
    mrp: 185,
    bestseller: false,
    image: 'assets/sandwich-pizza.jpg',
    desc: 'Fresh baked garlic breadsticks stuffed with sweet corn, jalapenos & stretchy mozzarella.'
  },
  {
    id: 'tandoori-chicken-pizza',
    name: 'Smoky Chicken Tikka Pizza (8")',
    category: 'sides',
    diet: 'nonveg',
    price: 295,
    mrp: 360,
    bestseller: false,
    image: 'assets/sandwich-pizza.jpg',
    desc: 'Fresh hand-tossed crust layered with tandoori sauce, grilled chicken, red onion & mozzarella.'
  },
  {
    id: 'margherita-burst',
    name: 'Double Cheese Margherita Pizza (8")',
    category: 'sides',
    diet: 'veg',
    price: 210,
    mrp: 260,
    bestseller: false,
    image: 'assets/sandwich-pizza.jpg',
    desc: 'Classic herb tomato base overflowing with stretchy mozzarella & cheddar cheese blend.'
  },
  {
    id: 'cold-coffee-frappe',
    name: 'Signature Cold Coffee Frappe',
    category: 'beverages',
    diet: 'veg',
    price: 140,
    mrp: 175,
    bestseller: true,
    image: 'assets/drinks-waffle.jpg',
    desc: 'Rich roasted espresso blended thick with vanilla ice cream & dark chocolate drizzle.'
  },
  {
    id: 'oreo-thick-shake',
    name: 'Crunchy Oreo Thick Shake',
    category: 'beverages',
    diet: 'veg',
    price: 165,
    mrp: 205,
    bestseller: false,
    image: 'assets/drinks-waffle.jpg',
    desc: 'Creamy Belgian chocolate base blended with crushed Oreo cookies & whipped cream.'
  },
  {
    id: 'belgian-choco-waffle',
    name: 'Belgian Dark Choco Waffle',
    category: 'beverages',
    diet: 'veg',
    price: 190,
    mrp: 235,
    bestseller: true,
    image: 'assets/drinks-waffle.jpg',
    desc: 'Warm crisp golden waffle drenched in melted dark chocolate, choco chips & vanilla scoop.'
  }
];

const COMBO_ITEMS = [
  {
    id: 'combo-zinger-fries',
    name: 'Zinger Craving Combo',
    diet: 'nonveg',
    price: 349,
    mrp: 430,
    desc: 'Classic Zinger Chicken Burger + Peri-Peri Fries + Chilled Cold Coffee'
  },
  {
    id: 'combo-squad-box',
    name: 'Late-Night Squad Box (For 2–3)',
    diet: 'nonveg',
    price: 649,
    mrp: 799,
    desc: '2 Classic Chicken Cheesy Burgers + Chicken Popcorn Bowl + 2 Cold Coffees'
  },
  {
    id: 'combo-veg-cafe',
    name: 'Cafe Chill Veg Combo',
    diet: 'veg',
    price: 399,
    mrp: 490,
    desc: 'Peri-Peri Paneer Burger + Loaded Cheese Fries + Oreo Thick Shake'
  }
];

const ALL_CATALOG = [...MENU_ITEMS, ...COMBO_ITEMS];

const state = {
  category: 'all',
  diet: 'all',
  search: '',
  mode: 'Delivery',
  cart: {}
};

// Elements
const menuGrid = document.getElementById('menuGrid');
const comboList = document.getElementById('comboList');
const headerCartCount = document.getElementById('headerCartCount');
const floatingCartBar = document.getElementById('floatingCartBar');
const floatingCartSummary = document.getElementById('floatingCartSummary');
const cartDrawer = document.getElementById('cartDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const cartItemsList = document.getElementById('cartItemsList');
const billSubtotal = document.getElementById('billSubtotal');
const billSavings = document.getElementById('billSavings');
const billTotal = document.getElementById('billTotal');
const toastEl = document.getElementById('toast');

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

function getItemById(id) {
  return ALL_CATALOG.find((item) => item.id === id);
}

function addToCart(id, delta = 1) {
  const nextQty = (state.cart[id] || 0) + delta;
  if (nextQty <= 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = nextQty;
    if (delta > 0) {
      const item = getItemById(id);
      if (item) showToast(`Added ${item.name}`);
    }
  }
  renderMenu();
  renderCombos();
  renderCart();
}

function getCartTotals() {
  let count = 0;
  let subtotal = 0;
  let mrpTotal = 0;

  for (const [id, qty] of Object.entries(state.cart)) {
    const item = getItemById(id);
    if (!item) continue;
    count += qty;
    subtotal += item.price * qty;
    mrpTotal += (item.mrp || item.price) * qty;
  }
  return { count, subtotal, savings: Math.max(0, mrpTotal - subtotal) };
}

function renderActionButton(item) {
  const qty = state.cart[item.id] || 0;
  if (qty === 0) {
    return `<button class="add-btn" data-add="${item.id}" type="button">+ Add</button>`;
  }
  return `
    <div class="qty-control">
      <button type="button" data-dec="${item.id}" aria-label="Decrease quantity">−</button>
      <span>${qty}</span>
      <button type="button" data-inc="${item.id}" aria-label="Increase quantity">+</button>
    </div>
  `;
}

function renderMenu() {
  const query = state.search.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((item) => {
    const catMatch = state.category === 'all' || item.category === state.category;
    const dietMatch = state.diet === 'all' || item.diet === state.diet;
    const queryMatch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query);
    return catMatch && dietMatch && queryMatch;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = `
      <div class="empty-state">
        No dishes matched your filter. Try clearing your search or switching to "All Items".
      </div>
    `;
    return;
  }

  menuGrid.innerHTML = filtered
    .map((item) => {
      const dietClass = item.diet === 'veg' ? 'diet-veg' : 'diet-nonveg';
      const dietLabel = item.diet === 'veg' ? 'Veg' : 'Non-Veg';
      const saveAmount = Math.max(0, (item.mrp || item.price) - item.price);
      return `
        <article class="menu-card">
          <div class="menu-card-media">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
            <div class="menu-card-top">
              <span class="diet-tag ${dietClass}">
                <span class="diet-square"></span>
                ${dietLabel}
              </span>
              ${item.bestseller ? '<span class="bestseller-badge">★ Bestseller</span>' : ''}
            </div>
          </div>
          <div class="menu-card-body">
            <div>
              <h3>${item.name}</h3>
              <p>${item.desc}</p>
            </div>
            <div class="menu-card-bottom">
              <div class="price-wrap">
                <div style="display: flex; align-items: baseline; gap: 7px;">
                  <span class="price">₹${item.price}</span>
                  <span class="price-mrp">₹${item.mrp}</span>
                </div>
                ${saveAmount > 0 ? `<span class="save-pill">Save ₹${saveAmount} direct</span>` : ''}
              </div>
              ${renderActionButton(item)}
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderCombos() {
  comboList.innerHTML = COMBO_ITEMS.map((combo) => `
    <div class="combo-row">
      <div>
        <h4>${combo.name} <span style="color: var(--gold); font-size: 0.85rem;">• ₹${combo.price}</span></h4>
        <p>${combo.desc}</p>
      </div>
      ${renderActionButton(combo)}
    </div>
  `).join('');
}

function renderCart() {
  const { count, subtotal, savings } = getCartTotals();
  headerCartCount.textContent = String(count);
  floatingCartSummary.textContent = `${count} ${count === 1 ? 'item' : 'items'} • ₹${subtotal}`;
  floatingCartBar.classList.toggle('visible', count > 0);

  billSubtotal.textContent = `₹${subtotal}`;
  billSavings.textContent = `− ₹${savings}`;
  billTotal.textContent = `₹${subtotal}`;

  if (count === 0) {
    cartItemsList.innerHTML = `
      <div class="empty-state" style="padding: 24px 16px;">
        Your bag is empty. Add crispy Zingers, sandwiches, or thick shakes from the menu!
      </div>
    `;
    return;
  }

  cartItemsList.innerHTML = Object.entries(state.cart)
    .map(([id, qty]) => {
      const item = getItemById(id);
      if (!item) return '';
      return `
        <div class="cart-item-row">
          <div class="cart-item-meta">
            <h4>${item.name}</h4>
            <span>₹${item.price} × ${qty} = <strong>₹${item.price * qty}</strong></span>
          </div>
          <div class="qty-control">
            <button type="button" data-dec="${item.id}" aria-label="Decrease quantity">−</button>
            <span>${qty}</span>
            <button type="button" data-inc="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `;
    })
    .join('');
}

function openCart() {
  cartDrawer.classList.add('open');
  drawerBackdrop.classList.add('open');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  drawerBackdrop.classList.remove('open');
}

function updateAddressFieldForMode() {
  const group = document.getElementById('addressFieldGroup');
  const label = document.getElementById('addressLabel');
  const input = document.getElementById('custAddress');

  if (state.mode === 'Delivery') {
    group.style.display = 'flex';
    label.textContent = 'Delivery Address *';
    input.placeholder = 'Flat / Society / Landmark in Ahmedabad';
    input.required = true;
  } else if (state.mode === 'Dine-In') {
    group.style.display = 'flex';
    label.textContent = 'Table Number *';
    input.placeholder = 'e.g. Table 4';
    input.required = true;
  } else {
    group.style.display = 'none';
    input.required = false;
  }
}

function openTicketModal(title, subtitle, text) {
  const modal = document.getElementById('ticketModal');
  document.getElementById('ticketTitle').textContent = title;
  document.getElementById('ticketSubtitle').textContent = subtitle;
  document.getElementById('ticketPreviewText').textContent = text;

  const waUrl = `https://wa.me/${CAFE_WHATSAPP}?text=${encodeURIComponent(text)}`;
  document.getElementById('ticketWaLink').href = waUrl;
  modal.classList.add('open');

  window.open(waUrl, '_blank', 'noopener');
}

function handlePlaceOrder() {
  const { count, subtotal, savings } = getCartTotals();
  if (count === 0) {
    showToast('Please add at least 1 item to your bag first.');
    return;
  }

  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const branch = document.getElementById('custBranch').value;
  const address = document.getElementById('custAddress').value.trim();
  const payment = document.getElementById('custPayment').value;
  const notes = document.getElementById('custNotes').value.trim();

  if (!name || !phone) {
    showToast('Please enter your name and mobile number.');
    return;
  }
  if ((state.mode === 'Delivery' || state.mode === 'Dine-In') && !address) {
    showToast(state.mode === 'Delivery' ? 'Please enter your delivery address.' : 'Please enter your table number.');
    return;
  }

  const lines = Object.entries(state.cart).map(([id, qty], index) => {
    const item = getItemById(id);
    return `${index + 1}. ${item.name} × ${qty} — ₹${item.price * qty}`;
  });

  const orderId = 'LC' + Math.floor(1000 + Math.random() * 9000);
  const ticketText = [
    `*LOVDAY CAFE & FAST FOOD — NEW ORDER*`,
    `Order ID: #${orderId}`,
    `Order Type: ${state.mode}`,
    `Outlet: ${branch}`,
    `------------------------`,
    ...lines,
    `------------------------`,
    `Total Payable: *₹${subtotal}* (Saved ₹${savings} direct!)`,
    `Payment: ${payment}`,
    `Customer: ${name} (${phone})`,
    state.mode === 'Delivery' ? `Address: ${address}` : null,
    state.mode === 'Dine-In' ? `Table No: ${address}` : null,
    notes ? `Note: ${notes}` : null
  ]
    .filter(Boolean)
    .join('\n');

  closeCart();
  openTicketModal(
    `Order #${orderId} Ready!`,
    `Sending straight to Lovday Cafe WhatsApp (${CAFE_DISPLAY_PHONE}).`,
    ticketText
  );
}

// Event Delegation for Add / +/- buttons
document.addEventListener('click', (event) => {
  const addBtn = event.target.closest('[data-add]');
  if (addBtn) {
    addToCart(addBtn.dataset.add, 1);
    return;
  }
  const incBtn = event.target.closest('[data-inc]');
  if (incBtn) {
    addToCart(incBtn.dataset.inc, 1);
    return;
  }
  const decBtn = event.target.closest('[data-dec]');
  if (decBtn) {
    addToCart(decBtn.dataset.dec, -1);
    return;
  }
  const jumpCard = event.target.closest('[data-jump-cat]');
  if (jumpCard) {
    const cat = jumpCard.dataset.jumpCat;
    state.category = cat;
    document.querySelectorAll('#categoryTabs .tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === cat);
    });
    renderMenu();
    document.getElementById('categoryTabs').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});

// Category Tabs
document.getElementById('categoryTabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;
  state.category = btn.dataset.category;
  document.querySelectorAll('#categoryTabs .tab-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  renderMenu();
});

// Diet Filter
document.getElementById('dietPills').addEventListener('click', (e) => {
  const btn = e.target.closest('.diet-pill');
  if (!btn) return;
  state.diet = btn.dataset.diet;
  document.querySelectorAll('#dietPills .diet-pill').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  renderMenu();
});

// Search
document.getElementById('menuSearch').addEventListener('input', (e) => {
  state.search = e.target.value;
  renderMenu();
});

// Order Mode Tabs
document.getElementById('orderModeTabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.mode-tab');
  if (!btn) return;
  state.mode = btn.dataset.mode;
  document.querySelectorAll('#orderModeTabs .mode-tab').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  updateAddressFieldForMode();
});

// Hero Quick Add Combo
document.getElementById('heroQuickAddBtn').addEventListener('click', () => {
  addToCart('combo-zinger-fries', 1);
  openCart();
});

// Cart Drawer Controls
document.getElementById('openCartBtn').addEventListener('click', openCart);
document.getElementById('floatingOpenCartBtn').addEventListener('click', openCart);
document.getElementById('closeCartBtn').addEventListener('click', closeCart);
drawerBackdrop.addEventListener('click', closeCart);
document.getElementById('placeOrderBtn').addEventListener('click', handlePlaceOrder);

// Mobile Menu Toggle
document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});
document.querySelectorAll('#navLinks a').forEach((link) => {
  link.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'));
});

// Table Reservation Form
const resDateInput = document.getElementById('resDate');
resDateInput.valueAsDate = new Date();

document.getElementById('reservationForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('resName').value.trim();
  const phone = document.getElementById('resPhone').value.trim();
  const branch = document.getElementById('resBranch').value;
  const guests = document.getElementById('resGuests').value;
  const date = resDateInput.value;
  const time = document.getElementById('resTime').value;
  const note = document.getElementById('resNote').value.trim();

  const text = [
    `*LOVDAY CAFE — TABLE RESERVATION*`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Outlet: ${branch}`,
    `Guests: ${guests}`,
    `Date: ${date}`,
    `Time: ${time}`,
    note ? `Note: ${note}` : null
  ]
    .filter(Boolean)
    .join('\n');

  openTicketModal(
    'Table Request Ready!',
    `Confirm your reservation directly on Lovday Cafe WhatsApp (${CAFE_DISPLAY_PHONE}).`,
    text
  );
});

// QR Menu Modal
const qrModal = document.getElementById('qrModal');
function openQrModal() {
  const url = window.location.href.split('#')[0];
  document.getElementById('qrUrlLabel').textContent = url;
  document.getElementById('qrCodeImg').src =
    `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`;
  qrModal.classList.add('open');
}
document.getElementById('openQrBtn').addEventListener('click', openQrModal);
document.getElementById('mobileQrLink').addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('navLinks').classList.remove('open');
  openQrModal();
});
document.getElementById('closeQrModal').addEventListener('click', () => qrModal.classList.remove('open'));
document.getElementById('copyMenuLinkBtn').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(window.location.href.split('#')[0]);
    showToast('Menu link copied!');
  } catch {
    showToast('Copy the link from your address bar.');
  }
});

// Ticket Modal Controls
const ticketModal = document.getElementById('ticketModal');
document.getElementById('closeTicketModal').addEventListener('click', () => ticketModal.classList.remove('open'));
document.getElementById('copyTicketBtn').addEventListener('click', async () => {
  const txt = document.getElementById('ticketPreviewText').textContent;
  try {
    await navigator.clipboard.writeText(txt);
    showToast('Order ticket copied!');
  } catch {
    showToast('Select and copy the text manually.');
  }
});

// Close modals on backdrop click
[qrModal, ticketModal].forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });
});

// Init
document.getElementById('yearNow').textContent = new Date().getFullYear();
updateAddressFieldForMode();
renderMenu();
renderCombos();
renderCart();
