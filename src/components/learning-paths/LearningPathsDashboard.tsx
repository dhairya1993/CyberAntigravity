'use client';

import React, { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  Shield,
  Terminal,
  Network,
  Code2,
  MailWarning,
  Lock,
  Clock,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Award,
  Layers,
} from 'lucide-react';
import type { LearningPathDefinition, PathDifficulty } from '@/types/learningPaths';
import {
  DEFAULT_LEARNING_PROGRESS_STATE,
  getLearningProgressServerSnapshot,
  getLearningProgressSnapshot,
  getPathProgressSummary,
  getRecommendedNextLessonId,
  subscribeLearningProgress,
} from '@/lib/learningProgress';

interface LearningPathsDashboardProps {
  paths: LearningPathDefinition[];
}

const emptySubscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const PATH_ICONS: Record<LearningPathDefinition['iconName'], React.ElementType> = {
  Shield,
  Terminal,
  Network,
  Code2,
  MailWarning,
  Lock,
};

const ACCENT_STYLES: Record<
  LearningPathDefinition['accentColor'],
  { badge: string; iconBox: string; bar: string; borderHover: string }
> = {
  cyan: {
    badge: 'bg-cyan-950/70 text-cyan-300 border-cyan-500/30',
    iconBox: 'bg-cyan-950/80 text-cyan-400 border-cyan-500/30',
    bar: 'bg-cyan-400',
    borderHover: 'hover:border-cyan-500/50',
  },
  amber: {
    badge: 'bg-amber-950/70 text-amber-300 border-amber-500/30',
    iconBox: 'bg-amber-950/80 text-amber-400 border-amber-500/30',
    bar: 'bg-amber-400',
    borderHover: 'hover:border-amber-500/50',
  },
  sky: {
    badge: 'bg-sky-950/70 text-sky-300 border-sky-500/30',
    iconBox: 'bg-sky-950/80 text-sky-400 border-sky-500/30',
    bar: 'bg-sky-400',
    borderHover: 'hover:border-sky-500/50',
  },
  purple: {
    badge: 'bg-purple-950/70 text-purple-300 border-purple-500/30',
    iconBox: 'bg-purple-950/80 text-purple-400 border-purple-500/30',
    bar: 'bg-purple-400',
    borderHover: 'hover:border-purple-500/50',
  },
  rose: {
    badge: 'bg-rose-950/70 text-rose-300 border-rose-500/30',
    iconBox: 'bg-rose-950/80 text-rose-400 border-rose-500/30',
    bar: 'bg-rose-400',
    borderHover: 'hover:border-rose-500/50',
  },
  emerald: {
    badge: 'bg-emerald-950/70 text-emerald-300 border-emerald-500/30',
    iconBox: 'bg-emerald-950/80 text-emerald-400 border-emerald-500/30',
    bar: 'bg-emerald-400',
    borderHover: 'hover:border-emerald-500/50',
  },
};

export const LearningPathsDashboard: React.FC<LearningPathsDashboardProps> = ({ paths }) => {
  const isMounted = useIsMounted();
  const storageState = useSyncExternalStore(
    subscribeLearningProgress,
    getLearningProgressSnapshot,
    getLearningProgressServerSnapshot
  );
  const safeState = isMounted ? storageState : DEFAULT_LEARNING_PROGRESS_STATE;

  const [difficultyFilter, setDifficultyFilter] = useState<'All' | PathDifficulty>('All');

  const pathMetrics = paths.map((path) => {
    const lessonIds = path.lessons.map((l) => l.lessonId);
    const summary = getPathProgressSummary(safeState, path.pathId, lessonIds);
    const nextLessonId = getRecommendedNextLessonId(safeState, path.pathId, lessonIds);
    const nextLesson = path.lessons.find((l) => l.lessonId === nextLessonId) || path.lessons[0];
    return { path, summary, nextLesson };
  });

  const totalLessons = pathMetrics.reduce((acc, m) => acc + m.summary.totalCount, 0);
  const totalCompleted = pathMetrics.reduce((acc, m) => acc + m.summary.completedCount, 0);
  const overallPercent = totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;

  const filteredMetrics =
    difficultyFilter === 'All'
      ? pathMetrics
      : pathMetrics.filter((m) => m.path.difficulty === difficultyFilter);

  return (
    <div className="space-y-10">
      {/* Overall Progress Summary Banner */}
      <section
        aria-labelledby="overall-paths-progress-heading"
        className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300">
            <Layers className="w-4 h-4 text-cyan-400" aria-hidden="true" />
            <span>YOUR SELF-PACED PROGRESS</span>
          </div>
          <h2 id="overall-paths-progress-heading" className="text-xl sm:text-2xl font-bold text-white">
            {totalCompleted} of {totalLessons} Lessons Completed ({overallPercent}%)
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Progress is saved locally in your browser as you complete each 5-question lesson Knowledge Check. Educational Progress — Not a Professional Certification.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
          <div className="w-full sm:w-56 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-300">
              <span>Curriculum</span>
              <span className="font-bold text-cyan-300">{overallPercent}%</span>
            </div>
            <div
              className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden border border-slate-700/80"
              role="progressbar"
              aria-valuenow={overallPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Overall learning paths completion"
            >
              <div
                className="h-full bg-cyan-400 rounded-full transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
          </div>

          <Link
            href="/learn/progress"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-700 hover:border-cyan-500/50 text-xs font-mono font-bold transition-colors cyber-focus-ring"
          >
            <Award className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <span>View Progress &amp; Badges</span>
          </Link>
        </div>
      </section>

      {/* Filter Controls & Cards Grid */}
      <section aria-labelledby="all-learning-paths-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 id="all-learning-paths-heading" className="text-2xl font-bold text-white tracking-tight">
              Structured Learning Tracks ({filteredMetrics.length})
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Select a track based on your current background. Every lesson includes practical examples and a 5-question check.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter learning paths by difficulty"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono self-start sm:self-auto"
          >
            {(['All', 'Beginner', 'Intermediate', 'Intermediate/Advanced'] as const).map((level) => {
              const active = difficultyFilter === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setDifficultyFilter(level)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer cyber-focus-ring ${
                    active
                      ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {level}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMetrics.map(({ path, summary, nextLesson }) => {
            const IconComp = PATH_ICONS[path.iconName] || Shield;
            const style = ACCENT_STYLES[path.accentColor];
            const isComplete = summary.totalCount > 0 && summary.completedCount === summary.totalCount;
            const hasStarted = summary.completedCount > 0;
            const actionHref = isComplete
              ? `/learning-paths/${path.pathSlug}`
              : hasStarted
              ? `/learning-paths/${path.pathSlug}/${nextLesson.lessonSlug}`
              : `/learning-paths/${path.pathSlug}`;
            const actionLabel = isComplete
              ? 'Review Path'
              : hasStarted
              ? 'Continue Learning'
              : 'Start Learning';

            return (
              <article
                key={path.pathId}
                className={`rounded-2xl border border-slate-800 bg-slate-900/70 p-6 flex flex-col justify-between gap-6 transition-colors ${style.borderHover}`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className={`p-3 rounded-xl border ${style.iconBox}`}>
                      <IconComp className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-semibold border ${style.badge}`}>
                      {path.difficulty}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      <Link
                        href={`/learning-paths/${path.pathSlug}`}
                        className="hover:text-cyan-300 transition-colors cyber-focus-ring rounded"
                      >
                        {path.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {path.shortDescription}
                    </p>
                  </div>

                  {/* Metadata */}
                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                      <span>{path.lessons.length} Lessons</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                      <span>{path.estimatedDuration}</span>
                    </span>
                  </div>

                  {/* Progress Indicator */}
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-300">
                        {summary.completedCount} / {summary.totalCount} completed
                      </span>
                      <span className={isComplete ? 'text-emerald-400 font-bold' : 'text-cyan-300 font-bold'}>
                        {summary.percentage}%
                      </span>
                    </div>
                    <div
                      className="w-full h-2 rounded-full bg-slate-800 overflow-hidden"
                      role="progressbar"
                      aria-valuenow={summary.percentage}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${path.title} completion progress`}
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isComplete ? 'bg-emerald-400' : style.bar
                        }`}
                        style={{ width: `${summary.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <Link
                    href={`/learning-paths/${path.pathSlug}`}
                    className="text-xs font-mono text-slate-300 hover:text-cyan-300 transition-colors cyber-focus-ring rounded"
                  >
                    Curriculum Overview
                  </Link>

                  <Link
                    href={actionHref}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs font-mono transition-colors cyber-focus-ring ${
                      isComplete
                        ? 'bg-emerald-950/80 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-500/40'
                        : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                    }`}
                  >
                    {isComplete && <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
