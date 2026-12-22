import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { teamMembers } from '../data/team';
import { staggerContainer } from '../utils/motionVariants';

const FacultyTeamSection = ({
  isPage = false,
  eyebrow = 'EXPERT EDUCATORS & LEADERSHIP',
  title = 'Meet Our Dedicated',
  highlight = 'Leadership & Staff',
  subtitle = 'Experienced leadership, coordinators, lab specialists, and educators dedicated to conceptual learning, campus facilities, and student welfare at EXCELLENT ACADEMY.'
}) => {
  return (
    <section className={`py-16 md:py-24 relative overflow-hidden ${isPage ? 'bg-bsa-warmwhite' : 'bg-bsa-softgray'}`}>
      {/* Background Orbital Glows */}
      <div className="absolute top-10 right-0 w-72 h-72 bg-bsa-yellow/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-bsa-green/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Section Header */}
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          highlight={highlight}
          highlightColor="yellow"
          subtitle={subtitle}
          as="h2"
        />

        {/* Staff Grid */}
        <motion.div
          variants={staggerContainer(0.08, 0.04)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {teamMembers.map((member) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl overflow-hidden shadow-bsa-card hover:shadow-2xl border border-bsa-navy/10 hover:border-bsa-yellow transition-all duration-300 flex flex-col group"
            >
              {/* Image Container */}
              <div className="relative w-full h-[220px] sm:h-[280px] md:h-[350px] bg-bsa-navy/5 overflow-hidden">
                <img
                  src={member.image}
                  alt={`${member.name} - ${member.role}`}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                {member.role && (
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex">
                    <span className="px-2.5 py-1 rounded-full bg-bsa-accent text-bsa-primary font-black text-[10px] sm:text-[11px] uppercase tracking-wider shadow-md truncate">
                      {member.role}
                    </span>
                  </div>
                )}
              </div>

              {/* Staff Name, Qualification & Department */}
              <div className="p-3.5 sm:p-4 bg-white text-center border-t border-gray-100 flex-1 flex flex-col items-center justify-center space-y-1">
                <h3 className="text-sm sm:text-base md:text-lg font-extrabold text-bsa-navy group-hover:text-bsa-green transition-colors leading-snug font-heading">
                  {member.name}
                </h3>
                {member.hindiLabel && (
                  <p className="text-[11px] font-bold text-bsa-secondary">{member.hindiLabel}</p>
                )}
                {member.qualification && (
                  <div className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-bsa-primary/85 bg-bsa-bg-neutral px-2.5 py-0.5 rounded-full border border-bsa-primary/10">
                    <GraduationCap className="w-3 h-3 text-bsa-secondary shrink-0" />
                    <span>{member.qualification}</span>
                  </div>
                )}
                {member.department && (
                  <p className="text-[10px] sm:text-[11px] text-bsa-muted font-medium leading-snug pt-0.5">
                    {member.department}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FacultyTeamSection;
