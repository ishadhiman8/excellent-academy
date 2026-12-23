import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  User,
  Tag,
  CheckCircle2,
  Sparkles,
  BookOpen,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import { newsAndEvents } from '../data/events';

const NewsDetails = () => {
  const { id } = useParams();
  const article = newsAndEvents.find((item) => item.id === id);

  if (!article) {
    return (
      <PageTransition>
        <SEO
          title="News Update Not Found | EXCELLENT ACADEMY, UP - 273157"
          description="The news update you requested could not be found. Browse official announcements, school circulars, and upcoming campus events at EXCELLENT ACADEMY today."
          noIndex={true}
        />
        <PageHeader
          eyebrow="NEWS & UPDATES"
          title="Announcement Not Found"
          subtitle="Explore our latest school news, events, and academic announcements."
        />
        <section className="py-16 bg-bsa-warmwhite text-center px-4">
          <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 shadow-bsa-card border border-bsa-primary/10 space-y-4">
            <h2 className="text-2xl font-extrabold text-bsa-primary font-heading">
              Update Not Found
            </h2>
            <p className="text-sm text-bsa-muted">
              The news article or event you are looking for may have been moved or updated.
            </p>
            <Link
              to="/news"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-bsa-primary text-white font-bold text-sm hover:bg-bsa-navy-dark transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-bsa-accent" />
              <span>Back to All News & Events</span>
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const relatedUpdates = newsAndEvents.filter((item) => item.id !== article.id);

  return (
    <PageTransition>
      <SEO
        title={`${article.title} | EXCELLENT ACADEMY`}
        description={article.summary}
        keywords={`${article.title}, ${article.category}, EXCELLENT ACADEMY news, Lalajot Mahulani Bridgmanganj Maharajganj school events`}
        path={`/news/${article.id}`}
        type="article"
        articleMeta={{
          publishedTime: article.date,
          author: article.organizer || 'EXCELLENT ACADEMY',
          section: article.category
        }}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'News & Events', path: '/news' },
          { name: article.title, path: `/news/${article.id}` }
        ]}
        extraSchema={{
          '@type': 'NewsArticle',
          headline: article.title,
          description: article.summary,
          datePublished: article.date,
          author: {
            '@type': 'Organization',
            name: article.organizer || 'EXCELLENT ACADEMY'
          },
          publisher: { '@id': 'https://excellentacademyschool.in/#school' },
          mainEntityOfPage: `https://excellentacademyschool.in/news/${article.id}`
        }}
      />

      <PageHeader
        eyebrow={article.category.toUpperCase()}
        title={article.title}
        subtitle={article.summary}
        bgImage={article.image}
        bgPosition="object-[center_30%]"
      />

      <section className="py-12 md:py-16 bg-bsa-warmwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Back Breadcrumb */}
          <div>
            <Link
              to="/news"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-bsa-primary hover:text-bsa-secondary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to News & Events</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Article Column */}
            <article className="lg:col-span-8 bg-white rounded-3xl overflow-hidden shadow-bsa-card border border-bsa-primary/10">
              {/* Featured Photo (object-top so faces are never cropped) */}
              <div className="relative h-64 sm:h-80 md:h-[420px] w-full overflow-hidden bg-bsa-bg-neutral">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2 flex-wrap">
                  <span className="bg-bsa-yellow text-bsa-navy font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                    <Tag className="w-3.5 h-3.5 text-bsa-primary" />
                    {article.category}
                  </span>
                  <span className="bg-white/95 text-bsa-primary font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                    <Calendar className="w-3.5 h-3.5 text-bsa-secondary" />
                    {article.date}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-10 space-y-6">
                {/* Venue & Organizer Meta */}
                {(article.venue || article.organizer) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-bsa-softgray border border-bsa-navy/10 text-xs sm:text-sm">
                    {article.venue && (
                      <div className="flex items-center gap-3 text-bsa-navy font-semibold">
                        <MapPin className="w-5 h-5 text-bsa-yellow shrink-0" />
                        <div>
                          <span className="font-bold block text-gray-500 uppercase text-[10px]">
                            Venue
                          </span>
                          <span>{article.venue}</span>
                        </div>
                      </div>
                    )}
                    {article.organizer && (
                      <div className="flex items-center gap-3 text-bsa-navy font-semibold">
                        <User className="w-5 h-5 text-bsa-green shrink-0" />
                        <div>
                          <span className="font-bold block text-gray-500 uppercase text-[10px]">
                            Organized By
                          </span>
                          <span>{article.organizer}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Summary Callout */}
                <div className="p-4 sm:p-5 rounded-2xl bg-bsa-yellow/15 border-l-4 border-bsa-yellow text-sm sm:text-base font-bold text-bsa-navy leading-relaxed flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-bsa-navy shrink-0 mt-0.5" />
                  <p>"{article.summary}"</p>
                </div>

                {/* Article Paragraphs */}
                <div className="space-y-4 text-sm sm:text-base text-bsa-darktext/85 leading-relaxed font-normal">
                  {article.fullDetails ? (
                    article.fullDetails.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))
                  ) : (
                    <p>{article.content}</p>
                  )}
                </div>

                {/* Event Highlights */}
                {article.highlights && article.highlights.length > 0 && (
                  <div className="space-y-4 pt-6 border-t border-gray-200">
                    <h2 className="text-base sm:text-lg font-extrabold text-bsa-navy uppercase tracking-wider flex items-center gap-2 font-heading">
                      <Sparkles className="w-5 h-5 text-bsa-yellow" />
                      Key Event Highlights & Objectives
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {article.highlights.map((highlight, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-bsa-darktext bg-bsa-softgray p-3.5 rounded-2xl border border-bsa-navy/10"
                        >
                          <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>

            {/* Sidebar Column */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="bg-white rounded-3xl p-6 shadow-bsa-card border border-bsa-primary/10 space-y-4">
                <h3 className="text-lg font-extrabold text-bsa-primary font-heading border-b border-gray-100 pb-3">
                  More School Updates
                </h3>
                <div className="space-y-4">
                  {relatedUpdates.map((rel) => (
                    <Link
                      key={rel.id}
                      to={`/news/${rel.id}`}
                      className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-bsa-bg-neutral transition-colors group"
                    >
                      <img
                        src={rel.image}
                        alt={rel.title}
                        className="w-20 h-16 rounded-xl object-cover object-top shrink-0"
                      />
                      <div className="space-y-1 min-w-0">
                        <span className="text-[10px] font-extrabold uppercase text-bsa-secondary block">
                          {rel.category}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-bsa-primary group-hover:text-bsa-secondary transition-colors line-clamp-2 font-heading">
                          {rel.title}
                        </h4>
                        <span className="text-[11px] text-bsa-muted flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-bsa-accent" />
                          {rel.date}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-bsa-primary text-white rounded-3xl p-6 shadow-bsa-card space-y-4">
                <h3 className="text-lg font-extrabold text-bsa-accent font-heading">
                  Have Questions or Want to Visit?
                </h3>
                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                  Visit EXCELLENT ACADEMY at Lalajot Mahulani, Bridgmanganj, Maharajganj, UP - 273157 or apply online.
                </p>
                <div className="flex flex-col gap-2.5">
                  <Link
                    to="/admissions"
                    className="w-full py-2.5 px-4 rounded-xl bg-bsa-accent text-bsa-primary font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-bsa-yellow transition-colors"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="w-full py-2.5 px-4 rounded-xl bg-white/10 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-white/20 transition-colors border border-white/20"
                  >
                    <span>Contact Campus</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default NewsDetails;
