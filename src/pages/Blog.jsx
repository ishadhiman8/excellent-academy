import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import blogHeroBg from '../assets/academy-photos/excursion-steps-group.jpg';
import BlogSection from '../sections/BlogSection';

const Blog = () => {
  return (
    <PageTransition>
      <SEO
        title="School Blog & Articles | EXCELLENT ACADEMY, Maharajganj"
        description="Read educational articles, UP Board exam preparation tips, value education insights, and campus stories from EXCELLENT ACADEMY, Lalajot Mahulani, Bridgmanganj, Maharajganj."
        keywords="EXCELLENT ACADEMY blog, UP Board study tips maharajganj, value education articles, school blog bridgmanganj"
        path="/blog"
        schemaType="Blog"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' }
        ]}
      />

      <PageHeader
        eyebrow="SCHOOL BLOG & INSIGHTS"
        title="EXCELLENT ACADEMY Blog"
        subtitle="Articles, study tips, and reflections on ethics, UP Board learning, and holistic student development."
        bgImage={blogHeroBg}
        bgPosition="object-[center_45%]"
      />

      <BlogSection showAllGrid={true} />
    </PageTransition>
  );
};

export default Blog;
