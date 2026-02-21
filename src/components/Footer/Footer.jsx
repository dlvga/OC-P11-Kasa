import logo from '../../assets/logo/logo.svg';
import styles from './Footer.module.scss';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles['footer__content']}>
        <img
          src={logo}
          alt="Kasa"
          className={styles['footer__logo']}
        />
        <p className={styles['footer__text']}>
          © 2020 Kasa. All rights reserved
        </p>
      </div>
    </footer>
  );
}

export default Footer;
