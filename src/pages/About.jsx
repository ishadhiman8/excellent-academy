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
        title="About EXCELLENT ACADEMY | Bridgmanganj, Maharajganj"
        description="Discover EXCELLENT ACADEMY in Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157. UP Board English medium schooling rooted in academics and ethics."
        keywords="best school in LALAJOT MAHULANI BRIDGMANAGANJ MAHARAJGANJ UP273157, school in LALAJOT MAHULANI BRIDGMANAGANJ UP273157, UP Board school address LALAJOT MAHULANI BRIDGMANAGANJ MAHARAJGANJ, about EXCELLENT ACADEMY"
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
