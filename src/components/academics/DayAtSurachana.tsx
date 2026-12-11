import "../../styles/components/academics/DayAtSurachana.css";
import { Bell, BookOpen, Bus, Palette, Sunrise, UtensilsCrossed } from 'lucide-react';
import { useSchoolData } from '../../hooks/useSchoolData';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';

// A typical school day, hour by hour (QA: "A Day at Surachana").
// TODO(confirm): exact bell times are approximate — the school office shares
// the final arrival/dismissal schedule before each academic year begins.
const DAY_SCHEDULE = [
  {
    time: '9:00 AM',
    title: 'Morning arrival',
    desc: 'Children arrive at the gate, are welcomed by name, and settle into their classrooms.',
    icon: Sunrise,
  },
  {
    time: '9:20 AM',
    title: 'Assembly',
    desc: 'A short gathering sets the day — notices, a thought to carry, and readiness to learn.',
    icon: Bell,
  },
  {
    time: '9:40 AM',
    title: 'Learning blocks',
    desc: 'Core lessons hour by hour — explained clearly, practised together, questioned freely.',
    icon: BookOpen,
  },
  {
    time: '12:30 PM',
    title: 'Break & lunch',
    desc: 'Room to run, eat well, and reset with friends before the afternoon begins.',
    icon: UtensilsCrossed,
  },
  {
    time: '1:15 PM',
    title: 'Activities',
    desc: 'Arts, music, sports, and hands-on projects give every child a way to participate.',
    icon: Palette,
  },
  {
    time: '3:45 PM',
    title: 'Home time',
    desc: 'The day closes calmly — belongings packed, the gate busy, and home by safe dismissal.',
    icon: Bus,
  },
];

/**
 * "A Day at Surachana" — an hour-by-hour look at a typical school day. Lives
 * on the Academics page; the nav child of the same name deep-links here
 * (see NAV_GROUPS). Times TODO(confirm) with the school office.
 */
export default function DayAtSurachana() {
  useSchoolData();

  return (
    <section id="day" className="day-at">
      <div className="day-at__inner">
        <SectionTitle
          badge="A Day at Surachana"
          title="One ordinary school day, hour by hour"
          subtitle="From morning arrival to the walk home — how a Surachana day unfolds, and how learning happens along the way."
        />
        <div className="day-at__grid">
          {DAY_SCHEDULE.map((step, i) => (
            <Reveal key={step.title} variant="scale" delay={i * 70}>
              <div className="tactile day-at__card">
                <span className="day-at__icon">
                  <step.icon aria-hidden />
                </span>
                <span className="editorial-kicker day-at__time">{step.time}</span>
                <h3 className="day-at__title">{step.title}</h3>
                <p className="day-at__desc">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="day-at__note">
          Exact bell times for each level are shared by the office before the academic year begins.
        </p>
      </div>
    </section>
  );
}
