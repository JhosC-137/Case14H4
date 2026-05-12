"use client";

import { useState, useEffect } from 'react';
import Cube from './Cubo';

export default function RandomCube() {
  const [hue, setHue] = useState(150);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomHue = Math.floor(Math.random() * 360);
      setHue(randomHue);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
      <h2 style={{ color: '#333' }}>Aleatorio (3s)</h2>
      <Cube baseHue={hue} />
      
      <div style={{ width: '100%', textAlign: 'center' }}>
        <p style={{ marginTop: '10px', color: '#555', fontWeight: 'bold' }}>
          Matiz actual: {hue}°
        </p>
      </div>
    </div>
  );
}