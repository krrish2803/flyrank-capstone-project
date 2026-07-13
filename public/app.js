(function () {
  const form = document.getElementById('settingsForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const ageInput = document.getElementById('age');
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const ageError = document.getElementById('age-error');
  const successMsg = document.getElementById('success-message');

  function validateName(value) {
    if (!value || value.trim().length === 0) return 'Name is required.';
    if (value.trim().length < 2) return 'Name must be at least 2 characters.';
    if (value.trim().length > 50) return 'Name must be 50 characters or less.';
    return '';
  }

  function validateEmail(value) {
    if (!value || value.trim().length === 0) return 'Email is required.';
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(value.trim())) return 'Enter a valid email address.';
    return '';
  }

  function validateAge(value) {
    if (!value || value.toString().trim() === '') return '';
    const num = Number(value);
    if (!Number.isInteger(num)) return 'Age must be a whole number.';
    if (num < 1 || num > 150) return 'Age must be between 1 and 150.';
    return '';
  }

  function setFieldError(input, errorEl, message) {
    input.classList.toggle('error', !!message);
    errorEl.textContent = message;
  }

  function clearSuccess() {
    successMsg.classList.remove('visible');
    successMsg.textContent = '';
  }

  function validateForm() {
    const nameErr = validateName(nameInput.value);
    const emailErr = validateEmail(emailInput.value);
    const ageErr = validateAge(ageInput.value);

    setFieldError(nameInput, nameError, nameErr);
    setFieldError(emailInput, emailError, emailErr);
    setFieldError(ageInput, ageError, ageErr);

    return !nameErr && !emailErr && !ageErr;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearSuccess();

    if (validateForm()) {
      successMsg.textContent = 'Settings saved successfully!';
      successMsg.classList.add('visible');
    }
  });

  [nameInput, emailInput, ageInput].forEach(function (input) {
    input.addEventListener('input', function () {
      clearSuccess();
    });

    input.addEventListener('blur', function () {
      if (input.value) validateForm();
    });
  });
})();
