export const LEAVE_TYPES = [
  { value: 'casual', label: 'Casual Leave' },
  { value: 'sick', label: 'Sick Leave' },
  { value: 'earned', label: 'Earned Leave' },
]

export const getTodayString = () => {
  const today = new Date()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${today.getFullYear()}-${month}-${day}`
}

export const calculateTotalDays = (startDate, endDate) => {
  if (!startDate || !endDate || endDate < startDate) return 0

  const start = new Date(`${startDate}T00:00:00`)
  const end = new Date(`${endDate}T00:00:00`)
  const diffInDays = Math.round((end - start) / (1000 * 60 * 60 * 24))

  return diffInDays + 1
}

export const validateLeaveForm = (values) => {
  const errors = {}

  if (!values.leaveType) {
    errors.leaveType = 'Please select a leave type'
  } else if (!LEAVE_TYPES.some((type) => type.value === values.leaveType)) {
    errors.leaveType = 'Invalid leave type'
  }

  if (!values.startDate) {
    errors.startDate = 'Start date is required'
  } else if (values.startDate < getTodayString()) {
    errors.startDate = 'Start date cannot be in the past'
  }

  if (!values.endDate) {
    errors.endDate = 'End date is required'
  } else if (values.startDate && values.endDate < values.startDate) {
    errors.endDate = 'End date cannot be before start date'
  }

  const reason = values.reason.trim()
  if (!reason) {
    errors.reason = 'Reason is required'
  } else if (reason.length < 10) {
    errors.reason = 'Reason must be at least 10 characters'
  } else if (reason.length > 500) {
    errors.reason = 'Reason cannot exceed 500 characters'
  }

  return errors
}
