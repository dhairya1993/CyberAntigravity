'use client';

import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Circle,
  Clock,
  ArrowRight,
  Compass,
  Award,
} from 'lucide-react';
import type { LearningPathDefinition } from '@/types/learningPaths';
import {
  DEFAULT_LEARNING_PROGRESS_STATE,
  getLearningProgressServerSnapshot,
  getLearningProgressSnapshot,
  getPathProgressSummary,
  getRecommendedNextLessonId,
  subscribeLearningProgress,
} from '@/lib/learningProgress';

interface LearningPathOverviewClientProps {
  path: LearningPathDefinition;
}

const emptySubscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export const LearningPathOverviewClient: React.FC<LearningPathOverviewClientProps> = ({
  path,
}) => {
  const isMounted = useIsMounted();
  const storageState = useSyncExternalStore(
    subscribeLearningProgress,
    getLearningProgressSnapshot,
    getLearningProgressServerSnapshot
  );
  const safeState = isMounted ? storageState : DEFAULT_LEARNING_PROGRESS_STATE;

  const lessonIds = path.lessons.map((l) => l.lessonId);
  const summary = getPathProgressSummary(safeState, path.pathId, lessonIds);
  const nextLessonId = getRecommendedNextLessonId(safeState, path.pathId, lessonIds);
  const nextLesson = path.lessons.find((l) => l.lessonId === nextLessonId) || path.lessons[0];
  const isAllComplete = summary.totalCount > 0 && summary.completedCount === summary.totalCount;

  return (
    <div className="space-y-10">
      {/* Path Progress & Recommended Next Lesson */}
      <section
        aria-labelledby="path-progress-heading"
        className="rounded-2xl border border-cyan-500/30 bg-slate-900/80 p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300">
              <Compass className="w-4 h-4 text-cyan-400" aria-hidden="true" />
              <span>PATH PROGRESS &amp; NEXT STEP</span>
            </div>
            <h2 id="path-progress-heading" className="text-xl sm:text-2xl font-bold text-white">
              {isAllComplete
                ? 'Learning Path Completed!'
                : summary.completedCount === 0
                ? 'Ready to Begin This Track'
                : `Recommended Next: Lesson ${nextLesson.order} — ${nextLesson.title}`}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              {summary.completedCount} of {summary.totalCount} lessons completed ({summary.percentage}%)
              {summary.averageBestPercentage > 0
                ? ` • Average Best Quiz Score: ${summary.averageBestPercentage}%`
                : ''}
              . Educational Progress — Not a Professional Certification.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              href={`/learning-paths/${path.pathSlug}/${nextLesson.lessonSlug}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm font-mono transition-colors cyber-focus-ring"
            >
              <span>
                {isAllComplete
                  ? 'Review First Lesson'
                  : summary.completedCount === 0
                  ? 'Start Lesson 1'
                  : 'Continue Next Lesson'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href="/learn/progress"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-mono font-semibold transition-colors cyber-focus-ring"
            >
              <Award className="w-4 h-4 text-amber-400" aria-hidden="true" />
              <span>Progress Dashboard</span>
            </Link>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono text-slate-300">
            <span>Track Completion</span>
            <span className={isAllComplete ? 'text-emerald-400 font-bold' : 'text-cyan-300 font-bold'}>
              {summary.percentage}%
            </span>
          </div>
          <div
            className="w-full h-3 rounded-full bg-slate-800 overflow-hidden border border-slate-700/80"
            role="progressbar"
            aria-valuenow={summary.percentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${path.title} completion progress`}
          >
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                isAllComplete ? 'bg-emerald-400' : 'bg-cyan-400'
              }`}
              style={{ width: `${summary.percentage}%` }}
            />
          </div>
        </div>
      </section>

      {/* Complete Lesson List */}
      <section aria-labelledby="path-lessons-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 id="path-lessons-heading" className="text-2xl font-bold text-white tracking-tight">
            Complete Lesson Curriculum ({path.lessons.length} Lessons)
          </h2>
          <span className="text-xs font-mono text-slate-400">
            Every lesson includes theory, fictional scenario, and 5-question Knowledge Check
          </span>
        </div>

        <ol className="space-y-4">
          {path.lessons.map((lesson) => {
            const record = safeState.completedLessons[lesson.lessonId];
            const isCompleted = Boolean(record?.completed);
            const isRecommended = !isAllComplete && nextLesson.lessonId === lesson.lessonId;

            return (
              <li
                key={lesson.lessonId}
                className={`rounded-2xl border p-5 sm:p-6 transition-colors ${
                  isCompleted
                    ? 'border-emerald-500/40 bg-emerald-950/10'
                    : isRecommended
                    ? 'border-cyan-500/50 bg-slate-900/90'
                    : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                      <span className="px-2.5 py-0.5 rounded bg-slate-800 text-cyan-300 border border-slate-700 font-bold">
                        Lesson {lesson.order}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <Clock className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                        <span>{lesson.estimatedMinutes} min</span>
                      </span>

                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          <span>
                            Completed • Best {record.bestScore}/{record.totalQuestions} (
                            {record.bestPercentage}%)
                          </span>
                        </span>
                      ) : isRecommended ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-semibold">
                          <Circle className="w-3 h-3 text-cyan-400" aria-hidden="true" />
                          <span>Up Next</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <Circle className="w-3 h-3 text-slate-500" aria-hidden="true" />
                          <span>Not Started</span>
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                      <Link
                        href={`/learning-paths/${path.pathSlug}/${lesson.lessonSlug}`}
                        className="hover:text-cyan-300 transition-colors cyber-focus-ring rounded"
                      >
                        {lesson.title}
                      </Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {lesson.summary}
                    </p>
                  </div>

                  <Link
                    href={`/learning-paths/${path.pathSlug}/${lesson.lessonSlug}`}
                    className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold transition-colors shrink-0 cyber-focus-ring ${
                      isCompleted
                        ? 'bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/30'
                        : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                    }`}
                  >
                    <span>{isCompleted ? 'Review Lesson' : 'Open Lesson'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
};
