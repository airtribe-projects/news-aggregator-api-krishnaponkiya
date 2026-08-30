const express = require("express");
const authenticate = require("../middleware/auth.middleware");
const {getProfile,updatePreferences} = require("../controllers/user.controller");

const router = express.Router();

router.get('/profile',authenticate,getProfile);
router.put("/preferences",authenticate,updatePreferences);

module.exports = router;