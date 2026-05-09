import { Link, useNavigate } from "react-router-dom";

import { useEffect, useState } from "react";

import { FaUserCircle, FaComments } from "react-icons/fa";

import API from "../services/api";

const Navbar = () => {
  const navigate = useNavigate();

  
  // TOKEN & USER
  const token = localStorage.getItem("token");

  const user = JSON.parse(localStorage.getItem("user"));

  // PROFILE PIC
  const profilePic = user?.profilePic || "";

 
  // UNREAD COUNT

  const [unreadCount, setUnreadCount] = useState(0);


  // FETCH NOTIFICATIONS

  useEffect(() => {
    const fetchUnread = async () => {
      try {
        const res = await API.get("/messages/unread/count");

        setUnreadCount(res.data.count);
      } catch (error) {
        console.log(error);
      }
    };

    if (token) {
      fetchUnread();

      // AUTO REFRESH
      const interval = setInterval(fetchUnread, 3000);

      return () => clearInterval(interval);
    }
  }, [token]);


  // LOGOUT

  const handleLogout = () => {
    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md">
      {/* LOGO */}
      <Link to="/">
        <h1 className="text-2xl font-bold text-pink-600">SafeHer Travel 💖</h1>
      </Link>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-6">
        {!token ? (
          <>
            {/* LOGIN */}
            <Link
              to="/login"
              className="
                text-gray-700
                hover:text-pink-500
                transition
              "
            >
              Login
            </Link>

            {/* REGISTER */}
            <Link
              to="/register"
              className="
                bg-pink-500
                hover:bg-pink-600
                text-white
                px-4 py-2
                rounded-lg
                transition
              "
            >
              Register
            </Link>
          </>
        ) : (
          <>
            {/* DASHBOARD */}
            <Link
              to="/dashboard"
              className="
                text-gray-700
                hover:text-pink-500
                transition
                font-medium
              "
            >
              Dashboard
            </Link>

            {/* CHAT ICON */}
            <div className="relative">
              <Link to="/chat-list">
                <FaComments
                  size={28}
                  className="
                    text-pink-500
                    hover:text-pink-600
                    transition
                  "
                />
              </Link>

              {/* UNREAD BADGE */}
              {unreadCount > 0 && (
                <div
                  className="
                    absolute
                    -top-2
                    -right-2
                    bg-red-500
                    text-white
                    text-xs
                    w-5 h-5
                    rounded-full
                    flex items-center justify-center
                    font-bold
                  "
                >
                  {unreadCount}
                </div>
              )}
            </div>

            {/* PROFILE */}
            <Link to="/profile">
              {profilePic ? (
                <img
                  src={
                    profilePic.startsWith("http")
                      ? profilePic
                      : `http://localhost:5000/${profilePic}`
                  }
                  alt="profile"
                  className="
                    w-12 h-12
                    rounded-full
                    object-cover
                    border-2 border-pink-500
                    hover:scale-105
                    transition
                  "
                />
              ) : (
                <FaUserCircle
                  size={40}
                  className="
                    text-pink-500
                  "
                />
              )}
            </Link>

            {/* LOGOUT */}
            <button
              onClick={handleLogout}
              className="
                bg-red-500
                hover:bg-red-600
                text-white
                px-4 py-2
                rounded-lg
                transition
              "
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
