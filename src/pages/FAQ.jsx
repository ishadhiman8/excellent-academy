import React from 'react';
import { HelpCircle, ArrowRight, PhoneCall } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import FAQSection from '../sections/FAQSection';
import Button from '../components/Button';
import { schoolInfo } from '../data/navigation';
import { faqItems } from '../data/faq';
import PageHeader from '../components/PageHeader';
import faqHeroBg from '../assets/academy-photos/police-safety-workshop.jpg';

const FAQ = () => {
  return (
    <PageTransition>
      <SEO
        title="Frequently Asked Questions (FAQ) | EXCELLENT ACADEMY, Maharajganj"
        description="Find answers to common questions about UP Board admissions, timings, transport, labs, and curriculum at EXCELLENT ACADEMY, Lalajot Mahulani, Bridgmanganj, UP - 273157."
        keywords="EXCELLENT ACADEMY FAQ, UP Board school Bridgmanganj admissions, school transport Maharajganj 273157"
        path="/faq"
        schemaType="FAQPage"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: '/faq' }
        ]}
        extraSchema={{
          '@type': 'FAQPage',
          mainEntity: faqItems.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer
            }
          }))
        }}
      />

      <PageHeader
        eyebrow="PARENT ASSISTANCE"
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions regarding admissions, academics, school timings, transport, and campus facilities."
        bgImage={faqHeroBg}
        bgPosition="object-[center_52%]"
      />



      {/* Main FAQ Accordions */}
      <FAQSection headingLevel="h2" />

      {/* Need Further Help Section */}
      <section className="py-10 md:py-16 bg-white border-t border-bsa-primary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-bsa-accent/20 text-bsa-primary flex items-center justify-center mx-auto shadow-sm">
            <HelpCircle className="w-8 h-8 text-bsa-primary" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-bsa-primary font-heading">Still Have Questions?</h2>
            <p className="text-xs sm:text-sm text-bsa-darktext/80 max-w-md mx-auto font-medium font-sans">
              Our administrative desk is happy to help you with detailed information regarding admissions and school visits.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
            <Link to="/contact">
              <Button variant="primary" size="md" icon={ArrowRight}>
                Contact Us
              </Button>
            </Link>
            <a href={schoolInfo.socials.whatsapp} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="md" icon={FaWhatsapp}>
                WhatsApp Inquiry
              </Button>
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default FAQ;
