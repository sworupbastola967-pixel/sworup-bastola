const nameInput = document.getElementById("name");
const greeting = document.getElementById("greeting");

nameInput.addEventListener("input", function () {
    if (nameInput.value === "") {
        greeting.textContent = "Hello!";
    } else {
        greeting.textContent = "Hello, " + nameInput.value + "!";
    }
});

const passwordInput = document.getElementById("password");
const strength = document.getElementById("strength");

passwordInput.addEventListener("input", function () {
    const password = passwordInput.value;

    if (password.length >= 6 && /\d/.test(password)) {
        strength.textContent = "Strong Password";
        strength.className = "strong";
    } else {
        strength.textContent = "Weak Password";
        strength.className = "weak";
    }
});