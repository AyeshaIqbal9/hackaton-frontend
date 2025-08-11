import React, { useEffect, useState } from "react";
import ProfileForm from "../components/ProfileForm";
import API from "../api";
import { useNavigate } from "react-router-dom";

const EditProfile = () => {
    const [profile, setProfile] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        API.get("/profile/me").then(res => setProfile(res.data));
    }, []);

    const handleSave = (data) => {
        if (profile) {
            API.put(`/profile/${profile._id}`, data).then(() => navigate("/dashboard"));
        } else {
            API.post("/profile", data).then(() => navigate("/dashboard"));
        }
    };

    return <ProfileForm onSubmit={handleSave} initialData={profile || {}} />;
};

export default EditProfile;
