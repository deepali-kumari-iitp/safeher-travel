const User = require("../models/User");

// UPDATE PROFILE
exports.updateProfile = async (req, res) => {
  try {
    const { bio, college, linkedin, github, profilePic } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,

      {
        bio,
        college,
        linkedin,
        github,
        profilePic,
      },

      { new: true },
    );

    res.json({
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET PROFILE
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
