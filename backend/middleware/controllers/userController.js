exports.getMyProfile = (req, res) => {
  res.json(req.user);
};

exports.getAllUsers = async (req, res) => {
  const db = require("../config/db").getDB();
  const users = await db.collection("users").find({}).toArray();
  res.json(users);
};
