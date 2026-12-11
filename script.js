var button = document.getElementById("signup-btn");

if (button) {
    button.addEventListener("click", function () {
        var name = document.getElementById("fullName").value;
        var email = document.getElementById("email").value;
        var password = document.getElementById("password").value;
        var confirm = document.getElementById("confirmPassword").value;

        document.getElementById("error-message").textContent = "";
        document.getElementById("success-message").textContent = "";

        if (name === "" || email === "" || password === "") {
            document.getElementById("error-message").textContent = "Please fill in all fields.";
        } else if (password !== confirm) {
            document.getElementById("error-message").textContent = "Passwords do not match.";
        } else {
            document.getElementById("success-message").textContent = "Account created successfully!";
        }
    });
}