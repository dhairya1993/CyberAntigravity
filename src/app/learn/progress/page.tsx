import React from 'react';
import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { StudentProgressDashboard } from '@/components/gamification/StudentProgressDashboard';
import { ForensicCompletionBadges } from '@/components/gamification/ForensicCompletionBadges';
import { LessonProgressSummary } from '@/components/gamification/LessonProgressSummary';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SITE_URL } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Student Progress & Achievements: Cybersecurity Gamification',
  description:
    'Track your cybersecurity learning journey: earn XP, level up across 9 skill ranks, maintain daily learning streaks, and unlock defensive achievement badges.',
  alternates: {
    canonical: '/learn/progress',
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: 'Student Progress & Achievements | CyberAntigravity',
    description:
      'Track your cybersecurity learning journey: earn XP, level up across 9 skill ranks, maintain daily learning streaks, and unlock defensive achievement badges.',
    url: '/learn/progress',
    siteName: 'CyberAntigravity',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'CyberAntigravity — Student Progress & Forensic Badges',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Student Progress & Achievements | CyberAntigravity',
    description:
      'Track your cybersecurity learning journey: earn XP, level up across 9 skill ranks, maintain daily learning streaks, and unlock defensive achievement badges.',
    creator: '@cyberantigravity',
    images: ['/og-image.png'],
  },
};

export default function LearnProgressPage() {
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
        name: 'Cybersecurity Learning Hub',
        item: `${SITE_URL}/learn`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Student Progress & Gamification',
        item: `${SITE_URL}/learn/progress`,
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#07090e] text-slate-100 selection:bg-cyan-500/30 selection:text-white">
      {/* Structured Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Navbar />

      <main className="flex-1 py-10 sm:py-16">
        <div className="cyber-container space-y-12">
          <header className="space-y-4 border-b border-slate-800/80 pb-8">
            <Breadcrumbs
              items={[
                { label: 'Learn', href: '/learn' },
                { label: 'Student Progress & Badges' },
              ]}
            />
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-cyan-950/60 text-cyan-300 border border-cyan-500/30">
                Personal Learning Dashboard
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                Student Progress &amp; Forensic Badges
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                Review your browser-stored forensic lab completions, download vector achievement badges, and manage your cross-device cybersecurity learning progress.
              </p>
            </div>
          </header>

          <ForensicCompletionBadges />
          <LessonProgressSummary />
          <StudentProgressDashboard />
        </div>
      </main>

      <Footer />
    </div>
  );
}
