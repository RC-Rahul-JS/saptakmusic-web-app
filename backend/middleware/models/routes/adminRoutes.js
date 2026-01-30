const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const isAdmin = require("../middleware/adminMiddleware");
const adminCtrl = require("../controllers/adminController");

router.get("/search", auth, isAdmin, adminCtrl.searchUsers);
router.post("/promote", auth, isAdmin, adminCtrl.promote);
router.post("/remove", auth, isAdmin, adminCtrl.removeAdmin);

module.exports = router;
