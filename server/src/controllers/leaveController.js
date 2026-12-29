import mongoose from 'mongoose'
import LeaveRequest, { LEAVE_STATUSES } from '../models/LeaveRequest.js'
import { validateLeaveInput, calculateTotalDays } from '../utils/leaveValidator.js'

export const createLeave = async (req, res, next) => {
  try {
    const errors = validateLeaveInput(req.body)
    if (errors.length > 0) {
      res.status(400)
      throw new Error(errors.join(', '))
    }

    const { leaveType, startDate, endDate, reason } = req.body
    const start = new Date(startDate)
    const end = new Date(endDate)

    const overlappingLeave = await LeaveRequest.findOne({
      employee: req.user._id,
      status: { $in: ['pending', 'approved'] },
      startDate: { $lte: end },
      endDate: { $gte: start },
    })

    if (overlappingLeave) {
      res.status(409)
      throw new Error('You already have a pending or approved leave in these dates')
    }

    const leave = await LeaveRequest.create({
      employee: req.user._id,
      leaveType,
      startDate: start,
      endDate: end,
      totalDays: calculateTotalDays(startDate, endDate),
      reason: reason.trim(),
    })

    res.status(201).json({
      success: true,
      message: 'Leave application submitted',
      data: leave,
    })
  } catch (error) {
    next(error)
  }
}

export const getMyLeaves = async (req, res, next) => {
  try {
    const filter = { employee: req.user._id }
    const { status } = req.query

    if (status) {
      if (!LEAVE_STATUSES.includes(status)) {
        res.status(400)
        throw new Error(`Status must be one of: ${LEAVE_STATUSES.join(', ')}`)
      }
      filter.status = status
    }

    const leaves = await LeaveRequest.find(filter).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: leaves.length,
      data: leaves,
    })
  } catch (error) {
    next(error)
  }
}

export const cancelLeave = async (req, res, next) => {
  try {
    const { id } = req.params
    const leave = mongoose.Types.ObjectId.isValid(id)
      ? await LeaveRequest.findById(id)
      : null

    if (!leave || leave.employee.toString() !== req.user._id.toString()) {
      res.status(404)
      throw new Error('Leave request not found')
    }

    if (leave.status !== 'pending') {
      res.status(400)
      throw new Error('Only pending leave requests can be cancelled')
    }

    leave.status = 'cancelled'
    await leave.save()

    res.status(200).json({
      success: true,
      message: 'Leave request cancelled',
      data: leave,
    })
  } catch (error) {
    next(error)
  }
}
