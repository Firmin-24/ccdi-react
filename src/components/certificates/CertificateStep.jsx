import { QRCodeSVG } from 'qrcode.react';
import logo from '../../assets/images/logo.png';
import flavienSignature from '../../assets/images/signatures/flavien.png';
import kereneSignature from '../../assets/images/signatures/kerene.png';
import CertificateIntro from './CertificateIntro';
import { certificateEvents as fallbackEvents } from '../../data/certificates';

export default function CertificateStep({ participant: p, onBackToResults, onNewSearch, certificateEvents = fallbackEvents }) {
  const ev = certificateEvents[p.eventId] || fallbackEvents['table-ronde'];
  const qrValue = `${window.location.origin}${window.location.pathname}#/certificats?reference=${encodeURIComponent(p.reference)}`;
  const scientific = p.category === 'scientific';
  const usesCongoWording = ['CCDI-TR-2026-R-001', 'CCDI-TR-2026-S-001', 'CCDI-TR-2026-S-005'].includes(p.reference);
  const title = scientific ? 'CERTIFICAT DE CONTRIBUTION SCIENTIFIQUE' : 'CERTIFICAT DE RECONNAISSANCE';
  const body = scientific
    ? `En reconnaissance de son expertise et de sa contribution intellectuelle en qualité de représentant(e) du domaine de ${p.domain || '[DOMAINE]'} lors de la Table ronde de l’élite congolaise, tenue le 17 décembre 2026 à Cyprus International University.`
    : 'En reconnaissance de son engagement, de son dévouement et de sa contribution remarquable au sein du comité d’organisation de la Table ronde de l’élite congolaise.';
  const secondParagraph = scientific
    ? `Le CCDI-CIU salue son apport scientifique, son engagement et sa participation à la réflexion interdisciplinaire sur les enjeux et les perspectives d’avenir ${usesCongoWording ? 'du Congo' : 'de la République du Congo'}.`
    : `Le présent certificat témoigne de la reconnaissance du CCDI-CIU pour son implication dans la réalisation de cette initiative scientifique et interdisciplinaire, consacrée à la réflexion sur l’avenir ${usesCongoWording ? 'du Congo' : 'démocratique du Congo'}.`;

  return (
    <>
      <CertificateIntro title="Votre participation, reconnue." text="Un certificat personnel, associé à un événement et vérifiable par QR code." />
      <div className="cw">
        <div className="cert">
          <div className="certificate-paper">
            <img className="certificate-logo" src={logo} alt="" />
            <div className="certificate-org">CERCLE CONGOLAIS DE DROIT INTERNATIONAL - CIU</div>
            <div className="certificate-small">CCDI-CIU</div>
            <div className="certificate-rule" />
            <h2>{title}</h2>
            <div className="certificate-recipient">
              <span>DÉCERNÉ À</span>
              <div className="nm">{p.name}</div>
            </div>
            {scientific && p.domain && <div className="certificate-domain">DOMAINE : {p.domain.toUpperCase()}</div>}
            <div className="certificate-body">
              <p>{body}</p>
              <p>{secondParagraph}</p>
            </div>
            <div className="certificate-quote">{scientific ? '« Le savoir prend toute sa valeur lorsqu’il se met au service du destin collectif. »' : '« Les grandes réalisations portent toujours l’empreinte de ceux qui s’y consacrent. »'}</div>
            <div className="certificate-location">Fait à Lefkoşa, le 17 décembre 2026</div>
            <div className="certificate-signatures">
              <div className="certificate-signature">
                <b>FLAVIEN MONDELE MOSUMBE</b>
                <span>LE COORDONNATEUR GÉNÉRAL</span>
                <div className="signature-line" />
                <img src={flavienSignature} alt="Signature du coordonnateur général" />
              </div>
              <div className="certificate-qr">
                <QRCodeSVG value={qrValue} size={72} />
              </div>
              <div className="certificate-signature">
                <b>KERENE MUSAU RUBUZ</b>
                <span>LA SECRÉTAIRE ADMINISTRATIVE</span>
                <div className="signature-line" />
                <img src={kereneSignature} alt="Signature de la secrétaire administrative" />
              </div>
            </div>
          </div>
        </div>
        <div className="side">
          <h2 style={{ fontSize: 22, fontWeight: 600 }}>Votre QR personnel</h2>
          <p className="mut" style={{ fontSize: 13 }}>Un lien unique pour cette personne et cet événement.</p>
          <QRCodeSVG value={qrValue} size={170} />
          <p className="mut" style={{ textAlign: 'center', fontSize: 12 }}>Scannez pour retrouver cette fiche.</p>
          <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '18px 0' }} />
          <b style={{ fontSize: 17 }}>{p.name}</b><br />
          <span className="mut" style={{ fontSize: 13 }}>{ev.name}</span><br />
          <span style={{ color: 'var(--grn)', fontSize: 12 }}>{p.reference}</span>
          <p className="mut" style={{ fontSize: 10, marginTop: 18 }}>QR de démonstration · aucune vérification officielle.</p>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', margin: '26px 0 70px' }}>
        <button className="lnk" onClick={onBackToResults}>← Retour aux résultats</button>
        <button className="lnk" onClick={onNewSearch}>Rechercher un autre certificat →</button>
      </div>
    </>
  );
}
