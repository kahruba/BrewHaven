/* BrewHaven Customer My Orders */
// Check Logged-in Customer
let currentCustomerId = localStorage.getItem("currentCustomerId");
if (!currentCustomerId) {
    alert("Please login first!");
    window.location.href = "login.html";
} else {
    displayOrders();
}
// Escape HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];
    });
}
// Display Customer Orders
function displayOrders() {
    let ordersContainer = document.getElementById("ordersContainer");
    let customerOrders = JSON.parse(localStorage.getItem("customerOrders")) || {};
    // Get Only Logged-in Customer Orders
    let orders = customerOrders[currentCustomerId] || [];
    // Check Empty Orders
    if (!Array.isArray(orders) || orders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="empty-orders">
                <h3>No Orders Yet!</h3>
                <p>You haven't placed any orders yet.</p>
                <a href="menu.html">Explore Our Menu</a>
            </div>
        `;
        return;
    }
    // Latest Orders First
    orders = [...orders].reverse();
    // Display Each Order
    orders.forEach(function(order) {
        let productsHTML = "";
        // Display Products
        (Array.isArray(order.products) ? order.products : []).forEach(function(product) {
            let quantity = Number(product.quantity) || 1;
            let price = Number(product.price) || 0;
            let itemTotal = price * quantity;
            productsHTML += `
                <div class="order-product">
                    <div class="product-info">
                        <p class="product-name">
                            ${escapeHTML(product.name)}
                        </p>
                        <p class="product-quantity">
                            Quantity: ${quantity}
                        </p>
                    </div>
                    <div class="product-price">
                        $ ${itemTotal.toFixed(2)}
                    </div>
                </div>
            `;
        });
        // Order Status
        let status = String(order.status || "Pending").toLowerCase();
        let statusClass = "status-pending";
        if (status === "processing") {
            statusClass = "status-processing";
        }
        else if (status === "completed") {
            statusClass = "status-completed";
        }
        // Create Order Card
        ordersContainer.innerHTML += `
            <div class="order-card">
                <div class="order-header">
                    <div>
                        <p class="order-id">
                            Order ID: ${escapeHTML(order.orderId)}
                        </p>
                        <p class="order-date">
                            Order Date: ${escapeHTML(order.orderDate)}
                        </p>
                    </div>
                    <span class="order-status ${statusClass}">
                        ${escapeHTML(order.status || "Pending")}
                    </span>
                </div>
                <div class="order-products">
                    ${productsHTML}
                </div>
                <div class="order-details">
                    <div class="detail-row">
                        <span>Customer Name</span>
                        <span>${escapeHTML(order.customerName)}</span>
                    </div>
                    <div class="detail-row">
                        <span>Phone Number</span>
                        <span>${escapeHTML(order.customerPhone)}</span>
                    </div>
                    <div class="detail-row">
                        <span>Delivery Address</span>
                        <span>${escapeHTML(order.deliveryAddress)}</span>
                    </div>
                    <div class="detail-row">
                        <span>Payment Method</span>
                        <span>${escapeHTML(order.paymentMethod)}</span>
                    </div>
                    <div class="detail-row">
                        <span>Subtotal</span>
                        <span>
                            $ ${Number(order.subtotal || 0).toFixed(2)}
                        </span>
                    </div>
                    <div class="detail-row">
                        <span>Delivery Charge</span>
                        <span>
                            $ ${Number(order.deliveryCharge || 0).toFixed(2)}
                        </span>
                    </div>
                    <div class="detail-row order-total">
                        <span>Grand Total</span>
                        <span>
                            $ ${Number(order.total || 0).toFixed(2)}
                        </span>
                    </div>
                </div>
            </div>
        `;
    });
}
// Customer Logout
function logoutCustomer() {
    let confirmLogout = confirm("Are you sure you want to logout?");
    if (confirmLogout) {
        localStorage.removeItem("currentCustomerId");
        alert("You have successfully logged out!");
        window.location.href = "login.html";
    }
}


