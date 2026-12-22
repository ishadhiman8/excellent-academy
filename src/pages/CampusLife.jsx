import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import CampusLifeSection from '../sections/CampusLifeSection';
import LearningExperience from '../sections/LearningExperience';
import TestimonialsSection from '../sections/TestimonialsSection';

import PageHeader from '../components/PageHeader';
import campusHeroBg from '../assets/academy-photos/senior-students-sports-group.jpg';

const CampusLife = () => {
  return (
    <PageTransition>
      <SEO
        title="Campus Life & Activities | EXCELLENT ACADEMY, Bridgmanganj"
        description="Experience sports meets, science exhibitions, educational tours, and cultural events at EXCELLENT ACADEMY, Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157."
        keywords="EXCELLENT ACADEMY campus life, school sports cultural activities Bridgmanganj, Maharajganj student activities"
        path="/campus-life"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Campus Life', path: '/campus-life' }
        ]}
      />
      
      <PageHeader
        eyebrow="STUDENT VIBRANCY"
        title="Campus Life & Activities"
        subtitle="Where learning extends into sports, scientific curiosity, arts, ethics drives, and lifelong friendships."
        bgImage={campusHeroBg}
        bgPosition="object-[center_28%]"
      />

      <CampusLifeSection headingLevel="h2" />

      <div className="py-6 bg-bsa-warmwhite text-center">
        <h3 className="text-2xl font-extrabold text-bsa-navy font-heading">
          Interactive Student Community & Ethical Activities
        </h3>
      </div>

      <LearningExperience headingLevel="h2" />
      <TestimonialsSection headingLevel="h3" />
    </PageTransition>
  );
};

export default CampusLife;
