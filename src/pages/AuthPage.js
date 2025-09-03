import React, { useState } from 'react';
import './AuthPage.css';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ pseudo: '', email: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isLogin
      ? 'http://localhost:5000/api/auth/login'
      : 'http://localhost:5000/api/auth/register';

    const payload = isLogin
      ? { email: formData.email, password: formData.password }
      : { email: formData.email, password: formData.password, pseudo: formData.pseudo };

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Erreur');

      setMessage(isLogin ? 'Connexion réussie !' : `Inscription réussie ! Bienvenue ${data.pseudo}`);
      console.log(data);
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-toggle">
          <button className={isLogin ? 'active' : ''} onClick={() => setIsLogin(true)}>Connexion</button>
          <button className={!isLogin ? 'active' : ''} onClick={() => setIsLogin(false)}>Inscription</button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>{isLogin ? 'Connexion' : 'Inscription'}</h2>

          {!isLogin && (
            <input
              type="text"
              name="pseudo"
              placeholder="Nom d'utilisateur"
              value={formData.pseudo}
              onChange={handleChange}
              required
            />
          )}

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

          <button type="submit">{isLogin ? 'Se connecter' : 'S’inscrire'}</button>
          {message && <p className="auth-message">{message}</p>}
        </form>
      </div>
    </div>
  );
};

export default AuthPage;


