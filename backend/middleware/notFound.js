const notFound = (req, res) => {
  res.status(404);

  throw new Error(
    `Route Not Found: ${req.originalUrl}`
  );
};

module.exports = notFound;