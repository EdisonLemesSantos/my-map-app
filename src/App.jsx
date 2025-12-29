import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import './index.css';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

function App() {
  const mapContainerRef = useRef(null);
  const [marker, setMarker] = useState(null);

  useEffect(() => {
    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: 'mapbox://styles/mapbox/dark-v10',
      center: [12.567898, 55.67583],
      zoom: 9,
    });

    const mapMarker = new mapboxgl.Marker()
      .setLngLat([12.567898, 55.67583])
      .addTo(map);

    setMarker(mapMarker);

    return () => {
      map.remove();
    };
  }, []);

  const stores = {
    central: [12.567898, 55.67583],
    norrebro: [12.553806, 55.699299],
    airport: [12.650784, 55.618042],
  };

  function handleStoreChange(event) {
    const location = event.target.value;
    if (marker) {
      marker.setLngLat(stores[location]);
    }
  }

  return (
    <>
      <div className="map-overlay">
        <h3>Escolha a loja:</h3>
        <select onChange={handleStoreChange} defaultValue="central">
          <option value="central">Central station</option>
          <option value="norrebro">Norrebro street</option>
          <option value="airport">CPH Airport</option>
        </select>
      </div>
      <div id="map" ref={mapContainerRef}></div>
    </>
  );
}

export default App;