module.exports = (req, res, next) => {
  const role = req.user.role;

  if (role === "admin" || role === "super-admin") {
    return next();
  }

  return res.status(403).json({ error: "Admin access only" });
};
