import "../styles/pages/Academics.css";
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useScrollToTop } from '../hooks/useScrollAnimation';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import AcademicJourney from '../components/academics/AcademicJourney';
import DayAtSurachana from '../components/academics/DayAtSurachana';

export default function Academics() {
  useScrollToTop();

  return (
    <main>
      <PageHero
        title="Academic Programs"
        subtitle="A comprehensive curriculum designed to nurture curious minds, develop critical thinkers, and prepare students for the challenges of tomorrow."
        breadcrumb="Academics"
      />

      <span id="curriculum" className="about__anchor" aria-hidden="true" />
      <AcademicJourney />

      {/* A Day at Surachana — the nav child of the same name deep-links here */}
      <DayAtSurachana />

      {/* CTA */}
      <section className="academics__section-009">
        <div className="academics__div-010">
          <div className="academics__div-011" />
        </div>
        <div className="academics__div-012">
          <Reveal variant="scale">
            <h2 className="academics__h2-013">
              Find the Right Program <span className="academics__span-014">for Your Child</span>
            </h2>
            <p className="academics__p-015">
              Not sure which program suits your child best? Schedule a visit and let our counselors guide you.
            </p>
            <div className="academics__div-016">
              <Link to="/admission">
                <Button variant="secondary" size="lg">Apply Now <ArrowRight className="academics__arrow-right-017" /></Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="academics__button-018">
                  Schedule a Visit <ArrowRight className="academics__arrow-right-019" />
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
