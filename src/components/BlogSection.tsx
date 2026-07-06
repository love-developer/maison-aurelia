import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BLOG_POSTS } from '../data';
import { BlogPost } from '../types';
import { Sparkles, CalendarDays, Clock, User, ArrowLeft, ArrowUpRight, CheckCircle, Mail } from 'lucide-react';

export default function BlogSection() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [subscribeEmail, setSubscribeEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleSubscribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subscribeEmail) return;

    setIsSubscribing(true);
    setTimeout(() => {
      setIsSubscribing(false);
      setSubscribed(true);
      setSubscribeEmail('');
    }, 1200);
  };

  return (
    <section className="relative py-24 bg-[#050505] border-t border-[#c5a880]/10" id="journal-section">
      <div className="max-w-7xl mx-auto px-6">
        
        <AnimatePresence mode="wait">
          {!activePost ? (
            /* BLOG LIST VIEW */
            <motion.div
              key="list-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-16"
            >
              {/* Section Header */}
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-3">
                  <span className="w-8 h-[1px] bg-[#c5a880]/40"></span>
                  <span className="font-mono text-xs tracking-[0.5px] text-[#c5a880] uppercase">Epicurean Chronicles</span>
                  <span className="w-8 h-[1px] bg-[#c5a880]/40"></span>
                </div>
                <h2 className="font-serif text-3xl md:text-5xl text-[#f3e7c4] tracking-wider">
                  The Culinary Journal
                </h2>
                <p className="mt-4 font-sans text-xs md:text-sm text-[#f5f5f5]/60 max-w-lg mx-auto font-light leading-relaxed">
                  Deep investigations into soil minerality, vintage breathing profiles, and molecular thermal dynamics from our culinary and wine experts.
                </p>
              </div>

              {/* Journal Post Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                {BLOG_POSTS.map((post) => (
                  <motion.div
                    key={post.id}
                    onClick={() => setActivePost(post)}
                    className="group bg-[#090909]/40 border border-white/5 hover:border-[#c5a880]/30 rounded-sm overflow-hidden transition-all duration-500 cursor-pointer flex flex-col h-full luxury-glow"
                    id={`blog-card-${post.id}`}
                  >
                    {/* Post Image Cover */}
                    <div className="h-60 relative overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-transparent opacity-90" />
                      
                      {/* Post Category Badge */}
                      <span className="absolute top-4 left-4 bg-black/85 backdrop-blur-md px-3 py-1 border border-[#c5a880]/20 rounded-sm font-mono text-[8px] text-[#c5a880] tracking-widest uppercase">
                        {post.category}
                      </span>
                    </div>

                    {/* Post Summary Details */}
                    <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                      <div>
                        {/* Meta lines */}
                        <div className="flex flex-wrap items-center gap-4 font-mono text-[13px] text-white/40 mb-3 tracking-wider">
                          <span className="flex items-center gap-1">
                            <CalendarDays className="w-3.5 h-3.5 text-[#c5a880]" />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#c5a880]" />
                            {post.readTime}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-serif text-xl text-[#f3e7c4] group-hover:text-white transition-colors mb-3 leading-snug">
                          {post.title}
                        </h3>

                        {/* Excerpt description */}
                        <p className="font-sans text-xs text-white/50 leading-relaxed font-light mb-6">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* Read button */}
                      <div className="flex items-center space-x-1.5 font-mono text-[13px] tracking-widest text-[#c5a880] hover:text-white transition-colors">
                        <span>READ CHRONICLE</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Journal Newsletter subscription footer banner */}
              <div className="max-w-xl mx-auto bg-[#0a0a0a] border border-[#c5a880]/15 rounded-sm p-8 text-center luxury-glow mt-16">
                <span className="font-mono text-[8px] tracking-[0.5px] text-[#c5a880] uppercase block mb-1">STAY TUNED TO COGNIZANCE</span>
                <h4 className="font-serif text-lg text-[#f3e7c4] mb-2">Subscribe to Epicurean Letters</h4>
                <p className="font-sans text-[13px] text-white/50 leading-relaxed font-light mb-6">
                  Receive private invitations to vintage releases, solstice menu announcements, and rare culinary masterclasses twice a quarter.
                </p>

                {!subscribed ? (
                  <form onSubmit={handleSubscribeSubmit} className="flex gap-2 max-w-sm mx-auto">
                    <input
                      required
                      type="email"
                      value={subscribeEmail}
                      onChange={(e) => setSubscribeEmail(e.target.value)}
                      placeholder="e.g. sommelier@connoisseur.com"
                      className="flex-grow bg-[#050505] border border-white/10 focus:border-[#c5a880] rounded-sm px-4 py-2.5 text-xs text-white placeholder-white/25 focus:outline-none transition-colors"
                      id="newsletter-email-input"
                    />
                    <button
                      type="submit"
                      disabled={isSubscribing}
                      className="px-5 bg-[#c5a880] hover:bg-[#d1b790] text-black font-mono text-[13px] tracking-widest font-bold rounded-sm transition-colors focus:outline-none cursor-pointer"
                      id="newsletter-submit-btn"
                    >
                      {isSubscribing ? 'SUBMITTING...' : 'SUBSCRIBE'}
                    </button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ scale: 0.98, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex items-center justify-center space-x-2 text-[#c5a880] font-mono text-xs"
                    id="newsletter-success-indicator"
                  >
                    <CheckCircle className="w-4 h-4 text-[#c5a880]" />
                    <span>Welcome to our exclusive list. Credentials dispatched.</span>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ) : (
            /* ACTIVE BLOG READER VIEW */
            <motion.div
              key="reader-view"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="max-w-3xl mx-auto"
              id="blog-reader-view"
            >
              {/* Back to list button */}
              <button
                onClick={() => setActivePost(null)}
                className="flex items-center space-x-2 text-[#c5a880] hover:text-white transition-colors mb-8 font-mono text-[13px] tracking-widest focus:outline-none cursor-pointer"
                id="blog-back-to-list-btn"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>BACK TO CHRONICLES</span>
              </button>

              {/* Main reading content */}
              <article className="space-y-8">
                {/* Header info */}
                <div className="space-y-4">
                  <span className="px-3 py-1 bg-[#c5a880]/10 border border-[#c5a880]/20 rounded-full font-mono text-[13px] text-[#c5a880] tracking-widest uppercase inline-block">
                    {activePost.category}
                  </span>
                  <h1 className="font-serif text-3xl md:text-5xl text-[#f3e7c4] leading-tight font-light">
                    {activePost.title}
                  </h1>
                  
                  {/* Meta items */}
                  <div className="flex flex-wrap items-center gap-6 font-mono text-[13px] text-white/40 pt-2 border-b border-white/5 pb-4">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#c5a880]" />
                      Written by {activePost.author}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CalendarDays className="w-3.5 h-3.5 text-[#c5a880]" />
                      Published {activePost.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#c5a880]" />
                      {activePost.readTime}
                    </span>
                  </div>
                </div>

                {/* Banner illustration */}
                <div className="aspect-[21/9] rounded-sm overflow-hidden border border-white/5">
                  <img
                    src={activePost.image}
                    alt={activePost.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Narrative content block */}
                <div className="font-sans text-sm text-[#f5f5f5]/80 leading-relaxed font-light space-y-6 pt-4 whitespace-pre-line">
                  {activePost.content}
                </div>

                {/* Signature bottom flourish */}
                <div className="pt-12 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-cover bg-center border border-[#c5a880]/30" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=100')` }} />
                    <div>
                      <span className="font-mono text-[13px] tracking-widest text-[#c5a880] uppercase block">EDITORIAL AUTHENTICATION</span>
                      <span className="font-serif text-xs italic text-white/60">Verified by Maison Aurelia board</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setActivePost(null)}
                    className="px-5 py-2 border border-[#c5a880]/30 hover:border-[#c5a880] text-[#c5a880] font-mono text-[13px] tracking-widest rounded-sm focus:outline-none cursor-pointer"
                    id="blog-reader-done-btn"
                  >
                    CLOSE CHRONICLE
                  </button>
                </div>
              </article>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
