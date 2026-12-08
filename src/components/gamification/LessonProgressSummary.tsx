'use client';

import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { BookOpen, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import {
  getOverallLearningSummary,
  getLearningProgressSnapshot,
  getLearningProgressServerSnapshot,
  subscribeLearningProgress,
  DEFAULT_LEARNING_PROGRESS_STATE,
  isValidCanonicalPathId,
  isValidCanonicalLessonId,
} from '@/lib/learningProgress';

const emptySubscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function LessonProgressSummary() {
  const isMounted = useIsMounted();
  const state = useSyncExternalStore(
    subscribeLearningProgress,
    getLearningProgressSnapshot,
    getLearningProgressServerSnapshot
  );

  const safeState = isMounted ? state : DEFAULT_LEARNING_PROGRESS_STATE;
  const summary = getOverallLearningSummary(safeState);

  return (
    <section
      id="lesson-knowledge-progress"
      aria-labelledby="lesson-knowledge-progress-heading"
      className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 backdrop-blur-md space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-950/60 text-cyan-300 border border-cyan-500/30">
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
            <span>Lesson Knowledge Checks</span>
          </div>
          <h2
            id="lesson-knowledge-progress-heading"
            className="text-2xl font-extrabold text-white tracking-tight"
          >
            Completed Lessons &amp; Quiz Scores
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Browser-saved scores from end-of-lesson Knowledge Checks. Educational Progress — Not a Professional Certification.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-950/70 border border-slate-800 rounded-xl px-4 py-3 shrink-0">
          <div>
            <div className="text-[11px] font-mono uppercase text-slate-400">
              Lessons Done
            </div>
            <div className="text-xl font-mono font-bold text-cyan-400">
              {summary.completedLessonsCount}
            </div>
          </div>
          <div className="h-8 w-px bg-slate-800" aria-hidden="true" />
          <div>
            <div className="text-[11px] font-mono uppercase text-slate-400">
              Avg Best Score
            </div>
            <div className="text-xl font-mono font-bold text-emerald-400">
              {summary.averageBestPercentage}%
            </div>
          </div>
        </div>
      </div>

      {summary.lessons.length === 0 ? (
        <div className="p-5 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-white">
              No Lesson Knowledge Checks Completed Yet
            </h3>
            <p className="text-xs text-slate-400">
              Complete the 5-question Knowledge Check in Cybersecurity Fundamentals to record your first local lesson score.
            </p>
          </div>
          <Link
            href="/learn/cybersecurity-fundamentals#knowledge-check"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono transition-colors shrink-0 cyber-focus-ring"
          >
            <span>Open Knowledge Check</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {summary.lessons.map((lesson) => (
            <div
              key={lesson.lessonId}
              className="p-4 rounded-xl bg-slate-950/70 border border-emerald-500/30 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-bold text-white">{lesson.title}</h3>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">
                      Attempts: {lesson.attempts} • Last: {lesson.lastScore}/{lesson.totalQuestions} ({lesson.lastPercentage}%)
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-bold shrink-0">
                  Best {lesson.bestPercentage}%
                </span>
              </div>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-mono">
                  Score: {lesson.bestScore}/{lesson.totalQuestions}
                </span>
                <Link
                  href={
                    isValidCanonicalPathId(lesson.pathId) && isValidCanonicalLessonId(lesson.lessonId)
                      ? `/learning-paths/${lesson.pathId}/${lesson.lessonId}#knowledge-check`
                      : '/learning-paths'
                  }
                  className="text-cyan-400 hover:text-cyan-300 font-semibold inline-flex items-center gap-1 transition-colors"
                >
                  <span>Review or Retry</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 text-xs text-slate-400 font-mono pt-1">
        <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
        <span>Educational Progress — Not a Professional Certification</span>
      </div>
    </section>
  );
}
