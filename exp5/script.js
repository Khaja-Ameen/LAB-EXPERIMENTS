const form = document.getElementById("registrationForm");
const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const phone = document.getElementById("phone");
const successMessage = document.getElementById("successMessage");

function validateName() {
  const error = document.getElementById("nameError");
  if (name.value.trim() === "") {
    error.textContent = "Name is required.";
    name.classList.add("invalid");
    return false;
  }
  error.textContent = "";
  name.classList.remove("invalid");
  name.classList.add("valid");
  return true;
}

function validateEmail() {
  const error = document.getElementById("emailError");
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email.value)) {
    error.textContent = "Invalid email format.";
    email.classList.add("invalid");
    return false;
  }
  error.textContent = "";
  email.classList.remove("invalid");
  email.classList.add("valid");
  return true;
}

function validatePassword() {
  const error = document.getElementById("passwordError");
  const strong = /^(?=.*[!@#$%^&*])(?=.{6,})/;
  if (!strong.test(password.value)) {
    error.textContent = "Password must be 6+ chars with a special character.";
    password.classList.add("invalid");
    return false;
  }
  error.textContent = "";
  password.classList.remove("invalid");
  password.classList.add("valid");
  return true;
}

function validatePhone() {
  const error = document.getElementById("phoneError");
  const regex = /^[0-9]{10}$/;
  if (!regex.test(phone.value)) {
    error.textContent = "Phone must be 10 digits.";
    phone.classList.add("invalid");
    return false;
  }
  error.textContent = "";
  phone.classList.remove("invalid");
  phone.classList.add("valid");
  return true;
}

[name, email, password, phone].forEach(input => {
  input.addEventListener("input", () => {
    validateName();
    validateEmail();
    validatePassword();
    validatePhone();
  });
});

form.addEventListener("submit", e => {
  e.preventDefault();
  const valid = validateName() && validateEmail() && validatePassword() && validatePhone();
  if (valid) {
    successMessage.textContent = "Registration successful!";
  } else {
    successMessage.textContent = "";
  }
});
