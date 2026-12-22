import React from 'react';
import { motion } from 'framer-motion';
import { Quote, ShieldCheck } from 'lucide-react';
import { fadeIn } from '../utils/motionVariants';
import { schoolInfo } from '../data/navigation';
import directorImg from '../assets/staff/sanjay-kumar-chaurasia.jpg';
import principalImg from '../assets/staff/ashok-kumar.jpg';

const PrincipalMessage = () => {
  const director = schoolInfo.director || {
    name: 'Sanjay Kumar Chaurasia',
    role: 'Director',
    qualification: 'M.A., B.Ed. (TET)'
  };

  return (
    <section className="py-16 md:py-24 bg-bsa-primary text-white relative overflow-hidden">
      {/* Background Orbital Orbs */}
      <div className="absolute -top-10 -left-10 w-96 h-96 orbital-ring-yellow opacity-15 pointer-events-none"></div>
      <div className="absolute -bottom-10 -right-10 w-96 h-96 orbital-ring opacity-15 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* LEFT: DIRECTOR THEN PRINCIPAL PROFILE CARD */}
          <motion.div
            variants={fadeIn('right', 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl bg-bsa-accent/20 transform -rotate-3 border border-bsa-accent/30"></div>

              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-bsa-navy-dark p-6 space-y-6">

                {/* 1. DIRECTOR */}
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-bsa-accent to-bsa-gold p-0.5 shadow-md shrink-0 overflow-hidden">
                    <img
                      src={directorImg}
                      alt={`${director.name} - Director of EXCELLENT ACADEMY`}
                      className="w-full h-full rounded-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-white font-heading">{director.name}</h3>
                    <p className="text-xs font-bold text-bsa-accent uppercase">{director.role}</p>
                    <p className="text-[11px] text-gray-300 font-medium leading-tight mt-1">{director.qualification}</p>
                  </div>
                </div>

                {/* 2. PRINCIPAL */}
                <div className="border-t border-white/10 pt-4 space-y-3">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-bsa-green to-bsa-accent p-0.5 shadow-md shrink-0 overflow-hidden">
                      <img
                        src={principalImg}
                        alt={`${schoolInfo.principal.name} - Principal of EXCELLENT ACADEMY`}
                        className="w-full h-full rounded-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <h4 className="text-base font-extrabold text-white font-heading">{schoolInfo.principal.name}</h4>
                      <p className="text-xs font-bold text-bsa-accent uppercase">{schoolInfo.principal.role}</p>
                      <p className="text-[11px] text-gray-300 font-medium">{schoolInfo.principal.qualification}</p>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/10 text-center border border-white/10 text-xs font-bold text-bsa-accent uppercase tracking-widest flex items-center justify-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-bsa-accent" />
                  <span>{schoolInfo.tagline}</span>
                </div>

              </div>
            </div>
          </motion.div>

          {/* RIGHT: MESSAGE FROM DIRECTOR & PRINCIPAL */}
          <motion.div
            variants={fadeIn('left', 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-bsa-accent uppercase">
              <Quote className="w-4 h-4 text-bsa-accent" />
              <span>DIRECTOR &amp; PRINCIPAL&apos;S MESSAGE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight font-heading">
              "Education is not just acquiring degrees, but building character, intellect, and ethical responsibility."
            </h2>

            <div className="space-y-4 text-gray-200 text-base leading-relaxed font-normal">
              <p>
                Welcome to <strong>EXCELLENT ACADEMY</strong>. Since our establishment in Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157, our commitment has been unwavering: to provide a vibrant, safe, and activity-driven educational environment where curiosity is celebrated.
              </p>
              <p>
                We believe that early exposure to practical science experiments, interactive digital tools, and ethical values equips children with problem-solving resilience. Our goal is to cultivate balanced individuals who excel academically and contribute positively to society.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-base font-extrabold text-white">
                  {director.name} (Director) &amp; {schoolInfo.principal.name} (Principal)
                </div>
                <div className="text-xs text-bsa-accent">Leadership Team • EXCELLENT ACADEMY</div>
              </div>

              <div className="px-4 py-2 rounded-xl bg-bsa-accent text-bsa-primary font-black text-xs uppercase tracking-wider">
                Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default PrincipalMessage;
