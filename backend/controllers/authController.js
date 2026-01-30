const { OAuth2Client } = require("google-auth-library");
const { getDB } = require("../config/db");

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

exports.googleLogin = async (req, res) => {
  try {
    const db = getDB();
    if (!db) return res.status(503).json({ error: "DB not ready" });

    const { token } = req.body;
    if (!token) return res.status(400).json({ error: "Token required" });

    // Verify Google Token
    const ticket = await googleClient.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload?.email) {
      return res.status(400).json({ error: "Invalid Google payload" });
    }

    // Normalize email
    const normalizedEmail = payload.email.toLowerCase().trim();

    // Assign roles dynamically
    const defaultRole =
      normalizedEmail === "rahulrc7089@gmail.com"
        ? "super-admin"
        : "user";

    const users = db.collection("users");

    // Check if user exists
    let user = await users.findOne({ email: normalizedEmail });

    if (!user) {
      // Create new DB entry
      const newUser = {
        name: payload.name,
        email: normalizedEmail,
        picture: payload.picture,
        googleId: payload.sub,
        role: defaultRole,
        createdAt: new Date(),
      };

      await users.insertOne(newUser);
      console.log("✨ New user created:", normalizedEmail);

      user = newUser;
    } else {
      console.log("👋 Existing user logged in:", normalizedEmail);

      // Add missing role for old users
      if (!user.role) {
        await users.updateOne(
          { email: normalizedEmail },
          { $set: { role: defaultRole } }
        );

        user.role = defaultRole; // update locally also
      }
    }

    // Return clean user object
    res.json({
      status: "ok",
      user: {
        name: user.name,
        email: user.email,
        picture: user.picture,
        role: user.role,
      },
    });

  } catch (error) {
    console.error("Google login error:", error);
    res.status(401).json({ error: "Invalid Google token" });
  }
};
