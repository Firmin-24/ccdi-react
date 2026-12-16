import { useEffect, useState } from 'react';
import Lightbox from '../components/gallery/Lightbox';
import { gallerySections } from '../data/gallery';
import hero from '../assets/images/hero.jpg';

const ALL = 'Toutes les photos';
const pad = (n) => String(n).padStart(2, '0');

export default function Gallery() {
  const [filter, setFilter] = useState(ALL);
  const [zoomed, setZoomed] = useState(null);
  const [dynamicSections, setDynamicSections] = useState([]);
  useEffect(() => {
    fetch('/api/content').then((r) => r.ok ? r.json() : null).then((data) => {
      if (data?.gallery) setDynamicSections(data.gallery.map((group) => ({
        title: group.title,
        photos: group.photos.map((photo) => ({ src: photo, alt: group.title })),
      })));
    }).catch(() => {});
  }, []);
  const allSections = [...gallerySections, ...dynamicSections];
  const total = gallerySections.reduce((n, s) => n + s.photos.length, 0);
  const dynamicTotal = dynamicSections.reduce((n, s) => n + s.photos.length, 0);
  const visible = allSections.filter((s) => filter === ALL || s.title === filter);

  return (
    <div className="page w">
      <div className="eyebrow">Le CCDI en images</div>
      <h1 className="big">Notre galerie</h1>
      <p className="lead">Des visages, des échanges et des moments partagés. Découvrez la vie de notre communauté à travers nos photos.</p>
      <div style={{ position: 'relative', marginTop: 34 }}>
        <img className="photo wide" src={hero} alt="Photo de groupe du CCDI" style={{ aspectRatio: '2.3/1' }} />
        <button className="btn f" onClick={() => setZoomed(hero)} style={{ position: 'absolute', right: 24, bottom: 24, padding: '10px 24px', fontSize: 14 }}>Agrandir ⤢</button>
      </div>
      <h2 style={{ fontSize: 22, marginTop: 18, fontWeight: 600 }}>Ensemble, pour faire vivre le Droit.</h2>
      <p className="mut" style={{ margin: '2px 0 0' }}>La communauté du Cercle Congolais de Droit International à CIU</p>
      <h2 style={{ fontSize: 32, marginTop: 52 }}>Tous nos souvenirs</h2>
      <p className="mut" style={{ margin: '6px 0 0' }}>La vie du cercle, au fil des rencontres.</p>
      <div className="chips">
        {[ALL, ...allSections.map((s) => s.title)].map((c) => (
          <button key={c} className={`chip ${c === filter ? 'on' : ''}`} onClick={() => setFilter(c)}>{c}</button>
        ))}
        <span className="mut" style={{ marginLeft: 'auto', fontSize: 12 }}>{total + dynamicTotal} photos à explorer</span>
      </div>
      {visible.map((s) => (
        <section key={s.title}>
          <div className="gh"><h3 style={{ fontSize: 22 }}>{s.title}</h3><span>{s.photos.length} PHOTOGRAPHIES</span></div>
          <div className="mas">
            {s.photos.map((p, i) => (
              <figure key={i}>
                <img src={p.src} alt={p.alt} loading="lazy" onClick={() => setZoomed(p.src)} />
                <figcaption>{s.isTeam ? p.alt : `${p.alt} / ${pad(i + 1)}`}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
      <p className="mut" style={{ margin: '20px 0 40px' }}>Faites défiler les souvenirs · Cliquez sur une photo pour l’agrandir</p>
      <Lightbox src={zoomed} onClose={() => setZoomed(null)} />
    </div>
  );
}
