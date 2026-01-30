const { getDB } = require("../config/db");

/* ====================================================
   GET LOGGED-IN USER PROFILE
==================================================== */
exports.getUserProfile = async (req, res) => {
  try {
    const db = getDB();
    if (!db) return res.status(503).json({ error: "DB not ready" });

    const email = req.query.email;
    if (!email) return res.status(400).json({ error: "Email required" });

    const user = await db.collection("users").findOne(
      { email },
      {
        projection: {
          _id: 0,
          name: 1,
          email: 1,
          picture: 1,
          role: 1,
        },
      }
    );

    if (!user) return res.status(404).json({ error: "User not found" });

    res.json({ status: "ok", user });
  } catch (error) {
    console.error("Profile error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

/* ====================================================
   GET ALL USERS  (Admin Only)
==================================================== */
exports.getAllUsers = async (req, res) => {
  try {
    const db = getDB();

    const requesterEmail = req.headers["x-user-email"];
    if (!requesterEmail)
      return res.status(401).json({ error: "Unauthorized: No user email" });

    // Check if requester is admin
    const requester = await db.collection("users").findOne({
      email: requesterEmail,
    });

    if (!requester || (requester.role !== "admin" && requester.role !== "super-admin")) {
      return res.status(403).json({ error: "Forbidden: Admins only" });
    }

    const users = await db
      .collection("users")
      .find({}, { projection: { _id: 0 } })
      .toArray();

    res.json(users);
  } catch (error) {
    console.error("Get All Users Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};
