import React from 'react';
import { FaInstagram, FaXTwitter, FaTiktok, FaYoutube, FaFacebook, FaLinkedin } from 'react-icons/fa6';

const iconStyle = {
  color: '#f4f3f3ff',
  fontSize: '1.8rem',
  margin: '0 10px',
  transition: 'transform 0.2s',
};

const Footer = () => {
  return (
    <footer style={{ background: '#111', color: '#fff', padding: '1rem', textAlign: 'center' }}>
      <div style={{ marginBottom: '0.5rem' }}>
        <a href="https://x.com/TSKOfficiel" target="_blank" rel="noreferrer"><FaXTwitter style={iconStyle} /></a>
        <a href="https://www.instagram.com/teamtskofficiel/" target="_blank" rel="noreferrer"><FaInstagram style={iconStyle} /></a>
        <a href="https://www.tiktok.com/@teamtsk_off" target="_blank" rel="noreferrer"><FaTiktok style={iconStyle} /></a>
        <a href="https://www.youtube.com/channel/UCUiM36t5oXaQXqX7JQY5M8A" target="_blank" rel="noreferrer"><FaYoutube style={iconStyle} /></a>
        <a href="https://www.facebook.com/people/Team-TSK-Officiel/61563318430734" target="_blank" rel="noreferrer"><FaFacebook style={iconStyle} /></a>
        <a href="https://www.linkedin.com/in/cedric-eluecque-90b079147/" target="_blank" rel="noreferrer"><FaLinkedin style={iconStyle} /></a>
      </div>
      <div>Email : contact@tsk-arena.com | Téléphone : 06 45 23 12 78</div>
    </footer>
  );
};

export default Footer;