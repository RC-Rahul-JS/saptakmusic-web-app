const { getDB } = require("../config/db");

exports.searchUsers = async (req, res) => {
  const q = req.query.q || "";
  const db = getDB();

  const users = await db.collection("users").find({
    $and: [
      {
        $or: [
          { name: { $regex: q, $options: "i" } },
          { email: { $regex: q, $options: "i" } }
        ]
      },
      { role: { $ne: "super-admin" } }
    ]
  }).toArray();

  res.json(users);
};

exports.promote = async (req, res) => {
  const { email } = req.body;
  const db = getDB();

  await db.collection("users").updateOne(
    { email },
    { $set: { role: "admin" } }
  );

  res.json({ status: "ok" });
};

exports.removeAdmin = async (req, res) => {
  const { email } = req.body;

  if (email === "rahulrc7089@gmail.com") {
    return res.status(403).json({ error: "Super admin cannot be removed" });
  }

  const db = getDB();

  await db.collection("users").updateOne(
    { email },
    { $set: { role: "user" } }
  );

  res.json({ status: "ok" });
};
