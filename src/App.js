import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import APropos from './pages/APropos';
import Staff from './pages/Staff';
import EquipeTSK from './pages/EquipeTSK';
import Sponsors from './pages/Sponsors';
import Tournois from './pages/Tournois';
import Spectacles from './pages/Spectacles';
import SeminaireScolaire from './pages/SeminaireScolaire';
import Streamers from './pages/Streamers';
import Associations from './pages/Associations';
import SeminaireEntreprise from './pages/SeminaireEntreprise';
import LocationMateriel from './pages/LocationMateriel';
import Restauration from './pages/Restauration';
import Tarifs from './pages/Tarifs';
import Galerie from './pages/Galerie';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import Footer from './components/Footer';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import AuthPage from './pages/AuthPage';

import './App.css';
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/a-propos" element={<APropos />} />
        <Route path="/staff" element={<Staff />} />
        <Route path="/equipe-tsk" element={<EquipeTSK/>} />
        <Route path="/equipe-tsk" element={<EquipeTSK/>} />
        <Route path="/Sponsors" element={<Sponsors/>} />
        <Route path="/Tournois" element={<Tournois/>} />
        <Route path="/Spectacles" element={<Spectacles/>} />
        <Route path="/seminaire-scolaire" element={<SeminaireScolaire/>} />
        <Route path="/Streamers" element={<Streamers/>} />
        <Route path="/Associations" element={<Associations/>} />
        <Route path="/Seminaire-entreprise" element={<SeminaireEntreprise/>} />
        <Route path="/LocationMateriel" element={<LocationMateriel/>} />
        <Route path="/Restauration" element={<Restauration/>} />
        <Route path="/Tarifs" element={<Tarifs/>} />
        <Route path="/Galerie" element={<Galerie/>} />
        <Route path="/Navbar" element={<Navbar/>} />
        <Route path="/Contact" element={<Contact/>} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/auth" element={<AuthPage />} />
         



      </Routes>
    <Footer />
    </Router>
  );
}

export default App;