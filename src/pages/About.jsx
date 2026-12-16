import DashedCurve from '../components/ui/DashedCurve';
import SectionTitle from '../components/ui/SectionTitle';
import DomainGrid from '../components/ui/DomainGrid';
import scales from '../assets/images/about-scales.png';

export default function About() {
  return (
    <div className="page">
      <DashedCurve />
      <div className="ab">
        <h1 className="title" style={{ marginBottom: 44 }}><span className="u">À propos de nous</span></h1>
        <div className="ab1">
          <img src={scales} alt="Balance de la justice" />
          <p>Le <b>Cercle Congolais de Droit International à CIU (CCDI)</b> est une Association Sans But Lucratif (ASBL) de nature juridique, éducative et communautaire. Créé à l’initiative d’étudiants congolais en Droit de Cyprus International University (CIU), le CCDI est établi en République Démocratique du Congo tout en ayant sa réalité opérationnelle principale à Chypre du Nord.</p>
        </div>
        <SectionTitle underlined="Notre Vision" />
        <p>Le CCDI a pour vision de contribuer à l’émergence d’une société dans laquelle les ressortissants et habitants congolais connaissent leurs droits et leurs devoirs, comprennent les règles de Droit qui régissent leur vie, et sont capables de participer de manière responsable à la vie sociale et communautaire. L’organisation entend ainsi réduire l’ignorance juridique et promouvoir une culture générale du Droit accessible à tous.</p>
        <SectionTitle underlined="Notre Mission" />
        <p>Notre mission principale est de <b>vulgariser le Droit</b> et de contribuer à sa compréhension par les étudiants, les jeunes, les non-juristes, les personnes vulnérables et, plus largement, par l’ensemble des communautés congolaises. Pour y parvenir, nous favorisons la transmission des connaissances juridiques, la formation, la sensibilisation, la recherche et la diffusion d’informations relatives au Droit et aux droits humains.</p>
        <SectionTitle after={null}>Nos Domaines <span className="u">d’Intervention</span></SectionTitle>
        <DomainGrid align="left" />
      </div>
    </div>
  );
}
