import React from "react";

const ProfilePreview = ({ profile }) => {
    if (!profile) return <p>No profile found</p>;

    return (
        <div>
            <h2>{profile.name}</h2>
            <p>Email: {profile.email}</p>
            <p>GitHub: <a href={profile.github} target="_blank" rel="noreferrer">{profile.github}</a></p>
            <p>Skills: {profile.skills.join(", ")}</p>
            <h3>Projects</h3>
            <ul>
                {profile.projects.map((p, i) => (
                    <li key={i}>
                        <strong>{p.title}</strong> - {p.description}  
                        (<a href={p.link} target="_blank" rel="noreferrer">View</a>)
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ProfilePreview;
