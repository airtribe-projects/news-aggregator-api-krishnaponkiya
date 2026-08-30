const newsService = require("../services/news.service");

const getNews = async (req, res, next) => {
  try {
    const {
      category = "general",
      country = "in",
      lang = "en"
    } = req.query;

    const news = await newsService.getTopHeadlines({
      category,
      country,
      lang
    });

    res.status(200).json({
      success: true,
      data: news
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getNews
};