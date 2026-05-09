import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white mt-20 border-t">
      <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-3 gap-10">
        {/* LEFT */}
        <div>
          <h2 className="text-3xl font-bold text-pink-600 mb-4">
            SafeHer Travel 💖
          </h2>

          <p className="text-gray-600 leading-8 text-lg">
            Travel safer together. Find verified women travelers for hackathons,
            interviews, events, and trips.
          </p>
        </div>

        {/* CENTER */}
        <div className="md:mx-auto">
          <h3 className="text-2xl font-semibold text-gray-800 mb-5">
            Quick Links
          </h3>

          <div className="flex flex-col gap-4 text-lg">
            <a
              href="/"
              className="text-gray-600 hover:text-pink-500 transition"
            >
              Home
            </a>

            <a
              href="/dashboard"
              className="text-gray-600 hover:text-pink-500 transition"
            >
              Dashboard
            </a>

            <a
              href="/profile"
              className="text-gray-600 hover:text-pink-500 transition"
            >
              Profile
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="md:ml-auto">
          <h3 className="text-2xl font-semibold text-gray-800 mb-5">Contact</h3>

          <div className="flex flex-col gap-4 text-lg">
            <a
              href="mailto:deepalixyz01@gmail.com"
              className="flex items-center gap-3 text-gray-600 hover:text-pink-500 transition"
            >
              <FaEnvelope className="text-pink-500" />
              Email
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-gray-600 hover:text-pink-500 transition"
            >
              <FaLinkedin className="text-pink-500" />
              LinkedIn
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-gray-600 hover:text-pink-500 transition"
            >
              <FaGithub className="text-pink-500" />
              GitHub
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t py-5 text-center text-gray-500 text-sm">
        © 2026 SafeHer Travel 💖 | Built with safety, trust & technology.
      </div>
    </footer>
  );
};

export default Footer;
