import test from 'node:test'
import assert from 'node:assert/strict'
import { validateLogin, validateRegister } from './validators.js'

test('login requires an email and password', () => {
  assert.deepEqual(validateLogin({ email: '', password: '' }), {
    email: 'Email is required',
    password: 'Password is required',
  })
})

test('login rejects an invalid email address', () => {
  assert.equal(
    validateLogin({ email: 'abc', password: 'secret' }).email,
    'Enter a valid email address',
  )
})

test('registration requires all fields', () => {
  const errors = validateRegister({
    name: '',
    email: '',
    department: '',
    password: '',
    confirmPassword: '',
  })

  assert.deepEqual(Object.keys(errors), [
    'name',
    'email',
    'department',
    'password',
    'confirmPassword',
  ])
})

test('registration requires a password of at least six characters', () => {
  const errors = validateRegister({
    name: 'Alex Morgan',
    email: 'alex@example.com',
    department: 'People',
    password: '123',
    confirmPassword: '123',
  })

  assert.equal(errors.password, 'Password must be at least 6 characters')
})

test('registration rejects mismatched passwords', () => {
  const errors = validateRegister({
    name: 'Alex Morgan',
    email: 'alex@example.com',
    department: 'People',
    password: '123456',
    confirmPassword: '654321',
  })

  assert.equal(errors.confirmPassword, 'Passwords do not match')
})

test('registration accepts valid employee details', () => {
  assert.deepEqual(
    validateRegister({
      name: 'Alex Morgan',
      email: 'alex@example.com',
      department: 'People',
      password: '123456',
      confirmPassword: '123456',
    }),
    {},
  )
})