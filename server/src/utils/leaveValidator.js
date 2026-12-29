import { LEAVE_TYPES } from '../models/LeaveRequest.js'

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/
const ONE_DAY_MS = 1000 * 60 * 60 * 24

export const isValidDateString = (value) => {
  if (typeof value !== 'string' || !DATE_REGEX.test(value)) return false

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return false

  return date.toISOString().slice(0, 10) === value
}

export const calculateTotalDays = (startDate, endDate) => {
  const start = new Date(startDate)
  const end = new Date(endDate)
  return Math.round((end - start) / ONE_DAY_MS) + 1
}

export const validateLeaveInput = (body) => {
  const errors = []
  const { leaveType, startDate, endDate, reason } = body
  const todayUTC = new Date().toISOString().slice(0, 10)

  if (!LEAVE_TYPES.includes(leaveType)) {
    errors.push('Leave type must be casual, sick or earned')
  }

  if (!isValidDateString(startDate)) {
    errors.push('Valid start date is required (YYYY-MM-DD)')
  }

  if (!isValidDateString(endDate)) {
    errors.push('Valid end date is required (YYYY-MM-DD)')
  }

  if (isValidDateString(startDate) && isValidDateString(endDate)) {
    if (startDate < todayUTC) {
      errors.push('Start date cannot be in the past')
    }
    if (endDate < startDate) {
      errors.push('End date cannot be before start date')
    }
  }

  if (typeof reason !== 'string' || reason.trim().length < 10 || reason.trim().length > 500) {
    errors.push('Reason must be between 10 and 500 characters')
  }

  return errors
}
