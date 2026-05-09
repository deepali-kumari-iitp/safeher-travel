const Message = require("../models/Message");

// SEND MESSAGE
const sendMessage = async (req, res) => {
  try {
    const { receiver, text } = req.body;

    const newMessage = new Message({
      sender: req.user.id,
      receiver,
      text,
    });

    await newMessage.save();

    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET MESSAGES
const getMessages = async (req, res) => {
  try {
    const myId = req.user.id;

    const otherUserId = req.params.receiverId;

    // GET CHAT
    const messages = await Message.find({
      $or: [
        {
          sender: myId,
          receiver: otherUserId,
        },
        {
          sender: otherUserId,
          receiver: myId,
        },
      ],
    }).sort({
      createdAt: 1,
    });

    // MARK AS SEEN
    await Message.updateMany(
      {
        sender: otherUserId,
        receiver: myId,
        seen: false,
      },
      {
        seen: true,
      },
    );

    // SEND RESPONSE
    res.json(messages);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UNREAD COUNT
const getUnreadCount = async (req, res) => {
  try {
    const count = await Message.countDocuments({
      receiver: req.user.id,
      seen: false,
    });

    res.json({ count });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET CHAT USERS
const getChatUsers = async (req, res) => {
  try {
    const myId = req.user.id;

    // FIND ALL CHATS
    const messages = await Message.find({
      $or: [{ sender: myId }, { receiver: myId }],
    })

      .sort({
        createdAt: -1,
      })

      .populate("sender receiver", "name profilePic");

    const usersMap = {};

    messages.forEach((msg) => {
      const otherUser =
        msg.sender._id.toString() === myId ? msg.receiver : msg.sender;

      // ONLY ADD LATEST MESSAGE
      if (!usersMap[otherUser._id]) {
        usersMap[otherUser._id] = {
          _id: otherUser._id,

          name: otherUser.name,

          profilePic: otherUser.profilePic,

          lastMessage: msg.text || "",

          senderName: msg.sender.name,

          createdAt: msg.createdAt,
        };
      }
    });

    res.json(Object.values(usersMap));
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  sendMessage,
  getMessages,
  getUnreadCount,
  getChatUsers,
};
