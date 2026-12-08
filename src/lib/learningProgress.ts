/**
 * Client-Side Learning & Lesson Knowledge-Check Progress Storage
 * Tracks completed lessons, quiz scores, and learning-path progress locally.
 * Pure client-side persistence with strict validation, deduplication, and zero PII/passwords.
 */

export const LEARNING_PROGRESS_STORAGE_KEY = 'cyberantigravity_learning_progress_v1';
export const LEARNING_PROGRESS_UPDATE_EVENT = 'cyberantigravity_learning_progress_update';

export interface QuizQuestionEvalInput {
  id: string;
  options: readonly { id: string; text: string }[];
  correctOptionId: string;
}

export interface QuizQuestionEvalDetail {
  selectedOptionId: string | null;
  correctOptionId: string;
  isCorrect: boolean;
}

export interface QuizEvaluationResult {
  score: number;
  totalQuestions: number;
  percentage: number;
  questionResults: Record<string, QuizQuestionEvalDetail>;
}

export interface LessonProgressRecord {
  lessonId: string;
  pathId: string;
  title: string;
  completed: boolean;
  lastScore: number;
  bestScore: number;
  totalQuestions: number;
  lastPercentage: number;
  bestPercentage: number;
  attempts: number;
  firstCompletedAt: number;
  lastAttemptAt: number;
}

export interface PathProgressRecord {
  pathId: string;
  completedLessonIds: string[];
  lastUpdatedAt: number;
}

export interface LearningProgressState {
  version: number;
  completedLessons: Record<string, LessonProgressRecord>;
  paths: Record<string, PathProgressRecord>;
  processedSubmissionTokens: string[];
  lastUpdatedAt: number;
}

export interface PathProgressSummary {
  pathId: string;
  completedCount: number;
  totalCount: number;
  percentage: number;
  completedLessonIds: string[];
  averageBestPercentage: number;
}

export interface OverallLearningSummary {
  completedLessonsCount: number;
  totalAttempts: number;
  averageBestPercentage: number;
  lessons: LessonProgressRecord[];
}

export const DEFAULT_LEARNING_PROGRESS_STATE: LearningProgressState = {
  version: 1,
  completedLessons: {},
  paths: {},
  processedSubmissionTokens: [],
  lastUpdatedAt: 0,
};

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const MAX_SUBMISSION_TOKENS = 100;

type Listener = () => void;
let listeners: Listener[] = [];
let cachedRaw: string | null = null;
let cachedState: LearningProgressState = cloneDefaultState();
let memoryFallbackState: LearningProgressState = cloneDefaultState();

function cloneDefaultState(): LearningProgressState {
  return {
    version: 1,
    completedLessons: {},
    paths: {},
    processedSubmissionTokens: [],
    lastUpdatedAt: 0,
  };
}

/**
 * Normalizes a lesson or path identifier into a safe, stable slug.
 */
export function normalizeStableId(rawId: unknown, fallback: string = 'general-lesson'): string {
  if (typeof rawId !== 'string') return fallback;
  const cleaned = rawId
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  if (!cleaned || FORBIDDEN_KEYS.has(cleaned)) return fallback;
  return cleaned;
}

function sanitizeNonNegativeInt(val: unknown, fallback: number = 0): number {
  return typeof val === 'number' && Number.isFinite(val) && val >= 0 ? Math.floor(val) : fallback;
}

function sanitizeTitle(val: unknown, fallback: string): string {
  if (typeof val !== 'string') return fallback;
  const cleaned = val.replace(/[\x00-\x1F\x7F]/g, '').trim().slice(0, 120);
  return cleaned || fallback;
}

/**
 * Evaluates multiple-choice answers purely without mutating state.
 */
export function evaluateQuizAnswers(
  questions: readonly QuizQuestionEvalInput[],
  selectedAnswers: Record<string, string>
): QuizEvaluationResult {
  const totalQuestions = Array.isArray(questions) ? questions.length : 0;
  const questionResults: Record<string, QuizQuestionEvalDetail> = {};
  let score = 0;

  if (totalQuestions === 0) {
    return {
      score: 0,
      totalQuestions: 0,
      percentage: 0,
      questionResults,
    };
  }

  for (const question of questions) {
    const rawSelected =
      selectedAnswers &&
      typeof selectedAnswers === 'object' &&
      Object.prototype.hasOwnProperty.call(selectedAnswers, question.id)
        ? selectedAnswers[question.id]
        : null;

    const validOptionIds = new Set(question.options.map((opt) => opt.id));
    const selectedOptionId =
      typeof rawSelected === 'string' && validOptionIds.has(rawSelected) ? rawSelected : null;

    const isCorrect = selectedOptionId !== null && selectedOptionId === question.correctOptionId;
    if (isCorrect) {
      score += 1;
    }

    questionResults[question.id] = {
      selectedOptionId,
      correctOptionId: question.correctOptionId,
      isCorrect,
    };
  }

  const percentage = Math.round((score / totalQuestions) * 100);

  return {
    score,
    totalQuestions,
    percentage,
    questionResults,
  };
}

/**
 * Safely checks whether browser localStorage is accessible without throwing.
 */
export function isLearningStorageAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const storage = window.localStorage;
    if (!storage || typeof storage.getItem !== 'function' || typeof storage.setItem !== 'function') {
      return false;
    }
    const probeKey = '__cag_lp_probe__';
    storage.setItem(probeKey, '1');
    storage.removeItem(probeKey);
    return true;
  } catch {
    return false;
  }
}

/**
 * Validates and sanitizes arbitrary parsed storage payloads.
 */
export function sanitizeLearningProgressState(raw: unknown): LearningProgressState {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return cloneDefaultState();
  }

  const input = raw as Record<string, unknown>;
  const completedLessons: Record<string, LessonProgressRecord> = {};

  if (input.completedLessons && typeof input.completedLessons === 'object' && !Array.isArray(input.completedLessons)) {
    for (const [key, val] of Object.entries(input.completedLessons as Record<string, unknown>)) {
      if (FORBIDDEN_KEYS.has(key) || !val || typeof val !== 'object' || Array.isArray(val)) continue;
      const rec = val as Record<string, unknown>;
      const lessonId = normalizeStableId(rec.lessonId ?? key, '');
      if (!lessonId) continue;

      const totalQuestions = Math.max(1, sanitizeNonNegativeInt(rec.totalQuestions, 5));
      const lastScore = Math.min(totalQuestions, sanitizeNonNegativeInt(rec.lastScore, 0));
      const bestScore = Math.min(totalQuestions, Math.max(lastScore, sanitizeNonNegativeInt(rec.bestScore, lastScore)));
      const lastPercentage = Math.min(100, sanitizeNonNegativeInt(rec.lastPercentage, Math.round((lastScore / totalQuestions) * 100)));
      const bestPercentage = Math.min(100, Math.max(lastPercentage, sanitizeNonNegativeInt(rec.bestPercentage, Math.round((bestScore / totalQuestions) * 100))));

      completedLessons[lessonId] = {
        lessonId,
        pathId: normalizeStableId(rec.pathId, lessonId),
        title: sanitizeTitle(rec.title, lessonId),
        completed: Boolean(rec.completed),
        lastScore,
        bestScore,
        totalQuestions,
        lastPercentage,
        bestPercentage,
        attempts: Math.max(1, sanitizeNonNegativeInt(rec.attempts, 1)),
        firstCompletedAt: sanitizeNonNegativeInt(rec.firstCompletedAt, 0),
        lastAttemptAt: sanitizeNonNegativeInt(rec.lastAttemptAt, 0),
      };
    }
  }

  const paths: Record<string, PathProgressRecord> = {};
  if (input.paths && typeof input.paths === 'object' && !Array.isArray(input.paths)) {
    for (const [key, val] of Object.entries(input.paths as Record<string, unknown>)) {
      if (FORBIDDEN_KEYS.has(key) || !val || typeof val !== 'object' || Array.isArray(val)) continue;
      const p = val as Record<string, unknown>;
      const pathId = normalizeStableId(p.pathId ?? key, '');
      if (!pathId) continue;

      const rawList = Array.isArray(p.completedLessonIds) ? p.completedLessonIds : [];
      const uniqueIds = Array.from(
        new Set(
          rawList
            .map((item) => normalizeStableId(item, ''))
            .filter((id) => Boolean(id))
        )
      );

      paths[pathId] = {
        pathId,
        completedLessonIds: uniqueIds,
        lastUpdatedAt: sanitizeNonNegativeInt(p.lastUpdatedAt, 0),
      };
    }
  }

  const processedSubmissionTokens = Array.isArray(input.processedSubmissionTokens)
    ? Array.from(
        new Set(
          input.processedSubmissionTokens
            .filter((t): t is string => typeof t === 'string' && t.trim().length > 0 && t.length <= 120)
            .map((t) => t.trim())
        )
      ).slice(-MAX_SUBMISSION_TOKENS)
    : [];

  return {
    version: Math.max(1, sanitizeNonNegativeInt(input.version, 1)),
    completedLessons,
    paths,
    processedSubmissionTokens,
    lastUpdatedAt: sanitizeNonNegativeInt(input.lastUpdatedAt, 0),
  };
}

/**
 * Loads learning progress safely from localStorage, or falls back to in-memory state.
 */
export function loadLearningProgressState(): LearningProgressState {
  if (!isLearningStorageAvailable()) {
    return memoryFallbackState;
  }

  try {
    const raw = window.localStorage.getItem(LEARNING_PROGRESS_STORAGE_KEY);
    if (!raw) {
      return cloneDefaultState();
    }
    const parsed = JSON.parse(raw);
    const sanitized = sanitizeLearningProgressState(parsed);
    memoryFallbackState = sanitized;
    return sanitized;
  } catch {
    return cloneDefaultState();
  }
}

function emitLearningChange() {
  for (const listener of listeners) {
    try {
      listener();
    } catch {
      // Continue notifying other subscribers
    }
  }
  if (typeof window !== 'undefined') {
    try {
      window.dispatchEvent(new Event(LEARNING_PROGRESS_UPDATE_EVENT));
      window.dispatchEvent(new Event('cyberantigravity_progress_update'));
    } catch {
      // Ignore event dispatch failures in restricted environments
    }
  }
}

export function subscribeLearningProgress(listener: Listener): () => void {
  listeners.push(listener);

  const handleStorage = (e: StorageEvent) => {
    if (e.key === LEARNING_PROGRESS_STORAGE_KEY || e.key === null) {
      cachedRaw = null;
      listener();
    }
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('storage', handleStorage);
  }

  return () => {
    listeners = listeners.filter((l) => l !== listener);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', handleStorage);
    }
  };
}

export function getLearningProgressSnapshot(): LearningProgressState {
  if (typeof window === 'undefined') return DEFAULT_LEARNING_PROGRESS_STATE;
  if (!isLearningStorageAvailable()) {
    return memoryFallbackState;
  }
  try {
    const raw = window.localStorage.getItem(LEARNING_PROGRESS_STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedState = loadLearningProgressState();
    }
    return cachedState;
  } catch {
    return memoryFallbackState;
  }
}

export function getLearningProgressServerSnapshot(): LearningProgressState {
  return DEFAULT_LEARNING_PROGRESS_STATE;
}

function persistState(nextState: LearningProgressState): void {
  memoryFallbackState = nextState;
  cachedState = nextState;

  if (isLearningStorageAvailable()) {
    try {
      const serialized = JSON.stringify(nextState);
      window.localStorage.setItem(LEARNING_PROGRESS_STORAGE_KEY, serialized);
      cachedRaw = serialized;
    } catch {
      // Keep memoryFallbackState intact when localStorage quota is exceeded or blocked
    }
  }

  emitLearningChange();
}

export interface RecordLessonQuizInput {
  lessonId: string;
  pathId?: string;
  title?: string;
  score: number;
  totalQuestions: number;
  submissionToken?: string;
  now?: number;
}

export interface RecordLessonQuizResult {
  state: LearningProgressState;
  record: LessonProgressRecord;
  isDuplicateSubmission: boolean;
  isFirstCompletion: boolean;
}

/**
 * Records a completed lesson Knowledge Check with duplicate-submission protection.
 * Preserves best score across retries and works even if localStorage is unavailable.
 */
export function recordLessonQuizCompletion(input: RecordLessonQuizInput): RecordLessonQuizResult {
  const stableLessonId = normalizeStableId(input.lessonId);
  const stablePathId = normalizeStableId(input.pathId ?? stableLessonId, stableLessonId);
  const safeTitle = sanitizeTitle(input.title, stableLessonId);
  const totalQuestions = Math.max(1, sanitizeNonNegativeInt(input.totalQuestions, 5));
  const boundedScore = Math.min(totalQuestions, sanitizeNonNegativeInt(input.score, 0));
  const percentage = Math.round((boundedScore / totalQuestions) * 100);
  const timestamp = typeof input.now === 'number' && Number.isFinite(input.now) ? Math.floor(input.now) : Date.now();
  const cleanToken =
    typeof input.submissionToken === 'string' && input.submissionToken.trim().length > 0
      ? input.submissionToken.trim().slice(0, 120)
      : null;

  const current = loadLearningProgressState();
  const existingRecord = current.completedLessons[stableLessonId];

  // Block accidental multiple submissions for the same attempt token
  if (cleanToken && current.processedSubmissionTokens.includes(cleanToken) && existingRecord) {
    return {
      state: current,
      record: existingRecord,
      isDuplicateSubmission: true,
      isFirstCompletion: false,
    };
  }

  const isFirstCompletion = !existingRecord || !existingRecord.completed;

  const updatedRecord: LessonProgressRecord = existingRecord
    ? {
        ...existingRecord,
        pathId: stablePathId,
        title: safeTitle,
        completed: true,
        lastScore: boundedScore,
        bestScore: Math.max(existingRecord.bestScore, boundedScore),
        totalQuestions,
        lastPercentage: percentage,
        bestPercentage: Math.max(existingRecord.bestPercentage, percentage),
        attempts: existingRecord.attempts + 1,
        firstCompletedAt: existingRecord.firstCompletedAt || timestamp,
        lastAttemptAt: timestamp,
      }
    : {
        lessonId: stableLessonId,
        pathId: stablePathId,
        title: safeTitle,
        completed: true,
        lastScore: boundedScore,
        bestScore: boundedScore,
        totalQuestions,
        lastPercentage: percentage,
        bestPercentage: percentage,
        attempts: 1,
        firstCompletedAt: timestamp,
        lastAttemptAt: timestamp,
      };

  const existingPath = current.paths[stablePathId];
  const mergedPathLessons = Array.from(
    new Set([...(existingPath?.completedLessonIds || []), stableLessonId])
  );

  const nextTokens = cleanToken
    ? Array.from(new Set([...current.processedSubmissionTokens, cleanToken])).slice(-MAX_SUBMISSION_TOKENS)
    : current.processedSubmissionTokens;

  const nextState: LearningProgressState = {
    version: 1,
    completedLessons: {
      ...current.completedLessons,
      [stableLessonId]: updatedRecord,
    },
    paths: {
      ...current.paths,
      [stablePathId]: {
        pathId: stablePathId,
        completedLessonIds: mergedPathLessons,
        lastUpdatedAt: timestamp,
      },
    },
    processedSubmissionTokens: nextTokens,
    lastUpdatedAt: timestamp,
  };

  persistState(nextState);

  return {
    state: nextState,
    record: updatedRecord,
    isDuplicateSubmission: false,
    isFirstCompletion,
  };
}

/**
 * Computes completion percentage and score metrics for a specific learning path.
 */
export function getPathProgressSummary(
  state: LearningProgressState,
  pathId: string,
  expectedLessonIds: readonly string[]
): PathProgressSummary {
  const stablePathId = normalizeStableId(pathId);
  const normalizedExpected = Array.from(
    new Set(expectedLessonIds.map((id) => normalizeStableId(id, '')).filter(Boolean))
  );

  const pathRecord = state.paths[stablePathId];
  const completedSet = new Set(pathRecord?.completedLessonIds || []);
  const completedLessonIds = normalizedExpected.filter(
    (id) => completedSet.has(id) || Boolean(state.completedLessons[id]?.completed)
  );

  const totalCount = normalizedExpected.length;
  const completedCount = completedLessonIds.length;
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  let bestSum = 0;
  for (const id of completedLessonIds) {
    bestSum += state.completedLessons[id]?.bestPercentage ?? 0;
  }
  const averageBestPercentage = completedCount > 0 ? Math.round(bestSum / completedCount) : 0;

  return {
    pathId: stablePathId,
    completedCount,
    totalCount,
    percentage,
    completedLessonIds,
    averageBestPercentage,
  };
}

/**
 * Aggregates overall lesson Knowledge Check progress for dashboards.
 */
export function getOverallLearningSummary(state: LearningProgressState): OverallLearningSummary {
  const lessons = Object.values(state.completedLessons)
    .filter((l) => l.completed)
    .sort((a, b) => b.lastAttemptAt - a.lastAttemptAt);

  const completedLessonsCount = lessons.length;
  let totalAttempts = 0;
  let bestPctSum = 0;

  for (const lesson of lessons) {
    totalAttempts += lesson.attempts;
    bestPctSum += lesson.bestPercentage;
  }

  const averageBestPercentage =
    completedLessonsCount > 0 ? Math.round(bestPctSum / completedLessonsCount) : 0;

  return {
    completedLessonsCount,
    totalAttempts,
    averageBestPercentage,
    lessons,
  };
}

/**
 * Resets in-memory fallback and localStorage learning progress (useful for testing/user reset).
 */
export function resetLearningProgressState(): void {
  const empty = cloneDefaultState();
  memoryFallbackState = empty;
  cachedState = empty;
  cachedRaw = null;

  if (isLearningStorageAvailable()) {
    try {
      window.localStorage.removeItem(LEARNING_PROGRESS_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
  emitLearningChange();
}
