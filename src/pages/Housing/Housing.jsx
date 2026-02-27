import {useParams} from 'react-router-dom';
import {getById} from "../../services/housingService.js";
import Gallery from "../../components/Gallery/Gallery.jsx";
import styles from './Housing.module.scss';
import star from '../../assets/icons/star-rating-desktop.svg';
import starInactive from '../../assets/icons/star-rating-inactive-desktop.svg';
import Collapse from "../../components/Collapse/Collapse.jsx";

const Housing = () => {
  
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
  
  return (
    <div className="container">
      <Gallery
        pictures={house.pictures}
      />
      <div className={styles.header}>
        <div className={styles.info}>
          <h2>{house.title}</h2>
          <div className={styles.tags}>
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
        <Collapse
          title="Description"
         >
          <p>{house.description}</p>
          </Collapse>
        <Collapse
          title="Equipements"
         >
          { <ul>
            {house.equipments.map((equipment) => (
              <li key={equipment}>{equipment}</li>
            ))}
          </ul>}
          </Collapse>
      </div>
    </div>
  )
}

export default Housing;
