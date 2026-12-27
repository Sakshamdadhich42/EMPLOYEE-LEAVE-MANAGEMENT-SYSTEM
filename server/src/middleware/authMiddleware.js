import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export const protect = async (req, res, next) => {
  try {
    if (!process.env.JWT_SECRET) {
      res.status(500)
      throw new Error('JWT_SECRET is not defined in .env')
    }

    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401)
      throw new Error('Not authorized, no token provided')
    }

    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    if (typeof decoded !== 'object' || typeof decoded.id !== 'string') {
      res.status(401)
      throw new Error('Not authorized, token invalid or expired')
    }

    const user = await User.findById(decoded.id)
    if (!user) {
      res.status(401)
      throw new Error('Not authorized, user no longer exists')
    }

    req.user = user
    next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      res.status(401)
      return next(new Error('Not authorized, token invalid or expired'))
    }
    next(error)
  }
}

export const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    res.status(403)
    return next(new Error('Access denied: insufficient permissions'))
  }
  next()
}
