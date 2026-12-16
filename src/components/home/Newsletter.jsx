import { useState } from 'react';
import SectionTitle from '../ui/SectionTitle';

export default function Newsletter() {
  const [done, setDone] = useState(false);
  // TODO: send `email` to your newsletter provider (Mailchimp, Brevo, your API…).
  const submit = (e) => { e.preventDefault(); setDone(true); };

  return (
    <div className="w sec">
      <SectionTitle>Restez informés</SectionTitle>
      <p className="sub">Inscrivez-vous pour recevoir nos publications juridiques, nos rapports de recherche et les dates de nos prochaines conférences.</p>
      <form className="nl" onSubmit={submit}>
        {done ? <span className="nl-done">Merci, vous êtes inscrit·e !</span> : (
          <>
            <input type="email" required placeholder="✉ Email Address" aria-label="Adresse e-mail" />
            <button>S’abonner</button>
          </>
        )}
      </form>
    </div>
  );
}
