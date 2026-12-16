import SectionTitle from '../ui/SectionTitle';
import hero from '../../assets/images/hero.jpg';
import p1 from '../../assets/images/partners/p1.png';
import p2 from '../../assets/images/partners/p2.png';
import p3 from '../../assets/images/partners/p3.png';

export default function Welcome() {
  return (
    <div className="w sec">
      <SectionTitle underlined="Bienvenue Au Cercle Congolais de Droit International" />
      <p className="sub">Bienvenue au Cercle Congolais de Droit International à CIU</p>
      <img className="photo wide" src={hero} alt="Les membres du CCDI réunis" style={{ aspectRatio: '2.3/1' }} />
      <div className="logos">{[p1, p2, p3].map((src) => <img key={src} src={src} alt="" />)}</div>
    </div>
  );
}
