import React, { useState } from "react";
import "./Portfolio.css";

function Portfolio() {
  const [selectedImage, setSelectedImage] = useState(null);

  const projects = [
    { id: 1, title: "Sky Wars Map", image: "/images/skywars.jpg" },
    { id: 2, title: "Private Island Mansion", image: "/images/mansion.jpg" },
    { id: 3, title: 'Faction Survival Map "Commission with Team"', image: "/images/faction.jpg" },
    { id: 4, title: "Ashbringer Replica – World of Warcraft", image: "/images/ashbringer.jpg" },
    { id: 5, title: "Custom Skin Accessories and Rendering Demo", image: "/images/customskin.jpg" },
    { id: 6, title: 'Capybara "Custom Mob"', image: "/images/capybara.jpg" },
  ];

  const handleClick = (img) => setSelectedImage(img);
  const closeModal = () => setSelectedImage(null);

  return (
    <div className="page portfolio">
      <h1>Portfolio</h1>

      <div className="portfolio-grid">
        {projects.map((project) => (
          <div
            key={project.id}
            className="portfolio-item"
            onClick={() => handleClick(project.image)}
          >
            <img src={project.image} alt={project.title} />
            <div className="overlay">
              <h2>{project.title}</h2>
            </div>
            <span className="index-number">{project.id}</span>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="modal" onClick={closeModal}>
          <img src={selectedImage} alt="Zoomed project" className="zoomed-img" />
        </div>
      )}
    </div>
  );
}

export default Portfolio;
