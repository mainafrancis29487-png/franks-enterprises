const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cart = JSON.parse(localStorage.getItem('franksCart')) || [];

let total = 0;

if (cart.length === 0) {
  cartItems.innerHTML = '<p style="color:white;">Your cart is empty.</p>';
} else {
  cartItems.innerHTML = cart.map(item => {
    total += Number(item.price);
    return `
      <div class="card">
        <img src="${item.img}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p class="price">KSh ${item.price}</p>
      </div>
    `;
  }).join('');
}

cartTotal.textContent = total;