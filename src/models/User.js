const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false
    },

    preferences: {
      categories: {
        type: [String],
        default: []
      },

      countries: {
        type: [String],
        default: []
      },

      languages: {
        type: [String],
        default: ["en"]
      },

      keywords: {
        type: [String],
        default: []
      }
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);