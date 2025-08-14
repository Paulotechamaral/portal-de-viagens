import Layout from '../components/Layout';
import Link from 'next/link';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <Layout>
      <h2>Bem-vindo ao Portal de Viagens</h2>
      <p>Explore destinos incríveis pelo mundo.</p>
      <Link href="/destinos">Ver Destinos</Link>
    </Layout>
  );
}
