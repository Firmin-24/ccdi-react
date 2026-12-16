export default function CertificateIntro({ title, text }) {
  return (
    <>
      <h1 className="big" style={{ marginTop: 6 }}>{title}</h1>
      <p className="lead" style={{ maxWidth: 'none' }}>{text}</p>
      <p className="eyebrow" style={{ margin: '12px 0 22px', fontSize: 10 }}>Parcours de démonstration · participant fictif</p>
    </>
  );
}
