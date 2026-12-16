import { domains } from '../../data/domains';

export default function DomainGrid({ align }) {
  return (
    <div className="g3" style={align ? { textAlign: align } : undefined}>
      {domains.map((d) => (
        <div className="dom" key={d.title}>
          <span className="ico">{d.icon}</span>
          <b>{d.title}</b>
          <p>{d.text}</p>
        </div>
      ))}
    </div>
  );
}
