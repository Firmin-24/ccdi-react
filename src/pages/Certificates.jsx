import { useEffect, useState } from 'react';
import SearchStep from '../components/certificates/SearchStep';
import ResultsStep from '../components/certificates/ResultsStep';
import CertificateStep from '../components/certificates/CertificateStep';
import { certificateEvents as fallbackEvents, participants as fallbackParticipants } from '../data/certificates';
import { normalize } from '../utils/text';

// Three-step flow: search -> results -> certificate
export default function Certificates() {
  const [step, setStep] = useState('search');
  const [query, setQuery] = useState({ eventId: '', category: '', name: '', demo: false });
  const [selected, setSelected] = useState(null);
  const [certificateEvents, setCertificateEvents] = useState(fallbackEvents);
  const [participants, setParticipants] = useState(fallbackParticipants);

  useEffect(() => {
    fetch('/api/content').then((r) => r.ok ? r.json() : null).then((data) => {
      if (data) {
        setCertificateEvents(data.certificateEvents || fallbackEvents);
        setParticipants(data.participants || fallbackParticipants);
      }
    }).catch(() => {});
  }, []);

  const results = participants.filter((p) =>
    (!query.eventId || p.eventId === query.eventId)
    && (!query.category || p.category === query.category)
    && normalize(p.name).includes(normalize(query.name)));
  const reset = () => { setQuery({ eventId: '', category: '', name: '', demo: false }); setSelected(null); setStep('search'); };

  return (
    <div className="page w">
      <div className="eyebrow" style={{ marginTop: 24 }}>Accueil / Certificats</div>
      {step === 'search' && <SearchStep query={query} onChange={setQuery} onSubmit={() => setStep('results')} certificateEvents={certificateEvents} />}
      {step === 'results' && <ResultsStep query={query} results={results} certificateEvents={certificateEvents} onBack={() => setStep('search')} onOpen={(p) => { setSelected(p); setStep('certificate'); }} />}
      {step === 'certificate' && <CertificateStep participant={selected} onBackToResults={() => setStep('results')} onNewSearch={reset} certificateEvents={certificateEvents} />}
    </div>
  );
}
