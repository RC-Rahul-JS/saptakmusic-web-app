const router = require("express").Router();
const { getUserProfile, getAllUsers } = require("../controllers/userController");

// PROFILE (used by Profile.jsx page)
router.get("/profile", getUserProfile);

// ALL USERS (Used by Admin Dashboard → Student Base)
router.get("/all", getAllUsers);

module.exports = router;
