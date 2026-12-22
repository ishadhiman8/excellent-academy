import React from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import NewsEventsSection from '../sections/NewsEventsSection';
import BlogSection from '../sections/BlogSection';
import { newsAndEvents } from '../data/events';
import { Calendar, ArrowRight } from 'lucide-react';

import PageHeader from '../components/PageHeader';
import newsHeroBg from '../assets/academy-photos/annual-sports-certificates-medals.jpg';

const News = () => {
  return (
    <PageTransition>
      <SEO
        title="News, Events & Blog | EXCELLENT ACADEMY, Bridgmanganj, Maharajganj"
        description="Stay updated with announcements, school events, exam schedules, and campus articles at EXCELLENT ACADEMY, Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157."
        keywords="EXCELLENT ACADEMY news, Bridgmanganj school events, Maharajganj school circulars and updates"
        path="/news"
        schemaType="CollectionPage"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'News & Events', path: '/news' }
        ]}
      />

      <PageHeader
        eyebrow="UPDATES, EVENTS & BLOG"
        title="News, Events & Blog"
        subtitle="Stay updated with official school announcements, events, sports meets, and educational blog articles."
        bgImage={newsHeroBg}
        bgPosition="object-[center_25%]"
      />

      <div className="py-4 bg-bsa-softgray text-center space-y-1">
        <h3 className="text-xl font-extrabold text-bsa-navy font-heading">Official School Circulars & Calendar</h3>
      </div>

      <NewsEventsSection />

      {/* Detailed News List */}
      <section className="py-8 bg-bsa-warmwhite">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-bsa-navy border-b border-bsa-navy/10 pb-4 font-heading">
              Recent Announcements Detail
            </h2>
            <h3 className="text-xs font-bold text-bsa-green uppercase tracking-wider font-heading">
              Community & Cultural Events Log
            </h3>
          </div>

          <div className="space-y-4">
            {newsAndEvents.map((item) => (
              <Link
                key={item.id}
                to={`/news/${item.id}`}
                className="bg-white rounded-3xl p-4 sm:p-6 shadow-bsa-card border border-bsa-navy/10 flex flex-col md:flex-row gap-6 items-center hover:border-bsa-yellow transition-all duration-300 group"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full md:w-64 h-48 rounded-2xl object-cover object-top group-hover:scale-102 transition-transform duration-300"
                />
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-3 text-xs font-bold text-bsa-muted">
                    <span className="bg-bsa-yellow/20 text-bsa-navy px-2.5 py-1 rounded-full uppercase">{item.category}</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-bsa-yellow" />
                      {item.date}
                    </span>
                  </div>
                  <h4 className="text-xl font-extrabold text-bsa-navy group-hover:text-bsa-green transition-colors font-heading">{item.title}</h4>
                  <p className="text-sm text-bsa-darktext/80 leading-relaxed font-normal">{item.content}</p>

                  <div className="pt-2">
                    <span className="px-4 py-2 rounded-xl bg-bsa-primary text-white group-hover:bg-bsa-navy-dark text-xs font-bold inline-flex items-center gap-2 transition-colors shadow-sm">
                      <span>Read Full Update & Highlights</span>
                      <ArrowRight className="w-3.5 h-3.5 text-bsa-yellow" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BlogSection isDark={true} />
    </PageTransition>
  );
};

export default News;
