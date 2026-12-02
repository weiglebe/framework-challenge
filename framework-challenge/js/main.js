const menu = [
  {id: 1, name: 'The Brooklyn Burger', price: 13, category: 'mains', icon: '🍔', description: 'Beef patty, cheddar, lettuce, pickles and house sauce.', veg: false},
  {id: 2, name: 'Crispy Chicken Sandwich', price: 12, category: 'mains', icon: '🥪', description: 'Crispy chicken, slaw and spicy mayo on a toasted bun.', veg: false},
  {id: 3, name: 'Garden Bowl', price: 11, category: 'mains', icon: '🥗', description: 'Mixed greens, chickpeas, tomatoes and lemon dressing.', veg: true},
  {id: 4, name: 'Grilled Cheese', price: 9, category: 'mains', icon: '🧀', description: 'Melted cheddar on golden toasted sourdough.', veg: true},
  {id: 5, name: 'House Fries', price: 5, category: 'sides', icon: '🍟', description: 'Crispy fries with sea salt and house sauce.', veg: true},
  {id: 6, name: 'Side Salad', price: 5, category: 'sides', icon: '🥬', description: 'Fresh greens and a light vinaigrette.', veg: true},
  {id: 7, name: 'Fresh Lemonade', price: 4, category: 'drinks', icon: '🍋', description: 'Freshly squeezed lemonade served over ice.', veg: true},
  {id: 8, name: 'Chocolate Chip Cookie', price: 3, category: 'drinks', icon: '🍪', description: 'A warm cookie with dark chocolate chips.', veg: true}
];
let category = 'all';
let vegetarian = false;
let cart = {};
const money = amount => '$' + amount.toFixed(2);
const menuItems = document.getElementById('menu-items');
const cartItems = document.getElementById('cart');
const confirmation = document.getElementById('confirmation');

// Build the menu using Bootstrap cards and grid columns.
function showMenu() {
  const items = menu.filter(item => (category === 'all' || item.category === category) && (!vegetarian || item.veg));
  menuItems.innerHTML = items.map(item => `
    <div class="col-sm-6 col-lg-4 col-xl-3">
      <article class="card menu-card h-100">
        <div class="food-art ${item.category}" aria-hidden="true">${item.icon}</div>
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between gap-2"><h3 class="h5">${item.name}</h3><span class="fw-bold">${money(item.price)}</span></div>
          <p class="small text-secondary">${item.description}</p>
          ${item.veg ? '<p><span class="badge text-bg-success">Vegetarian</span></p>' : ''}
          <button class="btn btn-outline-dark mt-auto" type="button" data-add="${item.id}" aria-label="Add ${item.name} to order">Add to order</button>
        </div>
      </article>
    </div>`).join('') || '<p>No items match this filter.</p>';
}
function showCart() {
  let total = 0;
  let count = 0;
  cartItems.innerHTML = '';
  menu.forEach(item => {
    const quantity = cart[item.id] || 0;
    if (!quantity) return;
    total += item.price * quantity;
    count += quantity;
    cartItems.innerHTML += `<div class="border-bottom py-3"><div class="d-flex justify-content-between"><strong>${item.name}</strong><span>${money(item.price * quantity)}</span></div><div class="d-flex align-items-center gap-2 mt-2"><button class="btn btn-sm btn-outline-dark" data-change="-1" data-id="${item.id}" aria-label="Remove one ${item.name}" type="button">−</button><span>${quantity}</span><button class="btn btn-sm btn-outline-dark" data-change="1" data-id="${item.id}" aria-label="Add one ${item.name}" type="button">+</button></div></div>`;
  });
  if (!count) cartItems.innerHTML = '<p class="text-secondary">Your order is empty. Add something from the menu!</p>';
  document.getElementById('total').textContent = money(total);
  document.getElementById('count').textContent = count;
  document.getElementById('checkout').disabled = !count;
}
document.getElementById('filters').addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  category = button.dataset.category;
  document.querySelectorAll('[data-category]').forEach(tab => {
    tab.classList.toggle('active', tab === button);
    tab.setAttribute('aria-pressed', String(tab === button));
  });
  showMenu();
});
document.getElementById('vegetarian').addEventListener('click', event => {
  vegetarian = !vegetarian;
  event.currentTarget.setAttribute('aria-pressed', String(vegetarian));
  event.currentTarget.classList.toggle('active', vegetarian);
  showMenu();
});
menuItems.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const id = Number(button.dataset.add);
  cart[id] = (cart[id] || 0) + 1;
  confirmation.classList.add('d-none');
  showCart();
  document.getElementById('toast-message').textContent = menu.find(item => item.id === id).name + ' added to your order.';
  bootstrap.Toast.getOrCreateInstance(document.getElementById('added-toast')).show();
});
cartItems.addEventListener('click', event => {
  const button = event.target.closest('[data-change]');
  if (!button) return;
  const id = button.dataset.id;
  cart[id] = Math.max(0, (cart[id] || 0) + Number(button.dataset.change));
  showCart();
  const nextButton = cartItems.querySelector(`[data-id="${id}"][data-change="${button.dataset.change}"]`);
  (nextButton || document.getElementById('pickup')).focus();
});
document.getElementById('pickup-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!Object.values(cart).some(quantity => quantity > 0)) return;
  confirmation.textContent = 'Demo order confirmed! Pickup: ' + document.getElementById('pickup').value + '. No real order was sent.';
  confirmation.classList.remove('d-none');
  cart = {};
  showCart();
  event.target.reset();
});
showMenu();
showCart();
