const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema(
  {
    externalId: {
      type: String,
      required: true,
      unique: true
    },

    title: {
      type: String,
      required: true
    },

    description: {
      type: String
    },

    content: {
      type: String
    },

    url: {
      type: String,
      required: true
    },

    imageUrl: {
      type: String
    },

    source: {
      name: String,
      url: String
    },

    author: {
      type: String
    },

    category: {
      type: String
    },

    language: {
      type: String
    },

    country: {
      type: String
    },

    publishedAt: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Article",
  articleSchema
);