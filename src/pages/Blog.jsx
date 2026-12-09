import { useState, useMemo } from 'react';
import {
  Search,
  Calendar,
  Clock,
  User,
  ArrowRight,
  BookOpen,
  X,
} from 'lucide-react';
import Button from '../components/Button';
import { BLOG_POSTS } from '../data/tourismData';

const BLOG_CATEGORIES = [
  'All Stories',
  'Travel Guides',
  'Planning Tips',
  'Culture & Heritage',
  'Wildlife & Eco',
];

// Editorial Travel Journal page with featured story, search/category filters, and article reader modal.
export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All Stories');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePost, setActivePost] = useState(null);

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCat =
        selectedCategory === 'All Stories' || post.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredPost = BLOG_POSTS[0];

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. BLOG HERO */}
      <section className="relative bg-dark-navy pt-32 pb-20 sm:pt-36 sm:pb-24">
        <img
          src="/13.jpg"
          alt="Scenic Highland Train Journey Through Sri Lanka"
          className="absolute inset-0 h-full w-full object-cover object-[center_35%] opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-navy/55 via-dark-navy/40 to-dark-navy/75" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-elegant-gold mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            The Ceylora Journal
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-3xl mx-auto leading-tight">
            Stories, Guides &amp;{' '}
            <span className="text-elegant-gold italic font-medium">
              Island Insights
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl mx-auto">
            Insider planning tips, seasonal calendars, and cultural dispatches written by our local Sri Lankan travel specialists.
          </p>
        </div>
      </section>

      {/* 2. FEATURED LEAD ARTICLE */}
      <section className="bg-soft-cream pt-12 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <article className="rounded-3xl overflow-hidden bg-white border border-deep-navy/8 shadow-md grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 h-72 sm:h-80 lg:h-[430px] bg-dark-navy overflow-hidden">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 flex flex-col justify-center">
              <span className="inline-block self-start rounded-full bg-tropical-green/10 text-tropical-green px-3 py-1 text-[11px] font-bold uppercase tracking-wider mb-3">
                Featured Story • {featuredPost.category}
              </span>
              <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-semibold text-deep-navy leading-snug">
                {featuredPost.title}
              </h2>
              <p className="mt-3 text-sm text-deep-navy/75 leading-relaxed max-w-xl">
                {featuredPost.excerpt}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-deep-navy/60">
                <span className="inline-flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-elegant-gold-dark" />
                  {featuredPost.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-tropical-green" />
                  {featuredPost.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-deep-navy/50" />
                  {featuredPost.readTime}
                </span>
              </div>

              <div className="mt-6">
                <Button
                  variant="navy"
                  size="sm"
                  onClick={() => setActivePost(featuredPost)}
                >
                  Read Full Article
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 3. FILTER BAR & ARTICLES GRID */}
      <section className="bg-soft-cream py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {BLOG_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-deep-navy text-white shadow-sm'
                        : 'bg-white text-deep-navy/75 border border-deep-navy/10 hover:border-deep-navy/30'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 rounded-full bg-white border border-deep-navy/12 px-4 py-2.5 w-full md:w-72">
              <Search className="w-4 h-4 text-tropical-green shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search journal articles..."
                aria-label="Search blog articles"
                className="w-full text-sm text-deep-navy placeholder:text-deep-navy/45 focus:outline-none bg-transparent"
              />
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-3xl bg-white border border-deep-navy/8 p-12 text-center">
              <p className="font-serif text-2xl font-semibold text-deep-navy">
                No articles match your search
              </p>
              <div className="mt-5">
                <Button
                  variant="navy"
                  size="sm"
                  onClick={() => {
                    setSelectedCategory('All Stories');
                    setSearchQuery('');
                  }}
                >
                  Show All Articles
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="group rounded-3xl overflow-hidden bg-white border border-deep-navy/8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-dark-navy">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className={`h-full w-full object-cover ${post.imagePosition || 'object-center'} transition-transform duration-700 group-hover:scale-105`}
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-deep-navy shadow-sm">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-deep-navy/60 mb-2.5">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                      <span>•</span>
                      <span>By {post.author}</span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-deep-navy leading-snug group-hover:text-tropical-green transition-colors">
                      {post.title}
                    </h3>

                    <p className="mt-3 text-sm text-deep-navy/70 leading-relaxed flex-1">
                      {post.excerpt}
                    </p>

                    <div className="mt-5 pt-4 border-t border-deep-navy/8">
                      <button
                        type="button"
                        onClick={() => setActivePost(post)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-navy hover:text-elegant-gold-dark transition-colors cursor-pointer"
                      >
                        Read Article
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. ARTICLE READER MODAL */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-navy/80 backdrop-blur-sm p-4"
          onClick={() => setActivePost(null)}
        >
          <article
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-dark-navy">
              <img
                src={activePost.image}
                alt={activePost.title}
                className={`h-full w-full object-cover ${activePost.imagePosition || 'object-center'}`}
              />
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article reader"
                className="absolute top-4 right-4 h-10 w-10 rounded-full bg-dark-navy/70 text-white flex items-center justify-center hover:bg-white hover:text-deep-navy transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <span className="inline-block rounded-full bg-tropical-green/10 text-tropical-green px-3 py-1 text-xs font-bold uppercase tracking-wider mb-3">
                {activePost.category}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-deep-navy leading-tight">
                {activePost.title}
              </h2>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-deep-navy/60 pb-5 border-b border-deep-navy/10">
                <span>By {activePost.author}</span>
                <span>•</span>
                <span>{activePost.date}</span>
                <span>•</span>
                <span>{activePost.readTime}</span>
              </div>

              <div className="mt-5 space-y-4 text-sm sm:text-base text-deep-navy/80 leading-relaxed">
                {activePost.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-deep-navy/10 flex flex-wrap items-center justify-between gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActivePost(null)}
                >
                  Close Reader
                </Button>
                <Button to="/contact" variant="primary" size="sm">
                  Plan This Journey
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
