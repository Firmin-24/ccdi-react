import Button from '../ui/Button';
import DashedCurve from '../ui/DashedCurve';
import { handleJoin } from '../../utils/membership';

export default function Hero() {
  return (
    <>
      <DashedCurve />
      <div className="hero">
        <h1>La communauté de référence pour la <em>vulgarisation du Droit</em></h1>
        <p>Une initiative étudiante congolaise à Cyprus International University dédiée à la promotion de la justice, de l’éducation juridique et du développement communautaire.</p>
        <Button variant="primary" onClick={handleJoin}>Devenir membre</Button>
      </div>
    </>
  );
}
