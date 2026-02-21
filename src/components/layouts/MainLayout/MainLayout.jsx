import { Outlet } from 'react-router-dom';
import Header from "../../Header/Header.jsx";
import Footer from "../../Footer/Footer.jsx";
import './MainLayout.scss';


const MainLayout = () => {
  return (
    <div className="main-layout">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout;
