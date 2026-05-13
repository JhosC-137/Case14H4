"use client";
import * as THREE from 'three';
import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Environment } from "@react-three/drei";

interface PorscheProps {
  colorCarroceria: string;
  colorPuertas: string; // Mantenemos el prop
}

function ModeloAuto({ colorCarroceria, colorPuertas }: PorscheProps) {
  return (
    <group>
      {/* --- CARROCERÍA PRINCIPAL --- */}
      
      {/* Base / Chasis Inferior */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <boxGeometry args={[4, 0.5, 1.8]} />
        <meshStandardMaterial color={colorCarroceria} metalness={0.7} roughness={0.2} />
      </mesh>

      {/* Capó Delantero Inclinado (Característico del 911) */}
      <mesh position={[0.9, 0.35, 0]} rotation={[0, 0, 0.1]} castShadow>
        <boxGeometry args={[1.5, 0.3, 1.7]} />
        <meshStandardMaterial color={colorCarroceria} metalness={0.7} roughness={0.2} />
      </mesh>

      {/* Cabina / Techo (Streamline - El icónico Flyline trasero) */}
      <mesh position={[-0.3, 0.7, 0]} rotation={[0, 0, -0.05]} castShadow>
        <boxGeometry args={[1.8, 0.5, 1.5]} />
        <meshStandardMaterial color={colorCarroceria} metalness={0.7} roughness={0.2} />
      </mesh>
      
      {/* Caída Trasera del Techo (Más inclinada hacia atrás) */}
      <mesh position={[-1.0, 0.55, 0]} rotation={[0, 0, -0.4]} castShadow>
        <boxGeometry args={[1.0, 0.4, 1.5]} />
        <meshStandardMaterial color={colorCarroceria} metalness={0.7} roughness={0.2} />
      </mesh>

      {/* --- PUERTAS (Paneles laterales para usar el prop de color) --- */}
      <mesh position={[0, 0.4, 0.91]}>
        <boxGeometry args={[1.6, 0.35, 0.02]} />
        <meshStandardMaterial color={colorPuertas} />
      </mesh>
      <mesh position={[0, 0.4, -0.91]}>
        <boxGeometry args={[1.6, 0.35, 0.02]} />
        <meshStandardMaterial color={colorPuertas} />
      </mesh>

      {/* --- DETALLES --- */}

      {/* Faros Delanteros Redondos (Identidad 911) */}
      <mesh position={[1.75, 0.4, 0.5]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
        <meshStandardMaterial color="#eeeeee" emissive="#ffffff" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[1.75, 0.4, -0.5]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
        <meshStandardMaterial color="#eeeeee" emissive="#ffffff" emissiveIntensity={0.2} />
      </mesh>

      {/* Luces Traseras (Franja roja continua moderna) */}
      <mesh position={[-1.85, 0.4, 0]}>
        <boxGeometry args={[0.05, 0.1, 1.4]} />
        <meshStandardMaterial color="#cc0000" emissive="#ff0000" emissiveIntensity={0.5} />
      </mesh>

      {/* --- RUEDAS --- */}
      {[
        [1.3, 0.15, 0.8],   // Delantera Derecha
        [1.3, 0.15, -0.8],  // Delantera Izquierda
        [-1.3, 0.15, 0.8],  // Trasera Derecha
        [-1.3, 0.15, -0.8]  // Trasera Izquierda
      ].map((pos, index) => (
        <group key={index} position={pos as [number, number, number]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          {/* Neumático */}
          <mesh>
            <cylinderGeometry args={[0.35, 0.35, 0.2, 24]} />
            <meshStandardMaterial color="#111111" roughness={0.9} />
          </mesh>
          {/* Llantas (Hubcaps basicos) */}
          <mesh position={[0, 0.11, 0]}>
            <cylinderGeometry args={[0.25, 0.25, 0.02, 16]} />
            <meshStandardMaterial color="#aaaaaa" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function Porsche({ colorCarroceria, colorPuertas }: PorscheProps) {
  return (
    // Cambiamos el fondo rojo duro por un gris neutro limpio para resaltar los colores del auto
    <div style={{ width: "300px", height: "200px", background: "#f0f0f0", borderRadius: "10px", border: "1px solid #ddd" }}>
      <Canvas shadows camera={{ position: [5, 3, 5], fov: 25 }}>
        {/* Iluminación básica equilibrada */}
        <ambientLight intensity={0.6} />
        <directionalLight
          position={[5, 10, 5]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        
        {/* Renderizado del modelo */}
        <ModeloAuto colorCarroceria={colorCarroceria} colorPuertas={colorPuertas} />
        
        {/* Controles y entorno */}
        <OrbitControls enableZoom={false} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 2.2} />
        <ContactShadows position={[0, -0.15, 0]} opacity={0.3} scale={8} blur={2} far={1} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}