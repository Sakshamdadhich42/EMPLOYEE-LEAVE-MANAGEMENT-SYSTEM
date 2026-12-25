import mongoose from 'mongoose'

export const getHealth = (req, res) => {
  const isDbConnected = mongoose.connection.readyState === 1

  res.status(200).json({
    success: true,
    message: 'Server is running',
    database: isDbConnected ? 'connected' : 'disconnected',
  })
}
