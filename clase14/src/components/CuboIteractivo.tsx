"use client";
import { useState } from 'react';
import Cube from './Cubo';
import Porsche from './Porsche';

export default function CuboInteractivo() {
  const [hue, setHue] = useState(200); // Azul por defecto

  // Colores calculados para el Porsche
  const colorBase = `hsl(${hue}, 80%, 50%)`;
  const colorComplemento = `hsl(${(hue + 180) % 360}, 80%, 50%)`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '320px' }}>
      <h2 style={{ color: '#333', marginBottom: '15px' }}>Manual (Interactivo)</h2>
      <Cube baseHue={hue} />
      
      <div style={{ width: '100%', padding: '20px 0' }}>
        <input 
          type="range" min="0" max="360" value={hue} 
          onChange={(e) => setHue(Number(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>

      <div style={{ background: '#fff', borderRadius: '15px', width: '100%', padding: '10px' }}>
        <Porsche colorCarroceria={colorBase} colorPuertas={colorComplemento} />
        <p style={{ textAlign: 'center', fontSize: '12px', color: '#666' }}>Configurador 3D - Porsche 911</p>
      </div>
    </div>
  );
}