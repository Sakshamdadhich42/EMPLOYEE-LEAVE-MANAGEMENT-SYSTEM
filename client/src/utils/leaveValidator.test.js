import test from 'node:test'
import assert from 'node:assert/strict'
import {
  calculateTotalDays,
  getTodayString,
  validateLeaveForm,
} from './leaveValidator.js'

test('leave day calculation includes both start and end dates', () => {
  assert.equal(calculateTotalDays('2026-01-01', '2026-01-03'), 3)
  assert.equal(calculateTotalDays('2026-01-01', '2026-01-01'), 1)
  assert.equal(calculateTotalDays('2026-01-03', '2026-01-01'), 0)
})

test('leave form requires type, dates, and reason', () => {
  const errors = validateLeaveForm({
    leaveType: '',
    startDate: '',
    endDate: '',
    reason: '',
  })

  assert.deepEqual(Object.keys(errors), ['leaveType', 'startDate', 'endDate', 'reason'])
})

test('leave form rejects past and reversed dates', () => {
  const errors = validateLeaveForm({
    leaveType: 'casual',
    startDate: '2020-01-01',
    endDate: '2019-12-31',
    reason: 'Personal matter',
  })

  assert.equal(errors.startDate, 'Start date cannot be in the past')
  assert.equal(errors.endDate, 'End date cannot be before start date')
})

test('leave form accepts valid future leave details', () => {
  const today = getTodayString()
  assert.deepEqual(
    validateLeaveForm({
      leaveType: 'sick',
      startDate: today,
      endDate: today,
      reason: 'I need to attend a medical appointment.',
    }),
    {},
  )
})
