import 'dotenv/config'
import mongoose from 'mongoose'
import connectDB from '../config/db.js'
import User from '../models/User.js'
import LeaveRequest from '../models/LeaveRequest.js'

const DEMO_PASSWORD = 'demo123'

const demoEmployees = [
  { name: 'Amit Kumar', email: 'amit.demo@test.com', department: 'Engineering', designation: 'Software Engineer' },
  { name: 'Sneha Patel', email: 'sneha.demo@test.com', department: 'HR', designation: 'HR Executive' },
  { name: 'Rahul Verma', email: 'rahul.demo@test.com', department: 'Finance', designation: 'Accountant' },
]

const leaveTemplates = {
  'amit.demo@test.com': [
    { leaveType: 'casual', startDate: '2027-01-10', endDate: '2027-01-12', reason: 'Family function at home town', status: 'approved' },
    { leaveType: 'sick', startDate: '2027-02-01', endDate: '2027-02-01', reason: 'Fever aur doctor ki appointment', status: 'pending' },
    { leaveType: 'earned', startDate: '2027-03-05', endDate: '2027-03-09', reason: 'Personal trip planned earlier', status: 'rejected', adminComment: 'Us week release hai, dusre date par try karein' },
  ],
  'sneha.demo@test.com': [
    { leaveType: 'casual', startDate: '2027-01-20', endDate: '2027-01-21', reason: 'Bank ka kaam aur documents', status: 'pending' },
    { leaveType: 'sick', startDate: '2027-02-14', endDate: '2027-02-14', reason: 'Ghar par medical checkup', status: 'cancelled' },
  ],
  'rahul.demo@test.com': [
    { leaveType: 'earned', startDate: '2027-04-01', endDate: '2027-04-05', reason: 'Annual personal trip', status: 'approved' },
  ],
}

const toUTCDate = (dateString) => new Date(`${dateString}T00:00:00.000Z`)
const countDays = (start, end) =>
  Math.round((toUTCDate(end) - toUTCDate(start)) / 86400000) + 1

const buildLeaveDocs = (templates, employeeId, adminId) =>
  templates.map((template) => {
    const isReviewed = template.status === 'approved' || template.status === 'rejected'
    return {
      employee: employeeId,
      leaveType: template.leaveType,
      startDate: toUTCDate(template.startDate),
      endDate: toUTCDate(template.endDate),
      totalDays: countDays(template.startDate, template.endDate),
      reason: template.reason,
      status: template.status,
      adminComment: template.adminComment || '',
      reviewedBy: isReviewed ? adminId : null,
      reviewedAt: isReviewed ? new Date() : null,
    }
  })

const seedDemoData = async () => {
  await connectDB()

  const admin = await User.findOne({ role: 'admin' })
  if (!admin) {
    console.error('Admin nahi mila. Pehle "npm run seed:admin" chalao.')
    await mongoose.disconnect()
    process.exit(1)
  }

  for (const data of demoEmployees) {
    let employee = await User.findOne({ email: data.email })

    if (!employee) {
      employee = await User.create({ ...data, password: DEMO_PASSWORD, role: 'employee' })
      console.log(`Employee created: ${data.email}`)
    }

    const existingLeaves = await LeaveRequest.countDocuments({ employee: employee._id })
    if (existingLeaves === 0) {
      const docs = buildLeaveDocs(leaveTemplates[data.email], employee._id, admin._id)
      await LeaveRequest.insertMany(docs)
      console.log(`Leaves created for: ${data.email}`)
    }
  }

  console.log(`Demo password for all demo employees: ${DEMO_PASSWORD}`)
  await mongoose.disconnect()
  process.exit(0)
}

seedDemoData().catch(async (error) => {
  console.error('Demo seed failed:', error.message)
  await mongoose.disconnect()
  process.exit(1)
})
