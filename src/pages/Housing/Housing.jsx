import {Navigate, useParams} from 'react-router-dom';
import {getById} from "../../services/housingService.js";
import Gallery from "../../components/Gallery/Gallery.jsx";
import styles from './Housing.module.scss';
import star from '../../assets/icons/star-rating-desktop.svg';
import starInactive from '../../assets/icons/star-rating-inactive-desktop.svg';
import Collapse from "../../components/Collapse/Collapse.jsx";

const Housing = () => {
  
  const {id} = useParams();
  
  const housing = getById(id);
  if (!housing) {
    return <Navigate to="/error" replace />;
  }
  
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
  
  return (
    <div className="container">
      <Gallery
        pictures={housing.pictures}
      />
      <div className={styles.header}>
        <div className={styles.info}>
          <h2>{housing.title}</h2>
          <div className={styles.tags}>
            {
              housing.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))
            }
          </div>
        </div>
        <div className={styles.rating}>
          <div className={styles.host}>
            <p>{housing.host.name}</p>
            <img src={housing.host.picture} alt={housing.host.name}/>
          </div>
          <div className={styles.stars}>
            {
              displayStars(housing.rating)
            }
          </div>
        </div>
      </div>
      <div className={styles.collapses}>
        <Collapse
          title="Description"
         >
          <p>{housing.description}</p>
          </Collapse>
        <Collapse
          title="Equipements"
         >
          { <ul>
            {housing.equipments.map((equipment) => (
              <li key={equipment}>{equipment}</li>
            ))}
          </ul>}
          </Collapse>
      </div>
    </div>
  )
}

export default Housing;
