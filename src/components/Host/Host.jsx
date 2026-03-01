import PropTypes from 'prop-types';
import styles from './Host.module.scss';

const Host = ({ name, picture }) => {
  return (
    <div className={styles.host}>
      <p className={styles.name}>{name}</p>
      <img src={picture} alt={name} className={styles.picture} />
    </div>
  );
};

Host.propTypes = {
  name: PropTypes.string.isRequired,
  picture: PropTypes.string.isRequired,
};

export default Host;
