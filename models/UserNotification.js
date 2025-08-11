const mongoose = require('mongoose');

const UserNotificationSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.Mixed, required: true },
  notification_id: { type: mongoose.Schema.Types.Mixed, required: true },
  sent_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("UserNotification", UserNotificationSchema);
