const mongoose = require("mongoose");

const NotificationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: String,
  icon: String,
  created_at: { type: Date, default: Date.now },

  created_by: { type: String, required: true }
});

module.exports = mongoose.model("Notification", NotificationSchema);
