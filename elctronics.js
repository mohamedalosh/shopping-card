
const cartContainer = document.getElementById('cart-container');
const toggleCartBtn = document.getElementById('toggle-cart');
const cartItemsList = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartTotalItems = document.getElementById('cart-total-items');
const clearCartBtn = document.getElementById('clear-cart');

let cart = [];


toggleCartBtn.addEventListener('click', () => {
  cartContainer.style.display =
    cartContainer.style.display === 'none' ? 'block' : 'none';
});


document.querySelectorAll('.add-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const product = button.closest('.prodct');
    const id = product.dataset.id;
    const name = product.querySelector('h3').textContent;
    const price = parseFloat(product.dataset.price);

    const existingItem = cart.find((item) => item.id === id);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({ id, name, price, quantity: 1 });
    }

    updateCart();
  });
});


document.querySelectorAll('.remove-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const product = button.closest('.prodct');
    const id = product.dataset.id;

    const existingItem = cart.find((item) => item.id === id);

    if (existingItem) {
      existingItem.quantity--;

      if (existingItem.quantity <= 0) {
        cart = cart.filter((item) => item.id !== id);
      }
    }

    updateCart();
  });
});


clearCartBtn.addEventListener('click', () => {
  cart = [];
  updateCart();
});

function updateCart() {
  cartItemsList.innerHTML = '';
  let totalPrice = 0;
  let totalItems = 0;

  cart.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = `${item.name} × ${item.quantity} - ${
      item.price * item.quantity
    } جنيه`;
    cartItemsList.appendChild(li);

    totalPrice += item.price * item.quantity;
    totalItems += item.quantity;
  });

  cartTotalPrice.textContent = totalPrice;
  cartTotalItems.textContent = totalItems;
}

const searchInput = document.getElementById('search-name');
const minPriceInput = document.getElementById('min-price');
const maxPriceInput = document.getElementById('max-price');
const clearFiltersBtn = document.getElementById('clear-filters');
const products = document.querySelectorAll('.prodct');

searchInput.addEventListener('input', filterProducts);
minPriceInput.addEventListener('input', filterProducts);
maxPriceInput.addEventListener('input', filterProducts);

function filterProducts() {
  const searchValue = searchInput.value.trim().toLowerCase();
  const minPrice = parseFloat(minPriceInput.value) || 0;
  const maxPrice = parseFloat(maxPriceInput.value) || Infinity;

  products.forEach((product) => {
    const name = product.querySelector('h3').textContent.toLowerCase();
    const price = parseFloat(product.dataset.price);

    const matchesName = searchValue ? name.includes(searchValue) : true;
    const matchesPrice = price >= minPrice && price <= maxPrice;

    product.style.display = matchesName && matchesPrice ? 'flex' : 'none';
  });
}

clearFiltersBtn.addEventListener('click', () => {
  searchInput.value = '';
  minPriceInput.value = '';
  maxPriceInput.value = '';

  products.forEach((product) => {
    product.style.display = 'flex';
  });
});
