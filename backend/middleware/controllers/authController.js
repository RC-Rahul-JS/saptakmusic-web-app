const { OAuth2Client } = require("google-auth-library");
const { getDB } = require("../config/db");

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

exports.googleLogin = async (req, res) => {
  try {
    const { token } = req.body;

    const ticket = await googleClient.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const email = payload.email.toLowerCase().trim();

    let role = "user";
    if (email === "rahulrc7089@gmail.com") {
      role = "super-admin"; // permanent admin
    }

    const db = getDB();
    const users = db.collection("users");

    let user = await users.findOne({ email });

    if (!user) {
      await users.insertOne({
        name: payload.name,
        email,
        picture: payload.picture,
        googleId: payload.sub,
        role,
        phone: "",
        course: "",
        feesPaid: "",
        status: "Active",
        joinedAt: new Date(),
      });

      user = await users.findOne({ email });
    }

    res.json({ status: "ok", user });
  } catch (err) {
    console.error(err);
    res.status(401).json({ error: "Invalid Google token" });
  }
};
