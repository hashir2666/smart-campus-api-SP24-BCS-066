// Central error handler. Express recognises it by its four parameters.
function errorHandler(err, req, res, _next) {
  if (err.name === 'CastError' || err.name === 'ValidationError') {
    return res.status(400).json({ message: 'Invalid request data or ID' });
  }
  const status = err.status || err.statusCode || 500;

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({
    message: err.message,
    stack: err.stack,
  });
}

module.exports = errorHandler;
