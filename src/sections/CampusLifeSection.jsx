import React from 'react';
import { motion } from 'framer-motion';
import { Camera, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import { campusActivities } from '../data/campusLife';

const CampusLifeSection = ({ headingLevel = "h4" }) => {
  return (
    <section className="py-10 md:py-16 bg-bsa-bg-light relative overflow-hidden border-t border-bsa-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading
          eyebrow="STUDENT VIBRANCY"
          title="Life at"
          highlight="EXCELLENT ACADEMY"
          highlightColor="primary"
          subtitle="Explore the daily energy, celebrations, and collaborative learning moments across our campus."
          as={headingLevel}
        />

        {/* 1-Col Mobile, 2-Col Tablet, 3-Col Laptop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 pt-8 sm:pt-12">
          {campusActivities.map((slide, index) => (
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="institutional-card bg-white flex flex-col group overflow-hidden border border-bsa-primary/10 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <Link
                to={`/campus-life/${slide.id}`}
                className="block relative h-36 sm:h-56 md:h-60 overflow-hidden bg-bsa-bg-light p-1"
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover object-top rounded-xl group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-white/95 backdrop-blur-md text-bsa-primary text-[9px] sm:text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider border border-bsa-primary/10 shadow-sm">
                  {slide.category}
                </div>
              </Link>

              <div className="p-3 sm:p-5 flex flex-col justify-between flex-1 space-y-3">
                <div className="space-y-1.5">
                  <Link to={`/campus-life/${slide.id}`} className="block">
                    <h3 className="text-xs sm:text-base md:text-lg font-bold text-bsa-primary font-heading group-hover:text-bsa-secondary transition-colors line-clamp-2">
                      {slide.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-bsa-darktext/80 leading-relaxed font-sans line-clamp-2">
                    {slide.desc}
                  </p>
                </div>

                <div className="pt-2.5 sm:pt-3 border-t border-bsa-primary/10 flex items-center justify-between text-[10px] sm:text-xs font-extrabold">
                  <span className="flex items-center gap-1 text-bsa-darktext/70">
                    <Camera className="w-3.5 h-3.5 text-bsa-secondary shrink-0" />
                    Campus Activity
                  </span>
                  <Link
                    to={`/campus-life/${slide.id}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-bsa-accent hover:bg-bsa-accent/90 text-bsa-primary font-extrabold transition-all shadow-xs"
                  >
                    <span>View</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CampusLifeSection;
