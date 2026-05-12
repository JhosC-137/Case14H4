"use client"; 

import { useState } from 'react';
import Cube from './Cubo';

export default function InteractiveCube() {
  const [hue, setHue] = useState(0); 

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
      <h2 style={{ color: '#333' }}>Control Manual</h2>
      <Cube baseHue={hue} />
      
      <div style={{ width: '100%', textAlign: 'center' }}>
        <input
          type="range"
          min="0"
          max="360"
          value={hue}
          onChange={(e) => setHue(Number(e.target.value))}
          style={{ width: '100%', cursor: 'pointer' }}
        />
        <p style={{ marginTop: '10px', color: '#555', fontWeight: 'bold' }}>
          Matiz : {hue}°
        </p>
      </div>
    </div>
  );
}