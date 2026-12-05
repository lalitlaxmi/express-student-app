// 404 handler
exports.notFound = (req, res, next) => {
  const err = new Error(`Page not found: ${req.originalUrl}`);
  err.status = 404;
  next(err);
};

// Centralized error handler
exports.errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  console.error(err.message);
  if (req.originalUrl.startsWith('/api')) {
    return res.status(status).json({ success: false, error: err.message });
  }
  res.status(status).render('error', {
    title: 'Error',
    status,
    message: status === 500 && process.env.NODE_ENV === 'production' ? 'Something went wrong.' : err.message
  });
};
