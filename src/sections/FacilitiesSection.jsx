import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Star, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ImageLightbox from '../components/ImageLightbox';
import { facilitiesData } from '../data/facilities';
import { fadeIn, staggerContainer } from '../utils/motionVariants';

const FacilitiesSection = ({ headingLevel = "h2" }) => {
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (facility, index) => {
    setSelectedFacility(facility);
    setLightboxIndex(index);
  };

  const handlePrev = () => {
    const prevIdx = (lightboxIndex - 1 + facilitiesData.length) % facilitiesData.length;
    setLightboxIndex(prevIdx);
    setSelectedFacility(facilitiesData[prevIdx]);
  };

  const handleNext = () => {
    const nextIdx = (lightboxIndex + 1) % facilitiesData.length;
    setLightboxIndex(nextIdx);
    setSelectedFacility(facilitiesData[nextIdx]);
  };

  return (
    <section className="py-10 md:py-16 bg-bsa-bg-neutral relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8 sm:space-y-12">
        
        {/* Header Section */}
        <SectionHeading
          eyebrow="SCHOOL INFRASTRUCTURE"
          title="Campus &"
          highlight="Facilities"
          highlightColor="primary"
          subtitle="Equipped with modern practical science apparatus, computer labs, smart classrooms, library, and safe school transportation."
          as={headingLevel}
        />

        {/* 1-Col Mobile, 2-Col Tablet, 4-Col Laptop/Desktop */}
        <motion.div
          variants={staggerContainer(0.1, 0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {facilitiesData.map((facility, index) => (
            <motion.div
              key={facility.id}
              variants={fadeIn('up', index * 0.1)}
              onClick={() => openLightbox(facility, index)}
              className="group cursor-pointer flex flex-col bg-white rounded-2xl p-2 sm:p-3 border border-bsa-primary/10 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative w-full h-36 sm:h-52 md:h-60 rounded-xl overflow-hidden mb-2 sm:mb-3 bg-gray-50">
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                {/* Hover Overlay Icon */}
                <div className="absolute inset-0 bg-bsa-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-center justify-center">
                  <div className="w-9 h-9 sm:w-12 sm:h-12 bg-white/95 rounded-full flex items-center justify-center text-bsa-primary transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-md">
                    <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5 text-bsa-primary" />
                  </div>
                </div>
              </div>

              {/* Text Content */}
              <div className="px-1 space-y-1 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] sm:text-[11px] font-extrabold tracking-widest uppercase text-bsa-secondary">
                      {facility.category}
                    </span>
                  </div>
                  <h3 className="text-xs sm:text-base font-extrabold text-bsa-primary font-heading line-clamp-2 group-hover:text-bsa-secondary transition-colors">
                    {facility.title}
                  </h3>
                  <p className="text-xs text-bsa-darktext/80 leading-relaxed line-clamp-2 font-medium font-sans">
                    {facility.shortDesc}
                  </p>
                </div>

                {facility.inChargeName && (
                  <div className="mt-2.5 pt-2.5 border-t border-gray-100 flex items-center gap-2.5">
                    <img
                      src={facility.inChargeImage}
                      alt={`${facility.inChargeName} - ${facility.inChargeRole}`}
                      className="w-9 h-9 rounded-full object-cover object-top border-2 border-bsa-accent shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-extrabold text-bsa-primary truncate font-heading">
                        {facility.inChargeName}
                      </p>
                      <p className="text-[10px] font-bold text-bsa-secondary truncate">
                        {facility.inChargeRole} {facility.inChargeQual ? `(${facility.inChargeQual})` : ''}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox Modal Component */}
        <ImageLightbox
          isOpen={!!selectedFacility}
          image={selectedFacility ? { image: selectedFacility.image, title: selectedFacility.title, caption: selectedFacility.fullDesc } : null}
          onClose={() => setSelectedFacility(null)}
          onPrev={handlePrev}
          onNext={handleNext}
          hasPrev={true}
          hasNext={true}
        />

      </div>
    </section>
  );
};

export default FacilitiesSection;
