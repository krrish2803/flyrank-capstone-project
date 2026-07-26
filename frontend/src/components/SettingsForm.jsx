import { useState } from 'react'

function validateName(value) {
  if (!value || value.trim().length === 0) return 'Name is required.'
  if (value.trim().length < 2) return 'Name must be at least 2 characters.'
  if (value.trim().length > 50) return 'Name must be 50 characters or less.'
  return ''
}

function validateEmail(value) {
  if (!value || value.trim().length === 0) return 'Email is required.'
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!re.test(value.trim())) return 'Enter a valid email address.'
  return ''
}

function validateAge(value) {
  if (!value || value.toString().trim() === '') return ''
  const num = Number(value)
  if (!Number.isInteger(num)) return 'Age must be a whole number.'
  if (num < 1 || num > 150) return 'Age must be between 1 and 150.'
  return ''
}

export default function SettingsForm() {
  const [formData, setFormData] = useState({ name: '', email: '', age: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setSubmitted(false)
  }

  function handleSubmit(e) {
    e.preventDefault()

    const nameErr = validateName(formData.name)
    const emailErr = validateEmail(formData.email)
    const ageErr = validateAge(formData.age)

    const newErrors = {}
    if (nameErr) newErrors.name = nameErr
    if (emailErr) newErrors.email = emailErr
    if (ageErr) newErrors.age = ageErr

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true)
    }
  }

  function handleBlur(e) {
    const { name, value } = e.target
    let err = ''
    if (name === 'name') err = validateName(value)
    else if (name === 'email') err = validateEmail(value)
    else if (name === 'age') err = validateAge(value)

    setErrors(prev => {
      const next = { ...prev }
      if (err) next[name] = err
      else delete next[name]
      return next
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Settings form">
      <div className="form-group">
        <label htmlFor="name">Name <span aria-hidden="true">*</span></label>
        <input
          type="text"
          id="name"
          name="name"
          required
          aria-required="true"
          aria-describedby="name-error"
          autoComplete="name"
          className={errors.name ? 'error' : ''}
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        <p id="name-error" className="error-message" role="alert">
          {errors.name || ''}
        </p>
      </div>

      <div className="form-group">
        <label htmlFor="email">Email <span aria-hidden="true">*</span></label>
        <input
          type="email"
          id="email"
          name="email"
          required
          aria-required="true"
          aria-describedby="email-error"
          autoComplete="email"
          className={errors.email ? 'error' : ''}
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        <p id="email-error" className="error-message" role="alert">
          {errors.email || ''}
        </p>
      </div>

      <div className="form-group">
        <label htmlFor="age">Age</label>
        <input
          type="number"
          id="age"
          name="age"
          min="1"
          max="150"
          aria-describedby="age-error"
          className={errors.age ? 'error' : ''}
          value={formData.age}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        <p id="age-error" className="error-message" role="alert">
          {errors.age || ''}
        </p>
      </div>

      <button type="submit">Save Settings</button>

      {submitted && (
        <p className="success-message" role="status" aria-live="polite">
          Settings saved successfully!
        </p>
      )}
    </form>
  )
}
