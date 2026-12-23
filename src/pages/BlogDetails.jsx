import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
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
import { blogPosts } from '../data/blogs';

const BlogDetails = () => {
  const { id } = useParams();
  const post = blogPosts.find((item) => item.id === id);

  if (!post) {
    return (
      <PageTransition>
        <SEO
          title="Blog Article Not Found | EXCELLENT ACADEMY, UP 273157"
          description="The school blog article you requested could not be found. Explore UP Board exam tips, value education articles, and campus stories at EXCELLENT ACADEMY."
          noIndex={true}
        />
        <PageHeader
          eyebrow="SCHOOL BLOG"
          title="Article Not Found"
          subtitle="Explore our educational articles and campus reflections."
        />
        <section className="py-16 bg-bsa-warmwhite text-center px-4">
          <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 shadow-bsa-card border border-bsa-primary/10 space-y-4">
            <h2 className="text-2xl font-extrabold text-bsa-primary font-heading">
              Article Not Found
            </h2>
            <p className="text-sm text-bsa-muted">
              The blog article you requested may have been moved or updated.
            </p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-bsa-accent text-bsa-primary font-extrabold text-sm hover:bg-bsa-accent/90 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to School Blog</span>
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const relatedPosts = blogPosts.filter((item) => item.id !== post.id);

  return (
    <PageTransition>
      <SEO
        title={`${post.title} | EXCELLENT ACADEMY Blog`}
        description={post.excerpt}
        keywords={`${post.title}, ${post.category}, EXCELLENT ACADEMY blog, UP Board Maharajganj`}
        path={`/blog/${post.id}`}
        type="article"
        articleMeta={{
          publishedTime: post.date,
          author: post.author || 'EXCELLENT ACADEMY',
          section: post.category
        }}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.title, path: `/blog/${post.id}` }
        ]}
        extraSchema={{
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          articleSection: post.category,
          author: {
            '@type': 'Organization',
            name: post.author || 'EXCELLENT ACADEMY'
          },
          publisher: { '@id': 'https://excellentacademyschool.in/#school' },
          mainEntityOfPage: `https://excellentacademyschool.in/blog/${post.id}`
        }}
      />

      <PageHeader
        eyebrow={post.category.toUpperCase()}
        title={post.title}
        subtitle={post.excerpt}
        bgImage={post.image}
        bgPosition="object-[center_30%]"
      />

      <section className="py-12 md:py-16 bg-bsa-warmwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-bsa-primary hover:text-bsa-secondary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Blog Articles</span>
            </Link>
            <span className="text-gray-300">|</span>
            <Link
              to="/news"
              className="text-xs sm:text-sm font-bold text-bsa-muted hover:text-bsa-primary transition-colors"
            >
              News & Events
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Blog Article */}
            <article className="lg:col-span-8 bg-white rounded-3xl overflow-hidden shadow-bsa-card border border-bsa-primary/10">
              <div className="relative h-64 sm:h-80 md:h-[420px] w-full overflow-hidden bg-bsa-bg-neutral">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2 flex-wrap">
                  <span className="bg-bsa-accent text-bsa-primary font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                    <Tag className="w-3.5 h-3.5" />
                    {post.category}
                  </span>
                  <span className="bg-white/95 text-bsa-primary font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                    <Clock className="w-3.5 h-3.5 text-bsa-secondary" />
                    {post.readTime}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-bsa-softgray border border-bsa-navy/10 text-xs sm:text-sm">
                  <div className="flex items-center gap-3 text-bsa-navy font-semibold">
                    <User className="w-5 h-5 text-bsa-secondary shrink-0" />
                    <div>
                      <span className="font-bold block text-gray-500 uppercase text-[10px]">
                        Author
                      </span>
                      <span>{post.author}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-bsa-navy font-semibold">
                    <Calendar className="w-5 h-5 text-bsa-primary shrink-0" />
                    <div>
                      <span className="font-bold block text-gray-500 uppercase text-[10px]">
                        Published
                      </span>
                      <span>{post.date}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-bsa-yellow/15 border-l-4 border-bsa-yellow text-sm sm:text-base font-bold text-bsa-navy leading-relaxed flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-bsa-navy shrink-0 mt-0.5" />
                  <p className="text-justify">"{post.excerpt}"</p>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-bsa-darktext/85 leading-relaxed font-normal text-justify">
                  {post.paragraphs.map((paragraph, idx) => (
                    <p key={idx} className="text-justify">{paragraph}</p>
                  ))}
                </div>

                {post.keyTakeaways && post.keyTakeaways.length > 0 && (
                  <div className="space-y-4 pt-6 border-t border-gray-200">
                    <h2 className="text-base sm:text-lg font-extrabold text-bsa-navy uppercase tracking-wider flex items-center gap-2 font-heading">
                      <Sparkles className="w-5 h-5 text-bsa-yellow" />
                      Key Takeaways
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {post.keyTakeaways.map((point, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-bsa-darktext bg-bsa-softgray p-3.5 rounded-2xl border border-bsa-navy/10"
                        >
                          <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="bg-white rounded-3xl p-6 shadow-bsa-card border border-bsa-primary/10 space-y-4">
                <h3 className="text-lg font-extrabold text-bsa-primary font-heading border-b border-gray-100 pb-3">
                  More From Our Blog
                </h3>
                <div className="space-y-4">
                  {relatedPosts.map((rel) => (
                    <Link
                      key={rel.id}
                      to={`/blog/${rel.id}`}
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
                          <Clock className="w-3 h-3 text-bsa-accent" />
                          {rel.readTime}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-bsa-primary text-white rounded-3xl p-6 shadow-bsa-card space-y-4">
                <h3 className="text-lg font-extrabold text-bsa-accent font-heading">
                  Explore EXCELLENT ACADEMY
                </h3>
                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed text-justify">
                  UP Board English medium education from Pre-Nursery to Class 10th in Lalajot Mahulani, Bridgmanganj, Maharajganj.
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
                    <span>Contact School Desk</span>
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

export default BlogDetails;
