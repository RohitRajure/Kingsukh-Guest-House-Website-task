import React from 'react';
import { FaShieldAlt, FaClock, FaUtensils, FaMapMarkedAlt } from 'react-icons/fa';
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/Services.css";

function Services() {
    return (
        <div className="container my-5 services-section">
            <h1 className="text-center mb-5 fw-bold about-heading">SERVICES</h1>

            {/* --- Top Row (Image + Content) --- */}
            <div className="row align-items-center mb-5 top-row">
                <div className="col-md-7 text-center">
                    <img
                        src="../assets/palash.webp"
                        alt="flower"
                        className="img-fluid rounded-4 shadow"
                    />
                </div>

                <div className="col-md-5 service-content">
                    <h2 className="fw-bold mb-4">Strive Only For The Best.</h2>

                    <div className="service-item">
                        <div className="icon bordered-circle">
                            <FaShieldAlt />
                        </div>
                        <h4>High Class Security</h4>
                    </div>

                    <div className="service-item">
                        <div className="icon bordered-circle filled">
                            <FaClock />
                        </div>
                        <h4>24 Hours Room Service</h4>
                    </div>

                    <div className="service-item">
                        <div className="icon bordered-circle">
                            <FaUtensils />
                        </div>
                        <h4>Restaurant</h4>
                    </div>

                    <div className="service-item">
                        <div className="icon bordered-circle">
                            <FaMapMarkedAlt />
                        </div>
                        <h4>Tourist Guide Support</h4>
                    </div>
                </div>
            </div>

            {/* --- Bottom Row (Stats) --- */}
            <div className="row text-center stats-row">
                <div className="col-md-6 mb-4 mb-md-0">
                    <h1 className="fw-bold text-primary">100+</h1>
                    <p className="fs-5">Booking Completed</p>
                </div>
                <div className="col-md-6">
                    <h1 className="fw-bold text-success">150+</h1>
                    <p className="fs-5">Happy Customers</p>
                </div>
            </div>
        </div>
    );
}

export default Services;
