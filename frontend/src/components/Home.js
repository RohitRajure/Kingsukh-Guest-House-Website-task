import React from "react";
import Navbar from "../Navbar";
import "../styles/Home.css";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="hero-container">
        <img
          src="../assets/ayodhya.webp"
          alt="Kingsukh Guest House"
          className="hero-image"
        />

        <div className="hero-text">
          <h4>Simple - Unique - Friendly</h4>
          <h1>
            Make Yourself At Home <br /> In Our{" "}
            <span className="highlight">Guest House</span>.
          </h1>
        </div>
      </div>

      {/* Book Now Section */}
      <div className="herobook">
        <button className="book-btn">BOOK NOW</button>
      </div>
    </>
  );
}

export default Home;
