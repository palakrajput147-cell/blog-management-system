const express = require("express");
const { signup, login } = require("../controller/authcontoller");
const {upload,compressImage} = require ("../middleware/multerconfig")
const authMiddleware = require("../middleware/authmiddleware");
const router = express.Router();


router.post("/signup",upload.single("dp"), compressImage ,signup)
router.post("/login", login)



module.exports = router;

