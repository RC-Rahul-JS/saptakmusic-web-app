const router = require("express").Router();
const { searchUsers, promoteUser, removeAdmin } = require("../controllers/adminController");

router.get("/search", searchUsers);
router.post("/promote", promoteUser);
router.post("/remove", removeAdmin);

module.exports = router;
