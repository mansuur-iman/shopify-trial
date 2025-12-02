import { useState } from "react";
import { useNavigate } from "react-router";
import {useAuth} from "./helper/useAuth.js";
import { shopifyFetch } from "../shopify"
import {LOGIN_USER} from "../qraphql/customer";
import signinImage from "../assets/signin.webp";
import {motion} from "framer-motion"

export default function Signin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const data = await shopifyFetch(LOGIN_USER, {
        email: form.email,
        password: form.password,
      });

      const result = data?.data?.customerAccessTokenCreate;
      const loginErrors = result?.customerUserErrors;

      if (loginErrors && loginErrors.length > 0) {
        setError(loginErrors.map((e) => e.message).join(", "));
        return;
      }

      const token = result?.customerAccessToken?.accessToken;
      const customerName =
        result?.customerAccessToken?.customer?.firstName;

      if (!token) {
        setError("Unexpected error: Could not log in");
        return;
      }

      login(token, customerName);
      setMessage("Successfully logged in!");
      setForm({ email: "", password: "" });

      navigate("/profile");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="h-full w-full bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-5xl mx-auto rounded-2xl shadow-xl overflow-hidden flex bg-white">
        
        {/* LEFT IMAGE */}
        <div className="flex-1 hidden md:block">
          <img
            src={signinImage}
            alt="signin"
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT FORM SIDE */}
        <div className="flex-1 flex items-center justify-center p-10">
          <motion.form
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            onSubmit={handleFormSubmit}
            className="w-full max-w-sm space-y-7"
          >
            <h2 className="text-4xl font-bold text-gray-800">
              Welcome Back 👋
            </h2>
            <p className="text-gray-500 text-sm">
              Log in to access your account
            </p>

            {/* Email */}
            <label htmlFor="email" className="sr-only">Email</label>
            <input
              id="email"
              name="email"
              placeholder="Email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full p-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 shadow-sm outline-none transition"
            />

            {/* Password */}
            <label htmlFor="password" className="sr-only">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full p-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 shadow-sm outline-none transition"
            />

            {/* Button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-blue-600 text-white font-semibold 
              hover:bg-blue-700 hover:scale-[1.02] transition-all shadow-lg"
            >
              Sign In
            </button>

            {/* Redirect Link */}
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <a href="/signup" className="text-blue-600 underline">
                Sign Up
              </a>
            </p>

            {/* Success Message */}
            {message && (
              <p className="text-sm text-green-600 animate-fade">{message}</p>
            )}

            {/* Error Message */}
            {error && (
              <p className="text-sm text-red-500 animate-fade">{error}</p>
            )}
          </motion.form>
        </div>

      </div>
    </div>
  );
}
