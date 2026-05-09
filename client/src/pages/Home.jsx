import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-100 to-purple-100 flex flex-col overflow-x-hidden">
      {/* HERO SECTION */}
      <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-5 py-16">
        {/* HEADING */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-800 leading-tight mb-5">
          Travel Safe,
          <br />
          Travel Together 🚀
        </h1>

        {/* PARAGRAPH */}
        <p className="text-gray-600 max-w-2xl text-base sm:text-lg md:text-xl leading-8 mb-8">
          Find verified women traveling to the same destination for hackathons,
          interviews, events, and trips. Never travel alone again.
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/register"
            className="bg-pink-500 hover:bg-pink-600 transition text-white px-7 py-3 rounded-xl text-base sm:text-lg font-semibold shadow-md"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white transition px-7 py-3 rounded-xl text-base sm:text-lg font-semibold"
          >
            Login
          </Link>
        </div>
      </div>

      {/* FEATURES SECTION */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-5 pb-16 w-full">
        {/* CARD 1 */}
        <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-xl transition">
          <h2 className="font-bold text-xl mb-3">🔐 Safe Community</h2>

          <p className="text-gray-600 text-base leading-7">
            Verified women-only platform for secure and comfortable travel
            experiences.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-xl transition">
          <h2 className="font-bold text-xl mb-3">🤝 Smart Matching</h2>

          <p className="text-gray-600 text-base leading-7">
            Find travel partners with the same route, destination, and travel
            date.
          </p>
        </div>

        {/* CARD 3 */}
        <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-xl transition">
          <h2 className="font-bold text-xl mb-3">🚨 Safety First</h2>

          <p className="text-gray-600 text-base leading-7">
            Emergency SOS alerts, live location sharing, and real-time safety
            support.
          </p>
        </div>
      </div>

      <div className="bg-white py-16 px-5">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
          How It Works ✨
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          <div className="text-center">
            <div className="text-4xl mb-4">📝</div>

            <h3 className="font-bold text-lg mb-3">Create Trip</h3>

            <p className="text-gray-600 leading-7 text-sm sm:text-base">
              Add your travel route, date, and destination.
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl mb-4">🔍</div>

            <h3 className="font-bold text-lg mb-3">Find Matches</h3>

            <p className="text-gray-600 leading-7 text-sm sm:text-base">
              Discover verified women traveling on the same route.
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl mb-4">💬</div>

            <h3 className="font-bold text-lg mb-3">Chat Securely</h3>

            <p className="text-gray-600 leading-7 text-sm sm:text-base">
              Connect safely using real-time private chat.
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl mb-4">🚀</div>

            <h3 className="font-bold text-lg mb-3">Travel Together</h3>

            <p className="text-gray-600 leading-7 text-sm sm:text-base">
              Travel safer with trusted companions.
            </p>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default Home;
