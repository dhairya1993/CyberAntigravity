import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ChevronRight,
  ArrowLeft,
  ShieldCheck,
  AlertTriangle,
  Lock,
  ArrowRight,
  CheckCircle2,
  Terminal,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import {
  SCAM_EXPLORER_CATEGORIES,
  ScamCategoryDetail,
} from '@/data/scamTypesExplorerData';
import { SITE_URL } from '@/lib/siteConfig';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SCAM_EXPLORER_CATEGORIES.filter((category) => category.slug !== 'phishing').map(
    (category) => ({
      slug: category.slug,
    })
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const scam = SCAM_EXPLORER_CATEGORIES.find((item) => item.slug === slug);

  if (!scam) {
    return {
      title: 'Scam Type Not Found',
      description: 'The requested scam awareness guide could not be located in our education matrix.',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const pageTitle = `${scam.title} Scam Guide — Warning Signs, Response & Example`;
  const ogTitle = `${scam.title} Scam Defense Guide | CyberAntigravity`;
  const description = scam.shortDescription || scam.description;

  return {
    title: pageTitle,
    description: description,
    alternates: {
      canonical: `/scam-awareness/types/${scam.slug}`,
    },
    openGraph: {
      title: ogTitle,
      description: description,
      url: `${SITE_URL}/scam-awareness/types/${scam.slug}`,
      siteName: 'CyberAntigravity',
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/scam-awareness/types/${scam.slug}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${scam.title} Scam Defense Guide — CyberAntigravity`,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: description,
      creator: '@cyberantigravity',
      images: [
        {
          url: `${SITE_URL}/scam-awareness/types/${scam.slug}/twitter-image`,
          width: 1200,
          height: 630,
          alt: `${scam.title} Scam Defense Guide — CyberAntigravity`,
        },
      ],
    },
  };
}

interface ScamLearningConnection {
  safetyTopic: { title: string; href: string };
  recommendedLesson: { title: string; href: string };
  relatedTool: { title: string; href: string };
}

const SCAM_LEARNING_CONNECTIONS: Record<string, ScamLearningConnection> = {
  'banking-payment': {
    safetyTopic: { title: 'UPI and QR Code Scams', href: '/cyber-safety#upi-qr-scams' },
    recommendedLesson: {
      title: 'UPI & QR Scams Lesson',
      href: '/learning-paths/phishing-and-scam-awareness/upi-and-qr-scams',
    },
    relatedTool: { title: 'Scam & Phishing Simulator', href: '/scam-awareness/simulator' },
  },
  investment: {
    safetyTopic: { title: 'Social Engineering Defense', href: '/cyber-safety#social-engineering' },
    recommendedLesson: {
      title: 'Social Engineering Lesson',
      href: '/learning-paths/phishing-and-scam-awareness/social-engineering',
    },
    relatedTool: { title: 'URL Structure Explainer', href: '/tools/url-explainer' },
  },
  job: {
    safetyTopic: { title: 'Fake Job & Recruitment Scams', href: '/cyber-safety#fake-job-scams' },
    recommendedLesson: {
      title: 'Fake Job Scams Lesson',
      href: '/learning-paths/phishing-and-scam-awareness/fake-job-scams',
    },
    relatedTool: { title: 'URL Structure Explainer', href: '/tools/url-explainer' },
  },
  delivery: {
    safetyTopic: { title: 'Website and URL Safety', href: '/cyber-safety#website-url-safety' },
    recommendedLesson: {
      title: 'Online Shopping Fraud Lesson',
      href: '/learning-paths/phishing-and-scam-awareness/online-shopping-fraud',
    },
    relatedTool: { title: 'URL Structure Explainer', href: '/tools/url-explainer' },
  },
  'tech-support': {
    safetyTopic: { title: 'Malware and Ransomware', href: '/cyber-safety#malware-ransomware' },
    recommendedLesson: {
      title: 'Common Threats & Vulnerabilities',
      href: '/learning-paths/cybersecurity-fundamentals/common-threats-and-vulnerabilities',
    },
    relatedTool: { title: 'Cyber Hygiene Checklist', href: '/tools/cyber-hygiene' },
  },
  romance: {
    safetyTopic: { title: 'Social Engineering Defense', href: '/cyber-safety#social-engineering' },
    recommendedLesson: {
      title: 'Social Engineering Lesson',
      href: '/learning-paths/phishing-and-scam-awareness/social-engineering',
    },
    relatedTool: { title: 'Scam & Phishing Simulator', href: '/scam-awareness/simulator' },
  },
  'social-media': {
    safetyTopic: { title: 'Social Engineering Defense', href: '/cyber-safety#social-engineering' },
    recommendedLesson: {
      title: 'Two-Factor Authentication Lesson',
      href: '/learning-paths/digital-privacy-and-personal-security/two-factor-authentication',
    },
    relatedTool: { title: 'Password Reuse Risk Checker', href: '/tools/password-reuse' },
  },
  lottery: {
    safetyTopic: { title: 'UPI and QR Code Scams', href: '/cyber-safety#upi-qr-scams' },
    recommendedLesson: {
      title: 'Phishing Fundamentals Lesson',
      href: '/learning-paths/phishing-and-scam-awareness/phishing-fundamentals',
    },
    relatedTool: { title: 'URL Structure Explainer', href: '/tools/url-explainer' },
  },
  qr: {
    safetyTopic: { title: 'UPI and QR Code Scams', href: '/cyber-safety#upi-qr-scams' },
    recommendedLesson: {
      title: 'UPI & QR Scams Lesson',
      href: '/learning-paths/phishing-and-scam-awareness/upi-and-qr-scams',
    },
    relatedTool: { title: 'URL Structure Explainer', href: '/tools/url-explainer' },
  },
  'account-takeover': {
    safetyTopic: { title: 'Two-Factor Authentication', href: '/cyber-safety#two-factor-authentication' },
    recommendedLesson: {
      title: 'Identity Theft Prevention Lesson',
      href: '/learning-paths/digital-privacy-and-personal-security/identity-theft-prevention',
    },
    relatedTool: { title: 'Password Security Simulator', href: '/tools/password-strength' },
  },
  'fake-support': {
    safetyTopic: { title: 'Social Engineering Defense', href: '/cyber-safety#social-engineering' },
    recommendedLesson: {
      title: 'Phishing Fundamentals Lesson',
      href: '/learning-paths/phishing-and-scam-awareness/phishing-fundamentals',
    },
    relatedTool: { title: 'URL Structure Explainer', href: '/tools/url-explainer' },
  },
};

export default async function ScamTypeDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const scam: ScamCategoryDetail | undefined = SCAM_EXPLORER_CATEGORIES.find(
    (item) => item.slug === slug
  );

  if (!scam) {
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
        name: 'Scam Awareness',
        item: `${SITE_URL}/scam-awareness`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Scam Types',
        item: `${SITE_URL}/scam-awareness/types`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: scam.title,
        item: `${SITE_URL}/scam-awareness/types/${scam.slug}`,
      },
    ],
  };

  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE_URL}/scam-awareness/types/${scam.slug}#webpage`,
    url: `${SITE_URL}/scam-awareness/types/${scam.slug}`,
    name: `${scam.title} Scam Guide — Warning Signs, Response & Example`,
    description: scam.shortDescription || scam.description,
    publisher: {
      '@type': 'Organization',
      name: 'CyberAntigravity',
      url: SITE_URL,
    },
    inLanguage: 'en-US',
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#07090e] text-slate-100 selection:bg-cyan-500/30 selection:text-white">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />

      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Header Section */}
        <section className="relative pt-8 pb-12 border-b border-slate-800/80 bg-gradient-to-b from-slate-950 via-[#070b14] to-[#05080e]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb Navigation: Home > Scam Awareness > Scam Types > [Title] */}
            <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 flex-wrap" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-cyan-400 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" aria-hidden={true} />
              <Link href="/scam-awareness" className="hover:text-cyan-400 transition-colors">
                Scam Awareness
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" aria-hidden={true} />
              <Link href="/scam-awareness/types" className="hover:text-cyan-400 transition-colors">
                Scam Types
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" aria-hidden={true} />
              <span className="text-cyan-400 font-medium" aria-current="page">
                {scam.title}
              </span>
            </nav>

            {/* Title & Metadata Badges */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-xs font-mono font-bold tracking-widest px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400">
                  {scam.number}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider border ${
                    scam.risk === 'CRITICAL'
                      ? 'border-rose-800/80 bg-rose-950/60 text-rose-300'
                      : 'border-amber-800/80 bg-amber-950/60 text-amber-300'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      scam.risk === 'CRITICAL' ? 'bg-rose-400 animate-pulse' : 'bg-amber-400'
                    }`}
                    aria-hidden={true}
                  />
                  {scam.risk === 'CRITICAL' ? 'CRITICAL RISK' : 'HIGH RISK'}
                </span>
                {scam.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono tracking-wide uppercase px-2 py-0.5 rounded bg-slate-900/80 border border-slate-800 text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                {scam.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-3xl">
                {scam.shortDescription}
              </p>

              <div className="pt-2">
                <Link
                  href="/scam-awareness/types"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors uppercase tracking-wider"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden={true} />
                  Back to Scam Types
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Content Body: 4 Structured Sections */}
        <section className="py-12 bg-[#07090e]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* 1. What Is This Scam? */}
            <div className="rounded-2xl border border-slate-800/90 bg-slate-950/80 p-6 sm:p-8 backdrop-blur-sm space-y-3">
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
                <Lock className="w-4 h-4" aria-hidden={true} />
                OVERVIEW
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                What is this scam?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
                {scam.whatItIs}
              </p>
            </div>

            {/* 2. Common Warning Signs */}
            <div className="rounded-2xl border border-amber-900/40 bg-slate-950/80 p-6 sm:p-8 backdrop-blur-sm space-y-4">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-mono font-bold uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4" aria-hidden={true} />
                DETECTION SIGNALS
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Common warning signs
              </h2>
              <div className="grid grid-cols-1 gap-3 pt-1">
                {scam.warningSigns.map((sign, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-800/80 bg-slate-900/60"
                  >
                    <span className="w-6 h-6 rounded-md bg-amber-950/60 border border-amber-800/80 flex items-center justify-center shrink-0 text-amber-400 font-mono text-xs font-bold mt-0.5">
                      0{idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
                      {sign}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Safe Response */}
            <div className="rounded-2xl border border-emerald-900/40 bg-slate-950/80 p-6 sm:p-8 backdrop-blur-sm space-y-4">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" aria-hidden={true} />
                DEFENSIVE ACTIONS
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Safe response
              </h2>
              <div className="grid grid-cols-1 gap-3 pt-1">
                {scam.safeResponse.map((resp, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-800/80 bg-slate-900/60"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden={true} />
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
                      {resp}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Educational Fictional Example */}
            <div className="rounded-2xl border border-cyan-900/40 bg-slate-950/90 p-6 sm:p-8 backdrop-blur-sm space-y-4">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
                  <Terminal className="w-4 h-4" aria-hidden={true} />
                  EDUCATIONAL FICTIONAL EXAMPLE
                </div>
                <span className="text-[10px] font-mono text-amber-400 bg-amber-950/50 border border-amber-800/60 px-2 py-0.5 rounded uppercase">
                  SIMULATED SCENARIO
                </span>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#0d121e] p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
                  <span>Channel: {scam.fictionalExample.channel}</span>
                  <span>Sender: {scam.fictionalExample.sender}</span>
                </div>
                <div className="p-3.5 rounded-lg bg-slate-950/90 border border-amber-500/30 text-amber-200 text-sm font-mono leading-relaxed">
                  {scam.fictionalExample.simulatedMessage}
                </div>
                <div className="text-xs text-slate-300 leading-relaxed pt-1">
                  <strong className="text-slate-100 font-semibold font-sans">Key Deception Method: </strong>
                  {scam.fictionalExample.deceptionMethod}
                </div>
              </div>

              <p className="text-[11px] text-slate-400 font-mono">
                * All names, numbers, and links are strictly fictional representations created solely for cybersecurity awareness.
              </p>
            </div>

            {/* 5. Practical Learning Connections & India Fraud Reporting */}
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  Practical Learning Connections &amp; Victim Reporting
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Deepen your defense across Cyber Safety guides, interactive tools, and structured lessons.
                </p>
              </div>

              {SCAM_LEARNING_CONNECTIONS[scam.slug] && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Link
                    href={SCAM_LEARNING_CONNECTIONS[scam.slug].safetyTopic.href}
                    className="p-4 rounded-xl border border-slate-800 bg-slate-950/80 hover:border-cyan-500/50 transition-colors group"
                  >
                    <span className="text-[10px] font-mono uppercase text-cyan-400 block mb-1">
                      Related Cyber Safety Topic
                    </span>
                    <span className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {SCAM_LEARNING_CONNECTIONS[scam.slug].safetyTopic.title} &rarr;
                    </span>
                  </Link>
                  <Link
                    href={SCAM_LEARNING_CONNECTIONS[scam.slug].recommendedLesson.href}
                    className="p-4 rounded-xl border border-slate-800 bg-slate-950/80 hover:border-emerald-500/50 transition-colors group"
                  >
                    <span className="text-[10px] font-mono uppercase text-emerald-400 block mb-1">
                      Recommended Next Lesson
                    </span>
                    <span className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {SCAM_LEARNING_CONNECTIONS[scam.slug].recommendedLesson.title} &rarr;
                    </span>
                  </Link>
                  <Link
                    href={SCAM_LEARNING_CONNECTIONS[scam.slug].relatedTool.href}
                    className="p-4 rounded-xl border border-slate-800 bg-slate-950/80 hover:border-purple-500/50 transition-colors group"
                  >
                    <span className="text-[10px] font-mono uppercase text-purple-400 block mb-1">
                      Related Security Tool
                    </span>
                    <span className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                      {SCAM_LEARNING_CONNECTIONS[scam.slug].relatedTool.title} &rarr;
                    </span>
                  </Link>
                </div>
              )}

              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-800/40 text-xs text-slate-300 leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <strong className="text-amber-300">Targeted or lost money (India)?</strong> Immediately call{' '}
                  <strong>1930</strong>, lock affected cards/UPI handles with your bank, keep UTR numbers and screenshots, and file a formal report at{' '}
                  <span className="font-mono text-white">cybercrime.gov.in</span> (prompt reporting supports freeze/investigation attempts without guaranteeing recovery).
                </div>
                <Link
                  href="/scam-awareness/response"
                  className="text-xs font-bold text-amber-300 hover:text-amber-200 underline shrink-0"
                >
                  Full Response Protocol &rarr;
                </Link>
              </div>
            </div>

            {/* Bottom Actions & Navigation Bar */}
            <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link
                href="/scam-awareness/types"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden={true} />
                Back to Scam Types
              </Link>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <Button
                  asLink
                  href="/scam-awareness/challenge"
                  variant="primary"
                  size="md"
                  icon={<ArrowRight className="w-4 h-4" aria-hidden={true} />}
                  iconPosition="right"
                  className="w-full sm:w-auto"
                >
                  Test Skills in Challenge &rarr;
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
