const { validateName, validateEmail, validateAge, validateSettingsForm } = require('../src/validation');

describe('validateName', () => {
  test('rejects empty name', () => {
    expect(validateName('').valid).toBe(false);
  });

  test('rejects whitespace-only name', () => {
    expect(validateName('   ').valid).toBe(false);
  });

  test('rejects single character', () => {
    expect(validateName('A').valid).toBe(false);
  });

  test('rejects name over 50 characters', () => {
    expect(validateName('A'.repeat(51)).valid).toBe(false);
  });

  test('accepts valid name', () => {
    expect(validateName('Krrish').valid).toBe(true);
  });

  test('trims whitespace from valid name', () => {
    expect(validateName('  Krrish  ').valid).toBe(true);
  });
});

describe('validateEmail', () => {
  test('rejects empty email', () => {
    expect(validateEmail('').valid).toBe(false);
  });

  test('rejects email without @', () => {
    expect(validateEmail('notanemail').valid).toBe(false);
  });

  test('rejects email without domain', () => {
    expect(validateEmail('user@').valid).toBe(false);
  });

  test('accepts valid email', () => {
    expect(validateEmail('test@example.com').valid).toBe(true);
  });
});

describe('validateAge', () => {
  test('accepts empty age (optional)', () => {
    expect(validateAge('').valid).toBe(true);
  });

  test('rejects age below 1', () => {
    expect(validateAge('0').valid).toBe(false);
  });

  test('rejects age above 150', () => {
    expect(validateAge('151').valid).toBe(false);
  });

  test('rejects non-integer age', () => {
    expect(validateAge('25.5').valid).toBe(false);
  });

  test('accepts valid age', () => {
    expect(validateAge('25').valid).toBe(true);
  });
});

describe('validateSettingsForm', () => {
  test('returns errors for empty form', () => {
    const result = validateSettingsForm({ name: '', email: '', age: '' });
    expect(result.valid).toBe(false);
    expect(result.errors.name).toBeDefined();
    expect(result.errors.email).toBeDefined();
  });

  test('passes valid form data', () => {
    const result = validateSettingsForm({ name: 'Krrish', email: 'krrish@example.com', age: '25' });
    expect(result.valid).toBe(true);
    expect(Object.keys(result.errors).length).toBe(0);
  });
});
