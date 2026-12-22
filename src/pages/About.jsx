import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import AboutPageAboutSection from '../sections/AboutPageAboutSection';
import TrustBar from '../sections/TrustBar';
import SchoolJourney from '../sections/SchoolJourney';
import FacilitiesSection from '../sections/FacilitiesSection';
import WhyChooseUs from '../sections/WhyChooseUs';
import CampusLifeSection from '../sections/CampusLifeSection';
import AboutGallerySection from '../sections/AboutGallerySection';
import PageHeader from '../components/PageHeader';
import aboutHeroBg from '../assets/academy-photos/faculty-group-photo.jpg';
import MissionVisionSection from '../sections/MissionVisionSection';

const About = () => {
  return (
    <PageTransition>
      <SEO
        title="About Us | EXCELLENT ACADEMY - UP Board School in Bridgmanganj, Maharajganj"
        description="Learn about EXCELLENT ACADEMY in Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157. Dedicated to activity-based learning, scientific curiosity, and ethical values."
        keywords="About EXCELLENT ACADEMY, UP Board School Bridgmanganj, Best School in Lalajot Mahulani, Maharajganj School 273157"
        path="/about"
        schemaType="AboutPage"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' }
        ]}
      />

      <PageHeader
        eyebrow="INSTITUTIONAL HERITAGE"
        title="About EXCELLENT ACADEMY"
        subtitle="Building curious minds and shaping ethical futures in Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157."
        bgImage={aboutHeroBg}
        bgPosition="object-[center_22%]"
      />

      <TrustBar />
      <AboutPageAboutSection />
      <MissionVisionSection />
      <SchoolJourney />
      <FacilitiesSection />
      <WhyChooseUs headingLevel="h3" />
    </PageTransition>
  );
};

export default About;
