'use client';

import React, { useState, useEffect, useSyncExternalStore } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  getLearningProgressServerSnapshot,
  getLearningProgressSnapshot,
  subscribeLearningProgress,
} from '@/lib/learningProgress';

interface LessonReadingProgressBarProps {
  lessonId: string;
  lessonTitle: string;
}

const emptySubscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export const LessonReadingProgressBar: React.FC<LessonReadingProgressBarProps> = ({
  lessonId,
  lessonTitle,
}) => {
  const isMounted = useIsMounted();
  const [scrollPercent, setScrollPercent] = useState(0);

  const storageState = useSyncExternalStore(
    subscribeLearningProgress,
    getLearningProgressSnapshot,
    getLearningProgressServerSnapshot
  );

  const savedRecord = isMounted ? storageState.completedLessons[lessonId] : null;
  const isCompleted = Boolean(savedRecord?.completed);

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100)));
      setScrollPercent(pct);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  return (
    <div className="sticky top-16 sm:top-20 z-30 bg-slate-950/95 backdrop-blur-md border-b border-slate-800/90">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4 text-xs font-mono">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-slate-400 hidden sm:inline">Reading:</span>
          <span className="text-slate-200 font-semibold truncate">{lessonTitle}</span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {isCompleted && savedRecord && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>Best {savedRecord.bestPercentage}%</span>
            </span>
          )}
          <span className="text-cyan-300 font-bold" aria-label={`Reading progress ${scrollPercent} percent`}>
            {scrollPercent}%
          </span>
        </div>
      </div>

      <div
        className="w-full h-1 bg-slate-900"
        role="progressbar"
        aria-valuenow={scrollPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Lesson reading progress"
      >
        <div
          className="h-full bg-cyan-400 transition-[width] duration-150"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>
    </div>
  );
};
