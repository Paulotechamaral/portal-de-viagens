import Link from 'next/link';
import styles from '../styles/CardDestino.module.css';
import { Destino } from '../data/destinos';

export default function CardDestino({ destino }: { destino: Destino }) {
  return (
    <div className={styles.card}>
      <img src={destino.imagem} alt={destino.nome} className={styles.image} />
      <h3>{destino.nome}</h3>
      <Link href={`/destinos/${destino.id}`}>Ver mais</Link>
    </div>
  );
}
