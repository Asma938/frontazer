import React, { useState } from 'react';

function RegisterForm() {
  console.log("🧪 Ce RegisterForm est bien chargé !");
  const [formData, setFormData] = useState({
    pseudo: '',
    email: '',
    password: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      console.log("📤 Données envoyées au backend:", formData);
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(`✅ ${data.message} Bienvenue ${data.pseudo} !`);
      } else {
        setMessage(data.error || '❌ Erreur lors de l’inscription.');
      }
    } catch (err) {
      console.error("Erreur fetch:", err);
      setMessage('❌ Erreur de connexion au serveur.');
    }
  };

  return (
    <div className="register-container">
      <h2>Créer un compte</h2>
      <form onSubmit={handleSubmit} className="register-form">
        <input
          type="text"
          name="pseudo"
          placeholder="Nom d'utilisateur"
          value={formData.pseudo}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Mot de passe"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <button type="submit">S'inscrire</button>
        {message && <p className="register-message">{message}</p>}
      </form>
    </div>
  );
}

export default RegisterForm;