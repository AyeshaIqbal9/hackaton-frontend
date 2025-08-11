import React, { useState } from "react";

const ProfileForm = ({ onSubmit, initialData = {} }) => {
    const [formData, setFormData] = useState({
        name: initialData.name || "",
        email: initialData.email || "",
        github: initialData.github || "",
        skills: initialData.skills ? initialData.skills.join(", ") : "",
        projects: initialData.projects || [{ title: "", description: "", link: "" }]
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleProjectChange = (index, e) => {
        const updatedProjects = [...formData.projects];
        updatedProjects[index][e.target.name] = e.target.value;
        setFormData({ ...formData, projects: updatedProjects });
    };

    const addProject = () => {
        setFormData({ ...formData, projects: [...formData.projects, { title: "", description: "", link: "" }] });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            ...formData,
            skills: formData.skills.split(",").map(s => s.trim())
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
            <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
            <input name="github" placeholder="GitHub Link" value={formData.github} onChange={handleChange} />
            <input name="skills" placeholder="Skills (comma separated)" value={formData.skills} onChange={handleChange} />

            <h4>Projects</h4>
            {formData.projects.map((project, index) => (
                <div key={index}>
                    <input name="title" placeholder="Title" value={project.title} onChange={(e) => handleProjectChange(index, e)} />
                    <input name="description" placeholder="Description" value={project.description} onChange={(e) => handleProjectChange(index, e)} />
                    <input name="link" placeholder="Project Link" value={project.link} onChange={(e) => handleProjectChange(index, e)} />
                </div>
            ))}
            <button type="button" onClick={addProject}>+ Add Project</button>

            <button type="submit">Save Profile</button>
        </form>
    );
};

export default ProfileForm;
