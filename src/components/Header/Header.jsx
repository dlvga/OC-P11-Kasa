import {Link} from 'react-router-dom';

const Header = () => {
  return (
    <>
      <h1>Header</h1>
      <nav>
        <Link to="/">Accueil</Link>
        <Link to="/about" >A Propos</Link>
      </nav>
    </>
  );
}

export default Header;
