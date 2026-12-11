import "../../styles/components/academics/FacilitiesSection.css";
import { useSchoolData } from '../../hooks/useSchoolData';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';

const FACILITIES = [
  { title: 'Smart Classrooms', desc: 'Projectors, digital boards, and interactive learning tools in every classroom.' },
  { title: 'Science Labs', desc: 'Fully equipped physics, chemistry, and biology laboratories.' },
  { title: 'Arts & Music Room', desc: 'Dedicated spaces for creative expression, music, and visual arts.' },
  { title: 'Sports Grounds', desc: 'Football field, basketball court, and indoor game facilities.' },
];

/**
 * Campus facilities highlights. Lives on the Gallery (School Life) page so
 * every "School Life" nav item resolves on one page — see NAV_GROUPS.
 */
export default function FacilitiesSection() {
  useSchoolData();

  return (
    <section id="facilities" className="facilities">
      <div className="facilities__inner">
        <SectionTitle
          badge="Facilities"
          title="State-of-the-Art Learning Spaces"
          subtitle="Our campus is equipped with modern facilities designed to enhance learning and personal growth."
        />
        <div className="facilities__grid">
          {FACILITIES.map((item, i) => (
            <Reveal key={item.title} variant="scale" delay={i * 80}>
              <div className="tactile facilities__card">
                <span className="editorial-kicker facilities__index">0{i + 1}</span>
                <div className="facilities__rule" />
                <h3 className="facilities__title">{item.title}</h3>
                <p className="facilities__desc">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
