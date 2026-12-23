import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import AcademicsSection from '../sections/AcademicsSection';
import ScienceDiscovery from '../sections/ScienceDiscovery';
import { coreSubjects } from '../data/academics';
import { FlaskConical, Calculator, BookOpen, HeartHandshake } from 'lucide-react';

const iconMap = {
  FlaskConical: FlaskConical,
  Calculator: Calculator,
  BookOpen: BookOpen,
  HeartHandshake: HeartHandshake
};

import PageHeader from '../components/PageHeader';
import academicsHeroBg from '../assets/academy-photos/stationery-kit-distribution.jpg';

const Academics = () => {
  return (
    <PageTransition>
      <SEO
        title="UP Board Academics (Nursery - 10) | EXCELLENT ACADEMY"
        description="Explore UP Board English medium academic programs from Pre-Nursery to Class 10th at EXCELLENT ACADEMY, Lalajot Mahulani, Bridgmanganj, Maharajganj 273157."
        keywords="Best UP Board School in Maharajganj, Nursery to Class 10th UP Board Curriculum Bridgmanganj, Top Inter College in Maharajganj, EXCELLENT ACADEMY Lalajot Mahulani 273157"
        path="/academics"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Academics', path: '/academics' }
        ]}
      />
      
      <PageHeader
        eyebrow="UP BOARD • NEP-2020 CURRICULUM"
        title="Academic Programs"
        subtitle="Pre-Nursery (Play Group) up to Class 10th — Blending academic excellence with ethical character development."
        bgImage={academicsHeroBg}
        bgPosition="object-[center_18%]"
      />

      <AcademicsSection headingLevel="h2" subHeadingLevel="h3" />

      {/* Core Subjects Section */}
      <section className="py-16 bg-bsa-softgray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="CURRICULUM PILLARS"
            title="Core Subjects &"
            highlight="Skill Foundations"
            highlightColor="green"
            subtitle="Designed to cultivate analytical thinking, linguistic fluency, and moral values."
            as="h2"
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 lg:gap-6">
            {coreSubjects.map((sub, idx) => {
              const Icon = iconMap[sub.icon] || BookOpen;
              return (
                <div key={idx} className="bg-white rounded-2xl p-3 sm:p-5 lg:p-6 shadow-bsa-soft border border-bsa-navy/10 space-y-2 sm:space-y-3 hover:border-bsa-yellow transition-colors">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-bsa-yellow/20 text-bsa-navy flex items-center justify-center font-bold shrink-0">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <h4 className="text-[13px] sm:text-base xl:text-lg font-extrabold text-bsa-navy font-heading leading-tight">{sub.title}</h4>
                  </div>
                  <p className="text-[11px] sm:text-xs text-bsa-muted leading-relaxed">{sub.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ScienceDiscovery headingLevel="h3" />
    </PageTransition>
  );
};

export default Academics;
