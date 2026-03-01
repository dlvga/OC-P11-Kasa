import {useState} from 'react';
import PropTypes from 'prop-types';
import arrowLeft from '../../assets/icons/arrow-left-desktop.svg';
import arrowRight from '../../assets/icons/arrow-right-desktop.svg';
import styles from './Gallery.module.scss';

const Gallery = ({pictures}) => {
  
  const [currentPictureIndex, setCurrentPictureIndex] = useState(0);
  
  const goToPrevious = () => {
    setCurrentPictureIndex((currentPictureIndex - 1 + pictures.length) % pictures.length);
  };
  
  const goToNext = () => {
    setCurrentPictureIndex((currentPictureIndex + 1) % pictures.length);
  };
  
  const showGallery = pictures.length > 0;
  const showControls = pictures.length > 1;
  
  return (
    <>
      {showGallery && (
        <div className={styles.gallery}>
          {/* Image courante */}
          <img
            className={styles.picture}
            src={pictures[currentPictureIndex]}
            alt={`Photo ${currentPictureIndex + 1} sur ${pictures.length}`}
          />
          
          {/* Flèches — affichées uniquement si plusieurs photos */}
          {showControls && (
            <>
              <button
                type="button"
                className={styles.btnPrev}
                onClick={goToPrevious}
                aria-label="Photo précédente"
              >
                <img src={arrowLeft} alt=""/>
              </button>
              
              <button
                type="button"
                className={styles.btnNext}
                onClick={goToNext}
                aria-label="Photo suivante"
              >
                <img src={arrowRight} alt=""/>
              </button>
              
              {/* Compteur */}
              <span className={styles.counter}>
            {currentPictureIndex + 1} / {pictures.length}
          </span>
            </>
          )}
        </div>
      )}
    </>)
}

Gallery.propTypes = {
  pictures: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default Gallery;
