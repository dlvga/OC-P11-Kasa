import PropTypes from 'prop-types';
import styles from './Tag.module.scss';

const Tag = ({ label }) => {
  return <span className={styles.tag}>{label}</span>;
};

Tag.propTypes = {
  label: PropTypes.string.isRequired,
};

export default Tag;
