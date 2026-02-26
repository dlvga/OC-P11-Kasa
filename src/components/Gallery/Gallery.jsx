import arrowLeft from '../../assets/icons/arrow-left-desktop.svg';
import arrowRight from '../../assets/icons/arrow-right-desktop.svg';
import styles from './Gallery.module.scss';
import {useState} from "react";

const Gallery = ({pictures}) => {
  
  const [currentPictureIndex, setCurrentPictureIndex] = useState(0);
  
  if (!pictures) return <div>Pas de photos</div>;
  
  const goToPrevious = () => {
    setCurrentPictureIndex((currentPictureIndex - 1 + pictures.length) % pictures.length);
  }
  
  const goToNext = () => {
    setCurrentPictureIndex((currentPictureIndex + 1) % pictures.length);
  }
  
  return (
    <div className={styles.gallery}>
      <button onClick={goToPrevious}>
        <img className={styles.arrowLeft} src={arrowLeft} alt="arrow-left"/>
      </button>
      <img className={styles['current-picture']} src={pictures[currentPictureIndex]} alt={`img-accueil`}/>
      <button onClick={goToNext}>
        <img className={styles.arrowRight} src={arrowRight} alt="arrow-left"/>
      </button>
    </div>
  )
}

export default Gallery;
