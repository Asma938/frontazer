import React, { useEffect, useState } from 'react';
import './EquipeTSK.css';

const EquipeTSK = () => {
  const [equipes, setEquipes] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/teams') // récupère toutes les équipes
      .then(res => res.json())
      .then(data => {
        const formatted = data.map(team => ({
          ...team,
          joueurs: team.Players
            ?.map(j => j.pseudo)
            .sort((a, b) => a.localeCompare(b))
            .join(', '),
          image: '/images/default.webp', // change si tu veux des images spécifiques
          description: '...' // mets une vraie description si dispo
        }));
        setEquipes(formatted);
      });
  }, []);

  return (
    <div className="equipe-container">
      <h1 className="equipe-title">Nos Rosters</h1>
      {equipes.map((equipe, index) => (
        <div key={index} className="equipe-block">
          <img src={equipe.image} alt={equipe.name} className="equipe-image" />
          <div className="equipe-description">
            <h2>{equipe.name}</h2>
            {equipe.joueurs && (
              <p><strong>Joueurs :</strong> {equipe.joueurs}</p>
            )}
            <p>{equipe.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EquipeTSK;