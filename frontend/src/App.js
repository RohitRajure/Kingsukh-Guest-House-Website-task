import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import Navbar from './Navbar';
import Home from './components/Home';
import About from './components/About';
import Room from './components/Rooms';
import Services from './components/Services';
import Gallary from './components/Gallary';
import Contact from './components/Contact';
import Map from './components/Map';
import Footer from './Footer';

function App() {
  return (
    <>
      <Navbar />
      <section id="home"><Home /></section>
      <section id="about"><About /></section>
      <section id="services"><Services /></section>
      <section id="rooms"><Room /></section>
      <section id="gallery"><Gallary /></section>
      <section id="contact"><Contact /></section>
      <section id="map"><Map /></section>
      <Footer />
    </>
  );
}

export default App;
