import React, { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Circles } from "react-loader-spinner";
import { useNavigate } from "react-router-dom";

const sechemaSignUp = z.object({
  name: z.string()
    .nonempty("Enter Your Name")
    .min(3, "Name must be at least 3 characters long")
    .max(20, "Name must be less than 20 characters long"),

  email: z.string()
    .nonempty("Enter Your Email")
    .email("Enter a valid email address"),

  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/,
      "Password must contain uppercase, lowercase, number & special character"
    ),

  rePassword: z.string().nonempty("Confirm your password"),

  gender: z.enum(["male", "female"], {
    required_error: "Please select your gender",
  }),

  dateOfBirth: z.string().nonempty("Date of birth is required"),
}).refine((value) => value.password === value.rePassword, {
  message: "Passwords don't match",
  path: ["rePassword"],
});

export default function Signup() {
  const nav = useNavigate();
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(sechemaSignUp),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: undefined,
    },
  });

  async function myHandleSubmit(value) {

    try {
      setLoading(true);
      setErrorMsg(null);
      setSuccessMsg(null);

      const res = await axios.post(
        "https://route-posts.routemisr.com/users/signup",
        value
      );

      setSuccessMsg(res.data.message);
      setTimeout(()=>{
        setSuccessMsg(null);
      },1000)
      setTimeout(() => {  
      nav("/login")},2000);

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
  <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-center animate-pulse">
    Welcome!
  </h1>
  <p className="text-lg md:text-xl mb-6 text-center">
    Join the community! Share your thoughts, follow friends, and stay updated.
  </p>
  <img
    src="/signup.avif"
    alt="Social illustration"
    className="rounded-xl shadow-lg w-full md:w-3/4 animate-fadeIn"
  />
</div>

      <div className="md:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

          <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
            Sign Up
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

            <input {...register("name")} placeholder="Name" className="w-full p-3 border rounded" />
            <p className="text-red-500 text-sm">{errors.name?.message}</p>

            <input {...register("email")} type="email" placeholder="Email" className="w-full p-3 border rounded" />
            <p className="text-red-500 text-sm">{errors.email?.message}</p>

            <input {...register("password")} type="password" placeholder="Password" className="w-full p-3 border rounded" />
            <p className="text-red-500 text-sm">{errors.password?.message}</p>

            <input {...register("rePassword")} type="password" placeholder="Confirm Password" className="w-full p-3 border rounded" />
            <p className="text-red-500 text-sm">{errors.rePassword?.message}</p>

            <input {...register("dateOfBirth")} type="date" className="w-full p-3 border rounded" />
            <p className="text-red-500 text-sm">{errors.dateOfBirth?.message}</p>

            <div className="flex gap-6">
              <label>
                <input type="radio" value="male" {...register("gender")} /> Male
              </label>
              <label>
                <input type="radio" value="female" {...register("gender")} /> Female
              </label>
            </div>
            <p className="text-red-500 text-sm">{errors.gender?.message}</p>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 text-white p-3 rounded hover:bg-blue-600 transition flex justify-center items-center"
            >
              {loading ? (
                <Circles height="25" width="25" color="#fff" />
              ) : (
                "Sign Up"
              )}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}