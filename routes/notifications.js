const express = require("express");
const Notification = require("../models/Notification");
const UserDevice = require("../models/UserDevice");
const admin = require("../firebase");

const router = express.Router();

router.post("/register-token", async (req, res) => {
  try {
    const { user_id, device_token, platform } = req.body;

    if (!user_id || !device_token) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const existingDevice = await UserDevice.findOne({ user_id, device_token });

    if (existingDevice) {
      existingDevice.platform = platform || existingDevice.platform;
      await existingDevice.save();
      return res.json({ success: true, message: "Token already registered, updated platform" });
    }

    const device = new UserDevice({ user_id, device_token, platform });
    await device.save();

    res.json({ success: true, message: "Token registered successfully" });
  } catch (err) {
    console.error("Register Token Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});
router.post("/send", async (req, res) => {
  try {
    const { user_id, title, message, type, icon } = req.body;

    const devices = await UserDevice.find({ user_id });
    const tokens = devices.map((d) => d.device_token);

    if (tokens.length === 0) {
      return res.status(404).json({ error: "No device tokens found" });
    }

    const payload = {
      notification: {
        title,
        body: message,
        icon: icon || "default"
      },
      data: { type: type || "general" }
    };

    const response = await admin.messaging().sendEachForMulticast({
      tokens,
      ...payload
    });

    const notification = new Notification({
      title,
      message,
      type,
      icon,
      created_by: user_id
    });
    await notification.save();

    res.json({ success: true, message: "Notification sent", response });
  } catch (err) {
    console.error("Notification Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
