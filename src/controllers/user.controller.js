const User = require("../models/User");

const getProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.userId);

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({ success: true, data: user });
    } catch (error) {
        next(error);
    }
};

const updatePreferences = async (req, res, next) => {
    try {
        const { categories, countries, languages, keywords } = req.body;

        const user = await User.findByIdAndUpdate(
            req.user.userId,
            {
                $set: {
                    "preferences.categories": categories ?? [],
                    "preferences.countries": countries ?? [],
                    "preferences.languages": languages ?? [],
                    "preferences.keywords": keywords ?? []
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({ success: true, data: user.preferences });
    } catch (error) {
        next(error);
    }
};

module.exports = { getProfile, updatePreferences };