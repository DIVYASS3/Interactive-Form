const form = document.getElementById("userForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let isValid = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value.trim();

  // Name Validation
  if (name === "") {
    document.getElementById("nameError").innerText = "Name is required";
    isValid = false;
  } else {
    document.getElementById("nameError").innerText = "";
  }

  // Email Validation
  if (!email.includes("@")) {
    document.getElementById("emailError").innerText = "Enter a valid email";
    isValid = false;
  } else {
    document.getElementById("emailError").innerText = "";
  }

  // Phone Validation
  if (phone.length !== 10 || isNaN(phone)) {
    document.getElementById("phoneError").innerText = "Enter a valid 10-digit phone number";
    isValid = false;
  } else {
    document.getElementById("phoneError").innerText = "";
  }

  // Password Validation
  if (password.length < 6) {
    document.getElementById("passwordError").innerText = "Password must be at least 6 characters";
    isValid = false;
  } else {
    document.getElementById("passwordError").innerText = "";
  }

  // Success Message
  if (isValid) {
    alert("Form submitted successfully!");
    form.reset();
  }
});
