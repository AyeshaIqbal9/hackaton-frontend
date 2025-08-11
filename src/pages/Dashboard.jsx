import React, { useEffect, useState } from "react";
import API from "../api";
import ProfilePreview from "../components/ProfilePreveiw";
import { useNavigate } from "react-router-dom";
import "../App.css"; // yahan import kiya

const Dashboard = () => {
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/profile/me")
      .then((res) => setProfile(res.data))
      .catch(() => setProfile(null));
  }, []);

  return (
    <div>
      <h1>My Portfolio</h1>
      <ProfilePreview profile={profile} />
      <button onClick={() => navigate("/edit-profile")}>Edit Profile</button>
    </div>
  );
};

export default Dashboard;

