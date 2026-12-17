/* BrewHaven Admin Dashboard */
// =====================================
// Check Admin Login
// =====================================
let currentAdmin = JSON.parse(localStorage.getItem("currentAdmin"));
if (!currentAdmin || currentAdmin.role !== "admin") {
    alert("Please login first!");
    window.location.href = "admin-login.html";
}
// =====================================
// Display Admin Name
// =====================================
if (currentAdmin) {

    document.getElementById("adminName").textContent = currentAdmin.name;
}
// =====================================
// Get Saved Data
// =====================================
function getSavedData(key) {
    try {
        let data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    }
    catch (error) {
        return [];
    }
}
// =====================================
// Load Dashboard Statistics
// =====================================
function loadAdminStatistics() {
    let employees = getSavedData("employees");
    let stuff = getSavedData("stuff");
    let chefs = getSavedData("chefs");
    let deliveryMen = getSavedData("deliveryMen");
    let customerOrders;
    try {
        customerOrders = JSON.parse(localStorage.getItem("customerOrders")) || {};
    }
    catch (error) {
        customerOrders = {};
    }
    let totalOrders = 0;
    Object.values(customerOrders).forEach(function(orders) {
        if (Array.isArray(orders)) {
            totalOrders += orders.length;
        }
    });
    document.getElementById("totalEmployees").textContent = employees.length;
    document.getElementById("totalStuff").textContent = stuff.length;
    document.getElementById("totalChefs").textContent = chefs.length;
    document.getElementById("totalDeliveryMen").textContent = deliveryMen.length;
    document.getElementById("totalOrders").textContent = totalOrders;
}
// =====================================
// Display Staff List
// =====================================
function displayStaff(key, tableId) {
    let staffList = getSavedData(key);
    let tableBody = document.getElementById(tableId);
    if (staffList.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="4" class="text-center">
                    No records found.
                </td>
            </tr>
        `;
        return;
    }
    tableBody.innerHTML = staffList.map(function(person, index) {
        return `
            <tr>
                <td>${escapeHTML(person.name)}</td>
                <td>${escapeHTML(person.age)}</td>
                <td>${escapeHTML(person.contact)}</td>
                <td>
                    <button
                        class="delete-btn"
                        data-key="${key}"
                        data-index="${index}">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}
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
// Load All Staff Lists
// =====================================
function loadAllStaff() {
    displayStaff("employees", "employeesList");
    displayStaff("chefs", "chefsList");
    displayStaff("deliveryMen", "deliveryMenList");
    displayStaff("stuff", "stuffList");
    loadAdminStatistics();
}
// =====================================
// Add Staff Members
// =====================================
document.querySelectorAll(".staff-form").forEach(function(form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        let key = form.dataset.type;
        let name = form.querySelector('[name="name"]').value.trim();
        let age = Number(form.querySelector('[name="age"]').value);
        let contact = form.querySelector('[name="contact"]').value.trim();
        if (!name || !contact || !Number.isInteger(age) || age < 18 || age > 100) {
            alert("Please enter valid information.");
            return;
        }
        let staffList = getSavedData(key);
        let newPerson = {
            id: Date.now(),
            name: name,
            age: age,
            contact: contact
        };
        staffList.push(newPerson);
        localStorage.setItem(key, JSON.stringify(staffList));
        alert("Information added successfully!");
        form.reset();
       loadAllStaff();
    });
});
// =====================================
// Delete Staff Members
// =====================================
document.addEventListener("click", function(event) {
    if (!event.target.classList.contains("delete-btn")) {
        return;
    }
    let key = event.target.dataset.key;
    let index = Number(event.target.dataset.index);
    let confirmDelete = confirm("Are you sure you want to delete this record?");
    if (!confirmDelete) {
        return;
    }
    let staffList = getSavedData(key);
    if (index < 0 || index >= staffList.length) {
        return;
    }
    staffList.splice(index, 1);
    localStorage.setItem(key, JSON.stringify(staffList));
    alert("Record deleted successfully!");
    loadAllStaff();
});
// =====================================
// Admin Logout
// =====================================
function logoutAdmin() {
    let confirmLogout = confirm("Are you sure you want to logout?");
    if (confirmLogout) {
        localStorage.removeItem("currentAdmin");
        alert("Admin logged out successfully!");
        window.location.href = "admin-login.html";
    }
}
// =====================================
// Load Dashboard
// =====================================
if (currentAdmin && currentAdmin.role === "admin") {
    loadAllStaff();
}

