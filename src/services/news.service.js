const axios = require("axios");

const getTopHeadlines = async ({
  category,
  country,
  lang
}) => {
  const response = await axios.get(
    "https://gnews.io/api/v4/top-headlines",
    {
      params: {
        category,
        country,
        lang,
        apikey: process.env.GNEWS_API_KEY
      }
    }
  );

  return response.data;
};

module.exports = {
  getTopHeadlines
};