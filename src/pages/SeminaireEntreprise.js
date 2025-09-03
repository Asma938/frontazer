import React from 'react';
import './SeminaireEntreprise.css';

const SeminaireEntreprise = () => {
  return (
    <div className="seminaire-container">
      <div className="seminaire-hero">
        <h1>Louez Notre Arène Esport pour Vos Séminaires d'Entreprise</h1>
        <p>
          Transformez vos événements professionnels en expériences uniques dans une arène de 2500 m², 
          avec une salle de conférence de 900 m² et une tribune de 830 places.
        </p>
      </div>

      <section className="seminaire-section">
        <h2>Nos Services</h2>
        <ul>
          <li><strong>Espaces Gaming :</strong> Team-building ludique et stimulant.</li>
          <li><strong>Simulateurs :</strong> Expériences immersives pour impressionner vos équipes.</li>
          <li><strong>Bootcamp :</strong> Formations intensives dans un cadre high-tech.</li>
          <li><strong>Salle VIP :</strong> Confort et exclusivité pour vos invités spéciaux.</li>
          <li><strong>Casting & Régie :</strong> Présentations professionnelles et captation en direct.</li>
          <li><strong>Restaurant :</strong> Restauration sur place pour tous vos besoins.</li>
          <li><strong>Salon Bien-être :</strong> Détente assurée avec fauteuils massants à IA.</li>
        </ul>
      </section>

      <section className="seminaire-section">
        <h2>Pourquoi Choisir Notre Arène ?</h2>
        <p>
          Offrez à vos équipes un environnement moderne, technologique et inspirant. Notre arène est 
          idéale pour stimuler la créativité, renforcer la cohésion et marquer durablement les esprits.
        </p>
        <p>
          Que ce soit pour une réunion, un séminaire, une conférence ou un événement festif, nous avons 
          tout ce qu’il vous faut.
        </p>
      </section>

      <div className="seminaire-footer">
        <h3>📅 Réservez dès maintenant !</h3>
        <p>Contactez-nous pour organiser votre événement sur-mesure.</p>
      </div>
    </div>
  );
};

export default SeminaireEntreprise;
