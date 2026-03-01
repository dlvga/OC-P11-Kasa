import { Outlet } from 'react-router-dom';
import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import styles from './MainLayout.module.scss';


const MainLayout = () => {
  return (
    <div className={styles['main-layout']}>
      <Header />
      <main className={styles['main-content']}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout;
