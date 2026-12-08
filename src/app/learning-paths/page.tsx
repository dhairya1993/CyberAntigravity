import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GraduationCap, ShieldCheck, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { LearningPathsDashboard } from '@/components/learning-paths/LearningPathsDashboard';
import { LEARNING_PATHS } from '@/data/learningPaths';
import { SITE_URL } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Cybersecurity Learning Paths — 6 Structured Beginner-to-Advanced Tracks',
  description:
    'Follow 6 structured cybersecurity learning paths covering Fundamentals, Ethical Hacking Principles, Network Security, Web Application Security, Phishing & Scam Awareness, and Digital Privacy.',
  alternates: {
    canonical: '/learning-paths',
  },
  openGraph: {
    title: 'Cybersecurity Learning Paths | CyberAntigravity',
    description:
      'Follow 6 structured cybersecurity learning paths with 30 interactive lessons and knowledge checks.',
    url: '/learning-paths',
    siteName: 'CyberAntigravity',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'CyberAntigravity Cybersecurity Learning Paths',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cybersecurity Learning Paths | CyberAntigravity',
    description:
      '6 structured cybersecurity tracks with 30 complete lessons, practical examples, and interactive knowledge checks.',
    creator: '@cyberantigravity',
    images: ['/og-image.png'],
  },
};

export default function LearningPathsPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Learning Paths',
        item: `${SITE_URL}/learning-paths`,
      },
    ],
  };

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'CyberAntigravity Cybersecurity Learning Paths',
    url: `${SITE_URL}/learning-paths`,
    description:
      'Structured self-paced cybersecurity learning paths covering beginner safety, networking, web security, ethical security testing, and privacy.',
    hasPart: LEARNING_PATHS.map((p) => ({
      '@type': 'Course',
      name: p.title,
      description: p.shortDescription,
      url: `${SITE_URL}/learning-paths/${p.pathSlug}`,
      provider: {
        '@type': 'Organization',
        name: 'CyberAntigravity',
        url: SITE_URL,
      },
    })),
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#07090e] text-slate-100 selection:bg-cyan-500/30 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <Navbar />

      <main className="flex-1 py-10 sm:py-16">
        <div className="cyber-container space-y-12">
          {/* Header Hero */}
          <header className="space-y-5 border-b border-slate-800/80 pb-8">
            <Breadcrumbs items={[{ label: 'Learning Paths' }]} />

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider">
                  <GraduationCap className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                  <span>Structured Self-Paced Curriculum</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                  Cybersecurity Learning Paths
                </h1>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Explore six structured beginner-to-advanced tracks spanning 30 complete lessons. Each lesson pairs foundational theory with fictional defensive scenarios and an interactive 5-question Knowledge Check.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/learn"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-mono font-semibold transition-colors cyber-focus-ring"
                >
                  <span>Learning Hub</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                </Link>
                <div className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>Zero Cost • Browser Saved</span>
                </div>
              </div>
            </div>
          </header>

          {/* Interactive Dashboard Grid */}
          <LearningPathsDashboard paths={LEARNING_PATHS} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
