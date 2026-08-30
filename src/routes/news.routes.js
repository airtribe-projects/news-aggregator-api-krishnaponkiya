const express = require("express");

const authenticate = require("../middleware/auth.middleware");

const {
  getNews
} = require("../controllers/news.controller");

const router = express.Router();

router.get(
  "/",
  authenticate,
  getNews
);

module.exports = router;