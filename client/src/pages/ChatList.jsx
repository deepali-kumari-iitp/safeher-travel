import { useEffect, useState } from "react";

import { formatDistanceToNow } from "date-fns";

import { Link } from "react-router-dom";

import API from "../services/api";

const ChatList = () => {

  // STATES
  const [users, setUsers] = useState([]);

  const [search, setSearch] = useState("");

  // FETCH CHAT USERS
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await API.get("/messages/chat-users");

        setUsers(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <div
        className="
          max-w-2xl
          mx-auto
          bg-white
          rounded-3xl
          shadow-xl
          p-6
        "
      >
        {/* TITLE */}
        <h1
          className="
            text-3xl
            font-bold
            text-pink-600
            mb-6
          "
        >
          Chats 💬
        </h1>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search people..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full
            p-3
            mb-6
            border
            rounded-2xl
            outline-none
            focus:border-pink-400
          "
        />

        {/* USERS */}
        <div className="space-y-4">
          {users
            .filter((user) =>
              user.name?.toLowerCase().includes(search.toLowerCase()),
            )
            .map((user) => {
              // SAFE TIME
              const safeDate =
                user.createdAt && !isNaN(new Date(user.createdAt))
                  ? formatDistanceToNow(new Date(user.createdAt), {
                      addSuffix: true,
                    })
                  : "just now";

              return (
                <Link
                  key={user._id}
                  to={`/chat/${user._id}`}
                  className="
                    flex items-center gap-4
                    p-4 rounded-2xl
                    hover:bg-pink-50
                    transition
                  "
                >
                  {/* PROFILE IMAGE */}
                  <img
                    src={
                      user.profilePic
                        ? user.profilePic.startsWith("http")
                          ? user.profilePic
                          : `http://localhost:5000/${user.profilePic}`
                        : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                    }
                    alt="profile"
                    className="
                      w-14 h-14
                      rounded-full
                      object-cover
                      border-2 border-pink-400
                    "
                  />

                  {/* USER INFO */}
                  <div className="flex-1">
                    {/* NAME + TIME */}
                    <div
                      className="
                        flex justify-between
                        items-center
                      "
                    >
                      <div>
                        {/* NAME */}
                        <h2
                          className="
                            font-semibold
                            text-lg
                          "
                        >
                          {user.name}
                        </h2>

                        {/* ONLINE */}
                        <div
                          className="
                            flex items-center
                            gap-2
                          "
                        >
                          <div
                            className="
                              w-2 h-2
                              bg-green-500
                              rounded-full
                            "
                          />

                          <p
                            className="
                              text-xs
                              text-green-600
                            "
                          >
                            Online
                          </p>
                        </div>
                      </div>

                      {/* TIME */}
                      <p
                        className="
                          text-xs
                          text-gray-400
                        "
                      >
                        {safeDate}
                      </p>
                    </div>

                    {/* LAST MESSAGE */}
                    <p
                      className="
    text-gray-500
    text-sm
    truncate
    w-56
  "
                    >
                      {user.lastMessage
                        ? `${user.senderName}: ${user.lastMessage}`
                        : "Start chatting..."}
                    </p>
                  </div>
                </Link>
              );
            })}
        </div>
      </div>
    </div>
  );
};

export default ChatList;
