const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const wordRegex = /^[a-zA-Z]+$/;

function setErrors(field, message) {
  field.error.textContent = message;
  field.error.style.color = "red";

  if (field.input) {
    field.input.setAttribute("aria-invalid", "true");
  }

  if (field.inputs) {
    field.inputs.forEach(input =>
      input.setAttribute("aria-invalid", "true")
    );
  }

  return false;
}

function clearErrors(fields) {
  Object.values(fields).forEach(field => {
    field.error.textContent = "";

    if (field.input) {
      field.input.removeAttribute("aria-invalid");
    }

    if (field.inputs) {
      field.inputs.forEach(input =>
        input.removeAttribute("aria-invalid")
      );
    }
  });
}

function validateName(field, label) {
  const value = field.input.value.trim();

  if (!value) {
    return setErrors(field, `${label} is required`);
  }

  if (!wordRegex.test(value)) {
    return setErrors(field, `Enter a valid ${label.toLowerCase()}`);
  }

  return true;
}

function validateEmail(field) {
  if (!emailRegex.test(field.input.value.trim())) {
    return setErrors(field, "Enter a valid email address");
  }
  return true;
}

function validateMessage(field) {
  if (!field.input.value.trim()) {
    return setErrors(field, "Message is required");
  }
  return true;
}

function validateRadios(field) {
  const checked = [...field.inputs].some(r => r.checked);

  if (!checked) {
    return setErrors(field, "Please select a query type");
  }
  return true;
}

function validateConsent(field) {
  if (!field.input.checked) {
    return setErrors(
      field,
      "To submit this form, please consent to being contacted"
    );
  }
  return true;
}

export { validateName, validateConsent, validateEmail, validateMessage, validateRadios, setErrors, clearErrors };