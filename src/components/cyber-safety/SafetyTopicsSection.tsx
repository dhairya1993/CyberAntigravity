'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Layers, BookOpen, ShieldAlert } from 'lucide-react';
import { CYBER_SAFETY_TOPICS } from '@/data/cyberSafetyHubData';
import { SafetyTopicCard } from './SafetyTopicCard';

export const SafetyTopicsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Topics');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    const first = CYBER_SAFETY_TOPICS[0]?.id;
    return first ? { [first]: true } : {};
  });

  const categoryFilters = useMemo(() => {
    const unique = Array.from(new Set(CYBER_SAFETY_TOPICS.map((t) => t.category)));
    return ['All Topics', ...unique];
  }, []);

  // Automatically expand a topic if navigated to directly via hash (#phishing, #account-security, etc.)
  useEffect(() => {
    const handleHashExpand = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash) return;
      const matched = CYBER_SAFETY_TOPICS.find(
        (t) => t.id === hash || t.legacyAnchorIds?.includes(hash)
      );
      if (matched) {
        setSelectedCategory('All Topics');
        setExpandedIds((prev) => ({ ...prev, [matched.id]: true }));
      }
    };

    handleHashExpand();
    window.addEventListener('hashchange', handleHashExpand);
    return () => window.removeEventListener('hashchange', handleHashExpand);
  }, []);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return CYBER_SAFETY_TOPICS.filter((topic) => {
      const matchesCategory =
        selectedCategory === 'All Topics' || topic.category === selectedCategory;
      const matchesSearch =
        q === '' ||
        topic.title.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q) ||
        topic.whatItIs.toLowerCase().includes(q) ||
        topic.howItWorks.some((h) => h.toLowerCase().includes(q)) ||
        topic.warningSigns.some((w) => w.toLowerCase().includes(q)) ||
        topic.coreConcepts.some(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.description.toLowerCase().includes(q)
        );
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const toggleTopic = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="safety-topics"
      className="py-16 md:py-24 relative scroll-mt-20 border-t border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/80 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
            <span>Standardized Knowledge Base</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            12 Standardized Cyber Safety Topics
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
            Every topic features an 8-part learning structure: definition, attack mechanics, fictional scenario, warning signs, prevention, India-relevant victim response, safety checklist, and connected interactive labs.
          </p>
        </div>

        {/* Quick Topic Jump Bar */}
        <nav
          aria-label="Quick topic index"
          className="mb-8 flex flex-wrap justify-center gap-2"
        >
          {CYBER_SAFETY_TOPICS.map((topic) => (
            <a
              key={topic.id}
              href={`#${topic.id}`}
              onClick={() => {
                setSelectedCategory('All Topics');
                setSearchQuery('');
                setExpandedIds((prev) => ({ ...prev, [topic.id]: true }));
              }}
              className="px-2.5 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 text-[11px] font-medium text-slate-300 hover:text-cyan-300 transition-colors cyber-focus-ring"
            >
              <span className="font-mono text-cyan-400 mr-1">{topic.letter}.</span>
              {topic.title}
            </a>
          ))}
        </nav>

        {/* Filter & Search Bar */}
        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl mb-8 space-y-4 shadow-lg">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <label htmlFor="safety-topics-search" className="sr-only">
                Search cyber safety topics
              </label>
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="safety-topics-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 12 topics (e.g., phishing, UPI, job scam, passkeys, 1930, URL, Wi-Fi)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 cyber-focus-ring"
              />
            </div>

            {/* Results Counter */}
            <div className="flex items-center gap-2 text-xs text-slate-400 shrink-0 font-mono px-2">
              <Layers className="w-4 h-4 text-cyan-400" aria-hidden="true" />
              <span>
                Showing <strong className="text-white">{filteredTopics.length}</strong> of{' '}
                {CYBER_SAFETY_TOPICS.length} topics
              </span>
            </div>
          </div>

          {/* Category Chips Scroll */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar text-xs">
            <span className="text-slate-400 font-semibold uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3 text-cyan-400" aria-hidden="true" /> Category:
            </span>
            {categoryFilters.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors font-medium cyber-focus-ring ${
                    isActive
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                      : 'bg-slate-950/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Topics List Grid */}
        {filteredTopics.length > 0 ? (
          <div className="grid grid-cols-1 gap-6">
            {filteredTopics.map((topic) => (
              <SafetyTopicCard
                key={topic.id}
                topic={topic}
                isExpanded={Boolean(expandedIds[topic.id])}
                onToggle={() => toggleTopic(topic.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 p-8 rounded-2xl bg-slate-900/50 border border-slate-800">
            <ShieldAlert className="w-8 h-8 text-amber-400 mx-auto mb-3" aria-hidden="true" />
            <h3 className="text-base font-bold text-white">No matching topics found</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              Try adjusting your search terms or select &ldquo;All Topics&rdquo; to browse the full 12-topic guide.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Topics');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400 transition-colors cyber-focus-ring"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
