import React from 'react';
import './SeminaireScolaire.css';

export default function SeminaireScolaire() {
  return (
    <div className="seminaire-wrapper">
      <header className="hero-section">
        <h1>Séminaire de sensibilisation scolaire</h1>
        <p>Réseaux Sociaux • Jeux Vidéo • Métiers du Numérique</p>
      </header>

      <section className="content-section">
        <p>
          À l'ère du numérique, les réseaux sociaux et les jeux vidéo occupent une place centrale dans la vie des jeunes.  
          Ces univers passionnants soulèvent pourtant des enjeux essentiels : usage sain, sécurité, et orientation professionnelle.
        </p>
        <p>
          Nous proposons des **séminaires adaptés** — de l’école primaire à l’université — pour accompagner les élèves dans une compréhension responsable et éclairée de ces thématiques.
        </p>
      </section>

      <section className="themes">
        <div className="theme-card">
          <h2>Réseaux Sociaux & Leurs Opportunités</h2>
          <ul>
            <li>Comprendre leur impact dans la vie quotidienne</li>
            <li>Adopter un usage sécurisé et responsable</li>
            <li>Découvrir : community manager, data analyst, marketing digital, etc.</li>
          </ul>
        </div>
        <div className="theme-card">
          <h2>Jeux Vidéo, Esport & Métiers du Gaming</h2>
          <ul>
            <li>Explorer l’influence des jeux vidéo sur le développement</li>
            <li>Découvrir l’univers compétitif et ses codes</li>
            <li>Rencontrer : développeur, game designer, coach, caster, etc.</li>
          </ul>
        </div>
      </section>

      <section className="adaptation">
        <h2>Un accompagnement adapté à chaque niveau</h2>
        <p>
          À travers animations, mises en situation et témoignages, les élèves vivent des échanges interactifs clés pour naviguer en confiance dans le monde numérique.
        </p>
      </section>

      <section className="benefits">
        <h2>Pourquoi Participer ?</h2>
        <ul>
          <li>🔹 Sensibilisation au numérique responsable</li>
          <li>🔹 Prévention des usages et cyber-risques</li>
          <li>🔹 Découverte des filières digitales & gaming</li>
          <li>🔹 Équilibre passion & professionnalisation</li>
        </ul>
      </section>

      <footer className="image-footer">
        <img src="/images/seminaire.jpg" alt="Séminaire" className="hero-image" />
      </footer>
    </div>
  );
}