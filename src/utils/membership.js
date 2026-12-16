// Every "Devenir membre" button calls this.
// TODO: replace the alert with a link to your real membership form (Google Form, Typeform…).
export const handleJoin = (e) => {
  e?.preventDefault();
  alert('Merci de votre intérêt ! Le formulaire d’adhésion sera bientôt disponible.');
};
