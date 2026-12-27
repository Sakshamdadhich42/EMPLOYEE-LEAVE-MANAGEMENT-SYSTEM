const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const isFilled = (value) => typeof value === 'string' && value.trim().length > 0

export const validateRegisterInput = (body) => {
  const errors = []
  const { name, email, password, department } = body

  if (!isFilled(name) || name.trim().length < 3) {
    errors.push('Name must be at least 3 characters')
  }
  if (!isFilled(email) || !EMAIL_REGEX.test(email.trim())) {
    errors.push('A valid email is required')
  }
  if (!isFilled(department)) {
    errors.push('Department is required')
  }
  if (typeof password !== 'string' || password.length < 6) {
    errors.push('Password must be at least 6 characters')
  }

  return errors
}

export const validateLoginInput = (body) => {
  const errors = []
  const { email, password } = body

  if (!isFilled(email) || !EMAIL_REGEX.test(email.trim())) {
    errors.push('A valid email is required')
  }
  if (typeof password !== 'string' || password.length === 0) {
    errors.push('Password is required')
  }

  return errors
}
