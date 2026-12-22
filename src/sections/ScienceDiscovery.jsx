import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Compass, Lightbulb, GraduationCap, Award, HeartHandshake, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fadeIn, staggerContainer } from '../utils/motionVariants';

const coreValues = [
  {
    icon: BookOpen,
    title: 'UP Board Curriculum',
    desc: 'Structured UPMSP & NCERT-aligned English medium syllabus from Pre-Nursery to Class 10th covering Science, Maths, English, Hindi, and Social Science.',
    tag: 'UP Board Syllabus',
    to: '/academics',
    color: 'text-bsa-primary',
    bg: 'bg-bsa-primary/10'
  },
  {
    icon: Award,
    title: 'Board Exam Preparation',
    desc: 'Focused Class 10th High School preparation with weekly assessments, UP Board model papers, OMR pattern practice, and past-paper revision.',
    tag: 'Class 10th Readiness',
    to: '/course-details',
    color: 'text-bsa-secondary',
    bg: 'bg-bsa-accent/20'
  },
  {
    icon: Lightbulb,
    title: 'Practical Science & STEM',
    desc: 'Hands-on Physics, Chemistry, and Biology lab activities and science exhibitions aligned with UP Board practicals to inspire curiosity.',
    tag: 'STEM & Lab Work',
    to: '/facilities',
    color: 'text-bsa-primary',
    bg: 'bg-bsa-primary/10'
  },
  {
    icon: Compass,
    title: 'Critical & Analytical Thinking',
    desc: 'Moving beyond rote learning to build strong Hindi & English fluency, numerical accuracy, and independent problem-solving skills.',
    tag: 'Concept Mastery',
    to: '/academics',
    color: 'text-bsa-secondary',
    bg: 'bg-bsa-accent/20'
  },
  {
    icon: GraduationCap,
    title: 'Holistic Growth & Sports',
    desc: 'Balanced UP Board schooling combining classroom academics with Annual Sports Meets, creative arts, debates, and educational tours.',
    tag: 'All-Round Growth',
    to: '/campus-life',
    color: 'text-bsa-primary',
    bg: 'bg-bsa-primary/10'
  },
  {
    icon: HeartHandshake,
    title: 'Ethics & Moral Values',
    desc: 'Living our motto "Education With Ethics" through daily moral assemblies, civic discipline, respect, and value-based mentorship.',
    tag: 'Education With Ethics',
    to: '/about',
    color: 'text-bsa-secondary',
    bg: 'bg-bsa-accent/20'
  }
];

const ScienceDiscovery = ({ headingLevel = "h2" }) => {
  const HeaderTag = headingLevel;

  return (
    <section className="py-12 md:py-16 bg-bsa-softgray text-bsa-darktext relative overflow-hidden border-t border-bsa-primary/10">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-bsa-accent/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-bsa-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          variants={fadeIn('up', 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-8 sm:mb-10 space-y-3"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-white border border-bsa-primary/15 rounded-full text-xs font-extrabold text-bsa-primary uppercase tracking-widest w-fit mx-auto shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-bsa-accent opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-bsa-accent" />
            </span>
            <span>UP BOARD • CORE ACADEMIC PILLARS</span>
          </div>

          <HeaderTag className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-bsa-primary leading-tight font-heading">
            UP Board <span className="text-bsa-secondary">Excellence</span> &amp; <span className="text-bsa-secondary">Ethics</span>
          </HeaderTag>

          <p className="text-sm sm:text-base text-bsa-muted font-medium leading-relaxed max-w-2xl mx-auto font-sans">
            At EXCELLENT ACADEMY, our UP Board (UPMSP) recognized English medium framework blends board-exam readiness, practical learning, and moral character from Pre-Nursery to Class 10th.
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <motion.div
          variants={staggerContainer(0.1, 0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
        >
          {coreValues.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                variants={fadeIn('up', idx * 0.1)}
                className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white border border-bsa-primary/10 hover:border-bsa-accent shadow-bsa-subtle hover:shadow-bsa-card transition-all duration-300 relative group overflow-hidden flex flex-col justify-between"
              >
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-bsa-primary via-bsa-secondary to-bsa-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div>
                  <div className="flex items-center gap-3 sm:gap-3.5 mb-3 sm:mb-4">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl ${pillar.bg} ${pillar.color} group-hover:bg-bsa-accent group-hover:text-bsa-primary flex items-center justify-center transition-all duration-300 border border-bsa-primary/10 shrink-0`}>
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.75} />
                    </div>

                    <h3 className="text-base sm:text-lg xl:text-xl font-extrabold text-bsa-primary font-heading leading-tight">
                      {pillar.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-bsa-muted font-medium leading-relaxed font-sans">
                    {pillar.desc}
                  </p>
                </div>

                <Link
                  to={pillar.to}
                  className="pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-bsa-primary/10 flex items-center justify-between text-[11px] sm:text-xs font-extrabold text-bsa-secondary uppercase tracking-wider group-hover:text-bsa-primary transition-colors"
                >
                  <span>{pillar.tag}</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Banner Note */}
        <motion.div
          variants={fadeIn('up', 0.3)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-10 sm:mt-14 p-5 sm:p-7 rounded-3xl bg-white border-2 border-bsa-accent/50 shadow-bsa-card flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg sm:text-2xl font-extrabold text-bsa-primary font-heading flex items-center justify-center sm:justify-start gap-2">
              <Sparkles className="w-5 h-5 text-bsa-secondary shrink-0" />
              <span>Experience Our UP Board Academic Campus</span>
            </h3>
            <p className="text-xs sm:text-sm text-bsa-muted font-medium font-sans">
              Book a campus tour in Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157 to explore our UP Board smart classrooms, science labs, and Pre-Nursery to Class 10th programs.
            </p>
          </div>
          <Link to="/contact" className="shrink-0 w-full sm:w-auto">
            <button className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-bsa-accent hover:bg-bsa-accent/90 text-bsa-primary font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-bsa-subtle hover:shadow-bsa-card">
              <span>Book School Visit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default ScienceDiscovery;
