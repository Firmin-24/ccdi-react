import { Link } from 'react-router-dom';
import { handleJoin } from '../../utils/membership';

const stroke = { viewBox: '0 0 24 24' };

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="w">
        <div>
          <b style={{ font: "700 22px 'Bricolage Grotesque'" }}>CCDI</b><br />
          <small>La connaissance du Droit au service de la société</small>
        </div>
        <div>
          <b>Features</b>
          <Link to="/a-propos">À propos du CCDI</Link>
          <Link to="/">Events (Masterclass &amp; Mixes)</Link>
          <Link to="/galerie">Media (Podcast &amp; Blogs)</Link>
          <a href="#" onClick={handleJoin}>Devenir Membre Actif / Adhérent</a>
        </div>
      </div>
      <div className="w" style={{ marginTop: 36, alignItems: 'center' }}>
        <small>All Rights Reserved. Firiuzk Labs 2026</small>
        <div className="soc">
          <span><svg {...stroke}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /></svg></span>
          <span><svg {...stroke}><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg></span>
          <span><svg {...stroke}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg></span>
        </div>
      </div>
    </footer>
  );
}
