import MemberCard from '../components/members/MemberCard';
import JoinBanner from '../components/ui/JoinBanner';
import { members } from '../data/members';

export default function Members() {
  return (
    <div className="page w">
      <div className="eyebrow">Les visages du CCDI</div>
      <h1 className="big">Nos membres</h1>
      <p className="lead">Étudiants en Droit, juristes, chercheurs et membres engagés unis par les valeurs de justice, d’intégrité, de solidarité et de transparence.</p>
      <h2 style={{ fontSize: 28, margin: '46px 0 6px' }}>Une équipe engagée</h2>
      <p className="mut" style={{ margin: '0 0 28px' }}>Rencontrez les {members.length} membres qui font vivre nos initiatives, à CIU et en RDC.</p>
      <div className="g3" style={{ gap: '28px 24px' }}>{members.map((m) => <MemberCard key={m.id} member={m} />)}</div>
      <JoinBanner />
    </div>
  );
}
