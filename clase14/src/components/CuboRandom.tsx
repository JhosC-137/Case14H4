"use client";
import { useState, useEffect } from 'react';
import Cube from './Cubo';
import Porsche from './Porsche';

export default function CuboRandom() {
  const [hue, setHue] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHue(Math.floor(Math.random() * 360));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const colorBase = `hsl(${hue}, 80%, 50%)`;
  const colorTriadaA = `hsl(${(hue + 120) % 360}, 80%, 50%)`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '320px' }}>
      <h2 style={{ color: '#333', marginBottom: '15px' }}>Automático (3s)</h2>
      <Cube baseHue={hue} />

      <div style={{ width: '100%', height: '58px' }} /> {/* Espacio para alinear con el otro */}

      <div style={{ background: '#fff', borderRadius: '15px', width: '100%', padding: '10px' }}>
       
        <Porsche colorCarroceria={colorBase} colorPuertas={colorTriadaA} />
        <p style={{ textAlign: 'center', fontSize: '12px', color: '#666' }}>Muestra Aleatoria 3D</p>
      </div>
    </div>
  );
}