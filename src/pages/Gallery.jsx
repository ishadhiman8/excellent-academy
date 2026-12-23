import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, Camera } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import ImageLightbox from '../components/ImageLightbox';
import PageHeader from '../components/PageHeader';
import galleryHeroBg from '../assets/academy-photos/certificate-distribution-program.jpg';
import { allGalleryAssets } from '../data/gallery';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (item, idx) => {
    setSelectedImage(item);
    setLightboxIndex(idx);
  };

  const handlePrev = () => {
    const prevIdx = (lightboxIndex - 1 + allGalleryAssets.length) % allGalleryAssets.length;
    setLightboxIndex(prevIdx);
    setSelectedImage(allGalleryAssets[prevIdx]);
  };

  const handleNext = () => {
    const nextIdx = (lightboxIndex + 1) % allGalleryAssets.length;
    setLightboxIndex(nextIdx);
    setSelectedImage(allGalleryAssets[nextIdx]);
  };

  return (
    <PageTransition>
      <SEO
        title="School Photo Gallery | EXCELLENT ACADEMY, Maharajganj"
        description="Browse campus photo memories of science fairs, sports meets, cultural celebrations, and field trips at EXCELLENT ACADEMY in Bridgmanganj, UP - 273157."
        keywords="EXCELLENT ACADEMY photo gallery, school events photos Bridgmanganj, Maharajganj school gallery"
        path="/gallery"
        schemaType="ImageGallery"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' }
        ]}
      />
      <PageHeader
        eyebrow={`PHOTO GALLERY (${allGalleryAssets.length} IMAGES)`}
        title="School Photo Gallery"
        subtitle="Visual glimpses of active student learning, science fairs, sports meets, cultural programs, and campus life."
        bgImage={galleryHeroBg}
        bgPosition="object-[center_30%]"
      />

      {/* Main Full Image Grid */}
      <section className="py-12 md:py-20 bg-bsa-warmwhite relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-10 space-y-2">
            <h2 className="text-3xl font-extrabold text-bsa-navy font-heading">Campus Life Highlights & Science Events</h2>
            <h3 className="text-sm font-bold text-bsa-green uppercase tracking-wider font-heading">Student Practical Experiments & Demos</h3>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5 md:gap-6">
            {allGalleryAssets.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3 }}
                onClick={() => openLightbox(item, idx)}
                className="group relative rounded-2xl overflow-hidden shadow-md bg-bsa-navy h-52 sm:h-60 md:h-64 cursor-pointer border border-bsa-navy/10"
              >
                <img
                  src={item.image}
                  alt={`${item.title || 'EXCELLENT ACADEMY Campus Photo'} - Lalajot Mahulani Bridgmanganj Maharajganj UP 273157`}
                  className="w-full h-full object-cover object-top transform group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />

                {/* Subtle Hover Overlay */}
                <div className="absolute inset-0 bg-bsa-navy/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-bsa-yellow text-bsa-navy flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Lightbox Modal for Photos */}
      <ImageLightbox
        isOpen={!!selectedImage}
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasPrev={allGalleryAssets.length > 1}
        hasNext={allGalleryAssets.length > 1}
      />
    </PageTransition>
  );
};

export default Gallery;
