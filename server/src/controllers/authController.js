import User from '../models/User.js'
import { validateRegisterInput, validateLoginInput } from '../utils/authValidator.js'
import { generateToken } from '../utils/generateToken.js'

export const register = async (req, res, next) => {
  try {
    const errors = validateRegisterInput(req.body)
    if (errors.length > 0) {
      res.status(400)
      throw new Error(errors.join(', '))
    }

    const { name, email, password, department, designation } = req.body
    const normalizedEmail = email.trim().toLowerCase()

    const existingUser = await User.findOne({ email: normalizedEmail })
    if (existingUser) {
      res.status(409)
      throw new Error('An account with this email already exists')
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      department: department.trim(),
      designation: typeof designation === 'string' ? designation.trim() : '',
      role: 'employee',
    })

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: user,
    })
  } catch (error) {
    next(error)
  }
}

export const login = async (req, res, next) => {
  try {
    const errors = validateLoginInput(req.body)
    if (errors.length > 0) {
      res.status(400)
      throw new Error(errors.join(', '))
    }

    const { email, password } = req.body
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password')

    if (!user || !(await user.comparePassword(password))) {
      res.status(401)
      throw new Error('Invalid email or password')
    }

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token: generateToken(user),
      data: user,
    })
  } catch (error) {
    next(error)
  }
}

export const getMe = (req, res) => {
  res.status(200).json({
    success: true,
    data: req.user,
  })
}
