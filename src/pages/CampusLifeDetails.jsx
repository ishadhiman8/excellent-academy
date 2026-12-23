import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Camera,
  MapPin,
  Users,
  Tag,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import { campusActivities } from '../data/campusLife';

const CampusLifeDetails = () => {
  const { id } = useParams();
  const activity = campusActivities.find((item) => item.id === id);

  if (!activity) {
    return (
      <PageTransition>
        <SEO
          title="Campus Activity Not Found | EXCELLENT ACADEMY, 273157"
          description="The campus activity you requested could not be found. Explore sports meets, workshops, celebrations, and student life at EXCELLENT ACADEMY Bridgmanganj."
          noIndex={true}
        />
        <PageHeader
          eyebrow="CAMPUS LIFE"
          title="Activity Not Found"
          subtitle="Explore student life, sports, ethics workshops, and campus celebrations at EXCELLENT ACADEMY."
        />
        <section className="py-16 bg-bsa-warmwhite text-center px-4">
          <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 shadow-bsa-card border border-bsa-primary/10 space-y-4">
            <h2 className="text-2xl font-extrabold text-bsa-primary font-heading">
              Activity Not Found
            </h2>
            <p className="text-sm text-bsa-muted">
              The campus activity you requested may have been moved or updated.
            </p>
            <Link
              to="/campus-life"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-bsa-primary text-white font-bold text-sm hover:bg-bsa-navy-dark transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-bsa-accent" />
              <span>Back to Campus Life</span>
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const relatedActivities = campusActivities.filter((item) => item.id !== activity.id);

  return (
    <PageTransition>
      <SEO
        title={`${activity.title} | Campus Life - EXCELLENT ACADEMY`}
        description={activity.desc}
        keywords={`${activity.title}, ${activity.category}, EXCELLENT ACADEMY campus life, Bridgmanganj Maharajganj school`}
        path={`/campus-life/${activity.id}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Campus Life', path: '/campus-life' },
          { name: activity.title, path: `/campus-life/${activity.id}` }
        ]}
      />

      <PageHeader
        eyebrow={activity.category.toUpperCase()}
        title={activity.title}
        subtitle={activity.desc}
        bgImage={activity.image}
        bgPosition="object-[center_28%]"
      />

      <section className="py-12 md:py-16 bg-bsa-warmwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Breadcrumb Return Links */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/campus-life"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-bsa-primary hover:text-bsa-secondary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Campus Life</span>
            </Link>
            <span className="text-gray-300">|</span>
            <Link
              to="/gallery"
              className="text-xs sm:text-sm font-bold text-bsa-muted hover:text-bsa-primary transition-colors"
            >
              Full Photo Gallery
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Activity Detail Column */}
            <article className="lg:col-span-8 bg-white rounded-3xl overflow-hidden shadow-bsa-card border border-bsa-primary/10">
              <div className="relative h-64 sm:h-80 md:h-[420px] w-full overflow-hidden bg-bsa-bg-neutral">
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2 flex-wrap">
                  <span className="bg-bsa-yellow text-bsa-navy font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                    <Tag className="w-3.5 h-3.5 text-bsa-primary" />
                    {activity.category}
                  </span>
                  <span className="bg-white/95 text-bsa-primary font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                    <Camera className="w-3.5 h-3.5 text-bsa-secondary" />
                    Campus Activity
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="flex flex-wrap gap-4 sm:gap-6 pb-5 border-b border-gray-100 text-xs sm:text-sm text-bsa-muted font-semibold">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-bsa-primary shrink-0" />
                    <span>{activity.participants}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-bsa-secondary shrink-0" />
                    <span>{activity.location}</span>
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-bsa-primary font-heading leading-tight">
                  {activity.title}
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-bsa-darktext/85 leading-relaxed font-sans text-justify">
                  {activity.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {activity.highlights && (
                  <div className="bg-bsa-softgray/60 rounded-2xl p-5 sm:p-6 border border-bsa-primary/10 space-y-3">
                    <h3 className="text-base sm:text-lg font-extrabold text-bsa-primary font-heading flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-bsa-accent" />
                      <span>Activity Highlights</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activity.highlights.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-bsa-darktext font-semibold">
                          <CheckCircle2 className="w-4 h-4 text-bsa-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    to="/admissions#admission-form"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-bsa-accent text-bsa-primary font-extrabold text-xs sm:text-sm hover:bg-bsa-accent/90 transition-colors shadow-sm"
                  >
                    <span>Apply for Admissions</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/campus-life"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-bsa-bg-neutral text-bsa-primary font-bold text-xs sm:text-sm hover:bg-bsa-softgray transition-colors border border-bsa-primary/15"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>All Campus Activities</span>
                  </Link>
                </div>
              </div>
            </article>

            {/* Sidebar: More Campus Activities */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-3xl p-6 shadow-bsa-card border border-bsa-primary/10 space-y-4">
                <div className="flex items-center gap-2 text-bsa-primary pb-2 border-b border-gray-100">
                  <Camera className="w-5 h-5 text-bsa-secondary" />
                  <h3 className="text-lg font-extrabold font-heading">More Campus Activities</h3>
                </div>

                <div className="space-y-3">
                  {relatedActivities.map((rel) => (
                    <Link
                      key={rel.id}
                      to={`/campus-life/${rel.id}`}
                      className="flex gap-3 p-3 rounded-2xl bg-bsa-bg-neutral hover:bg-bsa-softgray/70 border border-bsa-primary/10 transition-colors group"
                    >
                      <img
                        src={rel.image}
                        alt={rel.title}
                        className="w-20 h-16 rounded-xl object-cover object-top shrink-0"
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-bsa-secondary block">
                          {rel.category}
                        </span>
                        <h4 className="text-xs sm:text-sm font-extrabold text-bsa-primary group-hover:text-bsa-secondary transition-colors line-clamp-2 font-heading">
                          {rel.title}
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default CampusLifeDetails;
