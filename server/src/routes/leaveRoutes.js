import { Router } from 'express'
import { createLeave, getMyLeaves, cancelLeave } from '../controllers/leaveController.js'
import { protect, authorize } from '../middleware/authMiddleware.js'

const router = Router()

router.use(protect, authorize('employee'))

router.post('/', createLeave)
router.get('/my', getMyLeaves)
router.patch('/:id/cancel', cancelLeave)

export default router
