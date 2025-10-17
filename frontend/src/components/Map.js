import React from "react";
import "../styles/Map.css";

function Map() {
  return (
    <section className="map-section">
      <iframe
        title="Kingsukh Guest House Location"
        src="https://www.google.com/maps?q=Kingsukh+Guest+House,+Manpur,+Barhanti,+West+Bengal&output=embed"
        allowFullScreen
        loading="lazy"
      ></iframe>
    </section>
  );
}

export default Map;
