import { Link } from 'react-router-dom';

// Simplified footer used only on the Certificates page (as in the design).
export default function CertificateFooter() {
  return (
    <footer className="site-footer">
      <div className="w">
        <div>
          <b style={{ font: "700 22px 'Bricolage Grotesque'" }}>CCDI</b><br />
          <span style={{ fontSize: 14 }}>La connaissance du Droit au service de la société.</span><br /><br />
          <small>Cercle Congolais de Droit International à CIU</small>
        </div>
        <Link to="/" className="back-home">Retour à l’accueil →</Link>
      </div>
    </footer>
  );
}
