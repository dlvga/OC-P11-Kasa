import arrowLeft from '../../assets/icons/arrow-left-desktop.svg';
import arrowRight from '../../assets/icons/arrow-right-desktop.svg';
import styles from './Gallery.module.scss';
import {useState} from "react";

const Gallery = ({pictures}) => {
  
  const [currentPictureIndex, setCurrentPictureIndex] = useState(0);
  
  if (!pictures || pictures.length === 0) return <div>Pas de photos</div>;
  
  const goToPrevious = () => {
    setCurrentPictureIndex((currentPictureIndex - 1 + pictures.length) % pictures.length);
  };
  
  const goToNext = () => {
    setCurrentPictureIndex((currentPictureIndex + 1) % pictures.length);
  };
  
  const showControls = pictures.length > 1;
  
  return (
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
  )
}

export default Gallery;
