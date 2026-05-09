import { io } from "socket.io-client";

const socket = io(
  "https://safeher-travel-1.onrender.com"
);

export default socket;