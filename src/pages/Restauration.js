import React from 'react';
import './Restauration.css';

const Restauration = () => {
  return (
    <div className="restauration-wrapper">
      <div className="restauration-container">
        <h1>🍽️ Nos Menus</h1>

        <section>
          <h2>PLANETE MARS - PIZZÉRIA</h2>
          <p>
            Notre précieux partenaire restaurateur incarne l'alliance parfaite entre simplicité et excellence culinaire.
            [...] Des pizzas croustillantes aux burgers pizza audacieux, des poke bowls frais aux délicieuses crêpes sucrées,
            chaque bouchée est une promesse de satisfaction et de découverte.
          </p>
        </section>

        <section>
          <h3>🍕 Pizza</h3>
          <p>La pizza faite main avec des produits locaux devient une œuvre d’art culinaire.</p>
        </section>

        <section>
          <h3>🍔 Le Burger Pizza</h3>
          <p>Une fusion gourmande entre pizza et burger pour une expérience unique.</p>
        </section>

        <section>
          <h3>🥗 Poké Bowl</h3>
          <p>Un plat sain, coloré et équilibré aux saveurs d’Hawaï.</p>
        </section>

        <section>
          <h3>🥞 Crêpe Sucrée</h3>
          <p>Fines, légères et dorées, les crêpes de Pépé Charlot ravissent tous les gourmands.</p>
        </section>

        <section>
          <h3>🧀 Planche Charcuterie & Fromage</h3>
          <p>Un apéritif convivial autour de produits authentiques et généreux.</p>
        </section>

        <section className="menu-section">
          <h2>📋 Carte</h2>

          <div className="menu-category">
            <h4>🍕 Pizzas</h4>
            <ul>
              <li><strong>3 Fromages</strong> – 11,90€</li>
              <li><strong>Beffroi</strong> – 13,90€</li>
              <li><strong>Chèvre Miel</strong> – 13,90€</li>
              <li><strong>Raclette</strong> – 14,90€</li>
              <li><strong>Reine</strong> – 12,50€</li>
              <li><strong>Gringo</strong> – 13,50€</li>
            </ul>
          </div>

          <div className="menu-category">
            <h4>🥗 PokéBowls</h4>
            <ul>
              <li>PokéBall – 10,90€</li>
              <li>SuperBall – 12,90€</li>
              <li>MasterBall – 14,90€</li>
            </ul>
          </div>

          <div className="menu-category">
            <h4>🍔 Burgers</h4>
            <ul>
              <li>Bowser – 11,90€</li>
              <li>Reyna – 13,90€</li>
              <li>Link – 14,90€</li>
            </ul>
          </div>

          <div className="menu-category">
            <h4>🫓 À partager</h4>
            <ul>
              <li>Pain Pesto – 4,90€</li>
              <li>Pain Seguin – 6,50€</li>
              <li>Planche du Beffroi – 12,50€</li>
              <li>Pain Tex Avery – 6,50€</li>
              <li>Winter is Coming – 6,90€</li>
            </ul>
          </div>

          <div className="menu-category">
            <h4>🍰 Desserts</h4>
            <ul>
              <li>Tiramisu de Mars – 5,50€</li>
              <li>Crêpes sucrées : Nutella, Miel, Banane, etc. – 3,90€ à 7,90€</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Restauration;