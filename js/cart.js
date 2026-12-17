/* BrewHaven Customer Cart */
// Check Logged-in Customer
let currentCustomerId = localStorage.getItem("currentCustomerId");
if (!currentCustomerId) {
    alert("Please login first!");
    window.location.href = "login.html";
}
// Get Customer Cart
let customerCarts = JSON.parse(localStorage.getItem("customerCarts")) || [];
let cart = customerCarts[currentCustomerId] || [];
// Display Cart Products
function displayCart() {
    let cartItems = document.getElementById("cartItems");
    let totalItems = 0;
    let subtotal = 0;
    cartItems.innerHTML = "";
    // Check Empty Cart
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your Cart is Empty!</h3>
                <p>You haven't added any products yet.</p>
                <a href="menu.html">Browse Menu</a>
            </div>
        `;
        document.getElementById("totalItems").innerText = 0;
        document.getElementById("subtotal").innerText = "0.00";
        document.getElementById("totalPrice").innerText = "0.00";
        document.getElementById("checkoutBtn").disabled = true;
        return;
    }
    // Display Each Product
    cart.forEach(function(item, index) {
        let quantity = Number(item.quantity) || 1;
        let price = Number(item.price) || 0;
        let itemTotal = price * quantity;
        totalItems += quantity;
        subtotal += itemTotal;
        let imageHTML = item.image
            ? `<img src="${item.image}" alt="${item.name}">`
            : "";
        cartItems.innerHTML += `
            <div class="cart-item">
                ${imageHTML}
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="item-price">$ ${price.toFixed(2)}</p>
                    <div class="quantity-controls">
                        <button class="quantity-btn"
                            onclick="changeQuantity(${index}, -1)">-</button>
                        <span class="quantity">${quantity}</span>
                        <button class="quantity-btn"
                            onclick="changeQuantity(${index}, 1)">+</button>
                    </div>
                    <button class="remove-btn"
                        onclick="removeFromCart(${index})">
                        Remove
                    </button>
                </div>
                <div class="item-total">
                    <strong>$ ${itemTotal.toFixed(2)}</strong>
                </div>
            </div>
        `;
    });
    // Update Order Summary
    document.getElementById("totalItems").innerText = totalItems;
    document.getElementById("subtotal").innerText = subtotal.toFixed(2);
    document.getElementById("totalPrice").innerText = subtotal.toFixed(2);
    document.getElementById("checkoutBtn").disabled = false;
}
// Save Customer Cart
function saveCart() {
    customerCarts[currentCustomerId] = cart;
    localStorage.setItem("customerCarts", JSON.stringify(customerCarts));
}
// Change Product Quantity
function changeQuantity(index, change) {
    cart[index].quantity = (Number(cart[index].quantity) || 1) + change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    displayCart();
}
// Remove Product From Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    displayCart();
}
// Proceed To Checkout
document.getElementById("checkoutBtn").addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    window.location.href = "ordernow.html";
});
// Logout Customer
function logoutCustomer() {
    localStorage.removeItem("currentCustomerId");
    alert("You have logged out successfully!");
    window.location.href = "login.html";
}
// Initial Display
displayCart();
