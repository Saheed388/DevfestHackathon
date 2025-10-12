import React from 'react';
import './Legend.css';

const Legend = ({ selectedMetric, max, getColor }) => {
  const steps = 5;
  const grades = Array.from({ length: steps + 1 }, (_, i) => (i * max) / steps);

  return (
    <div className="info legend leaflet-bottom leaflet-left">
      <h4>{selectedMetric}</h4>
      {grades.map((grade, idx) => {
        const next = grades[idx + 1];
        if (next === undefined) return null;

        return (
          <div key={idx}>
            <i style={{ background: getColor(grade, max) }}></i>
            {Math.round(grade)} – {Math.round(next)}
          </div>
        );
      })}
    </div>
  );
};

export default Legend;