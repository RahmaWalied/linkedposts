import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Circles } from "react-loader-spinner";
import { useNavigate } from "react-router-dom";
import { AuthContext } from './../../../context/AuthContextProvider';

const sechemaLogin = z.object({
  email: z.string()
    .nonempty("Enter Your Email")
    .email("Enter a valid email address"),

  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/,
      "Password must contain uppercase, lowercase, number & special character"
    ),
});

export default function Login() {
  const nav = useNavigate();
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [loading, setLoading] = useState(false);
  let {setToken} = useContext(AuthContext);  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(sechemaLogin),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function myHandleSubmit(value) {

    try {
      setLoading(true);
      setErrorMsg(null);
      setSuccessMsg(null);

      const res = await axios.post(
        "https://route-posts.routemisr.com/users/signin",
        value
        
      );
      console.log(res.data);
      setSuccessMsg(res.data.message);
      setToken(res.data.data.token);
      localStorage.setItem("token",res.data.data.token);  
      
      setTimeout(()=>{
        setSuccessMsg(null);
      },1000)
      setTimeout(() => {  
      nav("/home")},2000);

    } catch (error) {
      setErrorMsg(
        error.response?.data?.message ||
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">

<div className="md:w-1/2 bg-gradient-to-br from-blue-500 to-purple-600 flex flex-col justify-center items-center text-white p-10">
  <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-center">
    Welcome Back!
  </h1>
  <p className="text-lg md:text-xl mb-6 text-center">
    Login to your account and continue connecting with the community.
  </p>
  <img
    src="/signup.avif"
    alt="Social illustration"
    className="rounded-xl shadow-lg w-full md:w-3/4 animate-fadeIn"
  />
</div>

      <div className="md:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

          <h1 className="text-3xl font-bold text-center text-blue-600 mb-6 animate-pulse">
            Login to Your Account
          </h1>

          {errorMsg && (
            <div className="text-red-600 text-center mb-4">
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className="text-green-600 text-center mb-4">
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit(myHandleSubmit)} className="space-y-4">


            <input {...register("email")} type="email" placeholder="Email" className="w-full p-3 border rounded" />
            <p className="text-red-500 text-sm">{errors.email?.message}</p>

            <input {...register("password")} type="password" placeholder="Password" className="w-full p-3 border rounded" />
            <p className="text-red-500 text-sm">{errors.password?.message}</p>

            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 text-white p-3 rounded hover:bg-blue-600 transition flex justify-center items-center"
            >
              {loading ? (
                <Circles height="25" width="25" color="#fff" />
              ) : (
                "Login"
              )}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}