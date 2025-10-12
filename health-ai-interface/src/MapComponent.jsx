import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import chroma from 'chroma-js';
import Legend from './Legend';
import 'leaflet/dist/leaflet.css';

import { Marker, DivIcon } from 'leaflet';
import { useMap } from 'react-leaflet';
import StateLabels from './StateLabels';


const MapComponent = () => {
  const [allFeatures, setAllFeatures] = useState([]);
  const [selectedMetric, setSelectedMetric] = useState('Deaths');
  const [selectedQuarter, setSelectedQuarter] = useState('');
  const [availableQuarters, setAvailableQuarters] = useState([]);
  const [filteredGeoData, setFilteredGeoData] = useState(null);

  // Helper to get quarter from date string
  const getQuarter = (dateStr) => {
    const date = new Date(dateStr);
    const year = date.getFullYear();
    const month = date.getMonth(); // 0-based
    const quarter = Math.floor(month / 3) + 1;
    return `${year}Q${quarter}`;
  };

  // Load GeoJSON and extract available quarters
  useEffect(() => {
    fetch('/clean_gdf.geojson')
      .then(res => res.json())
      .then(data => {
        const features = data.features;
        setAllFeatures(features);

        // Extract unique quarters
        const uniqueQuarters = Array.from(new Set(
          features.map(f => getQuarter(f.properties.Date))
        )).sort(); // sort for consistency

        setAvailableQuarters(uniqueQuarters);
        setSelectedQuarter(uniqueQuarters[0]); // default selection
      });
  }, []);

  // Filter and aggregate features by selected quarter
  useEffect(() => {
    if (!allFeatures.length || !selectedQuarter) return;

    const stateMap = {};

    allFeatures.forEach((feature) => {
      const quarter = getQuarter(feature.properties.Date);
      const state = feature.properties.statename;

      if (quarter !== selectedQuarter) return;

      if (!stateMap[state]) {
        stateMap[state] = {
          ...feature,
          properties: {
            statename: state,
            Suspected_cases: 0,
            Confirmed_cases: 0,
            Deaths: 0,
          }
        };
      }

      // Accumulate values
      stateMap[state].properties.Suspected_cases += feature.properties.Suspected_cases || 0;
      stateMap[state].properties.Confirmed_cases += feature.properties.Confirmed_cases || 0;
      stateMap[state].properties.Deaths += feature.properties.Deaths || 0;
    });

    setFilteredGeoData({
      type: 'FeatureCollection',
      features: Object.values(stateMap)
    });
  }, [allFeatures, selectedQuarter]);

  // Color scale function
  const getColor = (value, max) => {
    const scale = chroma.scale(['#fff5f0', '#67000d']).domain([0, max]);
    return scale(value).hex();
  };

  // Style each feature based on selected metric
  const styleFeature = (feature) => {
    const value = feature.properties[selectedMetric] || 0;
    const allValues = filteredGeoData.features.map(f => f.properties[selectedMetric] || 0);
    const maxValue = Math.max(...allValues, 1);

    return {
      fillColor: getColor(value, maxValue),
      weight: 1,
      color: 'white',
      fillOpacity: 0.8,
    };
  };

  // Tooltip binding
  const onEachFeature = (feature, layer) => {
    const p = feature.properties;
    layer.bindTooltip(
      `<strong>${p.statename}</strong><br/>
      Confirmed: ${p.Confirmed_cases}<br/>
      Deaths: ${p.Deaths}<br/>
      Suspected: ${p.Suspected_cases}`,
      { sticky: true }
    );
  };

  // Handle dropdown changes
  const handleMetricChange = (e) => setSelectedMetric(e.target.value);
  const handleQuarterChange = (e) => setSelectedQuarter(e.target.value);

  const maxValue = filteredGeoData
    ? Math.max(...filteredGeoData.features.map(f => f.properties[selectedMetric] || 0), 1)
    : 1;

  return filteredGeoData ? (
    <div>
      <div style={{ margin: '10px' }}>
        <label>Metric: </label>
        <select value={selectedMetric} onChange={handleMetricChange}>
          <option value="Deaths">Deaths</option>
          <option value="Confirmed_cases">Confirmed Cases</option>
          <option value="Suspected_cases">Suspected Cases</option>
        </select>

        <label style={{ marginLeft: '20px' }}>Quarter: </label>
        <select value={selectedQuarter} onChange={handleQuarterChange}>
          {availableQuarters.map((q) => (
            <option key={q} value={q}>{q}</option>
          ))}
        </select>
      </div>
      
      {/* <MapContainer center={[9.082, 8.6753]} zoom={6} style={{ height: '80vh', width: '100%' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <GeoJSON data={filteredGeoData} style={styleFeature} onEachFeature={onEachFeature} />
        <Legend selectedMetric={selectedMetric} max={maxValue} getColor={getColor} />
      </MapContainer> */}
      <MapContainer center={[9.082, 8.6753]} zoom={6} style={{ height: '80vh', width: '100%' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <GeoJSON data={filteredGeoData} style={styleFeature} onEachFeature={onEachFeature} />
      <StateLabels geoData={filteredGeoData} />
      <Legend selectedMetric={selectedMetric} max={maxValue} getColor={getColor} />
    </MapContainer>

    </div>
  ) : (
    <p>Loading map...</p>
  );
};

export default MapComponent;

