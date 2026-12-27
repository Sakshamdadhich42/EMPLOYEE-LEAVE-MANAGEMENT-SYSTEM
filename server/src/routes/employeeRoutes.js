import { Router } from 'express'
import { getProfile } from '../controllers/employeeController.js'
import { protect, authorize } from '../middleware/authMiddleware.js'

const router = Router()

router.use(protect, authorize('employee'))

router.get('/profile', getProfile)

export default router
