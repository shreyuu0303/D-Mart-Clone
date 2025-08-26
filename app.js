const products = [
  { id: 1, name: "Milk", price: 40, img: "images/milk.jpg" },
  { id: 2, name: "Eggs", price: 60, img: "images/eggs.jpg" },
  { id: 3, name: "Bread", price: 30, img: "images/bread.jpg" },
  { id: 4, name: "Rice", price: 120, img: "images/rice.jpg" },
  { id: 5, name: "Apple", price: 150, img: "images/apple.jpg" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts() {
  const container = document.getElementById("product-list");
  if (!container) return;

  container.innerHTML = products.map(p => `
    <div class="product-card">
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join('');
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}

function displayCart() {
  const container = document.getElementById("cart-items");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = "<h2>Your cart is empty 🛒</h2>";
    return;
  }

  container.innerHTML = cart.map(p => `
    <div class="product-card">
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
    </div>
  `).join('');
}

// Dark mode
document.getElementById("darkModeToggle")?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Pay button
document.getElementById("payBtn")?.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }
  alert("✅ Payment successful!");
  cart = [];
  localStorage.removeItem("cart");
  displayCart();
});

// Run on page load
displayProducts();
displayCart();
