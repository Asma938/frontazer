import { Link } from 'react-router-dom';
import './Navbar.css';
import { useNavigate } from 'react-router-dom';
function Navbar() {
  const navigate = useNavigate();
  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li><Link to="/">Accueil</Link></li>
        <li><Link to="/a-propos">À propos</Link></li>
        <li><Link to="/staff">Staff</Link></li>
        <li><Link to="/equipe-tsk">Équipe TSK</Link></li>
        <li><Link to="/sponsors">Sponsors</Link></li>
        <li><Link to="/tournois">Tournois</Link></li>
        <li><Link to="/spectacles">Spectacles</Link></li>
        <li><Link to="/seminaire-scolaire">Séminaire scolaire</Link></li>
        <li><Link to="/streamers">Streamers</Link></li>
        <li><Link to="/associations">Associations</Link></li>
        <li><Link to="/seminaire-entreprise">Séminaire entreprise</Link></li>
        <li><Link to="/location-materiel">Location matériel</Link></li>
        <li><Link to="/restauration">Restauration</Link></li>
        <li><Link to="/tarifs">Tarifs</Link></li>
        <li><Link to="/galerie">Galerie</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
      <button className="btn-login" onClick={() => navigate('/auth')}>Connexion</button>
      <div className="logo-container">
        <img src="/logo.png" alt="Logo" className="navbar-logo" />
      </div>
    </nav>
  );
}

export default Navbar;

