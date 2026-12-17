/* BrewHaven Customer Login */
// Login Form
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();
    // Get input values
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;
    // Get registered customers
    let customers = JSON.parse(localStorage.getItem("customers")) || [];
    // Find customer
    let customer = customers.find(function(item) {
        return item.email.toLowerCase() === email &&
               item.password === password;
    });
    // Check login
    if (customer) {
        // Save logged-in customer ID
        localStorage.setItem("currentCustomerId", customer.id);
        alert("Welcome back, " + customer.name + "!");
        // Go to Customer Dashboard
        window.location.href = "customer-dashboard.html";
    } else {
        alert("Invalid email or password! Please try again.");
    }
});
