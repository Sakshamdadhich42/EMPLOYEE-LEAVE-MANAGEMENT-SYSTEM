import { Router } from 'express'
import {
  getDashboardStats,
  getAllLeaves,
  getEmployeeDetails,
} from '../controllers/adminController.js'
import { protect, authorize } from '../middleware/authMiddleware.js'

const router = Router()

router.use(protect, authorize('admin'))

router.get('/dashboard', getDashboardStats)
router.get('/leaves', getAllLeaves)
router.get('/employees/:id', getEmployeeDetails)

export default router
