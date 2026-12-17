/* BrewHaven Employee Login */
// Employee Login Credentials
const employeeEmail = "employee@brew.com";
const employeePassword = "123";
// Employee Login Form
document.getElementById("employeeLoginForm").addEventListener("submit", function(event) {
    event.preventDefault();
    // Get Input Values
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;
    // Validate Employee Login
    if (email === employeeEmail && password === employeePassword) {
        // Employee Information
        let employee = {
            id: "EMP001",
            name: "BrewHaven Employee",
            email: employeeEmail,
            role: "employee"
        };
        // Save Logged-in Employee
        localStorage.setItem("currentEmployee", JSON.stringify(employee));
        alert("Employee Login Successful! Welcome to BrewHaven.");
        // Redirect to Employee Dashboard
        window.location.href = "employee-dashboard.html";
    }
    else {
        alert("Invalid Email or Password! Please try again.");
    }
});


