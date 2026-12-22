import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import YouTubeGallerySection from '../sections/YouTubeGallerySection';
import { Youtube } from 'lucide-react';

import PageHeader from '../components/PageHeader';
import videosHeroBg from '../assets/academy-photos/sports-meet-ribbon-cutting.jpg';

const VideoGallery = () => {
  return (
    <PageTransition>
      <SEO
        title="School Video Gallery | EXCELLENT ACADEMY, Bridgmanganj, Maharajganj"
        description="Watch recordings of science projects, annual functions, and student campus events at EXCELLENT ACADEMY, Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157."
        keywords="EXCELLENT ACADEMY videos, school activity videos Bridgmanganj, Maharajganj school video gallery"
        path="/videos"
        schemaType="VideoGallery"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Video Gallery', path: '/videos' }
        ]}
      />
      
      <PageHeader
        eyebrow="YOUTUBE VIDEO GALLERY"
        title="School Video Gallery"
        subtitle="Watch official activity recordings, science experiments, Nasha Mukt campaigns, and cultural event videos from our official channel."
        bgImage={videosHeroBg}
        bgPosition="object-[center_35%]"
      />

      <div className="py-6 bg-bsa-warmwhite text-center space-y-2">
        <h2 className="text-2xl font-extrabold text-bsa-navy font-heading">Live Science Demonstrations & Campus Events</h2>
        <h3 className="text-sm font-bold text-bsa-green uppercase tracking-wider font-heading">Subscribe to EXCELLENT ACADEMY YouTube Channel</h3>
      </div>

      <YouTubeGallerySection headingLevel="h2" subHeadingLevel="h3" />
    </PageTransition>
  );
};

export default VideoGallery;
