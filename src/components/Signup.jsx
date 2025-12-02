import { useState } from "react";
import { useNavigate } from "react-router";
import { shopifyFetch } from "../shopify";
import { CREATE_CUSTOMER, LOGIN_USER } from "../qraphql/customer";
import { useAuth } from "./helper/useAuth.js";
import signupImage from "../assets/signup.webp";
import { motion } from "framer-motion";

export default function Signup() {
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmpassword: "",
  });

  const [marketing, setMarketing] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (form.password !== form.confirmpassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const createInput = {
        email: form.email,
        password: form.password,
        firstName: form.firstname,
        lastName: form.lastname,
        acceptsMarketing: marketing,
      };

      const data = await shopifyFetch(CREATE_CUSTOMER, { input: createInput });
      const result = data?.data?.customerCreate;
      const errors = result?.customerUserErrors;

      if (errors && errors.length > 0) {
        setError(errors.map((e) => e.message).join(", "));
        return;
      }

      if (!result.customer) {
        setError("Unexpected error: customer was not created");
        return;
      }

      setMessage("Successfully signed up! Logging you in...");

      // Auto-login after signup
      const loginData = await shopifyFetch(LOGIN_USER, {
        email: form.email,
        password: form.password,
      });

      const loginResult = loginData?.data?.customerAccessTokenCreate;

      if (loginResult?.customerUserErrors?.length > 0) {
        setError(loginResult.customerUserErrors.map((e) => e.message).join(", "));
        return;
      }

      const token = loginResult?.customerAccessToken?.accessToken;

      if (!token) {
        setError("Could not log in after signup");
        return;
      }

      login(token, result.customer.firstName);

      setForm({
        firstname: "",
        lastname: "",
        email: "",
        password: "",
        confirmpassword: "",
      });

      navigate("/profile");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="h-full w-full bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-5xl mx-auto rounded-2xl shadow-xl overflow-hidden flex bg-white">

        {/* LEFT IMAGE */}
        <div className="flex-1 hidden md:block">
          <img
            src={signupImage}
            alt="signup"
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT FORM */}
        <div className="flex-1 flex items-center justify-center p-10">
          <motion.form
            onSubmit={handleFormSubmit}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-sm space-y-6"
          >
            <h2 className="text-4xl font-bold text-gray-800">Create Account ✨</h2>
            <p className="text-gray-600 text-sm">
              Join us and start your journey!
            </p>

            <div className="grid grid-cols-2 gap-4">
              <input
                name="firstname"
                placeholder="First Name"
                value={form.firstname}
                onChange={handleChange}
                className="w-full p-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 shadow-sm outline-none"
              />
              <input
                name="lastname"
                placeholder="Last Name"
                value={form.lastname}
                onChange={handleChange}
                className="w-full p-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 shadow-sm outline-none"
              />
            </div>

            <input
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="w-full p-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 shadow-sm outline-none"
            />

            <input
              name="password"
              placeholder="Password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="w-full p-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 shadow-sm outline-none"
            />

            <input
              name="confirmpassword"
              placeholder="Confirm Password"
              type="password"
              value={form.confirmpassword}
              onChange={handleChange}
              className="w-full p-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 shadow-sm outline-none"
            />

            {/* MARKETING CHECKBOX */}
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="w-5 h-5 rounded border-gray-400"
              />
              <span className="text-gray-600">Subscribe to marketing emails</span>
            </label>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-semibold
              hover:bg-blue-700 hover:scale-[1.02] transition-all shadow-lg"
            >
              Sign Up
            </button>

            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <a href="/signin" className="text-blue-600 underline">
                Sign In
              </a>
            </p>

            {error && <p className="text-sm text-red-500">{error}</p>}
            {message && <p className="text-sm text-green-600">{message}</p>}
          </motion.form>
        </div>
      </div>
    </div>
  );
}
