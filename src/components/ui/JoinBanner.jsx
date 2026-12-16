import Button from './Button';
import { handleJoin } from '../../utils/membership';

export default function JoinBanner() {
  return (
    <div className="cta">
      <div>
        <h2>Et si vous rejoigniez le cercle ?</h2>
        <p>Partagez vos idées, participez à nos initiatives et faites avancer la connaissance du Droit au sein de notre communauté.</p>
      </div>
      <Button variant="primary" onClick={handleJoin}>Devenir membre</Button>
    </div>
  );
}
