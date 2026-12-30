import mongoose from 'mongoose'
import User from '../models/User.js'
import LeaveRequest, { LEAVE_STATUSES, LEAVE_TYPES } from '../models/LeaveRequest.js'
import { isValidDateString } from '../utils/leaveValidator.js'

// Escape regex special characters so search text is matched literally.
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// GET /api/admin/dashboard
export const getDashboardStats = async (req, res, next) => {
  try {
    const grouped = await LeaveRequest.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ])

    const leaveCounts = { pending: 0, approved: 0, rejected: 0, cancelled: 0 }
    grouped.forEach(({ _id, count }) => {
      if (_id in leaveCounts) leaveCounts[_id] = count
    })

    const totalEmployees = await User.countDocuments({ role: 'employee' })

    res.status(200).json({
      success: true,
      data: { totalEmployees, leaves: leaveCounts },
    })
  } catch (error) {
    next(error)
  }
}

// GET /api/admin/leaves?status=&leaveType=&search=&from=&to=
export const getAllLeaves = async (req, res, next) => {
  try {
    const { status, leaveType, search, from, to } = req.query
    const filter = {}

    if (status !== undefined) {
      if (!LEAVE_STATUSES.includes(status)) {
        res.status(400)
        throw new Error(`Status must be one of: ${LEAVE_STATUSES.join(', ')}`)
      }
      filter.status = status
    }

    if (leaveType !== undefined) {
      if (!LEAVE_TYPES.includes(leaveType)) {
        res.status(400)
        throw new Error(`Leave type must be one of: ${LEAVE_TYPES.join(', ')}`)
      }
      filter.leaveType = leaveType
    }

    if (from !== undefined) {
      if (!isValidDateString(from)) {
        res.status(400)
        throw new Error('from must be a valid date (YYYY-MM-DD)')
      }
      filter.startDate = { ...filter.startDate, $gte: new Date(from) }
    }

    if (to !== undefined) {
      if (!isValidDateString(to)) {
        res.status(400)
        throw new Error('to must be a valid date (YYYY-MM-DD)')
      }
      filter.startDate = { ...filter.startDate, $lte: new Date(to) }
    }

    if (typeof search === 'string' && search.trim()) {
      const pattern = new RegExp(escapeRegex(search.trim()), 'i')

      const matchingEmployees = await User.find({
        role: 'employee',
        $or: [{ name: pattern }, { email: pattern }],
      }).select('_id')

      filter.employee = { $in: matchingEmployees.map((user) => user._id) }
    }

    const leaves = await LeaveRequest.find(filter)
      .populate('employee', 'name email department designation')
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: leaves.length,
      data: leaves,
    })
  } catch (error) {
    next(error)
  }
}

// GET /api/admin/employees/:id
export const getEmployeeDetails = async (req, res, next) => {
  try {
    const { id } = req.params

    const employee = mongoose.Types.ObjectId.isValid(id)
      ? await User.findOne({ _id: id, role: 'employee' })
      : null

    if (!employee) {
      res.status(404)
      throw new Error('Employee not found')
    }

    const leaves = await LeaveRequest.find({ employee: employee._id }).sort({ createdAt: -1 })

    const summary = { total: leaves.length, pending: 0, approved: 0, rejected: 0, cancelled: 0 }
    leaves.forEach((leave) => {
      if (leave.status in summary) summary[leave.status] += 1
    })

    res.status(200).json({
      success: true,
      data: { employee, summary, leaves },
    })
  } catch (error) {
    next(error)
  }
}
