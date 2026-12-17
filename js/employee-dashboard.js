/* BrewHaven Employee Dashboard */
// =====================================
// Check Employee Login
// =====================================
let currentEmployee = JSON.parse(localStorage.getItem("currentEmployee"));
if (!currentEmployee || currentEmployee.role !== "employee") {
    alert("Please login first!");
    window.location.href = "employee-login.html";
}
// =====================================
// Display Employee Name
// =====================================
if (currentEmployee) {
    document.getElementById("welcomeName").textContent = currentEmployee.name;
}
// =====================================
// Store All Orders
// =====================================
let allOrders = [];
// =====================================
// Escape HTML
// =====================================
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };
        return entities[character];
    });
}
// =====================================
// Load Customer Orders
// =====================================
function loadOrders() {
    let customerOrders = JSON.parse(localStorage.getItem("customerOrders")) || {};
    allOrders = [];
    // Get Orders From Every Customer
    Object.entries(customerOrders).forEach(function([customerId, orders]) {
        if (!Array.isArray(orders)) {
            return;
        }
        orders.forEach(function(order, index) {
            allOrders.push({
                ...order,
                customerId: customerId,
                orderIndex: index,
                orderId: order.orderId || order.id || `ORD-${customerId}-${index + 1}`
            });
        });
    });
    // Update Statistics
    updateStatistics();
    // Display Orders
    displayOrders();
}
// =====================================
// Update Dashboard Statistics
// =====================================
function updateStatistics() {
    let total = allOrders.length;
    let pending = 0;
    let processing = 0;
    let completed = 0;
    allOrders.forEach(function(order) {
        let status = (order.status || "Pending").toLowerCase();
        if (status === "pending") {
            pending++;
        }
        else if (status === "processing") {
            processing++;
        }
        else if (status === "completed") {
            completed++;
        }
    });
    document.getElementById("totalOrders").textContent = total;
    document.getElementById("pendingOrders").textContent = pending;
    document.getElementById("processingOrders").textContent = processing;
    document.getElementById("completedOrders").textContent = completed;
}
// =====================================
// Display Orders
// =====================================
function displayOrders() {
    let tableBody = document.getElementById("ordersTableBody");
    let searchValue = document.getElementById("searchOrder").value.toLowerCase();
    let statusFilter = document.getElementById("statusFilter").value;
    let filteredOrders = allOrders.filter(function(order) {
        let customerName = String(order.customerName || "").toLowerCase();
        let orderId = String(order.orderId || "").toLowerCase();
        let status = order.status || "Pending";
        let matchesSearch =
            customerName.includes(searchValue) ||
            orderId.includes(searchValue);
        let matchesStatus =
            statusFilter === "All" || status === statusFilter;
        return matchesSearch && matchesStatus;
    });
    if (filteredOrders.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center py-4">
                    No orders found.
                </td>
            </tr>
        `;
        return;
    }
    tableBody.innerHTML = filteredOrders.map(function(order, rowNumber) {
        let status = order.status || "Pending";
        let statusClass = "status-pending";
        if (status === "Processing") {
            statusClass = "status-processing";
        }
        else if (status === "Completed") {
            statusClass = "status-completed";
        }
        return `
            <tr>
                <td>${escapeHTML(order.orderId)}</td>
                <td>${escapeHTML(order.customerName || "N/A")}</td>
                <td>${escapeHTML(order.customerPhone || "N/A")}</td>
                <td>${escapeHTML(order.orderDate || "N/A")}</td>
                <td>$${escapeHTML(order.total ?? 0)}</td>
                <td>${escapeHTML(order.paymentMethod || "N/A")}</td>
                <td>
                    <select
                        class="status-select ${statusClass}"
                        data-customer-id="${escapeHTML(order.customerId)}"
                        data-order-index="${order.orderIndex}">
                        <option value="Pending" ${status === "Pending" ? "selected" : ""}>
                            Pending
                        </option>
                        <option value="Processing" ${status === "Processing" ? "selected" : ""}>
                            Processing
                        </option>
                        <option value="Completed" ${status === "Completed" ? "selected" : ""}>
                            Completed
                        </option>
                    </select>
                </td>
                <td>
                    <button
                        class="details-btn"
                        data-details-row="${rowNumber}">
                        View
                    </button>
                </td>
            </tr>
            <tr
                class="order-details-row"
                id="details-${rowNumber}"
                style="display: none;">
                <td colspan="8">
                    ${getOrderDetails(order)}
                </td>
            </tr>
        `;
    }).join("");
}
// =====================================
// Order Details
// =====================================
function getOrderDetails(order) {
    let products = Array.isArray(order.products) ? order.products : [];
    let productHTML = products.length > 0
        ? products.map(function(product) {
            return `
                <li>
                    ${escapeHTML(product.name || product.productName || "Product")}
                    -
                    Quantity: ${escapeHTML(product.quantity ?? 1)}
                    -
                    Price: $${escapeHTML(product.price ?? 0)}
                </li>
            `;
        }).join("")
        : "<li>No product information available.</li>";
    return `
        <div class="order-details-box">
            <h5>Order Details</h5>
            <p>
                <strong>Order ID:</strong>
                ${escapeHTML(order.orderId)}
            </p>
            <p>
                <strong>Customer Name:</strong>
                ${escapeHTML(order.customerName || "N/A")}
            </p>
            <p>
                <strong>Customer Email:</strong>
                ${escapeHTML(order.customerEmail || "N/A")}
            </p>
            <p>
                <strong>Customer Phone:</strong>
                ${escapeHTML(order.customerPhone || "N/A")}
            </p>
            <p><strong>Ordered Products:</strong></p>
            <ul class="product-list">
                ${productHTML}
            </ul>
            <p>
                <strong>Subtotal:</strong>
                $${escapeHTML(order.subtotal ?? 0)}
            </p>
            <p>
                <strong>Delivery Charge:</strong>
                $${escapeHTML(order.deliveryCharge ?? 0)}
            </p>
            <p>
                <strong>Total Amount:</strong>
                $${escapeHTML(order.total ?? 0)}
            </p>
            <p>
                <strong>Delivery Address:</strong>
                ${escapeHTML(order.deliveryAddress || "N/A")}
            </p>
            <p>
                <strong>Payment Method:</strong>
                ${escapeHTML(order.paymentMethod || "N/A")}
            </p>
            <p>
                <strong>Order Status:</strong>
                ${escapeHTML(order.status || "Pending")}
            </p>
        </div>
    `;
}
// =====================================
// Update Order Status
// =====================================
document.getElementById("ordersTableBody").addEventListener("change", function(event) {
    if (!event.target.classList.contains("status-select")) {
        return;
    }
    let customerId = event.target.dataset.customerId;
    let orderIndex = Number(event.target.dataset.orderIndex);
    let newStatus = event.target.value;
    let customerOrders = JSON.parse(localStorage.getItem("customerOrders")) || {};
    if (
        !customerOrders[customerId] ||
        !customerOrders[customerId][orderIndex]
    ) {
        alert("Order not found!");
        loadOrders();
        return;
    }
    // Update Status
    customerOrders[customerId][orderIndex].status = newStatus;
    // Save Updated Orders
    localStorage.setItem("customerOrders", JSON.stringify(customerOrders));
    alert("Order status updated successfully!");
    // Reload Dashboard
    loadOrders();
});
// =====================================
// View Order Details
// =====================================
document.getElementById("ordersTableBody").addEventListener("click", function(event) {
    if (!event.target.classList.contains("details-btn")) {
        return;
    }
    let rowNumber = event.target.dataset.detailsRow;
    let detailsRow = document.getElementById(`details-${rowNumber}`);
    if (detailsRow.style.display === "none") {
        detailsRow.style.display = "table-row";
        event.target.textContent = "Hide";
    }
    else {
        detailsRow.style.display = "none";
        event.target.textContent = "View";
    }
});
// =====================================
// Search Orders
// =====================================
document.getElementById("searchOrder").addEventListener("input", function() {
    displayOrders();
});
// =====================================
// Filter Orders
// =====================================
document.getElementById("statusFilter").addEventListener("change", function() {
    displayOrders();
});
// =====================================
// Employee Logout
// =====================================
function logoutEmployee() {
    let confirmLogout = confirm("Are you sure you want to logout?");
    if (confirmLogout) {
        localStorage.removeItem("currentEmployee");
        alert("You have logged out successfully!");
        window.location.href = "employee-login.html";
    }
}
// =====================================
// Load Dashboard
// =====================================
if (currentEmployee && currentEmployee.role === "employee") {
    loadOrders();
}


