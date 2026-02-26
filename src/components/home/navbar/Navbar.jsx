import React, { useContext, useState } from 'react' ;
import { Link, useNavigate } from 'react-router-dom';
import { Home, User, LogOut, Sparkles, Menu, X } from "lucide-react";
import { AuthContext } from './../../../context/AuthContextProvider';
import {Navbar, NavbarBrand, NavbarContent, NavbarItem, Button} from "@heroui/react";

export default function MyNavbar() {
  const {token , setToken} = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
 let nav =useNavigate()
function handleLogout(){
  localStorage.removeItem("token");
  setToken(null);
  nav("/login");
}

  return (
    <>
<Navbar 
  maxWidth="xl"
  className="bg-white/30 backdrop-blur-md border-b border-gray-200 shadow-md sticky top-0 z-50 transition-colors duration-300"
>

  {/* Brand */}
  <NavbarBrand className="gap-2 cursor-pointer">
    <Sparkles className="text-blue-600" size={22} />
    <p className="font-extrabold text-lg md:text-xl tracking-wide text-gray-900 dark:text-white">
      LinkedPosts
    </p>
  </NavbarBrand>

  {/* spacer to keep center empty */}
  <div className="flex-1" />

  {/* Mobile Hamburger (right on mobile) */}
  <div className="md:hidden ml-2">
    <button onClick={() => setIsOpen(true)} aria-label="Open menu" className="p-2 rounded-md hover:bg-gray-100">
      <Menu size={20} />
    </button>
  </div>

  {/* Right - Links + Auth Buttons (on md+) */}
  <NavbarContent justify="end" className="hidden md:flex gap-6 items-center">

    {token && (
      <>
        <NavbarItem>
          <Link
            to="/home"
            className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-all font-medium"
          >
            <Home size={20} />
            <span className="hidden lg:inline">Home</span>
          </Link>
        </NavbarItem>

        <NavbarItem>
          <Link
            to="/profile"
            className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-all font-medium"
          >
            <User size={20} />
            <span className="hidden lg:inline">Profile</span>
          </Link>
        </NavbarItem>
      </>
    )}

    {/* Auth buttons */}
    <NavbarItem>
      {token ? (
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-600 hover:bg-red-50 px-3 py-2 rounded-full transition-all font-medium shadow-sm hover:shadow-md"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      ) : (
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="px-3 py-2 rounded-full hover:bg-gray-100 hover:text-blue-600 transition-all font-medium"
          >
            <span className="hidden sm:inline">Login</span>
            <span className="sm:hidden">🔑</span>
          </Link>
          <Button
            as={Link}
            to="/signup"
            color="blue"
            className="rounded-full px-4 py-2 font-semibold shadow hover:shadow-lg transition-all"
          >
            <span className="hidden sm:inline">Get Started</span>
            <span className="sm:hidden">✨</span>
          </Button>
        </div>
      )}
    </NavbarItem>

    

  </NavbarContent>

</Navbar>

  {/* Mobile menu overlay */}
  {isOpen && (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={() => setIsOpen(false)} />
      <div className="absolute left-0 top-0 h-full w-72 bg-white shadow-xl p-4 transform transition-transform duration-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-blue-600" />
            <span className="font-bold">LinkedPosts</span>
          </div>
          <button onClick={() => setIsOpen(false)} aria-label="Close menu" className="p-2 rounded-md hover:bg-gray-100">
            <X size={18} />
          </button>
        </div>
        <nav className="flex flex-col gap-3">
          {token && (
            <>
              <Link to="/home" onClick={() => setIsOpen(false)} className="px-3 py-2 rounded hover:bg-gray-100">Home</Link>
              <Link to="/profile" onClick={() => setIsOpen(false)} className="px-3 py-2 rounded hover:bg-gray-100">Profile</Link>
            </>
          )}

          {!token && (
            <>
              <Link to="/login" onClick={() => setIsOpen(false)} className="px-3 py-2 rounded hover:bg-gray-100">Login</Link>
              <Link to="/signup" onClick={() => setIsOpen(false)} className="px-3 py-2 rounded hover:bg-gray-100">Signup</Link>
            </>
          )}

          {token && (
            <button onClick={() => { handleLogout(); setIsOpen(false); }} className="text-left px-3 py-2 rounded hover:bg-red-50 text-red-600">Logout</button>
          )}
        </nav>
      </div>
    </div>
  )}
    </>
  )
}
