const mongoose = require("mongoose");

const sosSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  latitude: Number,

  longitude: Number,

  createdAt: {
    type: Date,
    default: Date.now,
  },

  status: {
    type: String,
    default: "active",
  },
});

module.exports = mongoose.model("SOS", sosSchema);
