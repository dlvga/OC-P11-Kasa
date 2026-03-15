import Banner from '../../components/Banner/Banner';
import Card from '../../components/Card/Card';
import styles from './Home.module.scss';
import {getAll} from "../../services/housingService.js";
import BANNER_IMAGE from '../../assets/images/banner-home.svg';

function Home() {
  
  return (
    <div className={styles.home}>
      <div className="container">
        <Banner
          image={BANNER_IMAGE}
          title="Chez vous, partout et ailleurs"
          overlay={true}
        />
        
        <div className={styles.grid}>
          {getAll().map((housing) => (
            <div key={housing.id} className={styles['card-wrapper']}>
              <Card
                id={housing.id}
                title={housing.title}
                cover={housing.cover}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
