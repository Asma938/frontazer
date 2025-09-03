import React, { useRef } from 'react';
import './Tarif.css';

const options = [
  { title: 'ABONNEMENTS', img: 'abonnement.jpg' },
  { title: 'SIMULATEURS', img: 'simulateur.jpg' },
  { title: 'A LA CARTE', img: 'carte.jpg' },
  { title: 'ENTRÉE SPECTATEUR', img: 'spectateur.jpg' },
  { title: 'SLOT TOURNOIS', img: 'tournoi.jpg' },
  { title: 'COACHING', img: 'coaching.jpg' },
];

const plans = [
  {
    title: 'PNJ',
    price: '40,00',
    description: 'Idéal pour les nouveaux arrivants.',
    color: '#00ff00',
    features: ['Accès PC / Consoles', '10H / Mois', 'Simulateur Simracing 1h / Mois'],
  },
  {
    title: 'GRIND',
    price: '50,00',
    description: 'Idéal pour les amateurs.',
    color: '#0055ff',
    features: ['Accès PC / Consoles', '20H / Mois', 'Simulateur Simracing 1h / Mois', 'Simulateur moto GP 1h / Mois'],
  },
  {
    title: 'GG',
    price: '60,00',
    description: 'Idéal pour les passionnés.',
    color: '#ff0000',
    features: ['Accès PC / Consoles', '30H / Mois', 'Simulateur Simracing 2H / Mois', 'Simulateur moto GP 2H / Mois'],
  },
  {
    title: 'GEEK',
    price: '70,00',
    description: 'Idéal pour la compétitions.',
    color: '#a020f0',
    features: ['Accès PC / Consoles', '40H / Mois', 'Simulateur Simracing 3H / Mois', 'Simulateur moto GP 3H / Mois', '1 Pass Spectateur'],
  },
  {
    title: 'SÉNIOR',
    price: '90,00',
    description: 'Idéal pour les jeunes retraités.',
    color: '#ffff00',
    features: ['Remise en forme ludique', '10H / mois', 'Accès salon bien être 1H / Mois'],
  },
  {
    title: 'SÉNIOR +',
    price: '160,00',
    description: 'Idéal pour en avoir plus.',
    color: '#00ffff',
    features: ['Remise en forme ludique 10H / Mois', 'Accès salon bien être 2H / Mois', 'Siège massant 1H / Mois'],
  },
  {
    title: 'HANDI E-SPORT',
    price: '80,00',
    description: 'Idéal pour s\'évader.',
    color: '#ff8000',
    features: ['Accès salle casque neuronale', '10H / Mois', 'Accès salon bien être 1H / Mois'],
  },
  {
    title: 'BIEN ÊTRE',
    price: '35,00',
    description: 'Idéal pour rester en forme.',
    color: '#ff00ff',
    features: ['Accès salle de sport illimité', 'Siège massant 1H + 15€ / Mois', 'Accès salon bien être + 40€ / séance'],
  },
];

const simulateurs = [
  {
    title: 'SIMULATEUR MOTO',
    subtitle: 'OFFICIAL MOTO GP',
    img: 'simu-moto.jpg',
  },
  {
    title: 'SIMULATEUR ALPINE',
    subtitle: 'OFFICIAL ALPINE',
    img: 'simu-alpine.jpg',
  },
  {
    title: 'SIMU TRAK RACER',
    subtitle: 'OFFICIAL RALYE',
    img: 'simu-trak.jpg',
  },
  {
    title: 'SIMULATEUR AVION',
    subtitle: 'OFFICIAL AIRBUS',
    img: 'simu-avion.jpg',
  },
];

const Tarif = () => {
  const abonnementRef = useRef(null);
  const simulateurRef = useRef(null);

  const handleCardClick = (title) => {
    if (title === 'ABONNEMENTS' && abonnementRef.current) {
      abonnementRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    if (title === 'SIMULATEURS' && simulateurRef.current) {
      simulateurRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="tarif-page">
      <div className="tarif-banner">
        <h1>À CHAQUE BESOIN, SON TARIF!</h1>
      </div>

      <div className="tarif-subtitle">
        <em>"<span>Faites votre choix.</span>"</em>
      </div>

      <div className="tarif-grid">
        {options.map((opt, idx) => (
          <div
            className="tarif-card"
            key={idx}
            onClick={() => handleCardClick(opt.title)}
          >
            <img src={`/assets/${opt.img}`} alt={opt.title} />
            <div className="tarif-title">{opt.title}</div>
          </div>
        ))}
      </div>

      {/* SECTION ABONNEMENTS */}
      <section ref={abonnementRef} className="abonnement-section">
        <div className="abonnement-header">
          <h2>ABONNEMENTS</h2>
          <p>
            Rejoignez notre salle eSport et décuplez votre expérience de jeu avec un
            <span> Abonnement mensuel !</span><br />
            Profitez de matériel de pointe, d'une connexion Internet ultra-rapide et
            d'un environnement optimisé pour la performance.<br />
            Rencontrez d'autres passionnés, participez à des tournois excitants, et
            bénéficiez de coaching professionnel.<br />
            Intégrez une communauté dynamique et profitez de ressources exclusives.<br />
            <strong>Ne manquez pas cette opportunité de transformer votre passion en véritable succès.</strong>
          </p>
        </div>

        <div className="abonnement-grid">
          {plans.map((plan, i) => (
            <div className="abonnement-card" key={i} style={{ borderColor: plan.color }}>
              <h3 style={{ color: plan.color }}>{plan.title}</h3>
              <div className="price">{plan.price} <span>€/mois</span></div>
              <div className="desc">{plan.description}</div>
              <button className="btn-souscrire">Souscrire maintenant</button>
              <ul className="features">
                {plan.features.map((f, j) => (
                  <li key={j}>✔ {f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION SIMULATEURS */}
      <section ref={simulateurRef} className="simulateur-section">
        <div className="simulateur-header">
          <h2>"Accéder à des simulateurs haut de gamme"</h2>
        </div>

        <div className="simulateur-grid">
          {simulateurs.map((sim, idx) => (
            <div className="simulateur-card" key={idx}>
              <img src={`/assets/${sim.img}`} alt={sim.title} />
              <h3>{sim.title}</h3>
              <p>{sim.subtitle}</p>
              <button>Découvrir</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Tarif;