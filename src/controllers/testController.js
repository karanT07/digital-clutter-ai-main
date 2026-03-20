const getTestMessage = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Test API is working successfully.",
  });
};

module.exports = {
  getTestMessage,
};
