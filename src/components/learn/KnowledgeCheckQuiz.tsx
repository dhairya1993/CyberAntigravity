'use client';

import React, { useState, useRef, useSyncExternalStore } from 'react';
import { LearningQuizQuestion } from '@/types';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useGamification } from '@/hooks/useGamification';
import type { CyberIqCategoryId } from '@/types/cyberIq';
import {
  evaluateQuizAnswers,
  recordLessonQuizCompletion,
  resolveCanonicalIds,
  subscribeLearningProgress,
  getLearningProgressSnapshot,
  getLearningProgressServerSnapshot,
} from '@/lib/learningProgress';

interface KnowledgeCheckQuizProps {
  questions: LearningQuizQuestion[];
  topicTitle?: string;
  lessonId?: string;
  pathId?: string;
  description?: string;
  gamificationCategoryId?: CyberIqCategoryId;
  difficultyLabel?: 'Beginner' | 'Intermediate' | 'Advanced';
}

const emptySubscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export const KnowledgeCheckQuiz: React.FC<KnowledgeCheckQuizProps> = ({
  questions,
  topicTitle,
  lessonId,
  pathId,
  description,
  gamificationCategoryId = 'fundamentals',
  difficultyLabel = 'Beginner',
}) => {
  const isMounted = useIsMounted();
  const { recordQuizCompletion } = useGamification();
  const learningProgress = useSyncExternalStore(
    subscribeLearningProgress,
    getLearningProgressSnapshot,
    getLearningProgressServerSnapshot
  );

  const resolvedIds = resolveCanonicalIds(
    lessonId || topicTitle || 'intro-to-cybersecurity',
    pathId || 'cybersecurity-fundamentals'
  );
  const stableLessonId = resolvedIds?.lessonId || 'intro-to-cybersecurity';
  const stablePathId = resolvedIds?.pathId || 'cybersecurity-fundamentals';
  const savedRecord = isMounted
    ? learningProgress.completedLessons[stableLessonId] ?? null
    : null;

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [attemptNumber, setAttemptNumber] = useState<number>(1);
  const [xpAwardedNote, setXpAwardedNote] = useState<string | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('');

  // Ref guard prevents duplicate submissions within the same attempt
  const submittedAttemptsRef = useRef<Set<number>>(new Set());
  const firstQuestionRef = useRef<HTMLDivElement | null>(null);

  const totalQuestions = questions.length;
  const answeredCount = questions.filter((q) => Boolean(selectedAnswers[q.id])).length;
  const isAttemptComplete = totalQuestions > 0 && answeredCount === totalQuestions;

  const evaluation = evaluateQuizAnswers(questions, selectedAnswers);

  const handleSelectOption = (
    questionIndex: number,
    question: LearningQuizQuestion,
    optionId: string
  ) => {
    // Lock each question once answered in the current attempt
    if (selectedAnswers[question.id]) return;

    const nextAnswers = {
      ...selectedAnswers,
      [question.id]: optionId,
    };
    setSelectedAnswers(nextAnswers);

    const chosenOpt = question.options.find((o) => o.id === optionId);
    const correctOpt = question.options.find((o) => o.id === question.correctOptionId);
    const isCorrect = optionId === question.correctOptionId;

    const nextAnsweredCount = questions.filter((q) => Boolean(nextAnswers[q.id])).length;

    if (nextAnsweredCount === totalQuestions && totalQuestions > 0) {
      const finalEval = evaluateQuizAnswers(questions, nextAnswers);

      if (!submittedAttemptsRef.current.has(attemptNumber)) {
        submittedAttemptsRef.current.add(attemptNumber);
        const nextAttemptIndex = (savedRecord?.attempts ?? 0) + 1;
        const submissionToken = `${stableLessonId}:attempt:${nextAttemptIndex}`;

        // 1. Persist lesson knowledge check & learning-path progress locally
        recordLessonQuizCompletion({
          lessonId: stableLessonId,
          pathId: stablePathId,
          title: topicTitle || 'Cybersecurity Fundamentals',
          score: finalEval.score,
          totalQuestions: finalEval.totalQuestions,
          submissionToken,
        });

        // 2. Integrate with existing gamification profile (deduplicated per lesson)
        const gamificationSessionKey = `kc_${stableLessonId}_v1`;
        const xpResult = recordQuizCompletion({
          categoryId: gamificationCategoryId,
          categoryTitle: topicTitle || 'Cybersecurity Fundamentals',
          difficulty: difficultyLabel,
          totalQuestions: finalEval.totalQuestions,
          correctAnswers: finalEval.score,
          scorePercentage: finalEval.percentage,
          xpEarned: 0,
          timeSpentSeconds: 90,
          sessionToken: gamificationSessionKey,
        });

        if (!xpResult.isDuplicate) {
          setXpAwardedNote(`+${xpResult.xpAwarded} XP Earned!`);
        } else {
          setXpAwardedNote('Practice Retry Recorded');
        }
      }

      setLiveAnnouncement(
        `Question ${questionIndex + 1} of ${totalQuestions}: ${
          isCorrect
            ? 'Correct.'
            : `Incorrect. Correct answer is ${correctOpt?.id}: ${correctOpt?.text}.`
        } Knowledge check completed. Final score: ${finalEval.score} out of ${finalEval.totalQuestions}, ${finalEval.percentage} percent.`
      );
    } else {
      setLiveAnnouncement(
        `Question ${questionIndex + 1} of ${totalQuestions} (${chosenOpt?.id}): ${
          isCorrect
            ? `Correct. ${question.explanation}`
            : `Incorrect. Correct answer is ${correctOpt?.id}: ${correctOpt?.text}. ${question.explanation}`
        }`
      );
    }
  };

  const handleRetryQuiz = () => {
    setSelectedAnswers({});
    setXpAwardedNote(null);
    setAttemptNumber((prev) => prev + 1);
    setLiveAnnouncement(
      `Quiz reset for practice attempt ${attemptNumber + 1}. Previous best score remains saved.`
    );
    firstQuestionRef.current?.focus();
  };

  return (
    <section
      id="knowledge-check"
      aria-labelledby="knowledge-check-heading"
      className="rounded-2xl border border-cyan-500/30 bg-slate-900/80 p-5 sm:p-8 backdrop-blur-md relative overflow-hidden space-y-8 scroll-mt-20"
    >
      {/* Screen-reader live announcement region */}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {liveAnnouncement}
      </div>

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>KNOWLEDGE CHECK</span>
            </div>

            {savedRecord?.completed && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span>
                  Completed • Best: {savedRecord.bestScore}/{savedRecord.totalQuestions} (
                  {savedRecord.bestPercentage}%)
                </span>
              </div>
            )}
          </div>

          <h2
            id="knowledge-check-heading"
            className="text-2xl font-bold text-white tracking-tight"
          >
            Check Your Understanding {topicTitle ? `— ${topicTitle}` : ''}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            {description ||
              `${totalQuestions} scenario-based questions with instant answer feedback. Select an option to inspect the defensive explanation immediately.`}
          </p>
        </div>

        {/* Educational & Client-Side Privacy Notice */}
        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 lg:max-w-xs shrink-0 space-y-1">
          <div className="font-semibold text-cyan-300 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
            <span>Educational Progress — Not a Professional Certification</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Progress and scores are saved locally in your browser. Zero passwords or personal details are collected.
          </p>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {questions.map((q, qIndex) => {
          const userAnswer = selectedAnswers[q.id];
          const isQuestionAnswered = Boolean(userAnswer);
          const isCorrect = userAnswer === q.correctOptionId;
          const correctOption = q.options.find((o) => o.id === q.correctOptionId);

          return (
            <div
              key={q.id}
              ref={qIndex === 0 ? firstQuestionRef : undefined}
              tabIndex={qIndex === 0 ? -1 : undefined}
              className={`rounded-xl border p-5 transition-all outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                isQuestionAnswered
                  ? isCorrect
                    ? 'border-emerald-500/40 bg-emerald-950/15'
                    : 'border-rose-500/40 bg-rose-950/15'
                  : 'border-slate-800 bg-slate-950/60'
              }`}
            >
              {/* Question Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-slate-800 text-cyan-300 border border-slate-700">
                    Question {qIndex + 1} of {totalQuestions}
                  </span>
                  <span className="text-xs font-mono text-slate-300">{q.topic}</span>
                </div>

                {isQuestionAnswered && (
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                        <span>Correct</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-950/80 border border-rose-500/40 text-rose-300">
                        <XCircle className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
                        <span>Incorrect — Answer: {correctOption?.id}</span>
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Question Prompt & Accessible Radiogroup */}
              <fieldset disabled={isQuestionAnswered} className="space-y-2.5">
                <legend className="text-sm sm:text-base font-semibold text-white mb-3 leading-snug">
                  {q.question}
                </legend>

                <div
                  className="space-y-2"
                  role="radiogroup"
                  aria-label={`Question ${qIndex + 1}: ${q.topic}`}
                >
                  {q.options.map((opt) => {
                    const isSelected = userAnswer === opt.id;
                    const isAnswerKey = opt.id === q.correctOptionId;

                    let optionStyle =
                      'border-slate-800 bg-slate-900/70 text-slate-200 hover:border-cyan-500/50 hover:bg-slate-900 cursor-pointer';

                    if (isQuestionAnswered) {
                      if (isAnswerKey) {
                        optionStyle =
                          'border-emerald-500 bg-emerald-950/40 text-emerald-100 font-semibold cursor-default';
                      } else if (isSelected && !isAnswerKey) {
                        optionStyle =
                          'border-rose-500/70 bg-rose-950/35 text-rose-100 cursor-default';
                      } else {
                        optionStyle =
                          'border-slate-800/80 bg-slate-950/60 text-slate-300 cursor-default';
                      }
                    }

                    return (
                      <label
                        key={opt.id}
                        className={`w-full p-3.5 rounded-lg border text-left text-xs sm:text-sm transition-all flex items-start gap-3 focus-within:ring-2 focus-within:ring-cyan-400 focus-within:ring-offset-1 focus-within:ring-offset-slate-950 ${optionStyle}`}
                      >
                        <input
                          type="radio"
                          name={`kc-${stableLessonId}-att${attemptNumber}-${q.id}`}
                          value={opt.id}
                          checked={isSelected}
                          disabled={isQuestionAnswered}
                          onChange={() => handleSelectOption(qIndex, q, opt.id)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`font-mono font-bold w-6 h-6 rounded border flex items-center justify-center shrink-0 text-xs ${
                            isQuestionAnswered && isAnswerKey
                              ? 'bg-emerald-950 border-emerald-500 text-emerald-300'
                              : isQuestionAnswered && isSelected && !isAnswerKey
                              ? 'bg-rose-950 border-rose-500 text-rose-300'
                              : 'bg-slate-950 border-slate-700 text-slate-200'
                          }`}
                        >
                          {opt.id}
                        </span>
                        <span className="flex-1 leading-relaxed">{opt.text}</span>
                        {isQuestionAnswered && isAnswerKey && (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        {isQuestionAnswered && isSelected && !isAnswerKey && (
                          <XCircle
                            className="w-4 h-4 text-rose-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Instant Detailed Feedback */}
              {isQuestionAnswered && (
                <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-2.5 text-xs">
                  <div className="p-3.5 rounded-lg bg-slate-900/95 border border-slate-800 text-slate-200 leading-relaxed">
                    <span className="font-bold text-white block mb-1">
                      {isCorrect ? 'Why this is correct:' : `Why ${correctOption?.id} is correct:`}
                    </span>
                    {q.explanation}
                  </div>

                  <div className="text-slate-300 flex items-start gap-2 leading-relaxed">
                    <AlertCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="text-white">Defensive Takeaway:</strong> {q.whyItMatters}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Completion State & Score Summary */}
      <div
        className={`pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          isAttemptComplete ? 'rounded-xl bg-slate-950/70 p-5 border border-cyan-500/30' : ''
        }`}
      >
        <div className="space-y-1.5">
          {!isAttemptComplete ? (
            <div className="text-xs sm:text-sm text-slate-300 font-mono">
              Answered {answeredCount} of {totalQuestions} questions — select an option above for instant feedback.
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  <span>KNOWLEDGE CHECK COMPLETED</span>
                </span>
                {xpAwardedNote && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-950 text-amber-300 border border-amber-800 font-bold text-xs font-mono">
                    {xpAwardedNote}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Award className="w-5 h-5 text-cyan-400 shrink-0" aria-hidden="true" />
                <span className="text-white font-bold text-base sm:text-lg">
                  Final Score: {evaluation.score}/{evaluation.totalQuestions} ({evaluation.percentage}%)
                </span>
                <span className="text-slate-500" aria-hidden="true">•</span>
                <span className="text-xs sm:text-sm text-cyan-300 font-medium">
                  {evaluation.percentage === 100
                    ? 'Excellent mastery across every scenario!'
                    : evaluation.percentage >= 80
                    ? 'Strong grasp of core defensive principles.'
                    : evaluation.percentage >= 60
                    ? 'Solid start — review any missed explanations above.'
                    : 'Good review opportunity — re-read the lesson sections and try again.'}
                </span>
              </div>

              <div className="text-xs text-slate-400 font-mono">
                {savedRecord
                  ? `Saved Best: ${savedRecord.bestScore}/${savedRecord.totalQuestions} (${savedRecord.bestPercentage}%) • Total Attempts: ${savedRecord.attempts} • `
                  : ''}
                Educational Progress — Not a Professional Certification
              </div>
            </>
          )}
        </div>

        {(isAttemptComplete || answeredCount > 0) && (
          <Button
            type="button"
            variant="outline"
            size="md"
            icon={<RotateCcw className="w-4 h-4" aria-hidden="true" />}
            iconPosition="left"
            onClick={handleRetryQuiz}
            className="w-full sm:w-auto shrink-0"
          >
            Retry Quiz
          </Button>
        )}
      </div>
    </section>
  );
};
