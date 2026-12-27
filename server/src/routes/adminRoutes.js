import { Router } from 'express'
import { protect, authorize } from '../middleware/authMiddleware.js'

const router = Router()

router.use(protect, authorize('admin'))

router.get('/dashboard', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Admin access granted',
    data: { adminName: req.user.name },
  })
})

export default router
