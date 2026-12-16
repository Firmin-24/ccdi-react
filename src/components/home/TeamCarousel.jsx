import { useEffect, useRef, useState } from 'react';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import { members } from '../../data/members';

export default function TeamCarousel() {
  const track = useRef(null);
  const [page, setPage] = useState({ current: 0, total: 1 });

  const update = () => {
    const el = track.current;
    if (!el) return;
    setPage({ total: Math.max(1, Math.round(el.scrollWidth / el.clientWidth)), current: Math.round(el.scrollLeft / el.clientWidth) });
  };
  useEffect(() => { update(); window.addEventListener('resize', update); return () => window.removeEventListener('resize', update); }, []);
  const scroll = (dir) => track.current.scrollBy({ left: dir * track.current.clientWidth, behavior: 'smooth' });

  return (
    <div className="w sec">
      <SectionTitle after={null}>Nous sommes le <span className="u">CCDI</span></SectionTitle>
      <p className="sub">Étudiants en Droit, juristes, chercheurs et membres engagés unis par les valeurs de justice, d’intégrité, de solidarité et de transparence.</p>
      <div className="car" ref={track} onScroll={update}>
        {members.map((m) => (
          <div className="mc" key={m.id}>
            <img src={m.photo} alt={m.name} />
            <h3>{m.name}</h3><p>{m.role}</p><small>⌖ {m.location}</small>
          </div>
        ))}
      </div>
      <div className="ctl">
        <button onClick={() => scroll(-1)} aria-label="Précédent">←</button>
        <span className="dots">{Array.from({ length: page.total }, (_, i) => <i key={i} className={`dot ${i === page.current ? 'on' : ''}`} />)}</span>
        <button onClick={() => scroll(1)} aria-label="Suivant">→</button>
      </div>
      <p style={{ textAlign: 'center', marginTop: 36 }}><Button variant="dark" to="/membres">Rejoignez l’équipe</Button></p>
    </div>
  );
}
