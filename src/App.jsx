import React, { useState } from 'react';
import './App.css';

const ProfileCreator = () => {
  const [profile, setProfile] = useState({
    name: '',
    skills: '',
    projects: '',
    github: ''
  });

  const [skillsList, setSkillsList] = useState([]);
  const [projectsList, setProjectsList] = useState([]);
  const [avatar, setAvatar] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSkillAdd = () => {
    if (profile.skills.trim()) {
      setSkillsList([...skillsList, profile.skills.trim()]);
      setProfile(prev => ({ ...prev, skills: '' }));
    }
  };

  const handleProjectAdd = () => {
    if (profile.projects.trim()) {
      setProjectsList([...projectsList, profile.projects.trim()]);
      setProfile(prev => ({ ...prev, projects: '' }));
    }
  };

  const handleSkillRemove = (index) => {
    setSkillsList(skillsList.filter((_, i) => i !== index));
  };

  const handleProjectRemove = (index) => {
    setProjectsList(projectsList.filter((_, i) => i !== index));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Here you would typically send the data to your backend
    console.log({
      ...profile,
      skills: skillsList,
      projects: projectsList,
      avatar
    });
  };

  if (isSubmitted) {
    return (
      <div className="profile-edit-container">
        <div className="profile-edit-card">
          <div className="profile-header">
            {avatar && (
              <div className="profile-avatar">
                <img src={avatar} alt="Profile" />
              </div>
            )}
            <h2>Profile Created Successfully!</h2>
            <p>Your profile has been saved.</p>
            <button 
              className="btn-save" 
              onClick={() => setIsSubmitted(false)}
              style={{ marginTop: '2rem' }}
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-edit-container">
      <div className="profile-edit-card">
        <div className="profile-header">
          <div className="profile-avatar-upload">
            <label htmlFor="avatar-upload">
              {avatar ? (
                <img src={avatar} alt="Profile" className="avatar-preview" />
              ) : (
                <div className="avatar-placeholder">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                  <span>Upload Photo</span>
                </div>
              )}
            </label>
            <input
              id="avatar-upload"
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              style={{ display: 'none' }}
            />
          </div>
          <h2>Create Your Profile</h2>
          <p>Fill in your details to get started</p>
        </div>

        <form className="profile-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={profile.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="skills">Skills</label>
            <div className="input-with-button">
              <input
                type="text"
                id="skills"
                name="skills"
                value={profile.skills}
                onChange={handleChange}
                placeholder="Add your skills (e.g., React, Node.js)"
              />
              <button 
                type="button" 
                className="btn-add"
                onClick={handleSkillAdd}
              >
                Add
              </button>
            </div>
            {skillsList.length > 0 && (
              <div className="tags-container">
                {skillsList.map((skill, index) => (
                  <span key={index} className="tag">
                    {skill}
                    <button 
                      type="button" 
                      className="tag-remove"
                      onClick={() => handleSkillRemove(index)}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="projects">Projects</label>
            <div className="input-with-button">
              <input
                type="text"
                id="projects"
                name="projects"
                value={profile.projects}
                onChange={handleChange}
                placeholder="Add your projects (e.g., E-commerce App)"
              />
              <button 
                type="button" 
                className="btn-add"
                onClick={handleProjectAdd}
              >
                Add
              </button>
            </div>
            {projectsList.length > 0 && (
              <div className="tags-container">
                {projectsList.map((project, index) => (
                  <span key={index} className="tag">
                    {project}
                    <button 
                      type="button" 
                      className="tag-remove"
                      onClick={() => handleProjectRemove(index)}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="github">GitHub Profile URL</label>
            <input
              type="url"
              id="github"
              name="github"
              value={profile.github}
              onChange={handleChange}
              placeholder="https://github.com/yourusername"
            />
          </div>

          <div className="profile-actions">
            <button type="submit" className="btn-save">
              Create Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileCreator;