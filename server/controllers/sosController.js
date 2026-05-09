const SOS = require("../models/SOS");

exports.createSOS = async (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    const sos = await SOS.create({
      user: req.user.id,

      latitude,

      longitude,
    });

    res.json({
      message: "SOS triggered successfully",
      sos,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
