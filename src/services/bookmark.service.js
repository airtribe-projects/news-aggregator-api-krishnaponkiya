const Bookmark = require("../models/Bookmark");
const Article = require("../models/Article");

const createBookmark = async (userId, articleId) => {
  // 1. Check whether article exists
  const article = await Article.findById(articleId);

  if (!article) {
    const error = new Error("Article not found");
    error.statusCode = 404;
    throw error;
  }

  // 2. Check if bookmark already exists
  const existingBookmark = await Bookmark.findOne({user: userId,article: articleId});

  if (existingBookmark) {
    const error = new Error(
      "Article is already bookmarked"
    );

    error.statusCode = 409;

    throw error;
  }

  // 3. Create bookmark
  const bookmark = await Bookmark.create({
    user: userId,
    article: articleId
  });

  // 4. Return populated bookmark
  return Bookmark.findById(bookmark._id)
    .populate("article");
};

const removeBookmark = async (userId, articleId) => {
  const bookmark = await Bookmark.findOneAndDelete({
    user: userId,
    article: articleId
  });

  if (!bookmark) {
    const error = new Error(
      "Bookmark not found"
    );

    error.statusCode = 404;

    throw error;
  }

  return bookmark;
};

const getUserBookmarks = async (
  userId,
  page = 1,
  limit = 10
) => {
  const skip = (page - 1) * limit;

  const [bookmarks, total] = await Promise.all([
    Bookmark.find({
      user: userId
    })
      .populate("article")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Bookmark.countDocuments({
      user: userId
    })
  ]);

  return {
    bookmarks,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
};

const checkBookmark = async (
  userId,
  articleId
) => {
  const bookmark = await Bookmark.findOne({
    user: userId,
    article: articleId
  });

  return {
    bookmarked: Boolean(bookmark)
  };
};

module.exports = {
  createBookmark,
  removeBookmark,
  getUserBookmarks,
  checkBookmark
};