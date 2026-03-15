import { Link } from 'react-router-dom';
import styles from './Error.module.scss';

const Error = () => {
  return (
    <div className={styles.error}>
      <div className={styles.container}>
        <h1 className={styles.code}>404</h1>
        <p className={styles.message}>Oups! La page que vous demandez n&apos;existe pas.</p>
        <Link to="/" className={styles.link}>
          Retourner sur la page d&apos;accueil
        </Link>
      </div>
    </div>
  );
}

export default Error;
