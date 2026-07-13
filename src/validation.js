function validateName(name) {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: 'Name is required.' };
  }
  if (name.trim().length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters.' };
  }
  if (name.trim().length > 50) {
    return { valid: false, error: 'Name must be 50 characters or less.' };
  }
  return { valid: true, error: null };
}

function validateEmail(email) {
  if (!email || email.trim().length === 0) {
    return { valid: false, error: 'Email is required.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return { valid: false, error: 'Enter a valid email address.' };
  }
  return { valid: true, error: null };
}

function validateAge(age) {
  if (!age || age.toString().trim() === '') {
    return { valid: true, error: null };
  }
  const num = Number(age);
  if (!Number.isInteger(num)) {
    return { valid: false, error: 'Age must be a whole number.' };
  }
  if (num < 1 || num > 150) {
    return { valid: false, error: 'Age must be between 1 and 150.' };
  }
  return { valid: true, error: null };
}

function validateSettingsForm(data) {
  const errors = {};
  const nameResult = validateName(data.name);
  if (!nameResult.valid) errors.name = nameResult.error;

  const emailResult = validateEmail(data.email);
  if (!emailResult.valid) errors.email = emailResult.error;

  const ageResult = validateAge(data.age);
  if (!ageResult.valid) errors.age = ageResult.error;

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { validateName, validateEmail, validateAge, validateSettingsForm };
}
