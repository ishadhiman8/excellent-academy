import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import Hero from '../sections/Hero';
import TrustBar from '../sections/TrustBar';
import AboutSection from '../sections/AboutSection';
import WhyChooseUs from '../sections/WhyChooseUs';
import AcademicsSection from '../sections/AcademicsSection';
import ScienceDiscovery from '../sections/ScienceDiscovery';
import LearningExperience from '../sections/LearningExperience';
import FacilitiesSection from '../sections/FacilitiesSection';
import CampusLifeSection from '../sections/CampusLifeSection';
import AdmissionsSection from '../sections/AdmissionsSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import GallerySection from '../sections/GallerySection';
import YouTubeGallerySection from '../sections/YouTubeGallerySection';
import NewsEventsSection from '../sections/NewsEventsSection';
import BlogSection from '../sections/BlogSection';

const Home = () => {
  return (
    <PageTransition>
      <SEO
        title="Best UP Board School Bridgmanganj | EXCELLENT ACADEMY"
        description="EXCELLENT ACADEMY is a UP Board English medium school in Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157 for Pre-Nursery to Class 10th students."
        keywords="Best UP Board School in Lalajot Mahulani Bridgmanganj Maharajganj UP273157, UP Board School Admission 2026, Top Inter College in Bridgmanganj Maharajganj, EXCELLENT ACADEMY Maharajganj"
        path="/"
      />
      <Hero />
      <TrustBar />
      <AboutSection />
      <WhyChooseUs />
      <AcademicsSection />
      <ScienceDiscovery />
      <LearningExperience />
      {/* <FacilitiesSection /> */}
      {/* <CampusLifeSection /> */}
      {/* <AdmissionsSection /> */}
      <GallerySection limit={12} />
      {/* <YouTubeGallerySection /> */}
      <NewsEventsSection />
      <TestimonialsSection />
      <BlogSection />
    </PageTransition>
  );
};

export default Home;
