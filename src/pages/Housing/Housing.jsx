import {useParams} from 'react-router-dom';
import {getById} from "../../services/housingService.js";
import Gallery from "../../components/Gallery/Gallery.jsx";
import styles from './Housing.module.scss';
import star from '../../assets/icons/star-rating-desktop.svg';
import arrowDown from '../../assets/icons/arrow-down-desktop.svg';
import arrowUp from '../../assets/icons/arrow-up-desktop.svg';
import starInactive from '../../assets/icons/star-rating-inactive-desktop.svg';
import {useState} from "react";

const Housing = () => {
  
  const [isCollapsedDescription, setIsCollapsedDescription] = useState(true);
  const [isCollapsedEquipments, setIsCollapsedEquipment] = useState(true);
  
  const {id} = useParams();
  
  const house = getById(id);
  if (!house || house.length === 0) return <h1>Pas de logement trouvé</h1>;
  console.log(house);
  
  const displayStars = (nbStars) => {
    const stars = [];
    for (let i = 0; i < nbStars; i++) {
      stars.push(<img key={i} src={star} alt="star"/>);
    }
    for (let i = nbStars; i < 5; i++) {
      stars.push(<img key={i} src={starInactive} alt="star"/>);
    }
    return stars;
  }
  
  const toogleCollapseDescription = () => {
    setIsCollapsedDescription(!isCollapsedDescription);
  }
  
  const toogleCollapseEquipment = () => {
    setIsCollapsedEquipment(!isCollapsedEquipments);
  }
  
  return (
    <div className="container">
      <Gallery
        pictures={house.pictures}
      />
      <div className={styles.header}>
        <div className={styles.info}>
          <h2>{house.title}</h2>
          <div>
            {
              house.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))
            }
          </div>
        </div>
        <div className={styles.rating}>
          <div className={styles.host}>
            <p>{house.host.name}</p>
            <img src={house.host.picture} alt={house.host.name}/>
          </div>
          <div className={styles.stars}>
            {
              displayStars(house.rating)
            }
          </div>
        </div>
      </div>
      <div className={styles.collapsible}>
        <div className={styles.detailsWrapper}>
          {isCollapsedDescription &&
            (<div className={styles.details}>
                <p>Description</p>
                <button onClick={toogleCollapseDescription} style={{backgroundColor: '#FF6060', border: 'none'}}><img
                  src={arrowUp} alt="arrow-up"/></button>
              </div>
            )}
          {!isCollapsedDescription &&
            (<> <
              div className={styles.details}>
                <p>Description</p>
                <button onClick={toogleCollapseDescription} style={{backgroundColor: '#FF6060', border: 'none'}}><img
                  src={arrowDown} alt="arrow-down"/></button>
              </div>
              <div className={styles.description}>
                <p>{house.description}</p>
              </div>
            </>
            )}
        </div>
        <div className={styles.details}>
          <p>Equipements</p>
          <button onClick={toogleCollapseEquipment} style={{backgroundColor: '#FF6060', border: 'none'}}><img
            src={arrowUp} alt="arrow-up"/></button>
        </div>
      </div>
    </div>
  )
}

export default Housing;
