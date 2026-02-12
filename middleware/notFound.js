const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    error: `Not Found`
  });
};

export default notFound;