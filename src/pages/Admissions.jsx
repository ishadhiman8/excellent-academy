import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import AdmissionsSection from '../sections/AdmissionsSection';
import FullAdmissionForm from '../components/FullAdmissionForm';
import FAQSection from '../sections/FAQSection';
import { CheckCircle2, FileText, Calendar, HelpCircle, ShieldCheck, Info } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import admissionsHeroBg from '../assets/academy-photos/girls-students-faculty-group.jpg';

const Admissions = () => {
  return (
    <PageTransition>
      <SEO
        title="Student Admissions (Nursery - 10) | EXCELLENT ACADEMY"
        description="Apply online for Pre-Nursery to Class 10th admissions at EXCELLENT ACADEMY, Lalajot Mahulani, Bridgmanganj, Maharajganj 273157. View document checklist."
        keywords="UP Board School Admission 2026, Best UP Board School in Lalajot Mahulani Bridgmanganj Maharajganj UP273157, Nursery to Class 10th Admission Maharajganj, EXCELLENT ACADEMY"
        path="/admissions"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Admissions', path: '/admissions' }
        ]}
      />
      
      <PageHeader
        eyebrow="STUDENT ADMISSIONS & REGISTRATION"
        title="Student Admission Registration"
        subtitle="Join the EXCELLENT ACADEMY family. Complete the official online admission form below for Pre-Nursery to Class 10th."
        bgImage={admissionsHeroBg}
        bgPosition="object-[center_30%]"
      />

      {/* Guidelines & Required Documents Section */}
      <section className="py-10 md:py-16 bg-bsa-bg-neutral relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-bsa-card border border-bsa-primary/10 space-y-4">
              <div className="flex items-center gap-3 text-bsa-primary">
                <div className="w-10 h-10 rounded-xl bg-bsa-accent/20 text-bsa-primary flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-bsa-primary" />
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold font-heading text-bsa-primary">
                  Required Admission Documents
                </h2>
              </div>
              <span className="text-[11px] font-extrabold text-bsa-green uppercase tracking-widest block font-heading">
                Document Checklist for Verification:
              </span>
              <ul className="space-y-2.5 text-xs sm:text-sm text-bsa-darktext/85 font-medium font-sans">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                  <span>Student Birth Certificate (Photocopy)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                  <span>Recent Passport-Size Photographs (4 Copies)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                  <span>Aadhaar Card Copy of Student & Parents</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                  <span>Transfer Certificate (TC) for Class 1st upwards</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-bsa-card border border-bsa-primary/10 space-y-4">
              <div className="flex items-center gap-3 text-bsa-primary">
                <div className="w-10 h-10 rounded-xl bg-bsa-green/15 text-bsa-green flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-bsa-green" />
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold font-heading text-bsa-primary">
                  Important Admission Timelines
                </h2>
              </div>
              <span className="text-[11px] font-extrabold text-bsa-green uppercase tracking-widest block font-heading">
                Schedule & Helpdesk Hours:
              </span>
              <div className="space-y-3 text-xs sm:text-sm text-bsa-darktext/85 font-sans">
                <div className="p-3.5 rounded-2xl bg-bsa-bg-neutral border border-bsa-primary/10">
                  <div className="font-extrabold text-bsa-primary">Academic Calendar:</div>
                  <div className="text-gray-600 font-medium">New academic term begins in April every year.</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-bsa-bg-neutral border border-bsa-primary/10">
                  <div className="font-extrabold text-bsa-primary">Campus Office Hours:</div>
                  <div className="text-gray-600 font-medium">Monday to Saturday: 8:00 AM to 2:00 PM.</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>    

      {/* FULL MULTI-STEP ONLINE ADMISSION APPLICATION FORM */}
      <section id="admission-form" className="bg-white py-6 scroll-mt-6">
        <FullAdmissionForm />
      </section>
    </PageTransition>
  );
};

export default Admissions;
