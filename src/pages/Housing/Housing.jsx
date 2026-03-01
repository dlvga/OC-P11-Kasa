import { Navigate, useParams } from 'react-router-dom';
import { getById } from '../../services/housingService.js';
import Gallery from '../../components/Gallery/Gallery.jsx';
import Host from '../../components/Host/Host.jsx';
import Rating from '../../components/Rating/Rating.jsx';
import Tag from '../../components/Tag/Tag.jsx';
import Collapse from '../../components/Collapse/Collapse.jsx';
import styles from './Housing.module.scss';

const Housing = () => {
  const { id } = useParams();
  const housing = getById(id);

  if (!housing) {
    return <Navigate to="/error" replace />;
  }

  return (
    <div className="container">
      <Gallery pictures={housing.pictures} />

      <div className={styles.header}>
        <div className={styles.info}>
          <h2>{housing.title}</h2>
          <p>{housing.location}</p>
          <div className={styles.tags}>
            {housing.tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        </div>

        <div className={styles.rating}>
          <Host name={housing.host.name} picture={housing.host.picture} />
          <Rating rating={housing.rating} />
        </div>
      </div>

      <div className={styles.collapses}>
        <Collapse title="Description">
          <p>{housing.description}</p>
        </Collapse>
        <Collapse title="Équipements">
          <ul>
            {housing.equipments.map((equipment) => (
              <li key={equipment}>{equipment}</li>
            ))}
          </ul>
        </Collapse>
      </div>
    </div>
  );
};

export default Housing;
