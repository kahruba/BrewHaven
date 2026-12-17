/* BrewHaven Customer Registration */
// Registration Form
document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();
    // Get input values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    // Check password match
    if (password !== confirmPassword) {
        alert("Password and Confirm Password do not match!");
        return;
    }
    // Get existing customers
    let customers = JSON.parse(localStorage.getItem("customers")) || [];
    // Check duplicate email
    let existingCustomer = customers.find(function(customer) {
        return customer.email.toLowerCase() === email;
    });
    if (existingCustomer) {
        alert("This email is already registered! Please login.");
        return;
    }
    // Create new customer
    let newCustomer = {
        id: "customer_" + Date.now(),
        name: name,
        email: email,
        phone: phone,
        password: password
    };
    // Save new customer
    customers.push(newCustomer);
    localStorage.setItem("customers", JSON.stringify(customers));
    // Success message
    alert("Registration successful! Please login to your account.");
    // Go to Login page
    window.location.href = "login.html";
});

