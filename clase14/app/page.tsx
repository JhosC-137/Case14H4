
import CuboIteractivo from '../src/components/CuboIteractivo';
import CuboRandom from '../src/components/CuboRandom';

export default function Home() {
  return (
    <main style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      justifyContent: 'center', 
      alignItems: 'center', 
      backgroundColor: '#000000',
      padding: '40px',
      fontFamily: 'sans-serif'
    }}>
      <h1 style={{ marginBottom: '50px', color: '#111' }}>
        Sistemas de Color Reactivos (HSL)
      </h1>
      
      <div style={{ 
        display: 'flex', 
        gap: '80px', 
        flexWrap: 'wrap', 
        justifyContent: 'center' 
      }}>
        {/* Aquí llamamos a nuestros componentes ensamblados */}
        <CuboIteractivo />
        <CuboRandom />
      </div>
    </main>
  );
}