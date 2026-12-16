import Hero from '../components/home/Hero';
import Welcome from '../components/home/Welcome';
import TeamCarousel from '../components/home/TeamCarousel';
import Events from '../components/home/Events';
import Newsletter from '../components/home/Newsletter';
import SectionTitle from '../components/ui/SectionTitle';
import DomainGrid from '../components/ui/DomainGrid';

export default function Home() {
  return (
    <div className="page">
      <Hero />
      <Welcome />
      <div className="wh sec"><div className="w">
        <SectionTitle after={null}>Nos domaines <span className="u">d’intervention</span></SectionTitle>
        <DomainGrid />
      </div></div>
      <TeamCarousel />
      <Events />
      <Newsletter />
    </div>
  );
}
