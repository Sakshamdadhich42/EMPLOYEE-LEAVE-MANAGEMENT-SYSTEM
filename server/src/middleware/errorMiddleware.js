export const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`)
  res.status(404)
  next(error)
}

export const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode !== 200 ? res.statusCode : 500
  let message = err.message

  if (err.type === 'entity.parse.failed') {
    statusCode = 400
    message = 'Invalid JSON in request body'
  }

  if (err.name === 'ValidationError') {
    statusCode = 400
    message = Object.values(err.errors).map((error) => error.message).join(', ')
  }

  if (err.code === 11000) {
    statusCode = 409
    message = 'Duplicate value: yeh record pehle se exist karta hai'
  }

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  })
}
