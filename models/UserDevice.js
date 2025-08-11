const mongoose = require("mongoose");

const UserDeviceSchema = new mongoose.Schema({
  user_id: mongoose.Schema.Types.String,  
  device_token: String,
  platform: {
    type: String,
    enum: ["android", "ios", "web"],  
    required: true
  },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("UserDevice", UserDeviceSchema);
