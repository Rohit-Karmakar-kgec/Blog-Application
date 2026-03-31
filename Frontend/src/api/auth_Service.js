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
export const logoutUser = async () => {
  await axios.post(
    `${API_URL}/logout`,
    {},
    { withCredentials: true }
  ); 
  await localStorage.removeItem("user");
}

// get user details
export const getUser = async () => {
  // console.log("API call to get user");
  try {
    const res = await axios.get(`${API_URL}/getCurrentUser`, { withCredentials: true});
    // console.log(res)
    if(res.data.user) return res.data.user;
  } catch (error) {
    // do nothing
    return null
  }
};

export const getUserById = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/getUserById`, {params: { id }})
    return res.data.user
  } catch (error) {
    throw new Error(error.messege);
    
  }
}