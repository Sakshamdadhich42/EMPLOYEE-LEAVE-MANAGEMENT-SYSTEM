import 'dotenv/config'
import mongoose from 'mongoose'
import connectDB from '../config/db.js'
import User from '../models/User.js'

const createAdmin = async () => {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env

  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env')
  }

  await connectDB()

  const normalizedEmail = ADMIN_EMAIL.trim().toLowerCase()
  const existingAdmin = await User.findOne({ email: normalizedEmail })
  if (existingAdmin) {
    console.log('Admin already exists, nothing changed')
    return
  }

  await User.create({
    name: ADMIN_NAME || 'System Admin',
    email: normalizedEmail,
    password: ADMIN_PASSWORD,
    department: 'Administration',
    role: 'admin',
  })
  console.log('Admin user created successfully')
}

createAdmin()
  .catch((error) => {
    console.error('Seed failed:', error.message)
    process.exitCode = 1
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect()
    }
  })
