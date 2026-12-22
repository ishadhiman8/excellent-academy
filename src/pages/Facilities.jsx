import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import FacilitiesSection from '../sections/FacilitiesSection';
import FacultyTeamSection from '../sections/FacultyTeamSection';
import ScienceDiscovery from '../sections/ScienceDiscovery';

import PageHeader from '../components/PageHeader';
import facilitiesHeroBg from '../assets/academy-photos/faculty-team-courtyard-portrait.jpg';

const Facilities = () => {
  return (
    <PageTransition>
      <SEO
        title="Faculty & Campus Facilities | EXCELLENT ACADEMY, Bridgmanganj"
        description="Explore science & computer labs, library, sports ground, transport, and experienced leadership at EXCELLENT ACADEMY, Lalajot Mahulani, Bridgmanganj, Maharajganj."
        keywords="EXCELLENT ACADEMY facilities, science lab computer lab Bridgmanganj, school transport Maharajganj 273157"
        path="/facilities"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Faculty & Facilities', path: '/facilities' }
        ]}
      />

      <PageHeader
        eyebrow="CAMPUS INFRASTRUCTURE & STAFF"
        title="Faculty & Facilities"
        subtitle="Meet our leadership & staff and explore our science labs, computer center, smart classrooms, and safe campus facilities."
        bgImage={facilitiesHeroBg}
        bgPosition="object-[center_28%]"
      />



      <FacultyTeamSection
        isPage={true}
        eyebrow="FACILITIES IN-CHARGE & LEADERSHIP"
        title="Campus Leadership &"
        highlight="Facility Staff"
        subtitle="Meet our dedicated Manager, Principal, Vice Principal, Coordinators, Lab In-charge, Office Incharge, and Advisor guiding every wing of EXCELLENT ACADEMY."
      />

      <div className="py-6 bg-bsa-warmwhite text-center space-y-2">
        <h3 className="text-2xl font-extrabold text-bsa-navy font-heading">
          Advanced Practical Learning Environments
        </h3>
        <h3 className="text-sm font-bold text-bsa-green uppercase tracking-wider font-heading">
          Fostering Scientific Discovery & Digital Literacy
        </h3>
      </div>

      <FacilitiesSection headingLevel="h2" />

      <ScienceDiscovery headingLevel="h2" />
    </PageTransition>
  );
};

export default Facilities;
