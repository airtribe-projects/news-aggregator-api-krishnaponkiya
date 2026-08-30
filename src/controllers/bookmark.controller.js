const bookmarkService = require(
  "../services/bookmark.service"
);

const addBookmark = async (req, res, next) => {
  try {
    const { articleId } = req.params;

    const bookmark =
      await bookmarkService.createBookmark(
        req.user.userId,
        articleId
      );

    res.status(201).json({
      success: true,
      message: "Article bookmarked successfully",
      data: bookmark
    });
  } catch (error) {
    next(error);
  }
};

const deleteBookmark = async (
  req,
  res,
  next
) => {
  try {
    const { articleId } = req.params;

    await bookmarkService.removeBookmark(
      req.user.userId,
      articleId
    );

    res.status(200).json({
      success: true,
      message: "Bookmark removed successfully"
    });
  } catch (error) {
    next(error);
  }
};

const getBookmarks = async (
  req,
  res,
  next
) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const result =
      await bookmarkService.getUserBookmarks(
        req.user.userId,
        page,
        limit
      );

    res.status(200).json({
      success: true,
      data: result.bookmarks,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
};

const checkBookmark = async (
  req,
  res,
  next
) => {
  try {
    const { articleId } = req.params;

    const result =
      await bookmarkService.checkBookmark(
        req.user.userId,
        articleId
      );

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addBookmark,
  deleteBookmark,
  getBookmarks,
  checkBookmark
};