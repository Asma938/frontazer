import './APropos.css';

export default function APropos() {
  return (
    <div className="apropos-container">
      <h1 className="apropos-title">À propos de notre Association</h1>

      <div className="apropos-content">
        <div className="apropos-image-block">
          <img src="/images/apropos.webp" alt="Présentation TSK" className="apropos-image" />
        </div>

        <div className="apropos-text-block">
          <p className="apropos-quote">
            Laissez-vous transporter par la ❝Team TSK E-Sport...❞
          </p>

          <p>
            La Team TSK est fière de vous présenter son nouveau serveur : le serveur communautaire de la Team E-Sport TSK.
          </p>

          <p>
            ──・Un coin convivial, de rencontre et de partage, créé avec soin et dans l'intention d'offrir à ses membres une expérience de rêve parmi nous, avec une touche de finesse et de sympathie !
          </p>

          <p className="apropos-separator">
            ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬ ₊˚✦ ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬
          </p>

          <ul className="apropos-list">
            <li>⁀➷ Un serveur propre et original</li>
            <li>⁀➷ Une ambiance bienveillante et chaleureuse</li>
            <li>⁀➷ Un staff à l'écoute et clairvoyant</li>
            <li>⁀➷ De nombreux salons pour échanger sur vos passions</li>
            <li>⁀➷ De nombreux événements réguliers pour régaler la communauté</li>
            <li>⁀➷ Une section PRO...</li>
          </ul>

          <p>...vous attend !</p>
        </div>
      </div>

      <div className="apropos-video">
        <iframe
          width="560"
          height="315"
          src="https://www.youtube.com/embed/yXHqc0hD5AY"
          title="Présentation TSK Arena"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        
      </div>
     <div className="apropos-tournament">
  <div className="tournament-left">
    <h2 className="tournament-title">Découvrez nos tournois</h2>
    <p className="tournament-description">
      Nous avons créé une section spéciale Tournois que nous avons appelée la TSK LEAGUE.
    </p>
    <a
      className="discord-button"
      href="https://discord.com/invite/5QCD7WBurD"
      target="_blank"
      rel="noopener noreferrer"
    >
      Rejoignez notre Discord Tournois
    </a>
  </div>

  <div className="tournament-right">
    <img src="/images/tournoi.webp" alt="Tournois TSK" className="tournament-image" />
  </div>
</div>
    </div>
  );
}