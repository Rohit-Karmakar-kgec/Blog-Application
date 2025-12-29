import { React, useState, useEffect } from "react";
import { getUserById, logoutUser } from "../api/auth_Service";
import { useNavigate, Link } from "react-router-dom";

export default function Home() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  // const { userId } = useParams();
  const userId = localStorage.getItem("userId");
  console.log("User ID from params (in Home):", userId);
  useEffect(() => {
    const fetchUser = async () => {
      if (!userId) return;
      console.log("User ID from params:", userId);

      try {
        const userData = await getUserById(userId);
        console.log("Fetched user:", userData);
        setUser(userData);
        console.log(user)
      } catch (err) {
        console.log(err);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = () => {
    logoutUser(userId);
    navigate('/login')
  }
  return (
    <>
    <button type="button" onClick={handleLogout}>logout</button>
    {user ? <h1>Welcome, {user.name}!</h1> : <h1>Loading...</h1>}
    <Link to="gallery">visit gallery</Link>
    </>
  )
}
