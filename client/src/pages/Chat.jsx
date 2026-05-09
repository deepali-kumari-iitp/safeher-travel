import { useEffect, useRef, useState } from "react";

import { useParams } from "react-router-dom";

import API from "../services/api";

import io from "socket.io-client";

// SOCKET CONNECTION
const socket = io("http://localhost:5000");

const Chat = () => {
  // RECEIVER ID
  const { id: receiverId } = useParams();

  // CURRENT USER
  const currentUser = JSON.parse(localStorage.getItem("user")) || {};

  // STATES
  const [messages, setMessages] = useState([]);

  const [text, setText] = useState("");

  const [typing, setTyping] = useState(false);

  const bottomRef = useRef(null);

  // FETCH MESSAGES
  const fetchMessages = async () => {
    try {
      const res = await API.get(`/messages/${receiverId}`);

      setMessages(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.log(error);
    }
  };

  // LOAD CHAT
  useEffect(() => {
    fetchMessages();

    // RECEIVE MESSAGE
    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socket.on("show_typing", () => {
      setTyping(true);

      setTimeout(() => {
        setTyping(false);
      }, 2000);
    });

    return () => {
      socket.off("receive_message");

      socket.off("show_typing");
    };
  }, [receiverId]);

  // AUTO SCROLL
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // SEND MESSAGE
  const sendMessage = async () => {
    if (!text.trim()) return;

    try {
      const res = await API.post("/messages/send", {
        receiver: receiverId,
        text,
      });

      // UPDATE UI
      setMessages((prev) => [...prev, res.data]);

      // REALTIME SEND
      socket.emit("send_message", res.data);

      // CLEAR INPUT
      setText("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <div className="max-w-3xl mx-auto">
        {/* TITLE */}
        <h1
          className="
            text-4xl
            font-bold
            text-center
            text-pink-600
            mb-8
          "
        >
          Safe Chat 💬
        </h1>

        {/* CHAT BOX */}
        <div
          className="
            h-[550px]
            overflow-y-auto
            bg-white
            rounded-3xl
            shadow-xl
            p-6
            space-y-4
          "
        >
          {messages.map((msg, index) => (
            <div
              key={msg._id || index}
              className={`flex ${msg.sender === currentUser?._id
                  ? "justify-end"
                  : "justify-start"
                }`}
            >
              <div
                className={`
                  px-5 py-3
                  rounded-2xl
                  max-w-[75%]
                  shadow-md

                  ${msg.sender === currentUser?._id
                    ? "bg-pink-500 text-white"
                    : "bg-pink-100 text-black"
                  }
                `}
              >
                {/* MESSAGE */}
                <p className="text-sm">{msg.text}</p>

                {/* TIME */}
                <p
                  className={`
                    text-[10px]
                    mt-2
                    text-right

                    ${msg.sender === currentUser?._id
                      ? "text-pink-100"
                      : "text-gray-500"
                    }
                  `}
                >
                  {msg.createdAt
                    ? new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                    : ""}
                </p>
              </div>
            </div>
          ))}

          {/* AUTO SCROLL */}
          <div ref={bottomRef}></div>
        </div>

        {/* TYPING */}
        {typing && (
          <p
            className="
              text-sm
              text-pink-500
              mt-3
              italic
            "
          >
            Typing...
          </p>
        )}

        {/* INPUT SECTION */}
        <div className="flex gap-3 mt-4">
          <input
            type="text"
            placeholder="Type message..."
            value={text}
            onChange={(e) => {
              setText(e.target.value);

              // TYPING EVENT
              socket.emit("typing", {
                receiverId,
              });
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
            className="
              flex-1
              border
              border-pink-200
              p-4
              rounded-2xl
              focus:outline-none
              focus:ring-2
              focus:ring-pink-400
              bg-white
            "
          />

          {/* SEND BUTTON */}
          <button
            onClick={sendMessage}
            className="
              bg-pink-500
              hover:bg-pink-600
              text-white
              px-8
              rounded-2xl
              font-semibold
              transition
              shadow-md
            "
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
