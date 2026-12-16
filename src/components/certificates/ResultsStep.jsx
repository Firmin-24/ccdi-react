import CertificateIntro from './CertificateIntro';
import { certificateEvents as fallbackEvents } from '../../data/certificates';
import { initials } from '../../utils/text';

export default function ResultsStep({ query, results, onOpen, onBack, certificateEvents = fallbackEvents }) {
  const n = results.length;
  const eventName = query.eventId ? certificateEvents[query.eventId].name : 'Tous les événements';
  return (
    <>
      <CertificateIntro title="Retrouvez votre certificat." text="Vous avez participé à un événement du CCDI ? Recherchez votre nom ou suivez votre lien QR personnel." />
      <div className="box" style={{ display: 'block' }}>
        <h2 style={{ fontSize: 24, fontWeight: 600, marginBottom: 18 }}>Votre recherche</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="fld" style={{ cursor: 'default' }}><span>{eventName}</span><span>⌄</span></div>
          <div className="fld" style={{ cursor: 'default' }}>{query.name}</div>
        </div>
        <h3 style={{ margin: '26px 0 6px', fontSize: 19, fontWeight: 600 }}>{n} certificat{n > 1 ? 's' : ''} trouvé{n > 1 ? 's' : ''}</h3>
        <p className="mut" style={{ fontSize: 12, margin: '0 0 18px' }}>Résultat pour « {query.name} » {query.eventId ? 'dans cet événement' : 'dans tous les événements'}.</p>
        {n === 0 && <p className="mut">Aucun certificat trouvé. Vérifiez l’orthographe de votre nom.</p>}
        {results.map((p) => {
          const ev = certificateEvents[p.eventId];
          return (
            <div className="res" key={p.reference}>
              <span className="av">{initials(p.name)}</span>
              <div className="i">
                <b style={{ font: "500 22px 'Bricolage Grotesque'" }}>{p.name}</b><br />{ev.name}<br />
                <span className="mut" style={{ fontSize: 12 }}>{ev.date} · {ev.venue}</span>
              </div>
              <button className="btn f" style={{ padding: '12px 24px', fontSize: 14 }} onClick={() => onOpen(p)}>Voir mon certificat →</button>
            </div>
          );
        })}
      </div>
      <p style={{ margin: '26px 0' }}><button className="lnk" onClick={onBack}>← Modifier ma recherche</button></p>
      <h3 style={{ fontSize: 19, fontWeight: 600 }}>Un certificat est toujours lié à une personne et à un événement.</h3>
      <p className="mut" style={{ marginBottom: 60 }}>Vérifiez votre nom et l’événement avant de consulter votre certificat. Le QR personnel ouvre directement cette fiche.</p>
    </>
  );
}
