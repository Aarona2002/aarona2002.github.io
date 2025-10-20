import React from "react";
import { FaDiscord, FaTwitter } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import "./Profile.css";

function Profile() {
  return (
    <div className="page profile">
      <div className="profile-container">
        <div className="profile-image">
          {/* profile photo from /public/images folder */}
          <img src="/images/profile.jpg" alt="Profile" />
        </div>

        <div className="profile-content">
          <h2>
            Hi, It's <span className="highlight">Aaron</span>
          </h2>
          <h3>
            I'm a <span className="role"></span>
          </h3>
          <p>
            I’m a passionate 3D artist and Minecraft world builder crafting immersive
            maps, textures, and models that bring creative visions to life. My work blends
            imagination with technical precision, producing content that players love to explore.
          </p>

          <div className="social-links">
            <a href="https://discord.com" target="_blank" rel="noreferrer">
              <FaDiscord />
            </a>
            <a href="https://gmail.com" target="_blank" rel="noreferrer">
              <MdEmail />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <FaTwitter />
            </a>
          </div>

          <button className="cta-btn">Hire Me</button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
