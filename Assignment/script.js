import { validateConsent, validateEmail, validateMessage, validateRadios, validateName, clearErrors } from './utils.js'

const fields = {
  fname: {
    input: document.getElementById("fname"),
    error: document.getElementById("fname-error"),
  },
  lname: {
    input: document.getElementById("lname"),
    error: document.getElementById("lname-error"),
  },
  email: {
    input: document.getElementById("email"),
    error: document.getElementById("email-error"),
  },
  message: {
    input: document.getElementById("message"),
    error: document.getElementById("message-error"),
  },
  query: {
    inputs: document.querySelectorAll('input[name="query"]'),
    error: document.getElementById("query-error"),
  },
  consent: {
    input: document.getElementById("consent"),
    error: document.getElementById("consent-error"),
  },
};

const form = document.getElementById("contact-form")
const toast = document.getElementById("success-toast");

function showSuccessToast() {

  toast.classList.add("show");
  toast.setAttribute("aria-hidden", "false");

  setTimeout(() => {
    toast.classList.remove("show");
    toast.setAttribute("aria-hidden", "true");
  }, 2000);
}

form.addEventListener("submit", e => {
  e.preventDefault();
  clearErrors(fields);

  const validations = [
  () => validateName(fields.fname, "First name"),
  () => validateName(fields.lname, "Last name"),
  () => validateEmail(fields.email),
  () => validateRadios(fields.query),
  () => validateMessage(fields.message),
  () => validateConsent(fields.consent),
];

  let isValid = true;

  validations.forEach(validate => {
    isValid = validate() && isValid;
  });

  if (isValid) {
    showSuccessToast();
    form.reset();
  }
});