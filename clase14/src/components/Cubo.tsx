import styles from './Cubo.module.scss';
interface CubeProps {
  baseHue: number;
}
export default function Cube({ baseHue }: CubeProps) {

  const baseColor = `hsl(${baseHue}, 80%, 50%)`;
   const complement = `hsl(${(baseHue + 180) % 360}, 80%, 50%)`;
  const triadA = `hsl(${(baseHue + 120) % 360}, 80%, 50%)`;
  const triadB = `hsl(${(baseHue + 240) % 360}, 80%, 50%)`;
 

  return (
    <div className={styles.cuboContainer}>
      <div className={styles.portion} style={{ backgroundColor: baseColor }}>Base</div>
      <div className={styles.portion} style={{ backgroundColor: triadA }}>Tríada A</div>
      <div className={styles.portion} style={{ backgroundColor: complement }}>Complemento</div>
      <div className={styles.portion} style={{ backgroundColor: triadB }}>Tríada B</div>
    </div>
  );
}