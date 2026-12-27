export const getProfile = (req, res) => {
  res.status(200).json({
    success: true,
    data: req.user,
  })
}
