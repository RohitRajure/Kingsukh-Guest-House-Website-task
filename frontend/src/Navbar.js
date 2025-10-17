import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../src/styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm sticky-top custom-navbar">
      <div className="container-fluid px-4">
        {/* Brand Name */}
        <a className="navbar-brand fw-bold" href="#home">
          Kingsukh Guest House
        </a>

        {/* Search Input */}
        <li className="nav-item mx-3 list-unstyled">
          <form className="d-flex">
            <input
              className="form-control search-input"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
          </form>
        </li>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center">
            <li className="nav-item"><a className="nav-link nav-hover" href="#home">Home</a></li>
            <li className="nav-item"><a className="nav-link nav-hover" href="#about">About</a></li>
            <li className="nav-item"><a className="nav-link nav-hover" href="#services">Services</a></li>
            <li className="nav-item"><a className="nav-link nav-hover" href="#rooms">Room</a></li>
            <li className="nav-item"><a className="nav-link nav-hover" href="#gallery">Gallery</a></li>
            <li className="nav-item"><a className="nav-link nav-hover" href="#contact">Contact</a></li>

            {/* Book Now Button */}
            <li className="nav-item">
              <a href="#contact" className="btn rounded-pill px-3 book-btn">
                Book Now
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
