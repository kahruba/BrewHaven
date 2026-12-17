/* BrewHaven Customer Dashboard */
// Check logged-in customer
let currentCustomerId = localStorage.getItem("currentCustomerId");
if (!currentCustomerId) {
    alert("Please login first!");
    window.location.href = "login.html";
}
// Get customer information
let customers = JSON.parse(localStorage.getItem("customers")) || [];
let currentCustomer = customers.find(function(customer) {
    return customer.id === currentCustomerId;
});
// Check whether customer account exists
if (!currentCustomer) {
    localStorage.removeItem("currentCustomerId");
    alert("Customer account not found! Please login again.");
    window.location.href = "login.html";
} else {
    // Display customer name
    document.getElementById("customerName").textContent = currentCustomer.name;
    // Display profile information
    document.getElementById("profileName").textContent = currentCustomer.name;
    document.getElementById("profileEmail").textContent = currentCustomer.email;
    document.getElementById("profilePhone").textContent = currentCustomer.phone || "Not provided";
}
// Show customer profile
function showProfile() {
    let profileSection = document.getElementById("profileSection");
    profileSection.style.display = "block";
    profileSection.scrollIntoView({
        behavior: "smooth"
    });
}
// Hide customer profile
function hideProfile() {
    document.getElementById("profileSection").style.display = "none";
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
