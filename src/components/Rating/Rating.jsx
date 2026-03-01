import PropTypes from 'prop-types';
import starActive from '../../assets/icons/star-rating-desktop.svg';
import starInactive from '../../assets/icons/star-rating-inactive-desktop.svg';
import styles from './Rating.module.scss';

const Rating = ({ rating }) => {
  const stars = [1, 2, 3, 4, 5];
  const ratingNumber = parseInt(rating, 10);

  return (
    <div className={styles.rating}>
      {stars.map((star) => (
        <img
          key={star}
          src={star <= ratingNumber ? starActive : starInactive}
          alt={star <= ratingNumber ? 'Étoile pleine' : 'Étoile vide'}
          className={styles.star}
        />
      ))}
    </div>
  );
};

Rating.propTypes = {
  rating: PropTypes.string.isRequired,
};

export default Rating;
