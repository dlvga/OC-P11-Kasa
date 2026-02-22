import { Link } from 'react-router-dom';
import styles from './Card.module.scss';

function Card({ id, title, cover }) {
  return (
    <Link to={`/housing/${id}`} className={styles.card}>
      <img 
        src={cover} 
        alt={title} 
        className={styles.image} 
      />
      <div className={styles.overlay}></div>
      <h3 className={styles.title}>{title}</h3>
    </Link>
  );
}

export default Card;
