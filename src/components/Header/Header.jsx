import { NavLink } from 'react-router-dom';
import logo from '../../assets/logo/logo.svg';
import styles from './Header.module.scss';

function Header() {

  const getLinkClass = ({ isActive }) => {
    return isActive
      ? `${styles['header__nav-link']} ${styles.active}`
      : styles['header__nav-link'];
  };
  
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles['header__content']}>
          <img src={logo} alt="Kasa" className={styles['header__logo']} />
          <nav className={styles['header__nav']}>
            <NavLink to="/" className={styles['header__nav-link']}>
              Accueil
            </NavLink>
            <NavLink to="/about" className={getLinkClass}>
              À Propos
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
