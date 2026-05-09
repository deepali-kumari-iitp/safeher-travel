import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
import socket from "../socket";
import getAddress from "../utils/getAddress";

const Dashboard = () => {

  const [form, setForm] = useState({
    fromCity: "",
    toCity: "",
    event: "",
    travelDate: "",
    description: "",
  });

  const [matches, setMatches] = useState([]);
  const [filteredEvents, setFilteredEvents] =
    useState([]);

  // =========================
  // SOS LISTENER
  // =========================
  useEffect(() => {

    const handleSOS = (data) => {

      const currentUser =
        JSON.parse(
          localStorage.getItem("user")
        ) || {};

      // DON'T SHOW TO SAME USER
      if (
        currentUser?._id === data.userId
      ) {
        return;
      }

      // GOOGLE MAP LINK
      const mapsLink =
        `https://www.google.com/maps?q=${data.latitude},${data.longitude}`;

      // ALERT
      const openMap = confirm(
        `
🚨 EMERGENCY ALERT

👩 User:
${data.name}

📍 Route:
${data.fromCity} → ${data.toCity}

🎯 Event:
${data.event}

📍 Location:
${data.address}

🌍 Coordinates:
${Number(data.latitude).toFixed(5)},
${Number(data.longitude).toFixed(5)}

Press OK to open Google Maps
`
      );

      // OPEN GOOGLE MAP
      if (openMap) {

        window.open(
          mapsLink,
          "_blank"
        );

      }

    };

    socket.off("receive_sos");

    socket.on(
      "receive_sos",
      handleSOS
    );

    return () => {

      socket.off(
        "receive_sos",
        handleSOS
      );

    };

  }, []);

  // =========================
  // INPUT CHANGE
  // =========================
  const handleChange = (e) => {

    const { name, value } =
      e.target;

    setForm({
      ...form,
      [name]: value,
    });

    // SEARCH EVENTS
    if (
      name === "event" &&
      value.length > 2
    ) {

      fetchEvents(value);

    }

    // CLEAR
    if (
      name === "event" &&
      value === ""
    ) {

      setFilteredEvents([]);

    }

  };

  // =========================
  // FETCH EVENTS
  // =========================
  const fetchEvents = async (
    query
  ) => {

    try {

      const res = await API.get(
        `/events/search?query=${query}`
      );

      setFilteredEvents(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  // =========================
  // CREATE TRAVEL
  // =========================
  const createTravel = async (
    e
  ) => {

    e.preventDefault();

    try {

      await API.post(
        "/travel/create",
        form
      );

      alert(
        "Travel Created 💖"
      );

    } catch (error) {

      console.log(error);

    }

  };

  // =========================
  // FIND MATCHES
  // =========================
  const findMatches = async () => {

    try {

      const res = await API.post(
        "/travel/match",
        form
      );

      setMatches(res.data.matches);

    } catch (error) {

      console.log(error);

    }

  };

  // =========================
  // SOS
  // =========================
  const triggerSOS = () => {

    if (
      !navigator.geolocation
    ) {

      alert(
        "Geolocation not supported"
      );

      return;

    }

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        const latitude =
          position.coords.latitude;

        const longitude =
          position.coords.longitude;

        try {

          // REAL ADDRESS
          const address =
            await getAddress(
              latitude,
              longitude
            );

          // SAVE SOS
          await API.post(
            "/sos",
            {
              latitude,
              longitude,
              address,
            }
          );

          // USER
          const storedUser =
            JSON.parse(
              localStorage.getItem("user")
            ) || {};

          // SOCKET EVENT
          socket.emit(
            "send_sos",
            {

              userId:
                storedUser._id,

              name:
                storedUser.name,

              profilePic:
                storedUser.profilePic,

              fromCity:
                form.fromCity ||
                "Not Added",

              toCity:
                form.toCity ||
                "Not Added",

              event:
                form.event ||
                "No Event",

              latitude,
              longitude,
              address,

              message:
                `🚨 ${storedUser.name} needs help!`,
            }
          );

          alert(
            "🚨 SOS Sent Successfully"
          );

        } catch (error) {

          console.log(error);

          alert(
            "Failed to send SOS"
          );

        }

      },

      (error) => {

        console.log(error);

        alert(
          "Location permission denied"
        );

      }

    );

  };

  return (

    <div className="min-h-screen bg-pink-50 p-4 md:p-6">

      {/* TITLE */}
      <h1
        className="
          text-3xl
          md:text-4xl
          font-bold
          text-center
          text-pink-600
          mb-8
        "
      >
        SafeHer Dashboard 💖
      </h1>

      {/* FORM */}
      <form
        onSubmit={createTravel}
        className="
          bg-white
          p-5
          md:p-6
          rounded-2xl
          shadow-md
          max-w-md
          mx-auto
          space-y-4
        "
      >

        {/* FROM */}
        <input
          type="text"
          name="fromCity"
          placeholder="From City"
          value={form.fromCity}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
        />

        {/* TO */}
        <input
          type="text"
          name="toCity"
          placeholder="To City"
          value={form.toCity}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
        />

        {/* EVENT */}
        <div className="relative">

          <input
            type="text"
            name="event"
            placeholder="Search Hackathons / Events"
            value={form.event}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
          />

          {filteredEvents.length > 0 && (

            <div
              className="
                absolute
                z-50
                bg-white
                border
                rounded-xl
                shadow-xl
                mt-2
                w-full
                max-h-72
                overflow-y-auto
              "
            >

              {filteredEvents.map(
                (ev, index) => (

                  <div
                    key={index}
                    className="
                      p-4
                      hover:bg-pink-50
                      cursor-pointer
                      border-b
                    "
                    onClick={() => {

                      setForm({
                        ...form,
                        event: ev.title,
                      });

                      setFilteredEvents([]);

                    }}
                  >

                    <p className="font-semibold text-pink-600">
                      {ev.title}
                    </p>

                    <p className="text-sm text-gray-500">
                      📅 {ev.date}
                    </p>

                    <p className="text-xs text-gray-400">
                      📍 {ev.address}
                    </p>

                  </div>

                )
              )}

            </div>

          )}

        </div>

        {/* DATE */}
        <input
          type="date"
          name="travelDate"
          value={form.travelDate}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
        />

        {/* DESCRIPTION */}
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg"
        />

        {/* BUTTON */}
        <button
          type="submit"
          className="
            w-full
            bg-pink-500
            hover:bg-pink-600
            text-white
            p-3
            rounded-lg
            font-semibold
          "
        >
          Create Travel
        </button>

      </form>

      {/* MATCH BUTTON */}
      <div className="text-center mt-6">

        <button
          onClick={findMatches}
          className="
            bg-purple-500
            hover:bg-purple-600
            text-white
            px-6
            py-3
            rounded-lg
          "
        >
          Find Matches 🔍
        </button>

      </div>

      {/* MATCHES */}
      <div
        className="
          mt-10
          grid
          grid-cols-1
          md:grid-cols-2
          gap-6
        "
      >

        {matches.map((match) => (

          <div
            key={match._id}
            className="
              bg-white
              p-5
              rounded-2xl
              shadow
            "
          >

            <h2 className="text-xl font-bold text-pink-600">
              {match.user.name}
            </h2>

            <p className="mt-2">
              📍
              {match.travel.fromCity}
              →
              {match.travel.toCity}
            </p>

            <p>
              🎯
              {match.travel.event}
            </p>

            <p>
              📅
              {new Date(
                match.travel.travelDate
              ).toDateString()}
            </p>

            <Link
              to={`/chat/${match.user._id}`}
            >

              <button
                className="
                  mt-4
                  bg-pink-500
                  hover:bg-pink-600
                  text-white
                  px-5
                  py-2
                  rounded-lg
                "
              >
                Chat 💬
              </button>

            </Link>

          </div>

        ))}

      </div>

      {/* SOS BUTTON */}
      <button
        onClick={triggerSOS}
        className="
          fixed
          bottom-5
          right-5
          bg-red-500
          hover:bg-red-600
          text-white
          w-16
          h-16
          md:w-20
          md:h-20
          rounded-full
          shadow-2xl
          text-lg
          font-bold
          z-50
          animate-pulse
        "
      >
        🚨 SOS
      </button>

    </div>

  );

};

export default Dashboard;