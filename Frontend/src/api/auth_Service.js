import axios from "axios";

const API_URL = "http://localhost:5000/user";


// Signup user
export const signupUser = async (userData) => {
  // console.log("db call");

  const res = await axios.post(`${API_URL}/signup`, userData, {withCredentials: true});

  return res.data;
};

// Login user
export const loginUser = async (userData) => {
  const res = await axios.post(`${API_URL}/login`, userData, {
    withCredentials: true
  }); return res.data;
};

// logout user
export const logoutUser = async (user) => {
  await axios.post(
    "http://localhost:5000/user/logout",
    {},
    { withCredentials: true }
  ); localStorage.removeItem("user");
}

// get user details
export const getUserById = async (userId) => {
  console.log("API call to get user by ID:", userId);
  const res = await axios.get(`${API_URL}/${userId}`);
  return res.data;
};