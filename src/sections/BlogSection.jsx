import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Calendar, Clock, ArrowRight, BookOpen, User } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { blogPosts } from '../data/blogs';
import { fadeIn } from '../utils/motionVariants';

const BlogCard = ({ post }) => (
  <article className="bg-bsa-bg-neutral hover:bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-bsa-primary/10 flex flex-col justify-between w-full h-full group">
    <Link to={`/blog/${post.id}`} className="flex flex-col flex-grow justify-between">
      <div>
        <div className="relative h-44 sm:h-48 overflow-hidden bg-bsa-bg-light">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 bg-bsa-accent text-bsa-primary font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
            {post.category}
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-2.5">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-bsa-muted">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-bsa-secondary shrink-0" />
              {post.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-bsa-primary shrink-0" />
              {post.readTime}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-extrabold text-bsa-primary group-hover:text-bsa-secondary transition-colors leading-snug font-heading line-clamp-2">
            {post.title}
          </h3>

          <p className="text-xs text-bsa-darktext/80 leading-relaxed font-sans line-clamp-3 text-justify">
            {post.excerpt}
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 border-t border-bsa-primary/10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-bsa-muted min-w-0 truncate">
          <User className="w-3.5 h-3.5 text-bsa-primary shrink-0" />
          <span className="truncate">{post.author}</span>
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-bsa-primary group-hover:text-bsa-secondary shrink-0">
          <span>Read</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  </article>
);

const BlogSection = ({ isDark = false, showAllGrid = false }) => {
  return (
    <section
      id="blog"
      className={`py-12 md:py-16 relative overflow-hidden border-t border-bsa-primary/10 ${isDark ? 'bg-bsa-bg-light' : 'bg-white'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="SCHOOL BLOG & INSIGHTS"
          title="Articles, Tips &"
          highlight="Campus Stories"
          highlightColor="primary"
          subtitle="Thoughtful perspectives from EXCELLENT ACADEMY educators on UP Board study habits, character building, and holistic student growth."
          as="h2"
        />

        {showAllGrid ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 pt-8">
            {blogPosts.map((post, idx) => (
              <motion.div
                key={post.id}
                variants={fadeIn('up', idx * 0.06)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex"
              >
                <BlogCard post={post} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="pt-8">
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={24}
              slidesPerView={1}
              loop={true}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
              }}

              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
                1280: { slidesPerView: 4 }
              }}
              className="pb-12 [&_.swiper-wrapper]:items-stretch"
            >
              {blogPosts.map((post) => (
                <SwiperSlide key={post.id} className="!h-auto flex">
                  <BlogCard post={post} />
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="mt-4 text-center">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-bsa-accent hover:bg-bsa-accent/90 text-bsa-primary font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-sm hover:shadow-md transition-all"
              >
                <BookOpen className="w-4 h-4" />
                <span>View All {blogPosts.length} School Blog Articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogSection;
