require('dotenv').config();
const express = require('express');
const { MongoClient } = require('mongodb');
const cors = require('cors');
const { OAuth2Client } = require('google-auth-library');

const app = express();

/* ================= CONFIG ================= */
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
const DB_NAME = process.env.DB_NAME;
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_URL = process.env.CLIENT_URL;

/* ============== ENV CHECK ================= */
if (!MONGO_URI || !GOOGLE_CLIENT_ID || !DB_NAME) {
  console.error('❌ Missing environment variables');
  process.exit(1);
}

/* ============== MIDDLEWARE ================= */
app.use(express.json());
app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);

/* ============== GOOGLE CLIENT ============== */
const googleClient = new OAuth2Client(GOOGLE_CLIENT_ID);

/* ============== DATABASE =================== */
let db;
const mongoClient = new MongoClient(MONGO_URI);

async function startServer() {
  try {
    await mongoClient.connect();
    db = mongoClient.db(DB_NAME);

    // ✅ CRITICAL: unique email index
    await db.collection('users').createIndex(
      { email: 1 },
      { unique: true }
    );

    console.log('✅ MongoDB connected');

    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  }
}

startServer();

/* ============== HEALTH CHECK =============== */
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

/* ======================================================
   GOOGLE LOGIN — CREATE / LOGIN USER
====================================================== */
app.post('/api/auth/google', async (req, res) => {
  try {
    if (!db) return res.status(503).json({ error: 'DB not ready' });

    const { token } = req.body;
    if (!token) return res.status(400).json({ error: 'Token required' });

    const ticket = await googleClient.verifyIdToken({
      idToken: token,
      audience: GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload?.email) {
      return res.status(400).json({ error: 'Invalid Google payload' });
    }

    const name = payload.name || '';
    const email = payload.email.toLowerCase().trim(); // ✅ NORMALIZED
    const picture = payload.picture || '';
    const googleId = payload.sub;

    const users = db.collection('users');

    let user = await users.findOne({ email });

    if (!user) {
      await users.insertOne({
        name,
        email,
        picture,
        googleId,
        createdAt: new Date(),
      });
      console.log('✨ New user created:', email);
    } else {
      console.log('👋 User logged in:', email);
    }

    res.json({
      status: 'ok',
      user: { name, email, picture }, // ✅ SAFE RESPONSE
    });
  } catch (error) {
    console.error('Google Auth Error:', error);
    res.status(401).json({ error: 'Invalid Google token' });
  }
});

/* ======================================================
   GET USER PROFILE (SAFE DATA ONLY)
====================================================== */
app.get('/api/user/profile', async (req, res) => {
  try {
    if (!db) return res.status(503).json({ error: 'DB not ready' });

    const { email } = req.query;
    if (!email) return res.status(400).json({ error: 'Email required' });

    const emailNormalized = email.toLowerCase().trim();

    const user = await db.collection('users').findOne(
      { email: emailNormalized },
      {
        projection: {
          _id: 0,
          name: 1,
          email: 1,
          picture: 1,
        },
      }
    );

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ status: 'ok', user });
  } catch (error) {
    console.error('Fetch User Error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});
