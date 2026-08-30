const express = require("express");

const authenticate = require("../middleware/auth.middleware");

const {addBookmark,deleteBookmark,getBookmarks,checkBookmark} = require("../controllers/bookmark.controller");

const router = express.Router();

router.get("/", authenticate,getBookmarks);

router.post("/:articleId",authenticate, addBookmark);

router.delete("/:articleId", authenticate,deleteBookmark);

router.get("/:articleId", authenticate,checkBookmark);

module.exports = router;