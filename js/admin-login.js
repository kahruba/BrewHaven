/* BrewHaven Admin Login */
// Admin Login Credentials
const adminEmail = "admin@brew.com";
const adminPassword = "123";
// Admin Login Form
document.getElementById("adminLoginForm").addEventListener("submit", function(event) {
    event.preventDefault();
    // Get Input Values
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;
    // Validate Admin Login
    if (email === adminEmail && password === adminPassword) {
        // Admin Information
        let admin = {
            id: "ADMIN001",
            name: "BrewHaven Admin",
            email: adminEmail,
            role: "admin"
        };
        // Save Logged-in Admin
        localStorage.setItem("currentAdmin", JSON.stringify(admin));
        alert("Admin Login Successful! Welcome to BrewHaven.");
        // Redirect to Admin Dashboard
        window.location.href = "admin-dashboard.html";
    }
    else {
        alert("Invalid Email or Password! Please try again.");
    }
});
