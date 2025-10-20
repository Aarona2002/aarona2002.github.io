import React from "react";
import "./About.css";

function About() {
  return (
    <div className="page about">
      <div className="about-container">
        <h1>About Me</h1>
        <p className="intro">
          Hey there, fellow 3D art enthusiasts! I'm Aaron, a passionate creator
          dwelling in the vast world of Minecraft Marketplace Team. By day, I
          weave intricate landscapes and craft unique assets; by night, I dive
          into the language of code and sculpting virtual realms
          that captivate the imagination.
        </p>

        <div className="skills-section">
          <div className="skill">
            <div className="skill-header">
              <span>Rendering Skills</span>
              <span>71%</span>
            </div>
            <div className="battery">
              <div className="level" style={{ width: "71%" }}></div>
            </div>
          </div>

          <div className="skill">
            <div className="skill-header">
              <span>Skin Art</span>
              <span>85%</span>
            </div>
            <div className="battery">
              <div className="level" style={{ width: "85%" }}></div>
            </div>
          </div>

          <div className="skill">
            <div className="skill-header">
              <span>3D Models</span>
              <span>80%</span>
            </div>
            <div className="battery">
              <div className="level" style={{ width: "80%" }}></div>
            </div>
          </div>

          <div className="skill">
            <div className="skill-header">
              <span>3D Maps</span>
              <span>69%</span>
            </div>
            <div className="battery">
              <div className="level" style={{ width: "69%" }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
