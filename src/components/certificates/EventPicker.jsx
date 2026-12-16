import { certificateEvents as fallbackEvents } from '../../data/certificates';

// "Choisir un événement" modal.
export default function EventPicker({ open, onPick, onClose, certificateEvents = fallbackEvents }) {
  if (!open) return null;
  return (
    <div className="md" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-label="Choisir un événement">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
          <h2 style={{ fontSize: 30, fontWeight: 600 }}>Choisir un événement</h2>
          <button className="lnk" style={{ color: 'var(--ink)' }} onClick={onClose}>Fermer</button>
        </div>
        <p className="mut" style={{ fontSize: 16 }}>Retrouvez les certificats par événement.</p>
        <button className="o" onClick={() => onPick('')}><b>Tous les événements</b><span>Rechercher parmi l’ensemble des événements</span></button>
        {Object.values(certificateEvents).map((ev) => (
          <button className="o" key={ev.id} onClick={() => onPick(ev.id)}><b>{ev.name}</b><span>{ev.date} · {ev.venue}</span></button>
        ))}
        <p className="mut" style={{ fontSize: 12, margin: '18px 0 0' }}>Événement repris de la page d’accueil · certificat de démonstration</p>
      </div>
    </div>
  );
}
