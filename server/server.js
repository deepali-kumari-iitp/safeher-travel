const http = require("http");
const { Server } = require("socket.io");

const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const protect = require("./middleware/authMiddleware");

const travelRoutes = require("./routes/travelRoutes");
const eventRoutes = require("./routes/eventRoutes");
const userRoutes = require("./routes/userRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const messageRoutes = require("./routes/messageRoutes");
const sosRoutes = require("./routes/sosRoutes");

const cors = require("cors");

// LOAD ENV
dotenv.config();

// EXPRESS APP
const app = express();

// HTTP SERVER
const server = http.createServer(app);

// SOCKET.IO
const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:5173",
      "https://safeher-frontend.onrender.com",
    ],
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// CONNECT DATABASE
connectDB();


// MIDDLEWARE

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://safeher-frontend.onrender.com",
    ],
    credentials: true,
  }),
);
app.use(express.json());

// ROUTES

app.use("/api/auth", authRoutes);

app.use("/api/travel", travelRoutes);

app.use("/api/events", eventRoutes);

app.use("/api/devpost", require("./routes/devpostRoutes"));

app.use("/api/user", userRoutes);

app.use("/api/upload", uploadRoutes);

app.use("/api/messages", messageRoutes);

app.use("/api/sos", sosRoutes);

// PROTECTED ROUTE

app.get("/api/protected", protect, (req, res) => {
  res.json({
    message: "You accessed protected route",
    userId: req.user.id,
  });
});


// HOME ROUTE

app.get("/", (req, res) => {
  res.send("SafeHer Travel API is running...");
});


// SOCKET.IO CONNECTION

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // CHAT MESSAGE
  socket.on("send_message", (data) => {
    socket.broadcast.emit("receive_message", data);
  });

 
  // TYPING
  socket.on("typing", (data) => {
    socket.broadcast.emit("show_typing", data);
  });

  // SOS ALERT
  socket.on("send_sos", (data) => {
    io.emit("receive_sos", data);
  });

 
  // DISCONNECT
  // SOS ALERT
  socket.on("send_sos", (data) => {
    io.emit("receive_sos", data);
  });
});


// SERVER

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
