import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, ArrowLeft, FlaskConical } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { TrustDisclaimer } from '@/components/scam-awareness/TrustDisclaimer';
import { PhishingDetectiveLab } from '@/components/scam-awareness/PhishingDetectiveLab';
import { ScamDetectionLab } from '@/components/scam-awareness/ScamDetectionLab';
import { StudentModeSection } from '@/components/scam-awareness/StudentModeSection';
import { SITE_URL } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Scam Simulator — Interactive Threat Detection Sandbox',
  description:
    'Practice making safe decisions through realistic but fictional scam scenarios in a browser-based defensive security laboratory.',
  alternates: {
    canonical: '/scam-awareness/simulator',
  },
  openGraph: {
    title: 'Scam Simulator — Interactive Threat Detection Sandbox | CyberAntigravity',
    description:
      'Practice making safe decisions through realistic but fictional scam scenarios in a browser-based defensive security laboratory.',
    url: `${SITE_URL}/scam-awareness/simulator`,
    siteName: 'CyberAntigravity',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Scam Simulator — Interactive Threat Detection Sandbox | CyberAntigravity',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Scam Simulator — Interactive Threat Detection Sandbox | CyberAntigravity',
    description:
      'Practice making safe decisions through realistic but fictional scam scenarios in a browser-based defensive security laboratory.',
    creator: '@cyberantigravity',
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function ScamSimulatorPage() {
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
        name: 'Scam Simulator',
        item: `${SITE_URL}/scam-awareness/simulator`,
      },
    ],
  };

  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE_URL}/scam-awareness/simulator#webpage`,
    url: `${SITE_URL}/scam-awareness/simulator`,
    name: 'Scam Simulator — Interactive Threat Detection Sandbox',
    description:
      'Practice making safe decisions through realistic but fictional scam scenarios in a browser-based defensive security laboratory.',
    publisher: {
      '@type': 'Organization',
      name: 'CyberAntigravity',
      url: SITE_URL,
    },
    inLanguage: 'en-US',
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#07090e] text-slate-100 selection:bg-teal-500/30 selection:text-white">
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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-cyan-400 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
              <Link href="/scam-awareness" className="hover:text-cyan-400 transition-colors">
                Scam Awareness
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
              <span className="text-teal-400 font-medium" aria-current="page">
                Scam Simulator
              </span>
            </nav>

            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-teal-800/80 bg-teal-950/40 text-teal-300 text-xs font-mono uppercase tracking-wider">
                <FlaskConical className="w-3.5 h-3.5 text-teal-400" aria-hidden="true" />
                SIMULATION SANDBOX
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Scam Simulator
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                Practice making safe decisions through realistic but fictional scam scenarios.
              </p>
              <div className="pt-2">
                <Link
                  href="/scam-awareness"
                  className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  Back to Scam Awareness Hub
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Educational Trust Notice */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <TrustDisclaimer variant="card" />
        </div>

        {/* 1. Student Practice Mode (Read → Inspect → Decide → Feedback) */}
        <StudentModeSection />

        {/* 2. Primary Interactive Phishing Detective Lab */}
        <PhishingDetectiveLab />

        {/* 3. SMS & Social Engineering Red Flag Sandbox */}
        <ScamDetectionLab />

        {/* 4. Practical Learning Connections */}
        <section className="py-10 border-t border-slate-800/80 bg-[#07090e]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-lg font-bold text-white mb-4">Connect Simulation Skills to Guides &amp; Tools</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <Link
                href="/cyber-safety#phishing"
                className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-cyan-500/50 text-slate-200 font-semibold transition-colors"
              >
                Phishing Attacks (12-Topic Guide) &rarr;
              </Link>
              <Link
                href="/tools/url-explainer"
                className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-cyan-500/50 text-slate-200 font-semibold transition-colors"
              >
                Inspect Links with URL Explainer &rarr;
              </Link>
              <Link
                href="/learning-paths/phishing-and-scam-awareness"
                className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-emerald-500/50 text-emerald-200 font-semibold transition-colors"
              >
                Phishing &amp; Scam Awareness Path &rarr;
              </Link>
              <Link
                href="/scam-awareness/response"
                className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-amber-500/50 text-amber-200 font-semibold transition-colors"
              >
                Victim Response &amp; 1930 Guide &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
