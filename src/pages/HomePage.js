import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './HomePage.css'; // import du CSS

const HomePage = () => {
  return (
    <div>
      <div className="video-container">
        <video src="/video/intro.mp4" autoPlay muted loop />
      </div>

      <h2 className="home-title">Bienvenue à TSK Arena</h2>

     <MapContainer
  center={[49.0295, 1.1846]}
  zoom={15}
  className="map-container"
  style={{ height: '500px', width: '100%' }}
>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={[49.0295, 1.1846]}>
          <Popup>TSK Arena - Route de Paris, N13, 27930 Le Vieil-Évreux</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default HomePage;
