import React from "react";
import "./BioPage.css";
import profilePic from "./profile.jpg";

const BioPage = () => {
  return (
    <div className="page-container">
      <div className="card">
        <img src={profilePic} alt="Profile" className="profile-img" />
        <h1 className="name">Zafar Ali</h1>
        <p className="bio">
          I am a passionate Full Stack Web Developer currently doing my
          internship to sharpen my skills. I enjoy working with React, Node.js,
          and MongoDB.
        </p>

        <h3 className="skills-title">My Skills</h3>
        <div className="skills">
          <span className="skill">React.js</span>
          <span className="skill">Node.js & Express</span>
          <span className="skill">MongoDB</span>
        </div>
      </div>
    </div>
  );
};

export default BioPage;
