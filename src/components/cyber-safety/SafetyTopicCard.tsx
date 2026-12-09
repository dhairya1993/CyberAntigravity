'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  KeyRound,
  MailWarning,
  ShieldCheck,
  Smartphone,
  Laptop,
  UserCheck,
  ShoppingCart,
  CreditCard,
  EyeOff,
  Wifi,
  Globe,
  Briefcase,
  Fingerprint,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Clock,
  ChevronDown,
  ChevronUp,
  Info,
  Layers,
  Terminal,
  ShieldAlert,
  PhoneCall,
  ArrowRight,
  ListChecks,
  BookOpen,
} from 'lucide-react';
import { SafetyTopicDetail } from '@/types';

interface SafetyTopicCardProps {
  topic: SafetyTopicDetail;
  isExpanded?: boolean;
  onToggle?: () => void;
}

export const SafetyTopicCard: React.FC<SafetyTopicCardProps> = ({
  topic,
  isExpanded = false,
  onToggle,
}) => {
  const [checkedChecklist, setCheckedChecklist] = useState<Record<number, boolean>>({});

  const toggleChecklistItem = (idx: number) => {
    setCheckedChecklist((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const renderIcon = (name: string) => {
    const props = { className: 'w-6 h-6 text-cyan-400', 'aria-hidden': true as const };
    switch (name) {
      case 'KeyRound':
        return <KeyRound {...props} />;
      case 'MailWarning':
        return <MailWarning {...props} />;
      case 'ShieldCheck':
        return <ShieldCheck {...props} />;
      case 'Smartphone':
        return <Smartphone {...props} />;
      case 'Laptop':
        return <Laptop {...props} />;
      case 'UserCheck':
        return <UserCheck {...props} />;
      case 'ShoppingCart':
        return <ShoppingCart {...props} />;
      case 'CreditCard':
        return <CreditCard {...props} />;
      case 'EyeOff':
        return <EyeOff {...props} />;
      case 'Wifi':
        return <Wifi {...props} />;
      case 'Globe':
        return <Globe {...props} />;
      case 'Briefcase':
        return <Briefcase {...props} />;
      case 'Fingerprint':
        return <Fingerprint {...props} />;
      default:
        return <ShieldCheck {...props} />;
    }
  };

  const checklistDoneCount = topic.safetyChecklist.filter((_, idx) => checkedChecklist[idx]).length;

  return (
    <article
      id={topic.id}
      className={`rounded-2xl border transition-colors duration-200 scroll-mt-24 relative ${
        isExpanded
          ? 'bg-slate-900/90 border-cyan-500/60 shadow-xl shadow-cyan-500/10'
          : 'bg-slate-900/50 border-slate-800/90 hover:border-slate-700 hover:bg-slate-900/80'
      }`}
    >
      {/* Legacy Hash Anchor Compatibility Spans */}
      {topic.legacyAnchorIds?.map((alias) => (
        <span
          key={alias}
          id={alias}
          className="scroll-mt-24 absolute -top-2 left-0 pointer-events-none"
          aria-hidden="true"
        />
      ))}

      <div className="p-6 sm:p-7">
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 shadow-sm shrink-0">
              {renderIcon(topic.iconName)}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-cyan-950 text-cyan-300 text-xs font-mono font-bold border border-cyan-800/80">
                  {topic.letter}
                </span>
                <span className="text-xs text-slate-400 font-medium">{topic.category}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mt-1 leading-snug">
                {topic.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-slate-400 font-mono bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
              <Clock className="w-3 h-3 text-cyan-400" aria-hidden="true" />
              {topic.readTime}
            </span>
          </div>
        </div>

        {/* High-level Summary */}
        <p className="text-sm text-slate-300 leading-relaxed mb-4">
          {topic.summary}
        </p>

        {/* Toggle Details CTA */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isExpanded}
            aria-controls={`topic-panel-${topic.id}`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 hover:text-cyan-200 py-2 px-3.5 rounded-lg bg-cyan-950/50 hover:bg-cyan-950/90 border border-cyan-800/70 transition-colors cyber-focus-ring"
          >
            <span>
              {isExpanded
                ? 'Collapse 8-Section Guide'
                : 'Read Complete 8-Section Safety Guide'}
            </span>
            {isExpanded ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          {topic.relatedResources[0] && (
            <Link
              href={topic.relatedResources[0].href}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-cyan-300 transition-colors"
            >
              <span>Practice / Learn: {topic.relatedResources[0].title}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Expanded 8-Section Standardized Educational Details */}
        {isExpanded && (
          <div
            id={`topic-panel-${topic.id}`}
            className="mt-6 pt-6 border-t border-slate-800/80 space-y-6"
          >
            {/* 1. What It Is */}
            <section className="p-4 sm:p-5 rounded-xl bg-slate-950/80 border border-slate-800/90 space-y-2">
              <h4 className="text-xs uppercase tracking-wider font-bold text-cyan-400 flex items-center gap-1.5 font-mono">
                <Info className="w-3.5 h-3.5" aria-hidden="true" />
                <span>1. What It Is</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {topic.whatItIs}
              </p>
            </section>

            {/* 2. How It Works */}
            <section className="p-4 sm:p-5 rounded-xl bg-slate-950/80 border border-slate-800/90 space-y-3">
              <h4 className="text-xs uppercase tracking-wider font-bold text-cyan-400 flex items-center gap-1.5 font-mono">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>2. How It Works</span>
              </h4>
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {topic.howItWorks.map((step, idx) => (
                  <li
                    key={idx}
                    className="p-3.5 rounded-lg bg-slate-900/70 border border-slate-800/80 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed"
                  >
                    <span className="w-5 h-5 rounded-md bg-cyan-950 border border-cyan-800/80 text-cyan-300 font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* 3. Realistic Fictional Example */}
            <section className="p-4 sm:p-5 rounded-xl bg-slate-950/90 border border-amber-800/40 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-xs uppercase tracking-wider font-bold text-amber-300 flex items-center gap-1.5 font-mono">
                  <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>3. Realistic Fictional Example</span>
                </h4>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-950/70 border border-amber-700/60 text-amber-300 font-semibold">
                  {topic.fictionalExample.label}
                </span>
              </div>
              <div className="text-[11px] font-mono text-slate-400">
                Channel: <span className="text-slate-200">{topic.fictionalExample.channel}</span>
              </div>
              <blockquote className="p-3.5 rounded-lg bg-slate-900/90 border border-slate-800 text-xs sm:text-sm text-amber-100 leading-relaxed font-normal">
                {topic.fictionalExample.scenario}
              </blockquote>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong className="text-white">Why It Works Deceptively: </strong>
                {topic.fictionalExample.deceptionMechanism}
              </p>
            </section>

            {/* 4. Warning Signs & 5. How to Prevent It */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* 4. Warning Signs */}
              <section className="p-4 sm:p-5 rounded-xl bg-slate-950/70 border border-rose-900/40 space-y-3">
                <h4 className="text-xs uppercase tracking-wider font-bold text-rose-400 flex items-center gap-1.5 font-mono">
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>4. Warning Signs</span>
                </h4>
                <ul className="space-y-2.5">
                  {topic.warningSigns.map((sign, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0 mt-1.5" aria-hidden="true" />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 5. How to Prevent It */}
              <section className="p-4 sm:p-5 rounded-xl bg-slate-950/70 border border-emerald-900/40 space-y-3">
                <h4 className="text-xs uppercase tracking-wider font-bold text-emerald-400 flex items-center gap-1.5 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>5. How to Prevent It</span>
                </h4>
                <ul className="space-y-2.5">
                  {topic.howToPrevent.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* 6. What To Do If Someone Becomes a Victim */}
            <section className="p-4 sm:p-5 rounded-xl bg-slate-950/80 border border-orange-900/40 space-y-4">
              <h4 className="text-xs uppercase tracking-wider font-bold text-orange-300 flex items-center gap-1.5 font-mono">
                <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                <span>6. What To Do If Someone Becomes a Victim</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-white">Immediate Containment Steps:</p>
                  <ol className="space-y-2">
                    {topic.victimResponse.immediateSteps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                        <span className="font-mono text-orange-300 font-bold">{idx + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-2">
                  <p className="text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Official Reporting (India & Financial Channels):</span>
                  </p>
                  <ul className="space-y-2">
                    {topic.victimResponse.indiaReporting.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-1.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-amber-950/30 border border-amber-800/50 text-[11px] text-amber-200 leading-relaxed">
                <strong>Important Clarification: </strong>
                {topic.victimResponse.importantNotice}
              </div>
            </section>

            {/* 7. Important Safety Checklist */}
            <section className="p-4 sm:p-5 rounded-xl bg-slate-950/70 border border-cyan-900/40 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-xs uppercase tracking-wider font-bold text-cyan-300 flex items-center gap-1.5 font-mono">
                  <ListChecks className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>7. Important Safety Checklist</span>
                </h4>
                <span className="text-[11px] font-mono text-slate-400">
                  Self-check: {checklistDoneCount} / {topic.safetyChecklist.length} checked
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {topic.safetyChecklist.map((item, idx) => {
                  const checked = Boolean(checkedChecklist[idx]);
                  return (
                    <label
                      key={idx}
                      className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs cursor-pointer transition-colors ${
                        checked
                          ? 'bg-emerald-950/30 border-emerald-700/60 text-emerald-100'
                          : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleChecklistItem(idx)}
                        className="mt-0.5 rounded border-slate-600 bg-slate-950 text-cyan-500 focus:ring-cyan-500"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </label>
                  );
                })}
              </div>
            </section>

            {/* Common Misconception Callout */}
            {topic.commonMisconceptions && topic.commonMisconceptions.length > 0 && (
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 text-xs space-y-1.5">
                <div className="flex items-center gap-1.5 text-amber-400 font-semibold uppercase tracking-wider text-[11px]">
                  <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Common Misconception Debunked</span>
                </div>
                {topic.commonMisconceptions.map((misc, idx) => (
                  <p key={idx} className="text-slate-300 leading-relaxed">
                    {misc}
                  </p>
                ))}
              </div>
            )}

            {/* 8. Related Learning Resources */}
            <section className="p-4 sm:p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
              <h4 className="text-xs uppercase tracking-wider font-bold text-purple-300 flex items-center gap-1.5 font-mono">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>8. Related Learning Resources & Practice Tools</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {topic.relatedResources.map((res, idx) => (
                  <Link
                    key={idx}
                    href={res.href}
                    className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/70 hover:border-cyan-500/50 hover:bg-slate-900 transition-colors flex items-center justify-between gap-3 group cyber-focus-ring"
                  >
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-semibold block">
                        {res.type}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300 transition-colors block truncate">
                        {res.title}
                      </span>
                      {res.description && (
                        <span className="text-[11px] text-slate-400 block mt-0.5 line-clamp-2">
                          {res.description}
                        </span>
                      )}
                    </div>
                    <ArrowRight className="w-4 h-4 text-cyan-400 shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </article>
  );
};
