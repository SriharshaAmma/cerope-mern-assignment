const errorHandler = (err, req, res, next) => {
  console.error('Error middleware:', err.stack);
  res
    .status(err.statusCode || 500)
    .json({ message: err.message || 'Server Error' });
};

module.exports = errorHandler;
