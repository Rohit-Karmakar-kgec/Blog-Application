import React, { useState } from "react";
import { Button, Input } from "./index";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { loginUser, signupUser } from "../api/auth_Service";
import Logo from "./Logo";
import { login } from "../features/authSlice";

function Signup() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    username: "",
    avatar: null,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // console.log("calling api");

      const formData = new FormData();
      formData.append("fullname", form.name);
      formData.append("email", form.email);
      formData.append("password", form.password);
      formData.append("username", form.username);
      formData.append("avatar", form.avatar);

      const data = await signupUser(formData);
      // console.log(data);
      localStorage.setItem("userId", data.user.id);
      // console.log(data);
      
      // login user
      const res = await loginUser({
        email: form.email,
        password: form.password,
      });
      dispatch(login(res.data.user));
      
      setForm({
        name: "",
        email: "",
        password: "",
        username: "",
        avatar: null,
      });
      navigate(`/${res.data.user._id}`);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex items-center justify-center">
      <div
        className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}
      >
        <div className="mb-2 flex justify-center">
          <span className="inline-block w-full max-w-[100px]">
            {/* <Logo width="100%" /> */}
            <Logo />
          </span>
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight">
          Sign up to create account
        </h2>
        <p className="mt-2 text-center text-base text-black/60">
          Already have an account?&nbsp;
          <Link
            to="/login"
            className="font-medium text-primary transition-all duration-200 hover:underline"
          >
            Sign In
          </Link>
        </p>
        {/* {error && <p className="text-red-600 mt-8 text-center">{error}</p>} */}

        <form onSubmit={handleSubmit}>
          <div className="space-y-5">
            <input
              name="name"
              label="Full Name: "
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              className="px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full"
            />
            <input
              name="email"
              label="Email: "
              placeholder="Enter your email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full"
            />
            <Input
              name="password"
              label="Password: "
              type="text"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              className="px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full"
            />
            <input
              name="username"
              label="Username: "
              placeholder="Enter your username"
              type="username"
              value={form.username}
              onChange={handleChange}
              className="px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full"
            />
            <input
              name="avatar"
              label="Avatar: "
              placeholder="Choose your avatar"
              type="file"
              onChange={handleFileChange}
              className="px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full"
            />
            <Button type="submit" className="w-full">
              Create Account
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signup;
