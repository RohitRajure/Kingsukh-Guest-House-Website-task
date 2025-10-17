import React from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/Room.css";
import { FaHeart, FaStar, FaBed, FaUser, FaWifi } from 'react-icons/fa';

function Room() {
    const rooms = [
        {
            img: '../assets/small.jpg',
            title: 'Cozy Haven Room',
            desc: 'Escape to comfort in our Cozy Haven Room, a snug retreat designed for intimate relaxation. Enjoy the cozy ambience, soft bedding, and personal touches that make your stay memorable.',
            price: 'Starting from Rs. 1000/night',
        },
        {
            img: '../assets/large.jpg',
            title: 'Spacious Serenity Suite',
            desc: 'Indulge in luxury and ample space in our Spacious Serenity Suite, where tranquility meets roomy elegance. Perfect for couples or families seeking comfort and style.',
            price: 'Starting from Rs. 1500/night',
        },
        {
            img: '../assets/room1.jpg',
            title: 'Elegant Comfort Room',
            desc: 'A stylish retreat perfect for solo travelers or couples. Relax in a modern room with all essential amenities, ensuring a comfortable and peaceful stay.',
            price: 'Starting from Rs. 1200/night',
        },
        {
            img: '../assets/recep.jpg',
            title: 'Modern Deluxe Room',
            desc: 'Contemporary room with all essential amenities. Ideal for business or leisure travelers who value comfort, convenience, and modern design.',
            price: 'Starting from Rs. 1000/night',
        }
    ];

    return (
        <div className="container py-5 room-section">
            <h1 className="text-center mb-3 fw-bold about-heading">OUR LIVING ROOMS</h1>
            <h3 className="text-center mb-5">The Most Memorable Rest Time Starts Here.</h3>

            <div className="row g-4 justify-content-center">
                {rooms.map((room, idx) => (
                    <div key={idx} className="col-lg-3 col-md-6 col-sm-10 d-flex">
                        <div className="room-card shadow-3d flex-fill d-flex flex-column">
                            <div className="image-container position-relative">
                                <img src={room.img} className="card-img-top" alt={room.title} />
                                <div className="room-icons">
                                    <FaHeart title="Favorite"/>
                                    <FaStar title="Rating"/>
                                    <FaBed title="Bed"/>
                                    <FaUser title="Max Guests"/>
                                    <FaWifi title="Wi-Fi"/>
                                </div>
                            </div>
                            <div className="card-body d-flex flex-column justify-content-start">
                                <div>
                                    <h5 className="card-title">{room.title}</h5>
                                    <p className="card-text">{room.desc}</p>
                                    <p className="price">{room.price}</p>
                                </div>
                                <button className="book-btn mt-2">BOOK NOW</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Room;
