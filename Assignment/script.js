import { emailRegex, wordRegex } from '/Assignment/utils.js'

const form = document.getElementById("contactForm");
const fname = document.getElementById("fname");
const lname = document.getElementById("lname");
const email = document.getElementById("email");
const message = document.getElementById("message");
const radios = document.querySelectorAll('input[name="query"]');
const consent = document.getElementById("consent");

function showSuccessToast() {
  const toast = document.getElementById("success-toast");

  toast.classList.add("show");
  toast.setAttribute("aria-hidden", "false");

  setTimeout(() => {
    toast.classList.remove("show");
    toast.setAttribute("aria-hidden", "true");
  }, 2000);
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let valid = true;

  document.querySelectorAll(".error-text").forEach(e => e.textContent = "");
  document.querySelectorAll("input, textarea").forEach(el => {
    el.style.borderColor = "#bfcfc9";
  });

  function error(input, message) {
    const field = input.closest(".field")
    const element = field.querySelector(".error-text")
    element.textContent = message;
    input.style.borderColor = "#d64545";
    element.style.color = "red"
    valid = false;
  }

  if (!fname.value.trim()){
    error(fname, "This field is required");
  }
  else if (!wordRegex.test(fname.value)){
    error(fname, "Please enter a valid first name");
  }
  if (!lname.value.trim()){
    error(lname, "This field is required");
  }
  else if (!wordRegex.test(lname.value)){
    error(lname, "Please enter a valid last name");
  }

  if (!emailRegex.test(email.value)) {
    error(email, "Please enter a valid email address");
  }

  if (![...radios].some(r => r.checked)) {
    const element = document.querySelector(".radio-group")
    error(element, "Please select a query type");
  }

  if (!message.value.trim()) error(message, "This field is required");

  if (!consent.checked) {
    const element = document.querySelector(".checkbox .error-text")
    element.textContent =
      "To submit this form, please consent to being contacted";
    element.style.color = "red"
    valid = false;
  }

  if (valid) {
    showSuccessToast();
    form.reset();
  }
});