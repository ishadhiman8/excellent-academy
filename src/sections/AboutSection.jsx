import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Target, Heart, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { fadeIn, staggerContainer } from '../utils/motionVariants';
import { schoolInfo } from '../data/navigation';
import image2 from "../assets/academy-photos/principal-office-briefing.jpg";
import image1 from "../assets/academy-photos/girls-students-faculty-group.jpg";

const AboutSection = () => {
  return (
    <section className="py-10 md:py-14 bg-bsa-bg-neutral relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">

        <SectionHeading
          eyebrow="ABOUT EXCELLENT ACADEMY"
          title="Growing Curious Minds with Knowledge,"
          highlight="Values & Purpose"
          highlightColor="navy"
          subtitle="EXCELLENT ACADEMY is widely recognized as the best school in Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157 for activity-based education, student discipline, and ethical character development."
          as="h2"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">

          {/* LEFT: LAYERED IMAGE COLLAGE */}
          <motion.div
            variants={fadeIn('right', 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-6 relative pb-0 sm:pb-6"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">

              {/* Yellow & Green Decorative Shapes */}
              <div className="absolute -top-6 -left-6 w-44 h-44 bg-bsa-accent/20 rounded-full blur-xl pointer-events-none"></div>
              <div className="absolute -bottom-6 -right-6 w-44 h-44 bg-bsa-green/20 rounded-full blur-xl pointer-events-none"></div>

              {/* Main Primary Image */}
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-bsa-card bg-bsa-bg-light">
                <img
                  src={image1}
                  alt="EXCELLENT ACADEMY Students & Faculty on Campus"
                  className="w-full h-[400px] sm:h-[460px] lg:h-[500px] object-cover object-top"
                />
              </div>

              {/* Smaller Overlapping Image */}
              <div className="hidden sm:block sm:absolute -bottom-8 -right-4 lg:-right-8 w-1/2 lg:w-3/5 rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
                <img
                  src={image2}
                  alt="Student guidance and mentorship at EXCELLENT ACADEMY"
                  className="w-full h-40 lg:h-48 object-cover object-[center_35%]"
                />
              </div>

              {/* Compact Top-Left Floating Title Badge */}
              <div className="absolute top-2 left-2 sm:top-3 sm:-left-5 bg-bsa-primary text-white px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl shadow-lg border border-bsa-accent inline-flex items-center gap-1.5 z-10">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-bsa-accent shrink-0" />
                <span className="text-[10px] sm:text-xs font-extrabold text-bsa-accent whitespace-nowrap leading-none">
                  Education With Ethics
                </span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: STORY & PHILOSOPHY CONTENT */}
          <motion.div
            variants={staggerContainer(0.2, 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-4"
          >
            <motion.div variants={fadeIn('up', 0.1)} className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-bsa-primary leading-snug">
                Nurturing Tomorrow's Innovators & Ethical Citizens
              </h3>
              <p className="text-base text-bsa-darktext/80 leading-relaxed text-justify">
                At EXCELLENT ACADEMY, we believe education is not merely the memorization of facts, but the ignition of curiosity and the cultivation of strong moral character.
              </p>
              <p className="text-base text-bsa-darktext/80 leading-relaxed text-justify">
                Our curriculum weaves together rigorous academic learning with daily ethical lessons, preparing young learners for lifelong success.
              </p>
            </motion.div>

            {/* Mission & Philosophy Grid */}
            <motion.div variants={fadeIn('up', 0.2)} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-bsa-bg-neutral border-l-4 border-bsa-accent space-y-1.5 border border-gray-100">
                <div className="flex items-center gap-2 text-bsa-primary font-bold text-sm">
                  <Target className="w-4 h-4 text-bsa-primary" />
                  <span>Our Vision</span>
                </div>
                <p className="text-xs text-bsa-muted leading-relaxed font-medium">
                  To inspire every student to question, experiment, and innovate while upholding timeless ethical principles.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-bsa-bg-neutral border-l-4 border-bsa-green space-y-1.5 border border-gray-100">
                <div className="flex items-center gap-2 text-bsa-primary font-bold text-sm">
                  <Heart className="w-4 h-4 text-bsa-green" />
                  <span>Our Ethics Philosophy</span>
                </div>
                <p className="text-xs text-bsa-muted leading-relaxed font-medium">
                  Instilling empathy, truthfulness, environmental care, and respect across all school activities.
                </p>
              </div>
            </motion.div>

            {/* Director Leadership Highlight */}
            <motion.div variants={fadeIn('up', 0.3)}>
              <Link to="/principal-message" className="p-3.5 sm:p-4 rounded-2xl bg-bsa-primary text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 hover:bg-bsa-primary/90 transition-colors group shadow-md">
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-bsa-accent uppercase tracking-wider">Academic Leadership</div>
                  <div className="text-sm font-extrabold text-white">{schoolInfo.director?.name || 'Sanjay Kumar Chaurasia'}</div>
                  <div className="text-[11px] text-gray-300">{schoolInfo.director?.role || 'Director'} ({schoolInfo.director?.qualification || 'M.A., B.Ed. (TET)'})</div>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-bsa-accent text-bsa-primary font-extrabold text-xs shrink-0 self-start sm:self-center group-hover:scale-105 transition-transform flex items-center gap-1">
                  <span>Director  Message</span>
                  <span>→</span>
                </div>
              </Link>
            </motion.div>

            {/* Action CTA */}
            <motion.div variants={fadeIn('up', 0.4)} className="pt-2">
              <Link to="/about">
                <Button variant="navy" size="md" icon={ArrowRight}>
                  Discover Our Full Story
                </Button>
              </Link>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
