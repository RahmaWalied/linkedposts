import React from 'react'

import { Facebook, Twitter, Instagram, Linkedin, Send, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#0f172a] text-gray-300 pt-20 pb-10 overflow-hidden">

      {/* Blue Glow Background */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="container mx-auto px-6 relative z-10">

        <div className="grid md:grid-cols-3 gap-12 mb-16">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-extrabold text-white mb-4">
              Linked<span className="text-blue-500">Posts</span>
            </h2>

            <p className="text-sm text-gray-400 leading-6">
              Share ideas, connect with creators and explore inspiring content daily.
            </p>

            {/* Social Icons */}
<div className="flex gap-4 mt-6">
  <a
    href="https://facebook.com"
    target="_blank"
    rel="noopener noreferrer"
    className="w-11 h-11 flex items-center justify-center rounded-full 
               bg-white/10 backdrop-blur-md 
               hover:bg-blue-600 hover:scale-110 
               transition duration-300 cursor-pointer
               shadow-lg hover:shadow-blue-500/50"
  >
    <Facebook size={18} />
  </a>

  <a
    href="https://twitter.com"
    target="_blank"
    rel="noopener noreferrer"
    className="w-11 h-11 flex items-center justify-center rounded-full 
               bg-white/10 backdrop-blur-md 
               hover:bg-blue-600 hover:scale-110 
               transition duration-300 cursor-pointer
               shadow-lg hover:shadow-blue-500/50"
  >
    <Twitter size={18} />
  </a>

  <a
    href="https://instagram.com"
    target="_blank"
    rel="noopener noreferrer"
    className="w-11 h-11 flex items-center justify-center rounded-full 
               bg-white/10 backdrop-blur-md 
               hover:bg-blue-600 hover:scale-110 
               transition duration-300 cursor-pointer
               shadow-lg hover:shadow-blue-500/50"
  >
    <Instagram size={18} />
  </a>

  <a
    href="https://linkedin.com"
    target="_blank"
    rel="noopener noreferrer"
    className="w-11 h-11 flex items-center justify-center rounded-full 
               bg-white/10 backdrop-blur-md 
               hover:bg-blue-600 hover:scale-110 
               transition duration-300 cursor-pointer
               shadow-lg hover:shadow-blue-500/50"
  >
    <Linkedin size={18} />
  </a>
</div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">Explore</h3>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-blue-400 transition cursor-pointer">Home</li>
              <li className="hover:text-blue-400 transition cursor-pointer">Profile</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Join Our Community
            </h3>

            <div className="flex bg-white/10 backdrop-blur-md rounded-full overflow-hidden shadow-lg">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent px-4 py-3 text-sm w-full focus:outline-none text-white placeholder-gray-400"
              />
              <button className="bg-blue-600 px-5 flex items-center justify-center hover:bg-blue-500 transition">
                <Send size={18} />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-400 flex items-center gap-2">
            © 2026 LinkedPosts — Made with
            <Heart size={16} className="text-red-500 animate-pulse" />
          </p>

          <div className="flex gap-6 text-sm text-gray-500">
            <span className="hover:text-blue-400 cursor-pointer transition">Privacy</span>
            <span className="hover:text-blue-400 cursor-pointer transition">Terms</span>
            <span className="hover:text-blue-400 cursor-pointer transition">Support</span>
          </div>

        </div>

      </div>
    </footer>
  );
}