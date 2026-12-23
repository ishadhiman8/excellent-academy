import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import ContactSection from '../sections/ContactSection';
import PageHeader from '../components/PageHeader';
import contactHeroBg from '../assets/academy-photos/campus-courtyard-students.jpg';

const Contact = () => {
  return (
    <PageTransition>
      <SEO
        title="Contact & Campus Map | EXCELLENT ACADEMY, Maharajganj"
        description="Contact EXCELLENT ACADEMY in Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157. Call 9670487829 or 8795373906, view campus map, and visit campus."
        keywords="UP Board school address LALAJOT MAHULANI BRIDGMANAGANJ MAHARAJGANJ UP273157, school near LALAJOT MAHULANI BRIDGMANAGANJ MAHARAJGANJ UP273157, best school in LALAJOT MAHULANI BRIDGMANAGANJ, contact EXCELLENT ACADEMY"
        path="/contact"
        schemaType="ContactPage"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' }
        ]}
      />
      
      <PageHeader
        eyebrow="COMMUNICATION DESK"
        title="Contact Us"
        subtitle="Reach out to our campus desk in Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157 for admissions, tours, or general inquiries."
        bgImage={contactHeroBg}
        bgPosition="object-[center_32%]"
      />

      <ContactSection headingLevel="h2" />
    </PageTransition>
  );
};

export default Contact;
