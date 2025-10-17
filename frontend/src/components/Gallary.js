import React from "react";
import "../styles/Gallery.css";

function Gallery() {
  const images = [
    "../assets/palash.webp",
    "../assets/ayodhya.webp",
    "../assets/out.jpg",
    "../assets/recep.jpg",
    "../assets/room1.jpg",
    "../assets/small.jpg",
    "../assets/large.jpg",
    "../assets/1.jpg",
    "../assets/baranti.webp",
    "../assets/mithonDam.webp",
    "../assets/service.jpg",
    "../assets/header.jpg",
    "../assets/flower.jpg",
  ];

  return (
    <section className="gallery-section">
      <h2 className="gallery-heading">Our Gallery</h2>
      <div className="gallery-grid">
        {images.map((src, index) => (
          <div className="gallery-card" key={index}>
            <img src={src} alt={`gallery-${index}`} loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
