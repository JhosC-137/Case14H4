import CuboInteractivo from '../src/components/CuboIteractivo';
import CuboRandom from '../src/components/CuboRandom';

export default function Home() {
  return (
    <main style={{ 
      minHeight: '100vh', 
      padding: '50px', 
      backgroundColor: '#e5e5e5', 
      fontFamily: 'sans-serif' 
    }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: '#111', fontSize: '2.5rem' }}>Sistema Cromático Reactivo 3D</h1>
        <p style={{ color: '#555' }}>HSL Logic + React Three Fiber + SCSS</p>
      </div>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '50px', 
        flexWrap: 'wrap' 
      }}>
        <CuboInteractivo />
        <CuboRandom />
      </div>
    </main>
  );
}