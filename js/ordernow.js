/* BrewHaven Customer Order Now */
// Check Logged-in Customer
let currentCustomerId = localStorage.getItem("currentCustomerId");
if (!currentCustomerId) {
    alert("Please login first!");
    window.location.href = "login.html";
} else {
    initializeCheckout();
}
// Initialize Checkout
function initializeCheckout() {
    // Get Registered Customers
    let customers = JSON.parse(localStorage.getItem("customers")) || [];
    let customer = customers.find(function(item) {
        return item.id === currentCustomerId;
    });
    if (!customer) {
        alert("Customer account not found!");
        localStorage.removeItem("currentCustomerId");
        window.location.href = "login.html";
        return;
    }
    // Get Customer Cart
    let customerCarts = JSON.parse(localStorage.getItem("customerCarts")) || {};
    let cart = customerCarts[currentCustomerId] || [];
    // Check Empty Cart
    if (cart.length === 0) {
        alert("Your cart is empty!");
        window.location.href = "cart.html";
        return;
    }
    // Fill Customer Information
    document.getElementById("customerName").value = customer.name;
    document.getElementById("customerEmail").value = customer.email;
    document.getElementById("customerPhone").value = customer.phone;
    // Delivery Charge
    let deliveryCharge = 5;
    // Display Order Summary
    function displayOrderSummary() {
        let orderItems = document.getElementById("orderItems");
        let totalItems = 0;
        let subtotal = 0;
        orderItems.innerHTML = "";
        cart.forEach(function(item) {
            let quantity = Number(item.quantity) || 1;
            let price = Number(item.price) || 0;
            let itemTotal = quantity * price;
            totalItems += quantity;
            subtotal += itemTotal;
            orderItems.innerHTML += `
                <div class="order-product">
                    <div class="order-product-info">
                        <p class="order-product-name">${item.name}</p>
                        <p class="order-product-quantity">
                            Quantity: ${quantity}
                        </p>
                    </div>
                    <div class="order-product-price">
                        $ ${itemTotal.toFixed(2)}
                    </div>
                </div>
            `;
        });
        let grandTotal = subtotal + deliveryCharge;
        document.getElementById("totalItems").innerText = totalItems;
        document.getElementById("subtotal").innerText = subtotal.toFixed(2);
        document.getElementById("deliveryCharge").innerText = deliveryCharge.toFixed(2);
        document.getElementById("grandTotal").innerText = grandTotal.toFixed(2);
    }
    displayOrderSummary();
    // Place Order
    document.getElementById("checkoutForm").addEventListener("submit", function(event) {
        event.preventDefault();
        // Get Delivery Information
        let customerName = document.getElementById("customerName").value.trim();
        let customerPhone = document.getElementById("customerPhone").value.trim();
        let deliveryAddress = document.getElementById("deliveryAddress").value.trim();
        let paymentMethod = document.getElementById("paymentMethod").value;
        // Validate Information
        if (!customerName || !customerPhone || !deliveryAddress || !paymentMethod) {
            alert("Please fill in all required information!");
            return;
        }
        if (cart.length === 0) {
            alert("Your cart is empty!");
            window.location.href = "cart.html";
            return;
        }
        // Calculate Total
        let subtotal = cart.reduce(function(total, item) {
            return total + (Number(item.price) * (Number(item.quantity) || 1));
        }, 0);
        let grandTotal = subtotal + deliveryCharge;
        // Create New Order
        let newOrder = {
            orderId: "ORDER_" + Date.now(),
            customerId: currentCustomerId,
            customerName: customerName,
            customerEmail: customer.email,
            customerPhone: customerPhone,
            deliveryAddress: deliveryAddress,
            paymentMethod: paymentMethod,
            products: cart.map(function(item) {
                return {
                    id: item.id,
                    name: item.name,
                    price: Number(item.price),
                    quantity: Number(item.quantity) || 1,
                    image: item.image
                };
            }),
            subtotal: subtotal,
            deliveryCharge: deliveryCharge,
            total: grandTotal,
            status: "Pending",
            orderDate: new Date().toLocaleString()
        };
        // Get Existing Customer Orders
        let customerOrders = JSON.parse(localStorage.getItem("customerOrders")) || {};
        // Save Order Under Customer ID
        if (!customerOrders[currentCustomerId]) {
            customerOrders[currentCustomerId] = [];
        }
        customerOrders[currentCustomerId].push(newOrder);
        localStorage.setItem("customerOrders", JSON.stringify(customerOrders));
        // Clear Customer Cart
        customerCarts[currentCustomerId] = [];
        localStorage.setItem("customerCarts", JSON.stringify(customerCarts));
        // Success Message
        alert("Your order has been placed successfully!");
        // Go to My Orders Page
        window.location.href = "myorders.html";
    });
}
// Logout Customer
function logoutCustomer() {
    localStorage.removeItem("currentCustomerId");
    alert("You have logged out successfully!");
    window.location.href = "login.html";
}
