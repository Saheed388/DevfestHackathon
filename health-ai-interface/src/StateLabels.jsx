import React from 'react';
import { Marker, useMap } from 'react-leaflet';
import L from 'leaflet';

const StateLabels = ({ geoData }) => {
  const map = useMap();

  return (
    <>
      {geoData.features.map((feature, index) => {
        const state = feature.properties.statename;

        // Calculate center of the state's geometry (centroid)
        const coords = feature.geometry.coordinates;
        let center = null;

        try {
          if (feature.geometry.type === 'Polygon') {
            const poly = coords[0];
            const lat = poly.reduce((sum, coord) => sum + coord[1], 0) / poly.length;
            const lng = poly.reduce((sum, coord) => sum + coord[0], 0) / poly.length;
            center = [lat, lng];
          } else if (feature.geometry.type === 'MultiPolygon') {
            const poly = coords[0][0]; // Just take first part for simplicity
            const lat = poly.reduce((sum, coord) => sum + coord[1], 0) / poly.length;
            const lng = poly.reduce((sum, coord) => sum + coord[0], 0) / poly.length;
            center = [lat, lng];
          }
        } catch (err) {
          console.warn(`Could not get center for ${state}`);
          return null;
        }

        const icon = L.divIcon({
          className: 'state-label',
          html: `<div style="background: rgba(255,255,255,0.7); padding: 2px 4px; border-radius: 4px; font-size: 12px; text-align: center; color: black">${state}</div>`,
        });

        return center ? <Marker key={index} position={center} icon={icon} interactive={false} /> : null;
      })}
    </>
  );
};

export default StateLabels;