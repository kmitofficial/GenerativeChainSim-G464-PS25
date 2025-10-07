import React from "react";
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from "react-leaflet";
import 'leaflet/dist/leaflet.css';

export default function RouteMap({ disruptions = [], orders = [] }) {
  const center = disruptions[0]?.coords ? [disruptions[0].coords[1], disruptions[0].coords[0]] : [20, 0];

  return (
    <div style={{ height: 480 }}>
      <MapContainer center={center} zoom={4} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {disruptions.map((d, i) => (
          <CircleMarker
            key={i}
            center={[d.coords[1], d.coords[0]]}
            radius={d.severity === 'critical' ? 12 : 8}
            color={d.severity === 'critical' ? 'red' : 'orange'}
          >
            <Popup>
              <div>
                <strong>{d.type.toUpperCase()}</strong>
                <div>{d.description}</div>
                <div>Until: {new Date(d.end).toLocaleString()}</div>
              </div>
            </Popup>
          </CircleMarker>
        ))}
        {orders.map((o, idx) => {
          const coords = o.input?.coords; // if you store coords on order.input
          if (!coords) return null;
          return (
            <Marker key={idx} position={[coords[1], coords[0]]}>
              <Popup>
                <div>
                  <div><strong>Order:</strong> {o.orderId}</div>
                  <div><strong>Mode:</strong> {o.recommended_mode}</div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
