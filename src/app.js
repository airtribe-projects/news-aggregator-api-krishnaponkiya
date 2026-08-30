const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const newsRoutes = require("./routes/news.routes");
const errorHandler = require("./middleware/error.middleware");
const bookmarkRoutes = require("./routes/bookmark.routes");





app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "News Aggregator API is running"
  });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/news", newsRoutes);
app.use("/api/v1/bookmarks",bookmarkRoutes);

app.use(errorHandler);

module.exports = app;