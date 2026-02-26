import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import PostCard from './post/PostCard';
import Lottie from "lottie-react";
import loadingAnimation from "../../assets/loading.json";
import { AuthContext } from './../../context/AuthContextProvider';

export default function Home() {
  const { token } = useContext(AuthContext);
  const [post, setPost] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeMenu, setActiveMenu] = useState('Feed');
  const [profile, setProfile] = useState(null);
  const [newPostText, setNewPostText] = useState(""); // لتخزين محتوى البوست الجديد
  const [posting, setPosting] = useState(false); // حالة تحميل عند إضافة بوست

  async function getAllPosts() {
    try {
      const { data } = await axios.get("https://route-posts.routemisr.com/posts", {
        headers: { token }
      });
      setPost(data.data.posts);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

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
    getAllPosts();
    getProfileData();
  }, []);

  // --- إضافة بوست جديد ---
  const handleAddPost = async () => {
    if (!newPostText.trim()) return; // لو النص فاضي، ما تعملش حاجة
    setPosting(true);
    try {
      const { data } = await axios.post(
        "https://route-posts.routemisr.com/posts",
        { desc: newPostText },
        { headers: { token } }
      );
      // نضيف البوست الجديد في الأعلى مباشرة
      const created = data?.data?.post ?? data?.data ?? data;
      setPost((prev) => [created, ...prev]);
      setNewPostText("");
      setPosting(false);
    } catch (error) {
      console.log(error);
      setPosting(false);
    }
  };

  // حذف بوست
  const handleDeletePost = async (postId) => {
    try {
      await axios.delete(`https://route-posts.routemisr.com/posts/${postId}`, { headers: { token } });
      setPost((prev) => prev.filter((p) => p._id !== postId));
    } catch (err) {
      console.log(err);
    }
  };

  // تعديل بوست (desc)
  const handleUpdatePost = async (postId, newDesc) => {
    try {
      const { data } = await axios.put(
        `https://route-posts.routemisr.com/posts/${postId}`,
        { desc: newDesc },
        { headers: { token } }
      );
      const updated = data?.data?.post ?? data?.data ?? data;
      setPost((prev) => prev.map((p) => (p._id === postId ? updated : p)));
    } catch (err) {
      console.log(err);
    }
  };

  const suggestedFriends = [
    { name: "John Doe", avatar: "https://i.pravatar.cc/150?img=1" },
    { name: "Jane Smith", avatar: "https://i.pravatar.cc/150?img=2" },
    { name: "Alex Brown", avatar: "https://i.pravatar.cc/150?img=3" },
    { name: "Emily White", avatar: "https://i.pravatar.cc/150?img=4" },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-4 px-4 mt-6">

      {/* Left Sidebar */}
      <div className="w-48 hidden md:flex flex-col gap-4 sticky top-24">
        <div className="bg-white p-3 rounded-xl shadow-md space-y-2">
          <h3 className="font-semibold text-lg">Menu</h3>
          <ul className="flex flex-col gap-2 text-gray-600">
            {['Feed','Save','My Posts','Community'].map((item) => (
              <li
                key={item}
                className={`cursor-pointer px-2 py-1 rounded hover:bg-blue-50 transition ${
                  activeMenu === item ? 'bg-blue-100 text-blue-600 font-semibold' : ''
                }`}
                onClick={() => setActiveMenu(item)}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Main Feed */}
      <div className="flex-1 max-w-6xl">
        <div className="bg-white p-4 rounded-xl shadow-md w-full max-w-3xl mx-auto flex flex-col gap-4">
          {/* Header */}
          <div className="flex items-center gap-3 w-full">
            <img
              src={profile?.photo || "https://i.pravatar.cc/40"}
              alt="Profile"
              className="w-10 h-10 md:w-12 md:h-12 rounded-full"
            />
            <span className="font-medium text-gray-700 hidden sm:inline">{profile?.name}</span>
            <select className="ml-auto border border-gray-300 rounded px-2 py-1 text-sm text-gray-600">
              <option value="public">Public</option>
              <option value="friends">Friends</option>
              <option value="private">Only Me</option>
            </select>
          </div>

          {/* Textarea */}
          <textarea
            className="w-full p-3 rounded-lg border border-gray-300 resize-none focus:outline-none focus:ring-1 focus:ring-blue-400"
            rows={3}
            placeholder={`What's on your mind, ${profile?.name || 'rahmawalied'}?`}
            value={newPostText}
            onChange={(e) => setNewPostText(e.target.value)}
          />

          {/* Footer Buttons */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <div className="flex gap-3 text-sm text-gray-500 flex-wrap">
              {/* أي أزرار إضافية */}
            </div>
            <button
              className="bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600 transition disabled:opacity-50 w-full sm:w-auto"
              onClick={handleAddPost}
              disabled={posting}
            >
              {posting ? 'Posting...' : 'Post'}
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-96">
            <Lottie
              animationData={loadingAnimation}
              loop={true}
              style={{ width: 250 }}
            />
          </div>
        ) : post.length > 0 ? (
            post.map((p) => (
              <PostCard
                key={p._id}
                posts={p}
                onDeletePost={handleDeletePost}
                onUpdatePost={handleUpdatePost}
              />
            ))
        ) : (
          <p className="text-center text-gray-400 mt-10">No posts available.</p>
        )}
      </div>

      {/* Right Sidebar */}
      <div className="w-60 hidden lg:flex flex-col gap-4 sticky top-24">
        <div className="bg-white p-3 rounded-xl shadow-md space-y-2">
          <h3 className="font-semibold text-lg">Suggested Friends</h3>
          <div className="flex flex-col gap-3">
            {suggestedFriends.map((friend) => (
              <div key={friend.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={friend.avatar} alt={friend.name} className="w-9 h-9 rounded-full" />
                  <span className="text-sm font-medium">{friend.name}</span>
                </div>
                <button className="px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition">
                  Add Friend
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  )
}