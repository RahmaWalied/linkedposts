import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/home/layout/Layout';
import Home from './components/home/Home';
import Login from './components/home/login/Login';
import Signup from './components/home/signup/Signup';
import Profile from './components/home/profile/Profile';
import PostDetails from './components/home/postdetails/PostDetails';
import ProtectedRoute from './components/home/protectedroute/ProtectedRoute';
import AuthRoute from './components/home/authRoute/AuthRoute';
import { HeroUIProvider } from '@heroui/react';
import AuthContextProvider from "./context/AuthContextProvider.jsx";

const router = createBrowserRouter([
  {
    path: "/",   
    element: <Layout />,
    children: [

     
      {
        index: true,
        element: (
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        ),
      },

      { path: "login", element: <AuthRoute><Login /></AuthRoute> },
      { path: "signup", element: <AuthRoute><Signup /></AuthRoute> },
      { path: "home", element: <ProtectedRoute><Home /></ProtectedRoute> },
      { path: "profile", element: <ProtectedRoute><Profile /></ProtectedRoute> },
      { path: "postdetails/:postId", element: <ProtectedRoute><PostDetails /></ProtectedRoute> },
    ],
  },
]);

export default function App() {
  
  return (

      <HeroUIProvider>
      <AuthContextProvider>
        <RouterProvider router={router} />
      </AuthContextProvider>
    </HeroUIProvider>

  );
}