// Centered section heading with the hand-drawn green underline on `underlined`.
export default function SectionTitle({ children, underlined, after }) {
  return (
    <h2 className="title">
      {children}
      {underlined && <span className="u">{underlined}</span>}
      {after}
    </h2>
  );
}
