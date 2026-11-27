const CART_KEY = "greenbasket_cart";

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(id, name, price, qtyInputId) {
  const qtyInput = document.getElementById(qtyInputId);
  const quantity = Number(qtyInput.value);

  if (!Number.isInteger(quantity) || quantity <= 0) {
    alert("Please enter a valid positive whole number for quantity.");
    return;
  }

  const cart = getCart();
  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ id, name, price, quantity });
  }

  saveCart(cart);
  alert(`${name} (x${quantity}) added to cart!`);
}

function removeFromCart(id) {
  const cart = getCart().filter(item => item.id !== id);
  saveCart(cart);
  renderCart();
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  renderCart();
}

function renderCart() {
  const emptySection = document.getElementById("empty-cart-section");
  const contentSection = document.getElementById("cart-content-section");
  if (!emptySection || !contentSection) return; // Not on cart.html

  const cart = getCart();

  if (cart.length === 0) {
    emptySection.classList.remove("hidden");
    contentSection.classList.add("hidden");
    return;
  }

  emptySection.classList.add("hidden");
  contentSection.classList.remove("hidden");

  const tbody = document.getElementById("cart-items-body");
  tbody.innerHTML = "";

  const amounts = [];

  cart.forEach(item => {
    const amount = calculateProductAmount(item.price, item.quantity);
    amounts.push(amount);

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.price}</td>
      <td>${item.quantity}</td>
      <td>${amount}</td>
      <td><button class="btn-danger" onclick="removeFromCart(${item.id})">Remove</button></td>
    `;
    tbody.appendChild(row);
  });

  const subtotal = calculateCartTotal(amounts);
  document.getElementById("cart-subtotal").textContent = subtotal;

  // Sprint 3 Discount Display
  const discount = calculateDiscount(subtotal);
  const finalPayable = calculateFinalPayable(subtotal);

  document.getElementById("discount-row").classList.remove("hidden");
  document.getElementById("payable-row").classList.remove("hidden");
  document.getElementById("cart-discount").textContent = discount;
  document.getElementById("cart-final").textContent = finalPayable;
}

document.addEventListener("DOMContentLoaded", renderCart);