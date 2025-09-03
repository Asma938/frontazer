import React from 'react';
import './Sponsor.css';

const sponsors = [
  {
    name: 'PLANETE MARS',
    image: 'planete-mars.png',
    description: `Notre précieux partenaire restaurateur incarne l'alliance parfaite entre simplicité et excellence culinaire. Inspiré par les richesses locales...`,
  },
  {
    name: 'V and B',
    image: 'vandb.png',
    description: `Plongez dans l'expérience sensorielle de nos événements et séminaires grâce à notre partenaire fournisseur de bière...`,
  },
  {
    name: 'Santé Mieux-être Evreux Normandie',
    image: 'sante-mieux-etre.png',
    description: `Nous sommes fiers de notre partenariat avec l'association Santé Mieux-Être en Normandie pour faire de notre arène esport un lieu incontournable en matière de bien-être...`,
  },
  {
    name: 'ESCCI Formation',
    image: 'escci.png',
    description: `Nous sommes fiers d'annoncer notre collaboration avec l'École Supérieure CCI Portes de Normandie pour le lancement du diplôme RNCP Animateur eSport...`,
  },
  {
    name: 'The International Esport & Gaming School',
    image: 'iegs.png',
    description: `Nous sommes ravis de collaborer avec The International Esport & Gaming School pour former la nouvelle génération de professionnels de l'eSport...`,
  },
  {
    name: 'Orange Esport Ready',
    image: 'orange.png',
    description: `Notre arène e-sport est à la pointe de la technologie, et nous le devons en grande partie à Orange Esport Ready...`,
  },
  {
    name: 'CORTEX MACHINA',
    image: 'cortex-machina.png',
    description: `Pensez, jouez, dominez. Avec le casque Vortex 2.0 de Cortex Machina, votre cerveau devient la manette ultime...`,
  },
  {
    name: 'Monster Energy',
    image: 'monster.png',
    description: `Monster Energy est une marque de boissons énergétiques mondialement reconnue, célèbre pour ses produits aux saveurs audacieuses...`,
  },
  {
    name: "Ville d'Évreux",
    image: 'evreux.png',
    description: `La mairie d'Évreux apporte un soutien précieux à notre projet d'arène esport, reconnaissant l'importance croissante des sports électroniques...`,
  },
  {
    name: "Département de l'Eure",
    image: 'eure.png',
    description: `Le département de l'Eure soutient activement notre projet d'arena esport, témoignant de son engagement envers le développement local...`,
  },
  {
    name: 'Région Normandie',
    image: 'normandie.png',
    description: `La région Normandie soutient avec enthousiasme notre projet d'arène esport, soulignant son engagement en faveur des activités numériques...`,
  },
  {
    name: 'France Esports',
    image: 'france-esports.png',
    description: `Nous sommes fiers de compter France Esports parmi nos précieux partenaires. En tant qu'adhérents à leur collège, nous progressons dans l'univers de l'esport...`,
  },
  {
    name: 'France Esports Antenne Normandie',
    image: 'france-esports-normandie.png',
    description: `L'antenne France Esports Normandie soutient les équipes et les événements locaux, renforçant la communauté esportive dans la région...`,
  },
  {
    name: 'LMN8 Boutique',
    image: 'lmn8.png',
    description: `LMN8, notre partenaire textile, incarne l'alliance parfaite entre style, confort et performance pour les joueurs d'esport...`,
  },
  {
    name: 'EVA Évreux',
    image: 'eva.png',
    description: `Nous sommes ravis d'annoncer notre partenariat avec EVA Évreux pour offrir des expériences de jeu immersives et de haute qualité...`,
  },
  {
    name: 'Rocket Baguette',
    image: 'rocket-baguette.png',
    description: `Nous sommes fiers d'annoncer notre partenariat avec Rocket Baguette, une référence dans la communauté Rocket League...`,
  },
];

const Sponsor = () => {
  return (
    <div className="sponsor-container">
      <h1 className="sponsor-title">Nos Sponsors</h1>
      <div className="sponsor-list">
        {sponsors.map((sponsor, index) => (
          <div className="sponsor-card" key={index}>
            <img
              src={`/images/${sponsor.image}`}
              alt={sponsor.name}
              className="sponsor-image"
            />
            <div className="sponsor-description">{sponsor.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sponsor;