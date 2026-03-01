import PropTypes from 'prop-types';
import styles from './Banner.module.scss';

function Banner({ image, title, overlay = true }) {
  return (
    <div className={styles.banner}>
      {image && (
        <img 
          src={image} 
          alt="" 
          className={styles.image} 
        />
      )}
      {overlay && <div className={styles.overlay}></div>}
      {title && <h1 className={styles.title}>{title}</h1>}
    </div>
  );
}

Banner.propTypes = {
  image: PropTypes.string,
  title: PropTypes.string,
  overlay: PropTypes.bool,
};

export default Banner;
