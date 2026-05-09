import { useEffect, useRef, useState } from "react";
import API from "../services/api";

const Profile = () => {
  const [profile, setProfile] = useState({
    bio: "",
    college: "",
    linkedin: "",
    github: "",
    profilePic: "",
  });

  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);

  // FETCH PROFILE
  const fetchProfile = async () => {
    try {
      const res = await API.get("/user/profile");

      setProfile(res.data);

      // SAVE USER IN LOCAL STORAGE
      localStorage.setItem("user", JSON.stringify(res.data));
    } catch (error) {
      console.error(error);
    }
  };

  // LOAD PROFILE
  useEffect(() => {
    fetchProfile();
  }, []);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  // IMAGE UPLOAD
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();

    formData.append("image", file);

    try {
      setLoading(true);

      const res = await API.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const updatedProfile = {
        ...profile,
        profilePic: res.data.imageUrl,
      };

      // UPDATE STATE
      setProfile(updatedProfile);

      // SAVE UPDATED USER
      localStorage.setItem("user", JSON.stringify(updatedProfile));
    } catch (error) {
      console.log(error);

      alert("Image upload failed");
    } finally {
      setLoading(false);
    }
  };

  // UPDATE PROFILE
  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      await API.put("/user/profile", profile);

      // UPDATE LOCAL STORAGE
      localStorage.setItem("user", JSON.stringify(profile));

      alert("Profile Updated 💖");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-6">
        {/* TITLE */}
        <h1 className="text-3xl font-bold text-center text-pink-600 mb-6">
          My Profile 💖
        </h1>

        {/* PROFILE IMAGE */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            {/* IMAGE */}
            <div
              onClick={() => fileInputRef.current.click()}
              className="
                w-36 h-36
                rounded-full
                overflow-hidden
                border-4 border-pink-300
                cursor-pointer
                hover:scale-105
                transition
                shadow-md
              "
            >
              <img
                src={
                  profile.profilePic ||
                  "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                }
                alt="profile"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* CAMERA ICON */}
            <div
              onClick={() => fileInputRef.current.click()}
              className="
                absolute bottom-2 right-2
                bg-pink-500
                text-white
                w-10 h-10
                rounded-full
                flex items-center justify-center
                cursor-pointer
                shadow-lg
                hover:bg-pink-600
              "
            >
              📷
            </div>

            {/* HIDDEN FILE INPUT */}
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              className="hidden"
              onChange={handleImageUpload}
            />
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <p className="text-center text-pink-500 mb-4">Uploading image...</p>
        )}

        {/* FORM */}
        <form onSubmit={updateProfile} className="space-y-4">
          {/* NAME */}
          <input
            type="text"
            value={profile.name || ""}
            disabled
            className="
              w-full p-3 border
              rounded-lg bg-gray-100
            "
          />

          {/* EMAIL */}
          <input
            type="email"
            value={profile.email || ""}
            disabled
            className="
              w-full p-3 border
              rounded-lg bg-gray-100
            "
          />

          {/* COLLEGE */}
          <input
            type="text"
            name="college"
            placeholder="College"
            value={profile.college || ""}
            onChange={handleChange}
            className="
              w-full p-3 border
              rounded-lg
            "
          />

          {/* BIO */}
          <textarea
            name="bio"
            placeholder="Write your bio..."
            value={profile.bio || ""}
            onChange={handleChange}
            className="
              w-full p-3 border
              rounded-lg
              min-h-[120px]
            "
          />

          {/* LINKEDIN */}
          <input
            type="text"
            name="linkedin"
            placeholder="LinkedIn URL"
            value={profile.linkedin || ""}
            onChange={handleChange}
            className="
              w-full p-3 border
              rounded-lg
            "
          />

          {/* GITHUB */}
          <input
            type="text"
            name="github"
            placeholder="GitHub URL"
            value={profile.github || ""}
            onChange={handleChange}
            className="
              w-full p-3 border
              rounded-lg
            "
          />

          {/* SAVE BUTTON */}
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
              transition
            "
          >
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
