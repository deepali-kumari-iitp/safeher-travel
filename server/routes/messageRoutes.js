const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  sendMessage,
  getMessages,
  getUnreadCount,
  getChatUsers,
} = require("../controllers/messageController");

// SEND MESSAGE
router.post("/send", protect, sendMessage);


// GET CHAT USERS
router.get("/chat-users", protect, getChatUsers);


// GET UNREAD COUNT
router.get("/unread/count", protect, getUnreadCount);


// GET CHAT MESSAGES
router.get("/:receiverId", protect, getMessages);

module.exports = router;
