import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import "bootstrap/dist/css/bootstrap.min.css";
import "../src/styles/Footer.css";

function Footer() {
    return (
        <footer className="footer-section text-light pt-5 pb-4">
            <div className="container">
                <div className="row gy-4">

                    {/* Column 1 - About */}
                    <div className="col-md-3">
                        <h4 className="fw-bold mb-3">Kingsukh Guest House</h4>
                        <p>
                            Discover a world of comfort, luxury, and adventure as you explore our
                            curated selection of hotels, making every moment of your getaway truly extraordinary.
                        </p>
                        <button className="btn btn-primary mt-3 fw-semibold">BOOK NOW</button>
                    </div>

                    {/* Column 2 - Quick Links */}
                    <div className="col-md-3">
                        <h5 className="fw-bold mb-3">QUICK LINKS</h5>
                        <ul className="list-unstyled footer-links">
                            <li><a href="/">Browse Destinations</a></li>
                            <li><a href="/">Special Offers & Packages</a></li>
                            <li><a href="/">Room Types & Amenities</a></li>
                            <li><a href="/">Customer Reviews & Ratings</a></li>
                            <li><a href="/">Travel Tips & Guides</a></li>
                        </ul>
                    </div>

                    {/* Column 3 - Our Services */}
                    <div className="col-md-3">
                        <h5 className="fw-bold mb-3">OUR SERVICES</h5>
                        <ul className="list-unstyled footer-links">
                            <li><a href="/">Concierge Assistance</a></li>
                            <li><a href="/">Flexible Booking Options</a></li>
                            <li><a href="/">Airport Transfers</a></li>
                            <li><a href="/">Wellness & Recreation</a></li>
                        </ul>
                    </div>

                    {/* Column 4 - Contact & Social */}
                    <div className="col-md-3">
                        <h5 className="fw-bold mb-3">CONTACT US</h5>
                        <p>Address: Beside Barshal Water Tank, Manpur, Barhanti, West Bengal 723156</p>
                        <p>Email: <a href="mailto:kkghosh0099@gmail.com">kkghosh0099@gmail.com</a></p>
                        <p>Phone: <a href="tel:+919007062180">+91 9007062180</a></p>

                        <div className="social-icons mt-4">
                            <a href="/" className="facebook"><FaFacebookF /></a>
                            <a href="/" className="instagram"><FaInstagram /></a>
                            <a href="/" className="twitter"><FaTwitter /></a>
                            <a href="/" className="youtube"><FaYoutube /></a>
                        </div>
                    </div>
                </div>

                <hr className="footer-line mt-5 mb-3" />
                <div className="text-center small text-secondary">
                    Copyright © 2024 <span className="text-light">Kingsukh Guest House</span>. All rights reserved.
                </div>
            </div>
        </footer>
    );
}

export default Footer;
