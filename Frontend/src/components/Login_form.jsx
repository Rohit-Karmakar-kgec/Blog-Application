import React, { useState } from "react";
import { Button, Input } from ".";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../features/authSlice";
import { loginUser } from "../api/auth_Service";
import Logo from "./Logo";

function Login_form() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const dispatch = useDispatch()  

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(form)
      // console.log(res.data);
      
      dispatch(login(res.data.user))

      localStorage.setItem("user", JSON.stringify(res.data.user));

      // console.log("AFTER DISPATCH")
      navigate(`/${res.data.user._id}`);
    } catch (err) {
      setMessage(err.message || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center w-full">
      <div
        className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}
      >
        <div className="mb-2 flex justify-center">
          <span className="inline-block w-full max-w-[100px]">
            {/* <Logo width="100%" /> */}
            <Logo/>
          </span>
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight">
          Sign in to your account
        </h2>
        <p className="mt-2 text-center text-base text-black/60">
          Don&apos;t have any account?&nbsp;
          <Link
            to="/signup"
            className="font-medium text-primary transition-all duration-200 hover:underline"
          >
            Sign Up
          </Link>
        </p>
        {/* {error && <p className="text-red-600 mt-8 text-center">{error}</p>} */}
        <form onSubmit={handleSubmit} className="mt-8">
          <div className="space-y-5">
            <input
            name="email"
              label="Email: "
              placeholder="Enter your email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full"
            />
            <input
            name="password"
              label="Password: "
              type="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              className="px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full"
            />
            <Button type="submit" className="w-full">
              Sign in
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login_form;
