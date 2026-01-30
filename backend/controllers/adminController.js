const { getDB } = require("../config/db");

/* ============================================================
   CHECK IF REQUESTER IS ADMIN
============================================================ */
async function checkAdmin(req) {
  const db = getDB();
  const email = req.headers["x-user-email"];

  if (!email) return null;

  const user = await db.collection("users").findOne({ email });

  if (!user) return null;

  if (user.role === "admin" || user.role === "super-admin") {
    return user;
  }

  return null;
}

/* ============================================================
   SEARCH USERS (FOR ADMIN PANEL)
============================================================ */
exports.searchUsers = async (req, res) => {
  try {
    const db = getDB();

    const adminUser = await checkAdmin(req);
    if (!adminUser)
      return res.status(403).json({ error: "Admins only" });

    const q = req.query.q?.toLowerCase() || "";

    if (!q) return res.json([]);

    const users = await db
      .collection("users")
      .find(
        {
          $or: [
            { name: { $regex: q, $options: "i" } },
            { email: { $regex: q, $options: "i" } },
          ],
        },
        { projection: { _id: 0 } }
      )
      .toArray();

    res.json(users);
  } catch (error) {
    console.error("Search Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

/* ============================================================
   PROMOTE USER TO ADMIN
============================================================ */
exports.promoteUser = async (req, res) => {
  try {
    const db = getDB();

    const adminUser = await checkAdmin(req);
    if (!adminUser)
      return res.status(403).json({ error: "Admins only" });

    const email = req.body.email?.toLowerCase();
    if (!email)
      return res.status(400).json({ error: "Email required" });

    // Prevent self-downgrade or weird behaviors
    if (email === "rahulrc7089@gmail.com") {
      return res.status(400).json({ error: "Owner already is super-admin" });
    }

    const user = await db.collection("users").findOne({ email });
    if (!user)
      return res.status(404).json({ error: "User not found" });

    await db
      .collection("users")
      .updateOne({ email }, { $set: { role: "admin" } });

    return res.json({ status: "ok", message: "User promoted to admin" });
  } catch (error) {
    console.error("Promote Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

/* ============================================================
   REMOVE ADMIN PRIVILEGE
============================================================ */
exports.removeAdmin = async (req, res) => {
  try {
    const db = getDB();

    const adminUser = await checkAdmin(req);
    if (!adminUser)
      return res.status(403).json({ error: "Admins only" });

    const email = req.body.email?.toLowerCase();
    if (!email)
      return res.status(400).json({ error: "Email required" });

    // ❌ CANNOT REMOVE SUPER ADMIN
    if (email === "rahulrc7089@gmail.com") {
      return res.status(403).json({
        error: "Super admin cannot be removed",
      });
    }

    await db
      .collection("users")
      .updateOne({ email }, { $set: { role: "user" } });

    return res.json({ status: "ok", message: "Admin removed" });
  } catch (error) {
    console.error("Remove Admin Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};
