import mongoose from 'mongoose'
import LeaveRequest from '../models/LeaveRequest.js'

const reviewLeave = async (req, res, next, { newStatus, comment }) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(404)
      throw new Error('Leave request not found')
    }

    const updatedLeave = await LeaveRequest.findOneAndUpdate(
      { _id: req.params.id, status: 'pending' },
      {
        $set: {
          status: newStatus,
          adminComment: comment,
          reviewedBy: req.user._id,
          reviewedAt: new Date(),
        },
      },
      { new: true }
    ).populate('employee', 'name email department')

    if (!updatedLeave) {
      const exists = await LeaveRequest.exists({ _id: req.params.id })

      if (!exists) {
        res.status(404)
        throw new Error('Leave request not found')
      }

      res.status(400)
      throw new Error('Only pending leave requests can be reviewed')
    }

    res.status(200).json({
      success: true,
      message: `Leave ${newStatus} successfully`,
      data: updatedLeave,
    })
  } catch (error) {
    next(error)
  }
}

// PATCH /api/admin/leaves/:id/approve
export const approveLeave = (req, res, next) => {
  const comment = typeof req.body?.comment === 'string' ? req.body.comment.trim() : ''
  return reviewLeave(req, res, next, { newStatus: 'approved', comment })
}

// PATCH /api/admin/leaves/:id/reject
export const rejectLeave = (req, res, next) => {
  const comment = typeof req.body?.comment === 'string' ? req.body.comment.trim() : ''

  if (comment.length < 5 || comment.length > 300) {
    res.status(400)
    return next(new Error('Rejection comment must be between 5 and 300 characters'))
  }

  return reviewLeave(req, res, next, { newStatus: 'rejected', comment })
}
