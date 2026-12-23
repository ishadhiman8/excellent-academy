import React from 'react';
import {
  LogIn,
  GraduationCap,
  ShieldCheck,
  ExternalLink,
  BookOpen,
  FileCheck2,
  CalendarCheck2,
  PhoneCall,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import { schoolInfo } from '../data/navigation';
import studentHeroBg from '../assets/academy-photos/girls-students-faculty-group.jpg';

const portalFeatures = [
  {
    icon: BookOpen,
    title: 'Classwork & Academic Updates',
    desc: 'Stay connected with UP Board class schedules, syllabus updates, and learning resources.'
  },
  {
    icon: FileCheck2,
    title: 'Results & Progress Reports',
    desc: 'Access student assessment scores, report cards, and academic performance records online.'
  },
  {
    icon: CalendarCheck2,
    title: 'Attendance & School Circulars',
    desc: 'View daily attendance status, holiday notices, exam timetables, and official school updates.'
  }
];

const StudentLogin = () => {
  return (
    <PageTransition>
      <SEO
        title="Student Portal Login | EXCELLENT ACADEMY, UP - 273157"
        description="Log in to the official EXCELLENT ACADEMY student portal at student.excellentacademyschool.in for attendance, circulars, and UP Board academic records."
        keywords="EXCELLENT ACADEMY student login, student portal excellentacademyschool.in, UP Board student login Maharajganj"
        path="/student-login"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Student Login', path: '/student-login' }
        ]}
      />

      <PageHeader
        eyebrow="STUDENT PORTAL ACCESS"
        title="Student Login & Portal"
        subtitle="Official online portal for EXCELLENT ACADEMY students and parents in Lalajot Mahulani, Bridgmanganj, Maharajganj."
        bgImage={studentHeroBg}
        bgPosition="object-[center_30%]"
      />

      <section className="py-12 md:py-16 bg-bsa-bg-neutral relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          {/* Main Student Portal Launch Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-bsa-card border-2 border-bsa-accent/40 text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-bsa-primary text-bsa-accent flex items-center justify-center mx-auto shadow-md border-2 border-bsa-accent/50">
              <GraduationCap className="w-8 h-8" />
            </div>

            <div className="space-y-2 max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-bsa-accent/20 text-bsa-primary font-extrabold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                Official Student ERP Portal
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-bsa-primary font-heading">
                Sign In to EXCELLENT ACADEMY Student Portal
              </h2>
              <p className="text-sm sm:text-base text-bsa-darktext/80 leading-relaxed font-sans text-justify sm:text-center">
                Enrolled students and parents from Pre-Nursery to Class 10th can log in to our dedicated portal at{' '}
                <strong className="text-bsa-primary">student.excellentacademyschool.in</strong> using their school credentials.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
              <a
                href="https://student.excellentacademyschool.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-bsa-accent hover:bg-bsa-accent/90 text-bsa-primary font-extrabold text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
              >
                <LogIn className="w-4 h-4 shrink-0" />
                <span>Open Student Login Portal</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>

              <Link
                to="/admissions#admission-form"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-bsa-primary hover:bg-bsa-navy-dark text-white font-bold text-sm uppercase tracking-wider shadow-sm transition-all"
              >
                <span>New Admission Form</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>

            <div className="pt-4 border-t border-bsa-primary/10 flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-bsa-muted">
              <span className="flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5 text-bsa-secondary" />
                Login Helpdesk: {schoolInfo.phones[0]}
              </span>
              <span>•</span>
              <span>{schoolInfo.timings}</span>
            </div>
          </div>

          {/* Portal Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {portalFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-5 sm:p-6 shadow-bsa-subtle border border-bsa-primary/10 space-y-2.5"
                >
                  <div className="w-11 h-11 rounded-xl bg-bsa-accent/20 text-bsa-primary flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-bsa-primary font-heading">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-bsa-muted leading-relaxed text-justify">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </PageTransition>
  );
};

export default StudentLogin;
