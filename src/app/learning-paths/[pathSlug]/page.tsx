import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Clock,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { LearningPathOverviewClient } from '@/components/learning-paths/LearningPathOverviewClient';
import { LEARNING_PATHS, getLearningPathBySlug } from '@/data/learningPaths';
import { SITE_URL } from '@/lib/siteConfig';

interface PathPageProps {
  params: Promise<{
    pathSlug: string;
  }>;
}

export async function generateStaticParams() {
  return LEARNING_PATHS.map((path) => ({
    pathSlug: path.pathSlug,
  }));
}

export async function generateMetadata({ params }: PathPageProps): Promise<Metadata> {
  const { pathSlug } = await params;
  const path = getLearningPathBySlug(pathSlug);

  if (!path) {
    return {
      title: 'Learning Path Not Found',
      description: 'The requested cybersecurity learning path could not be found.',
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${path.title} Learning Path (${path.difficulty})`,
    description: path.shortDescription,
    alternates: {
      canonical: `/learning-paths/${path.pathSlug}`,
    },
    openGraph: {
      title: `${path.title} | CyberAntigravity Learning Paths`,
      description: path.shortDescription,
      url: `/learning-paths/${path.pathSlug}`,
      siteName: 'CyberAntigravity',
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: `${path.title} — CyberAntigravity Learning Path`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${path.title} | CyberAntigravity`,
      description: path.shortDescription,
      creator: '@cyberantigravity',
      images: ['/og-image.png'],
    },
  };
}

export default async function LearningPathDetailPage({ params }: PathPageProps) {
  const { pathSlug } = await params;
  const path = getLearningPathBySlug(pathSlug);

  if (!path) {
    notFound();
  }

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
      {
        '@type': 'ListItem',
        position: 3,
        name: path.title,
        item: `${SITE_URL}/learning-paths/${path.pathSlug}`,
      },
    ],
  };

  const courseJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: path.title,
    description: path.shortDescription,
    educationalLevel: path.difficulty,
    url: `${SITE_URL}/learning-paths/${path.pathSlug}`,
    provider: {
      '@type': 'Organization',
      name: 'CyberAntigravity',
      url: SITE_URL,
    },
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#07090e] text-slate-100 selection:bg-cyan-500/30 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />

      <Navbar />

      <main className="flex-1 py-10 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <header className="space-y-5 border-b border-slate-800/80 pb-8">
            <Breadcrumbs
              items={[
                { label: 'Learning Paths', href: '/learning-paths' },
                { label: path.title },
              ]}
            />

            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
              <span className="px-3 py-1 rounded-full bg-cyan-950/70 text-cyan-300 border border-cyan-500/30 font-semibold">
                {path.difficulty}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                <BookOpen className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                <span>{path.lessons.length} Lessons</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                <Clock className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                <span>Est. {path.estimatedDuration}</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              {path.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {path.shortDescription}
            </p>
          </header>

          {/* Dynamic Client Progress Bar, Recommended Next & Lesson List */}
          <LearningPathOverviewClient path={path} />

          {/* Learning Objectives & Prerequisites */}
          <section
            aria-labelledby="path-objectives-heading"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300 uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                <span>Curriculum Goals</span>
              </div>
              <h2 id="path-objectives-heading" className="text-xl font-bold text-white">
                What You Will Learn
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                {path.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300 uppercase tracking-wider">
                <BookOpen className="w-4 h-4 text-amber-400" aria-hidden="true" />
                <span>Before You Start</span>
              </div>
              <h2 className="text-xl font-bold text-white">Prerequisites</h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                {path.prerequisites.map((pre, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-2" aria-hidden="true" />
                    <span className="leading-relaxed">{pre}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <div className="pt-4 border-t border-slate-800/80">
            <Link
              href="/learning-paths"
              className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 font-medium transition-colors cyber-focus-ring rounded"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Learning Paths</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
