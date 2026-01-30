const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const userCtrl = require("../controllers/userController");

// Logged-in user's profile
router.get("/me", auth, userCtrl.getMyProfile);

// Admin: get all users
router.get("/all", auth, userCtrl.getAllUsers);

module.exports = router;
