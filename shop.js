if (localStorage.getItem('franksLoggedIn') !== 'true') {
    window.location.href = 'login.html';
  }
  
  const glow = document.getElementById('cursorGlow');
  
  document.addEventListener('mousemove', (e) => {
    if (!glow) return;
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
  
  const products = {
    kitchen: [
      { name: 'Electric Kettle', price: 1500, img: 'assets/kettle.jpg' },
      { name: 'Blender', price: 3200, img: 'assets/blender.jpg' },
      { name: 'Microwave', price: 9500, img: 'assets/microwave.jpg' }
    ],
    cookers: [
      { name: 'Two Burner Cooker', price: 8500, img: 'assets/cooker2.jpg' },
      { name: 'Four Burner Cooker', price: 18500, img: 'assets/cooker4.jpg' }
    ],
    electronics: [
      { name: 'Smart TV', price: 20000, img: 'assets/tv.jpg' },
      { name: 'Headphones', price: 3500, img: 'assets/headphones.jpg' },
      { name: 'Bluetooth Speaker', price: 2800, img: 'assets/speaker.jpg' }
    ]
  };
  
  function getCart() {
    return JSON.parse(localStorage.getItem('franksCart')) || [];
  }
  
  function saveCart(cart) {
    localStorage.setItem('franksCart', JSON.stringify(cart));
    document.getElementById('cartCount').textContent = cart.length;
  }
  
  function addToCart(product) {
    const cart = getCart();
    cart.push(product);
    saveCart(cart);
    alert(product.name + ' added to cart');
  }
  
  function renderCards(items, elementId) {
    document.getElementById(elementId).innerHTML = items.map(item => `
      <div class="card">
        <img src="${item.img}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p class="price">KSh ${item.price}</p>
        <button class="cta" onclick='addToCart(${JSON.stringify(item)})'>Add to Cart</button>
      </div>
    `).join('');
  }
  
  renderCards(products.kitchen, 'kitchenGrid');
  renderCards(products.cookers, 'cookersGrid');
  renderCards(products.electronics, 'electronicsGrid');
  saveCart(getCart());
  
  document.getElementById('logoutBtn').addEventListener('click', function () {
    localStorage.removeItem('franksLoggedIn');
    window.location.href = 'login.html';
  });