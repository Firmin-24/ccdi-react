import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import CertificateIntro from './CertificateIntro';
import EventPicker from './EventPicker';
import { certificateEvents as fallbackEvents } from '../../data/certificates';

const STEPS = [
  ['01', 'Choisissez votre événement', 'Chaque certificat est rattaché à un événement précis.'],
  ['02', 'Retrouvez votre nom', 'Recherchez le nom utilisé lors de votre inscription.'],
  ['03', 'Consultez votre certificat', 'Votre QR personnel permet de retrouver ce même certificat.'],
];

export default function SearchStep({ query, onChange, onSubmit, certificateEvents = fallbackEvents }) {
  const [picking, setPicking] = useState(false);
  const eventName = query.eventId ? certificateEvents[query.eventId].name : 'Tous les événements';
  const demoEvent = certificateEvents['table-ronde'];

  return (
    <>
      <CertificateIntro title="Retrouvez votre certificat." text="Vous avez participé à un événement du CCDI ? Recherchez votre nom ou suivez votre lien QR personnel." />
      <div className="box">
        <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
          <h2 style={{ fontSize: 24, fontWeight: 600 }}>Rechercher par nom</h2>
          <p className="mut">Sélectionnez l’événement, puis saisissez votre nom complet.</p>
          <label>Événement</label>
          <button type="button" className="fld" onClick={() => setPicking(true)}><span>{eventName}</span><span>⌄</span></button>
          <label htmlFor="category">Category of certificate</label>
          <select id="category" className="t" value={query.category} onChange={(e) => onChange({ ...query, category: e.target.value, demo: false })}>
            <option value="">All certificate categories</option>
            <option value="recognition">Certificat de Reconnaissance</option>
            <option value="scientific">Certificat de Contribution Scientifique</option>
          </select>
          <label htmlFor="name">Nom complet du participant</label>
          <input id="name" className="t" placeholder="Ex. FLAVIEN MONDELE MOSUMBE" required value={query.name} onChange={(e) => onChange({ ...query, name: e.target.value, demo: false })} />
          <p className="mut" style={{ fontSize: 12, margin: '6px 0 20px' }}>{query.demo ? 'Nom d’exemple pour tester le parcours.' : 'Utilisez le nom indiqué lors de votre inscription.'}</p>
          <button className="btn f" style={{ width: '100%' }}>Rechercher mon certificat →</button>
        </form>
        <div className="qr">
          <h2 style={{ fontSize: 22, fontWeight: 600 }}>Vous avez un QR code ?</h2>
          <p className="mut" style={{ fontSize: 12 }}>QR personnel : accès direct au certificat.<br />QR événement : recherche dans cet événement.</p>
          <QRCodeSVG value={`CCDI-EVENT-${demoEvent.code}`} size={150} />
          <p className="mut" style={{ fontSize: 11 }}>QR de l’événement · démo</p>
          <b style={{ fontSize: 14 }}>{demoEvent.name}</b>
          <p style={{ margin: '12px 0 0' }}>
            <button className="lnk" style={{ fontSize: 12 }} onClick={() => onChange({ eventId: demoEvent.id, category: 'recognition', name: 'FLAVIEN MONDELE MOSUMBE', demo: true })}>Ouvrir la recherche de cet événement →</button>
          </p>
        </div>
      </div>
      <div className="steps">{STEPS.map(([n, t, p]) => <div key={n}><b>{n}</b><h3>{t}</h3><p>{p}</p></div>)}</div>
      <p className="mut" style={{ fontSize: 12, marginBottom: 60 }}>Votre nom est introuvable ? Vérifiez son orthographe ou contactez l’équipe CCDI.</p>
      <EventPicker open={picking} onClose={() => setPicking(false)} certificateEvents={certificateEvents} onPick={(eventId) => { onChange({ ...query, eventId, demo: false }); setPicking(false); }} />
    </>
  );
}
