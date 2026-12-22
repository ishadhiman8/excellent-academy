import React from 'react';
import bannerBg from '../assets/academy-photos/faculty-group-photo.jpg';

const PageHeader = ({
  eyebrow,
  title,
  subtitle,
  bgImage = bannerBg,
  bgPosition = 'object-[center_25%]'
}) => {
  return (
    <div className="relative py-6 sm:py-10 md:py-10 overflow-hidden border-b-4 border-bsa-accent bg-bsa-navy-dark text-white min-h-[210px] sm:min-h-[280px] md:min-h-[340px] flex items-center">
      {/* Background Banner Image Placed on Right Side */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[70%] lg:w-[68%] overflow-hidden pointer-events-none">
        <img
          src={bgImage}
          alt={typeof title === 'string' ? title : 'EXCELLENT ACADEMY'}
          className={`w-full h-full object-cover ${bgPosition} opacity-80 md:opacity-95`}
        />
        {/* Smooth Left-to-Right Blend into Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-bsa-navy-dark via-bsa-navy-dark/45 md:via-bsa-navy-dark/25 md:via-20% to-transparent" />
      </div>

      {/* Left Side Gradient Protection for Crisp Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-bsa-navy-dark via-bsa-navy-dark/70 md:via-bsa-navy-dark/25 md:via-38% to-transparent pointer-events-none" />

      {/* Content Container - Aligned across Mobile, Tablet & Laptop */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left w-full">
        <div className="inline-flex flex-col items-start space-y-2 sm:space-y-2.5 max-w-full sm:max-w-xl lg:max-w-2xl">
          {eyebrow && (
            <span className="text-[10px] sm:text-xs font-extrabold text-bsa-accent uppercase tracking-widest bg-bsa-primary/95 px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full border border-bsa-accent/40 shadow-md">
              {eyebrow}
            </span>
          )}

          {/* Light Ivory Rounded Box */}
          <div className="bg-bsa-bg-light/95 backdrop-blur-md px-3 sm:px-5 py-2 sm:py-2.5 rounded-tr-[22px] rounded-bl-[22px] sm:rounded-tr-[28px] sm:rounded-bl-[28px] rounded-tl-lg rounded-br-lg shadow-xl border border-bsa-gold/50 transition-transform duration-300 hover:scale-[1.02]">
            <h1 className="text-sm sm:text-xl md:text-2xl font-extrabold text-bsa-primary font-heading tracking-tight leading-tight">
              {title}
            </h1>
          </div>

          {subtitle && (
            <div className="bg-bsa-primary/95 backdrop-blur-md max-w-xs sm:max-w-lg px-3 py-1.5 rounded-xl sm:rounded-2xl border border-white/20 shadow-md">
              <p className="text-[11px] sm:text-sm text-gray-100 font-medium leading-relaxed font-sans">
                {subtitle}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PageHeader;
