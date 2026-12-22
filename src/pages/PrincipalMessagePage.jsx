import React from 'react';
import { motion } from 'framer-motion';
import { Quote, GraduationCap, ShieldCheck, Award, CheckCircle2, Mail } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import { schoolInfo } from '../data/navigation';
import { fadeIn, staggerContainer } from '../utils/motionVariants';
import directorImg from '../assets/staff/sanjay-kumar-chaurasia.jpg';
import principal from '../assets/staff/ashok-kumar.jpg';
import PageHeader from '../components/PageHeader';
import leadershipHeroBg from '../assets/academy-photos/principal-office-briefing.jpg';

const PrincipalMessagePage = () => {
  const director = schoolInfo.director || {
    name: 'Sanjay Kumar Chaurasia',
    role: 'Director',
    qualification: 'M.A., B.Ed. (TET)'
  };

  return (
    <PageTransition>
      <SEO
        title="Director & Principal's Message | EXCELLENT ACADEMY, Maharajganj"
        description="Read the messages from Director Sanjay Kumar Chaurasia (M.A., B.Ed. (TET)) and Principal Ashok Kumar (M.A., B.Ed.) at EXCELLENT ACADEMY, Lalajot Mahulani, Bridgmanganj."
        keywords="Sanjay Kumar Chaurasia Director EXCELLENT ACADEMY, Ashok Kumar Principal EXCELLENT ACADEMY, UP Board School Leadership Maharajganj"
        path="/principal-message"
        schemaType="ProfilePage"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
          { name: "Director & Principal's Message", path: '/principal-message' }
        ]}
      />

      <PageHeader
        eyebrow="ACADEMIC LEADERSHIP"
        title="Director & Principal's Message"
        subtitle={`Messages from Director ${director.name} (${director.qualification}) and Principal ${schoolInfo.principal.name} (${schoolInfo.principal.qualification}) of EXCELLENT ACADEMY.`}
        bgImage={leadershipHeroBg}
        bgPosition="object-[center_35%]"
      />

      {/* Main Content Section */}
      <section className="py-10 md:py-16 bg-bsa-bg-neutral relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 md:space-y-16">

          {/* 1. DIRECTOR DESK SECTION (FIRST) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* LEFT: DIRECTOR PROFILE CARD */}
            <motion.div
              variants={fadeIn('right', 0.2)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="lg:col-span-5 relative"
            >
              <div className="bg-bsa-primary text-white rounded-3xl p-6 sm:p-8 shadow-bsa-card border-2 border-bsa-accent/40 space-y-6 relative overflow-hidden lg:sticky lg:top-28">

                {/* Director Photo Frame */}
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border-2 border-bsa-accent/60 shadow-xl bg-white relative group">
                    <img
                      src={directorImg}
                      alt={`${director.name} - Director of EXCELLENT ACADEMY`}
                      className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-white font-heading">{director.name}</h2>
                    <p className="text-xs font-extrabold text-bsa-accent uppercase tracking-wider">{director.role}</p>
                    <p className="text-xs text-gray-300 font-medium font-sans">{director.qualification}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/15 space-y-1.5 text-xs text-gray-200 font-medium font-sans">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-bsa-accent shrink-0" />
                    <span>{director.qualification} Qualification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-bsa-green shrink-0" />
                    <span>Director &amp; Institutional Vision Head</span>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* RIGHT: DIRECTOR MESSAGE CONTENT */}
            <motion.div
              variants={staggerContainer(0.15, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="lg:col-span-7 space-y-6 sm:space-y-3"
            >
              <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-bsa-card border border-bsa-primary/10 space-y-4">

                <div className="flex items-center gap-3 text-bsa-primary border-b border-gray-100 pb-4">
                  <div className="w-12 h-12 rounded-2xl bg-bsa-accent/20 text-bsa-primary flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6 text-bsa-primary" />
                  </div>
                  <div>
                    <span className="text-xs font-extrabold text-bsa-green uppercase tracking-widest block">Director&apos;s Desk</span>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-bsa-primary font-heading tracking-tight">
                      Shaping Academic Excellence &amp; Moral Strength
                    </h2>
                  </div>
                </div>

                <div className="space-y-3 text-sm sm:text-base text-bsa-darktext/85 leading-relaxed font-medium font-sans">
                  <p className="font-bold text-bsa-primary text-base sm:text-lg">
                    Dear Parents, Guardians, and Students,
                  </p>
                  <p className="text-justify">
                    Welcome to <strong>EXCELLENT ACADEMY</strong>, Lalajot Mahulani, Bridgmanganj, Maharajganj. Guided by our motto <em>&ldquo;Education With Ethics&rdquo;</em>, we are committed to nurturing young learners from Pre-Nursery through Class 10th with strong UP Board academics, practical scientific curiosity, and disciplined values.
                  </p>
                  <p className="text-justify">
                    We believe every child holds immense potential when mentored in a supportive, structured, and encouraging campus. Through modern classrooms, regular assessments, sports, and active parent partnership, we empower our students to achieve excellence in board examinations and become responsible citizens.
                  </p>
                </div>

                {/* Key Director Priorities */}
                <div className="p-3 sm:p-4 rounded-2xl bg-bsa-bg-neutral border-l-4 border-bsa-accent space-y-1.5">
                  <h3 className="text-base font-extrabold text-bsa-primary font-heading">Director&apos;s Core Priorities:</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs sm:text-sm font-bold text-bsa-darktext">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>Strong UP Board academic standards</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>Concept-based &amp; practical learning</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>Regular evaluations &amp; student mentorship</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>Ethical discipline &amp; character building</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <h4 className="text-base sm:text-lg font-black text-bsa-primary font-heading">
                      {director.name} ({director.qualification})
                    </h4>
                    <p className="text-xs text-bsa-green font-extrabold">Director • EXCELLENT ACADEMY</p>
                    <p className="text-[11px] text-gray-500 font-medium">Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157</p>
                  </div>
                </div>

              </div>
            </motion.div>

          </div>

          {/* 2. PRINCIPAL DESK SECTION (SECOND) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-12 border-t border-bsa-primary/15">

            {/* LEFT: PRINCIPAL PROFILE CARD */}
            <motion.div
              variants={fadeIn('right', 0.2)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="lg:col-span-5 relative"
            >
              <div className="bg-bsa-primary text-white rounded-3xl p-6 sm:p-8 shadow-bsa-card border-2 border-bsa-accent/40 space-y-6 relative overflow-hidden lg:sticky lg:top-28">

                {/* Principal Photo Frame */}
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border-2 border-bsa-accent/60 shadow-xl bg-bsa-primary relative group">
                    <img
                      src={principal}
                      alt="Ashok Kumar - Principal of EXCELLENT ACADEMY"
                      className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-white font-heading">{schoolInfo.principal.name}</h2>
                    <p className="text-xs font-extrabold text-bsa-accent uppercase tracking-wider">{schoolInfo.principal.role}</p>
                    <p className="text-xs text-gray-300 font-medium font-sans">{schoolInfo.principal.qualification}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/15 space-y-1.5 text-xs text-gray-200 font-medium font-sans">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-bsa-accent shrink-0" />
                    <span>{schoolInfo.principal.qualification} Qualification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-bsa-green shrink-0" />
                    <span>5 Yrs Administrative &amp; 7 Yrs Teaching Experience</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-bsa-accent shrink-0" />
                    <a
                      href={`mailto:${schoolInfo.principal.email || 'principal@excellentacademyschool.in'}`}
                      className="text-bsa-accent hover:underline font-bold break-all"
                    >
                      {schoolInfo.principal.email || 'principal@excellentacademyschool.in'}
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* RIGHT: PRINCIPAL MESSAGE CONTENT */}
            <motion.div
              variants={staggerContainer(0.15, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="lg:col-span-7 space-y-6 sm:space-y-3"
            >
              <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-bsa-card border border-bsa-primary/10 space-y-3">

                <div className="flex items-center gap-3 text-bsa-primary border-b border-gray-100 pb-4">
                  <div className="w-12 h-12 rounded-2xl bg-bsa-accent/20 text-bsa-primary flex items-center justify-center shrink-0">
                    <Quote className="w-6 h-6 text-bsa-primary" />
                  </div>
                  <div>
                    <span className="text-xs font-extrabold text-bsa-green uppercase tracking-widest block">Principal&apos;s Welcome Address</span>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-bsa-primary font-heading tracking-tight">
                      Nurturing Character &amp; Intellectual Confidence
                    </h2>
                  </div>
                </div>

                <div className="space-y-2 text-sm sm:text-base text-bsa-darktext/85 leading-relaxed font-medium font-sans">
                  <p className="font-bold text-bsa-primary text-base sm:text-lg">
                    Dear Parents, Students, and Esteemed Visitors,
                  </p>
                  <p className="text-justify">
                    It is my privilege to welcome you to <strong>EXCELLENT ACADEMY</strong>. As Principal, my goal is to create an educational atmosphere where children wake up excited to learn, explore, and grow into responsible, ethical individuals.
                  </p>

                  <h3 className="text-lg font-extrabold text-bsa-primary pt-2 font-heading">
                    Educational Vision &amp; School Mission
                  </h3>
                  <p className="text-justify">
                    We believe that true education goes beyond memorizing formulas. It is about understanding the fundamental scientific principles that govern our world, learning how to think critically, and acting with moral integrity.
                  </p>

                  <h3 className="text-lg font-extrabold text-bsa-primary pt-2 font-heading">
                    Building Future Innovators
                  </h3>
                  <p className="text-justify">
                    Our dedicated faculty focuses on individual student care. From Play Group to Class 10th, every child is encouraged to participate in practical experiments, sports, public speaking, and community ethics programs such as our <em>Nasha Mukt Vidhyalaya</em> drive.
                  </p>
                </div>

                {/* Key Commitments Box */}
                <div className="p-3 sm:p-4 rounded-2xl bg-bsa-bg-neutral border-l-4 border-bsa-accent space-y-1.5">
                  <h4 className="text-base font-extrabold text-bsa-primary font-heading">Our Academic Commitments:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs sm:text-sm font-bold text-bsa-darktext">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>Activity-based science learning</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>Strict discipline &amp; safe environment</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>NEP-2020 aligned curriculum</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>Value education &amp; ethical assemblies</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <h4 className="text-base sm:text-lg font-black text-bsa-primary font-heading">
                      {schoolInfo.principal.name} ({schoolInfo.principal.qualification})
                    </h4>
                    <p className="text-xs text-bsa-green font-extrabold">Principal • EXCELLENT ACADEMY</p>
                    <p className="text-[11px] text-gray-500 font-medium">Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157</p>
                    <a
                      href={`mailto:${schoolInfo.principal.email || 'principal@excellentacademyschool.in'}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-bsa-primary hover:text-bsa-secondary transition-colors mt-1"
                    >
                      <Mail className="w-3.5 h-3.5 text-bsa-secondary shrink-0" />
                      <span>{schoolInfo.principal.email || 'principal@excellentacademyschool.in'}</span>
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>

          </div>

        </div>
      </section>
    </PageTransition>
  );
};

export default PrincipalMessagePage;
