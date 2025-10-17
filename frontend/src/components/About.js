import React from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/About.css";

function About() {
  return (
    <div className="container py-5 about-section">
      <h1 className="text-center mb-3 fw-bold about-heading">ABOUT US</h1>

      <div className="row align-items-center justify-content-center">
        {/* Left Column - Image */}
        <div className="col-md-5 col-sm-10 text-center mb-4 mb-md-0">
          <img
            src="../assets/out.jpg"
            alt="Kingsukh Guest House"
            className="about-image img-fluid rounded shadow"
          />
        </div>

        {/* Right Column - Text */}
        <div className="col-md-6 col-sm-10">
          <h2 className="fw-semibold mb-3">The Best Holidays Start Here!</h2>
          <p className="about-text">
            Embark on a tranquil journey at our <strong>Kingsukh Guest House</strong>,
            enveloped by the scenic allure of Biharinath Hill, Baranti Hill,
            Susunia Hill, Joychandi Hill, Garhpanchkot, Baranti Dam, Maithon Dam,
            and the captivating Panchat Dam. Revel in the embrace of comfort,
            relish delightful meals, and unwind in our verdant garden oasis.
            Your ideal retreat beckons, promising a harmonious blend of nature's
            beauty and heartfelt hospitality. Explore the hidden gems of Purulia,
            creating memories that linger long after your stay.
          </p>

          <p className="contact-info">
            <strong>Address:</strong> Beside Barshal Water Tank, Manpur, Barhanti, West Bengal 723156 <br />
            <strong>Contact us:</strong> +91 9007062180
          </p>

          <button className="book-btn">BOOK NOW</button>
        </div>
      </div>
    </div>
  );
}

export default About;
