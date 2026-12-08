import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Clock,
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
  Lightbulb,
  Wrench,
  BookOpen,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { KnowledgeCheckQuiz } from '@/components/learn/KnowledgeCheckQuiz';
import { LessonReadingProgressBar } from '@/components/learning-paths/LessonReadingProgressBar';
import {
  getAllLearningPathLessonParams,
  getLessonBySlugs,
} from '@/data/learningPaths';
import { SITE_URL } from '@/lib/siteConfig';
import type { CyberIqCategoryId } from '@/types/cyberIq';

interface LessonPageProps {
  params: Promise<{
    pathSlug: string;
    lessonSlug: string;
  }>;
}

const PATH_TO_GAMIFICATION_CATEGORY: Record<string, CyberIqCategoryId> = {
  'cybersecurity-fundamentals': 'fundamentals',
  'ethical-hacking-fundamentals': 'ethical-hacking',
  'network-security': 'networking',
  'web-application-security': 'ethical-hacking',
  'phishing-and-scam-awareness': 'phishing',
  'digital-privacy-and-personal-security': 'privacy',
};

export async function generateStaticParams() {
  return getAllLearningPathLessonParams();
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { pathSlug, lessonSlug } = await params;
  const resolved = getLessonBySlugs(pathSlug, lessonSlug);

  if (!resolved) {
    return {
      title: 'Lesson Not Found',
      description: 'The requested cybersecurity lesson could not be found.',
      robots: { index: false, follow: false },
    };
  }

  const { path, lesson } = resolved;

  return {
    title: `${lesson.title} — ${path.title}`,
    description: lesson.summary,
    alternates: {
      canonical: `/learning-paths/${path.pathSlug}/${lesson.lessonSlug}`,
    },
    openGraph: {
      title: `${lesson.title} | ${path.title} | CyberAntigravity`,
      description: lesson.summary,
      url: `/learning-paths/${path.pathSlug}/${lesson.lessonSlug}`,
      siteName: 'CyberAntigravity',
      locale: 'en_US',
      type: 'article',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: `${lesson.title} — ${path.title}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${lesson.title} — ${path.title}`,
      description: lesson.summary,
      creator: '@cyberantigravity',
      images: ['/og-image.png'],
    },
  };
}

export default async function LearningPathLessonPage({ params }: LessonPageProps) {
  const { pathSlug, lessonSlug } = await params;
  const resolved = getLessonBySlugs(pathSlug, lessonSlug);

  if (!resolved) {
    notFound();
  }

  const { path, lesson, prevLesson, nextLesson } = resolved;
  const categoryId = PATH_TO_GAMIFICATION_CATEGORY[path.pathId] || 'fundamentals';
  const difficultyLabel =
    path.difficulty === 'Beginner' ? 'Beginner' : 'Intermediate';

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
      {
        '@type': 'ListItem',
        position: 4,
        name: lesson.title,
        item: `${SITE_URL}/learning-paths/${path.pathSlug}/${lesson.lessonSlug}`,
      },
    ],
  };

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: lesson.title,
    description: lesson.summary,
    educationalLevel: path.difficulty,
    learningResourceType: 'Lesson',
    url: `${SITE_URL}/learning-paths/${path.pathSlug}/${lesson.lessonSlug}`,
    isPartOf: {
      '@type': 'Course',
      name: path.title,
      url: `${SITE_URL}/learning-paths/${path.pathSlug}`,
    },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <Navbar />

      <LessonReadingProgressBar lessonId={lesson.lessonId} lessonTitle={lesson.title} />

      <main className="flex-1 py-10 sm:py-14">
        <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <header className="space-y-5 border-b border-slate-800/80 pb-8">
            <Breadcrumbs
              items={[
                { label: 'Learning Paths', href: '/learning-paths' },
                { label: path.title, href: `/learning-paths/${path.pathSlug}` },
                { label: lesson.title },
              ]}
            />

            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
              <span className="px-3 py-1 rounded-full bg-cyan-950/70 text-cyan-300 border border-cyan-500/30 font-bold">
                Lesson {lesson.order} of {path.lessons.length}
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                {path.difficulty}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                <Clock className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                <span>~{lesson.estimatedMinutes} min read</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              {lesson.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {lesson.summary}
            </p>

            {/* Quick Section Links */}
            <nav aria-label="Lesson sections" className="flex flex-wrap gap-2 pt-1">
              <a
                href="#learning-objectives"
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-xs text-slate-300 font-mono transition-colors cyber-focus-ring"
              >
                Objectives
              </a>
              <a
                href="#core-theory"
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-xs text-slate-300 font-mono transition-colors cyber-focus-ring"
              >
                Theory
              </a>
              <a
                href="#fictional-scenario"
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-xs text-slate-300 font-mono transition-colors cyber-focus-ring"
              >
                Scenario
              </a>
              <a
                href="#knowledge-check"
                className="px-3 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-500/30 hover:bg-cyan-900/40 text-xs text-cyan-300 font-mono font-semibold transition-colors cyber-focus-ring"
              >
                Knowledge Check (5 Qs)
              </a>
            </nav>
          </header>

          {/* 1. Learning Objectives */}
          <section
            id="learning-objectives"
            aria-labelledby="objectives-heading"
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 space-y-4 scroll-mt-28"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-cyan-400" aria-hidden="true" />
              <span>Learning Objectives</span>
            </div>
            <h2 id="objectives-heading" className="text-xl sm:text-2xl font-bold text-white">
              What You Will Master in This Lesson
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {lesson.learningObjectives.map((obj, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs sm:text-sm text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-relaxed">{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 2. Clear Theoretical Explanation */}
          <section
            id="core-theory"
            aria-labelledby="theory-heading"
            className="space-y-5 scroll-mt-28"
          >
            <h2 id="theory-heading" className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Core Theory &amp; Explanation
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              {lesson.theoryParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* 3. Important Concepts */}
          <section
            id="important-concepts"
            aria-labelledby="concepts-heading"
            className="space-y-5 scroll-mt-28"
          >
            <h2 id="concepts-heading" className="text-2xl font-bold text-white tracking-tight">
              Important Concepts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {lesson.importantConcepts.map((concept, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-white">{concept.title}</h3>
                    {concept.tag && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-slate-800 text-cyan-300 border border-slate-700 shrink-0">
                        {concept.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {concept.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Practical Examples */}
          <section
            id="practical-examples"
            aria-labelledby="examples-heading"
            className="space-y-5 scroll-mt-28"
          >
            <h2 id="examples-heading" className="text-2xl font-bold text-white tracking-tight">
              Practical Examples
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {lesson.practicalExamples.map((example, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 space-y-3"
                >
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {example.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {example.detail}
                  </p>
                  <div className="p-3 rounded-lg bg-cyan-950/30 border border-cyan-500/20 text-xs text-cyan-200 leading-relaxed">
                    <strong className="text-cyan-300">Defensive Takeaway:</strong>{' '}
                    {example.defensiveTakeaway}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Realistic Fictional Scenario (Clearly Labelled) */}
          <section
            id="fictional-scenario"
            aria-labelledby="scenario-heading"
            className="rounded-2xl border border-amber-500/30 bg-amber-950/15 p-6 sm:p-8 space-y-4 scroll-mt-28"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold uppercase">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                <span>Fictional Educational Scenario</span>
              </span>
            </div>

            <h2 id="scenario-heading" className="text-xl sm:text-2xl font-bold text-white">
              {lesson.fictionalScenario.title}
            </h2>

            <div className="space-y-3 text-xs sm:text-sm text-slate-200 leading-relaxed">
              <p>
                <strong className="text-white">Context:</strong> {lesson.fictionalScenario.context}
              </p>
              <p>
                <strong className="text-white">What Happened:</strong>{' '}
                {lesson.fictionalScenario.whatHappened}
              </p>
              <p className="p-3.5 rounded-xl bg-slate-950/80 border border-emerald-500/30 text-emerald-200">
                <strong className="text-emerald-300">Defensive Resolution:</strong>{' '}
                {lesson.fictionalScenario.resolution}
              </p>
            </div>
          </section>

          {/* 6 & 7. Defensive Practices + Key Takeaways */}
          <section
            aria-labelledby="practices-heading"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-300 uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>Actionable Habits</span>
              </div>
              <h2 id="practices-heading" className="text-xl font-bold text-white">
                Defensive Practices
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                {lesson.defensivePractices.map((practice, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{practice}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300 uppercase tracking-wider">
                <Lightbulb className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                <span>Summary</span>
              </div>
              <h2 className="text-xl font-bold text-white">Key Takeaways</h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                {lesson.keyTakeaways.map((takeaway, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-2" aria-hidden="true" />
                    <span className="leading-relaxed">{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 8. Five-Question Knowledge Check */}
          <KnowledgeCheckQuiz
            questions={lesson.knowledgeCheck}
            topicTitle={lesson.title}
            lessonId={lesson.lessonId}
            pathId={path.pathId}
            gamificationCategoryId={categoryId}
            difficultyLabel={difficultyLabel}
          />

          {/* 9. Related Tools & Topics */}
          <section
            aria-labelledby="related-tools-heading"
            className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8 space-y-6"
          >
            <div>
              <h2 id="related-tools-heading" className="text-xl sm:text-2xl font-bold text-white">
                Related CyberAntigravity Tools &amp; Topics
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Apply what you studied with interactive browser-based utilities and deeper guides.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {lesson.relatedTools.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-cyan-500/40 transition-colors flex items-start justify-between gap-3 group cyber-focus-ring"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-cyan-300 text-xs font-mono font-bold">
                      <Wrench className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                      <span>Interactive Tool</span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{tool.description}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 shrink-0 mt-1" aria-hidden="true" />
                </Link>
              ))}
            </div>

            {lesson.relatedTopics.length > 0 && (
              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3 text-xs">
                <span className="text-slate-400 font-mono inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                  Related Guides:
                </span>
                {lesson.relatedTopics.map((topic) => (
                  <Link
                    key={topic.href}
                    href={topic.href}
                    className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 hover:border-cyan-500/40 text-cyan-300 font-medium transition-colors cyber-focus-ring"
                  >
                    {topic.title}
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* 10. Previous / Next Lesson Navigation */}
          <nav
            aria-label="Lesson navigation"
            className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-4"
          >
            <h2 className="text-sm font-mono uppercase tracking-wider text-slate-400 font-bold">
              Lesson Navigation
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
              {prevLesson ? (
                <Link
                  href={`/learning-paths/${path.pathSlug}/${prevLesson.lessonSlug}`}
                  className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/40 transition-colors flex flex-col justify-between gap-2 group cyber-focus-ring"
                >
                  <span className="text-xs font-mono text-slate-400 inline-flex items-center gap-1">
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Previous Lesson</span>
                  </span>
                  <span className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {prevLesson.order}. {prevLesson.title}
                  </span>
                </Link>
              ) : (
                <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/60 text-xs font-mono text-slate-500 flex items-center">
                  Start of {path.title}
                </div>
              )}

              <Link
                href={`/learning-paths/${path.pathSlug}`}
                className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/40 transition-colors flex flex-col justify-center items-center text-center gap-1 group cyber-focus-ring"
              >
                <span className="text-xs font-mono text-cyan-400">Track Overview</span>
                <span className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {path.title}
                </span>
              </Link>

              {nextLesson ? (
                <Link
                  href={`/learning-paths/${path.pathSlug}/${nextLesson.lessonSlug}`}
                  className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/40 hover:bg-cyan-950/50 transition-colors flex flex-col justify-between gap-2 text-right group cyber-focus-ring"
                >
                  <span className="text-xs font-mono text-cyan-300 inline-flex items-center justify-end gap-1">
                    <span>Next Lesson</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {nextLesson.order}. {nextLesson.title}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/learning-paths"
                  className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 hover:bg-emerald-950/50 transition-colors flex flex-col justify-between gap-2 text-right group cyber-focus-ring"
                >
                  <span className="text-xs font-mono text-emerald-300 inline-flex items-center justify-end gap-1">
                    <span>End of Track</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-bold text-white group-hover:text-emerald-200 transition-colors">
                    Explore Next Learning Path
                  </span>
                </Link>
              )}
            </div>
          </nav>
        </article>
      </main>

      <Footer />
    </div>
  );
}
