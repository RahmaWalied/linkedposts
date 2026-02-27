import React, { useEffect, useState, useContext, useRef } from "react";
import { Avatar, Button } from "@heroui/react";
import axios from "axios";
import Lottie from "lottie-react";
import loadingAnimation from "../../../assets/loading.json";
import { Camera, Edit, X } from "lucide-react";
import { AuthContext } from "../../../context/AuthContextProvider";

export default function Profile() {
  const { token } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  console.log(profile)
  const [loading, setLoading] = useState(true);

  // Modal لتكبير الصورة
  const [showModal, setShowModal] = useState(false);

  // File Input reference
  const fileInputRef = useRef(null);

  async function getProfileData() {
    try {
      const { data } = await axios.get(
        "https://route-posts.routemisr.com/users/profile-data",
        { headers: { token } }
      );
      setProfile(data?.data?.user ?? null);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) getProfileData();
  }, [token]);

  // رفع صورة جديدة
  const handleUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("photo", file);

    try {
      const { data } = await axios.post(
        "https://route-posts.routemisr.com/users/upload-photo",
        formData,
        { headers: { token, "Content-Type": "multipart/form-data" } }
      );
      setProfile((prev) => ({ ...prev, photo: data?.data?.photo ?? prev.photo }));
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Lottie animationData={loadingAnimation} loop style={{ width: 350 }} />
      </div>
    );
  }

  if (!profile) return <div className="text-center mt-20 text-gray-600">No profile data found.</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-blue-100">
      {/* COVER IMAGE */}
      <div className="relative h-56 md:h-80 w-full overflow-hidden">
        <img
          src={profile.cover || "https://images.unsplash.com/photo-1503264116251-35a269479413"}
          alt="cover"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
      </div>

      {/* PROFILE CARD */}
      <div className="max-w-5xl mx-auto px-6">
          <div className="relative -mt-20 md:-mt-28 bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* AVATAR */}
            <div className="relative">
              <Avatar
                src={profile.photo}
                className="w-28 h-28 md:w-40 md:h-40 border-4 border-white shadow-xl cursor-pointer"
                onClick={() => setShowModal(true)}
              />
              {/* كاميرا */}
              <div
                className="absolute bottom-2 right-2 bg-indigo-600 p-2 rounded-full text-white shadow-lg cursor-pointer hover:scale-110 transition"
                onClick={() => fileInputRef.current.click()}
              >
                <Camera size={18} />
              </div>
              {/* File Input مخفي */}
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                accept="image/*"
                onChange={handleUpload}
              />
            </div>

            {/* INFO */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-2xl md:text-4xl font-bold text-gray-800">{profile.name}</h1>
              <p className="text-gray-600 mt-2 text-sm md:text-lg">{profile.bio || "Creative mind ✨"}</p>

              {/* STATS */}
              <div className="flex justify-center md:justify-start gap-8 mt-6">
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-indigo-600">{profile.followersCount ?? 0}</h2>
                  <p className="text-gray-500 text-sm">Followers</p>
                </div>
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-indigo-600">{profile.followingCount ?? 0}</h2>
                  <p className="text-gray-500 text-sm">Following</p>
                </div>
              </div>

              {/* BUTTONS */}
              <div className="flex gap-4 mt-6 justify-center md:justify-start flex-wrap">
                <Button className="bg-indigo-600 text-white px-4 md:px-6 py-2 rounded-full shadow-lg hover:scale-105 transition w-full sm:w-auto">
                  Add Friend
                </Button>
                <Button
                  variant="flat"
                  className="rounded-full px-4 md:px-6 py-2 hover:scale-105 transition w-full sm:w-auto"
                >
                  Message
                </Button>
                <Button
                  isIconOnly
                  variant="flat"
                  className="rounded-full hover:scale-110 transition"
                >
                  <Edit size={18} />
                </Button>
              </div>
            </div>
          </div>

          {/* ABOUT SECTION */}
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-4 text-indigo-600">About Me</h3>
              <p className="text-gray-700 mb-2"><strong>Name:</strong> {profile.name}</p>
              <p className="text-gray-700 mb-2"><strong>Email:</strong> {profile.email}</p>
              <p className="text-gray-700"><strong>Bio:</strong> {profile.bio || "No bio added yet"}</p>
              <p className="text-gray-700 mt-2"><strong>Gender:</strong> {profile.gender}</p>
              <p className="text-gray-700 mt-2"><strong>Date of Birth:</strong> {new Date(profile.dateOfBirth).toLocaleDateString()}</p>
              <p className="text-gray-700 mt-2"><strong>Bookmarks Count:</strong> {profile.bookmarksCount ?? 0}</p>
            </div>

            <div className="bg-gradient-to-br from-indigo-500 to-blue-600 text-white rounded-2xl shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4">Activity</h3>
              <p className="opacity-90">Posts, interactions, and latest updates will appear here...</p>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL لتكبير الصورة */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="relative max-w-lg w-full">
            <button
              className="absolute top-2 right-2 text-white p-2"
              onClick={() => setShowModal(false)}
            >
              <X size={24} />
            </button>
            <img
              src={profile.photo}
              alt="profile large"
              className="w-full h-auto rounded-xl shadow-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}