/**
 * Client-Side Learning & Lesson Knowledge-Check Progress Storage
 * Tracks completed lessons, quiz scores, and learning-path progress locally.
 * Separates canonical Learning Path IDs from Lesson IDs and safely migrates Stage 2 v1 records.
 * Pure client-side persistence with strict validation, deduplication, and zero PII/passwords.
 */

export const LEARNING_PROGRESS_STORAGE_KEY = 'cyberantigravity_learning_progress_v1';
export const LEARNING_PROGRESS_UPDATE_EVENT = 'cyberantigravity_learning_progress_update';
export const CURRENT_PROGRESS_VERSION = 2;

export const CANONICAL_PATH_LESSONS: Record<string, readonly string[]> = {
  'cybersecurity-fundamentals': [
    'intro-to-cybersecurity',
    'cia-triad',
    'common-threats-and-vulnerabilities',
    'authentication-and-access-control',
    'security-hygiene',
  ],
  'ethical-hacking-fundamentals': [
    'ethical-hacking-principles',
    'legal-authorization-and-scope',
    'reconnaissance-concepts',
    'vulnerability-assessment',
    'responsible-disclosure',
  ],
  'network-security': [
    'networking-fundamentals',
    'tcp-ip-and-dns',
    'firewalls',
    'network-threats',
    'secure-network-practices',
  ],
  'web-application-security': [
    'http-and-https',
    'owasp-top-10-concepts',
    'sql-injection-prevention',
    'xss-prevention',
    'secure-auth-and-sessions',
  ],
  'phishing-and-scam-awareness': [
    'phishing-fundamentals',
    'upi-and-qr-scams',
    'fake-job-scams',
    'online-shopping-fraud',
    'social-engineering',
  ],
  'digital-privacy-and-personal-security': [
    'digital-footprint',
    'password-and-passkey-security',
    'two-factor-authentication',
    'identity-theft-prevention',
    'personal-data-protection',
  ],
};

export const CANONICAL_LESSON_TO_PATH: Record<string, string> = Object.fromEntries(
  Object.entries(CANONICAL_PATH_LESSONS).flatMap(([pathId, lessons]) =>
    lessons.map((lessonId) => [lessonId, pathId])
  )
);

// Legacy Stage 2 lesson IDs that previously collided with parent path IDs
const LEGACY_LESSON_ID_MIGRATIONS: Record<string, string> = {
  'cybersecurity-fundamentals': 'intro-to-cybersecurity',
};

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
  version: CURRENT_PROGRESS_VERSION,
  completedLessons: {},
  paths: {},
  processedSubmissionTokens: [],
  lastUpdatedAt: 0,
};

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const MAX_SUBMISSION_TOKENS = 150;

type Listener = () => void;
let listeners: Listener[] = [];
let cachedRaw: string | null = null;
let cachedState: LearningProgressState = cloneDefaultState();
let memoryFallbackState: LearningProgressState = cloneDefaultState();

function cloneDefaultState(): LearningProgressState {
  return {
    version: CURRENT_PROGRESS_VERSION,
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

export function isValidCanonicalPathId(pathId: unknown): pathId is string {
  return (
    typeof pathId === 'string' &&
    Object.prototype.hasOwnProperty.call(CANONICAL_PATH_LESSONS, pathId)
  );
}

export function isValidCanonicalLessonId(lessonId: unknown): lessonId is string {
  return (
    typeof lessonId === 'string' &&
    Object.prototype.hasOwnProperty.call(CANONICAL_LESSON_TO_PATH, lessonId)
  );
}

export function getCanonicalParentPathId(lessonId: unknown): string | null {
  if (typeof lessonId !== 'string') return null;
  const normalized = normalizeStableId(lessonId, '');
  if (!normalized) return null;
  const migrated = LEGACY_LESSON_ID_MIGRATIONS[normalized] || normalized;
  return Object.prototype.hasOwnProperty.call(CANONICAL_LESSON_TO_PATH, migrated)
    ? CANONICAL_LESSON_TO_PATH[migrated]
    : null;
}

/**
 * Resolves a lessonId and optional pathId into distinct, non-colliding canonical identifiers.
 */
export function resolveCanonicalIds(
  rawLessonId: unknown,
  rawPathId?: unknown
): { lessonId: string; pathId: string; isCanonicalLesson: boolean } | null {
  const initialLesson = normalizeStableId(rawLessonId, '');
  if (!initialLesson) return null;

  const lessonId = LEGACY_LESSON_ID_MIGRATIONS[initialLesson] || initialLesson;
  const mappedParent = Object.prototype.hasOwnProperty.call(CANONICAL_LESSON_TO_PATH, lessonId)
    ? CANONICAL_LESSON_TO_PATH[lessonId]
    : null;

  if (mappedParent) {
    return {
      lessonId,
      pathId: mappedParent,
      isCanonicalLesson: true,
    };
  }

  const normalizedPath = normalizeStableId(rawPathId, '');
  const pathId =
    normalizedPath && normalizedPath !== lessonId ? normalizedPath : 'custom-learning-path';

  return {
    lessonId,
    pathId,
    isCanonicalLesson: false,
  };
}

function sanitizeNonNegativeInt(val: unknown, fallback: number = 0): number {
  return typeof val === 'number' && Number.isFinite(val) && val >= 0 ? Math.floor(val) : fallback;
}

function sanitizeTitle(val: unknown, fallback: string): string {
  if (typeof val !== 'string') return fallback;
  const cleaned = val.replace(/[\x00-\x1F\x7F]/g, '').trim().slice(0, 120);
  return cleaned || fallback;
}

function mergeLessonRecords(
  existing: LessonProgressRecord,
  incoming: LessonProgressRecord
): LessonProgressRecord {
  const useIncomingLast = incoming.lastAttemptAt >= existing.lastAttemptAt;
  const firstCompletedAt =
    existing.firstCompletedAt > 0 && incoming.firstCompletedAt > 0
      ? Math.min(existing.firstCompletedAt, incoming.firstCompletedAt)
      : existing.firstCompletedAt || incoming.firstCompletedAt;

  return {
    lessonId: existing.lessonId,
    pathId: existing.pathId,
    title: incoming.title || existing.title,
    completed: existing.completed || incoming.completed,
    lastScore: useIncomingLast ? incoming.lastScore : existing.lastScore,
    bestScore: Math.max(existing.bestScore, incoming.bestScore),
    totalQuestions: Math.max(existing.totalQuestions, incoming.totalQuestions),
    lastPercentage: useIncomingLast ? incoming.lastPercentage : existing.lastPercentage,
    bestPercentage: Math.max(existing.bestPercentage, incoming.bestPercentage),
    attempts: existing.attempts + incoming.attempts,
    firstCompletedAt,
    lastAttemptAt: Math.max(existing.lastAttemptAt, incoming.lastAttemptAt),
  };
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
 * Validates, sanitizes, and safely migrates Stage 2 v1 records into v2 path/lesson structure.
 */
export function sanitizeLearningProgressState(raw: unknown): LearningProgressState {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return cloneDefaultState();
  }

  const input = raw as Record<string, unknown>;
  const completedLessons: Record<string, LessonProgressRecord> = {};

  if (
    input.completedLessons &&
    typeof input.completedLessons === 'object' &&
    !Array.isArray(input.completedLessons)
  ) {
    for (const [key, val] of Object.entries(input.completedLessons as Record<string, unknown>)) {
      if (FORBIDDEN_KEYS.has(key) || !val || typeof val !== 'object' || Array.isArray(val)) continue;
      const rec = val as Record<string, unknown>;
      const resolved = resolveCanonicalIds(rec.lessonId ?? key, rec.pathId);
      if (!resolved) continue;

      const totalQuestions = Math.max(1, sanitizeNonNegativeInt(rec.totalQuestions, 5));
      const lastScore = Math.min(totalQuestions, sanitizeNonNegativeInt(rec.lastScore, 0));
      const bestScore = Math.min(
        totalQuestions,
        Math.max(lastScore, sanitizeNonNegativeInt(rec.bestScore, lastScore))
      );
      const lastPercentage = Math.min(
        100,
        sanitizeNonNegativeInt(rec.lastPercentage, Math.round((lastScore / totalQuestions) * 100))
      );
      const bestPercentage = Math.min(
        100,
        Math.max(
          lastPercentage,
          sanitizeNonNegativeInt(rec.bestPercentage, Math.round((bestScore / totalQuestions) * 100))
        )
      );

      const cleanRecord: LessonProgressRecord = {
        lessonId: resolved.lessonId,
        pathId: resolved.pathId,
        title: sanitizeTitle(rec.title, resolved.lessonId),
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

      if (completedLessons[resolved.lessonId]) {
        completedLessons[resolved.lessonId] = mergeLessonRecords(
          completedLessons[resolved.lessonId],
          cleanRecord
        );
      } else {
        completedLessons[resolved.lessonId] = cleanRecord;
      }
    }
  }

  const paths: Record<string, PathProgressRecord> = {};
  if (input.paths && typeof input.paths === 'object' && !Array.isArray(input.paths)) {
    for (const [key, val] of Object.entries(input.paths as Record<string, unknown>)) {
      if (FORBIDDEN_KEYS.has(key) || !val || typeof val !== 'object' || Array.isArray(val)) continue;
      const p = val as Record<string, unknown>;
      const rawPathId = normalizeStableId(p.pathId ?? key, '');
      if (!rawPathId) continue;

      const rawList = Array.isArray(p.completedLessonIds) ? p.completedLessonIds : [];
      for (const item of rawList) {
        const resolvedItem = resolveCanonicalIds(item, rawPathId);
        if (!resolvedItem) continue;
        const targetPath = resolvedItem.pathId;
        if (!paths[targetPath]) {
          paths[targetPath] = {
            pathId: targetPath,
            completedLessonIds: [],
            lastUpdatedAt: sanitizeNonNegativeInt(p.lastUpdatedAt, 0),
          };
        }
        if (!paths[targetPath].completedLessonIds.includes(resolvedItem.lessonId)) {
          paths[targetPath].completedLessonIds.push(resolvedItem.lessonId);
        }
        paths[targetPath].lastUpdatedAt = Math.max(
          paths[targetPath].lastUpdatedAt,
          sanitizeNonNegativeInt(p.lastUpdatedAt, 0)
        );
      }
    }
  }

  // Ensure every completed lesson is indexed under its parent pathId
  for (const record of Object.values(completedLessons)) {
    if (!record.completed) continue;
    if (!paths[record.pathId]) {
      paths[record.pathId] = {
        pathId: record.pathId,
        completedLessonIds: [],
        lastUpdatedAt: record.lastAttemptAt,
      };
    }
    if (!paths[record.pathId].completedLessonIds.includes(record.lessonId)) {
      paths[record.pathId].completedLessonIds.push(record.lessonId);
    }
    paths[record.pathId].lastUpdatedAt = Math.max(
      paths[record.pathId].lastUpdatedAt,
      record.lastAttemptAt
    );
  }

  const processedSubmissionTokens = Array.isArray(input.processedSubmissionTokens)
    ? Array.from(
        new Set(
          input.processedSubmissionTokens
            .filter(
              (t): t is string =>
                typeof t === 'string' && t.trim().length > 0 && t.length <= 120
            )
            .map((t) => t.trim())
        )
      ).slice(-MAX_SUBMISSION_TOKENS)
    : [];

  return {
    version: CURRENT_PROGRESS_VERSION,
    completedLessons,
    paths,
    processedSubmissionTokens,
    lastUpdatedAt: sanitizeNonNegativeInt(input.lastUpdatedAt, 0),
  };
}

/**
 * Loads learning progress safely from localStorage, migrating v1 records if needed.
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

    // Persist automatic v1 -> v2 migration silently without discarding user progress
    if (
      parsed &&
      typeof parsed === 'object' &&
      !Array.isArray(parsed) &&
      (parsed as Record<string, unknown>).version !== CURRENT_PROGRESS_VERSION
    ) {
      try {
        const migratedSerialized = JSON.stringify(sanitized);
        window.localStorage.setItem(LEARNING_PROGRESS_STORAGE_KEY, migratedSerialized);
        cachedRaw = migratedSerialized;
      } catch {
        // Ignore storage write restriction during read-migration
      }
    }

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
  record: LessonProgressRecord | null;
  isDuplicateSubmission: boolean;
  isFirstCompletion: boolean;
  isInvalidId?: boolean;
}

/**
 * Records a completed lesson Knowledge Check with duplicate-submission protection
 * and canonical lesson-to-path mapping. Preserves best score across retries.
 */
export function recordLessonQuizCompletion(input: RecordLessonQuizInput): RecordLessonQuizResult {
  const current = loadLearningProgressState();
  const resolved = resolveCanonicalIds(input.lessonId, input.pathId);

  if (!resolved) {
    return {
      state: current,
      record: null,
      isDuplicateSubmission: false,
      isFirstCompletion: false,
      isInvalidId: true,
    };
  }

  const { lessonId: stableLessonId, pathId: stablePathId } = resolved;
  const safeTitle = sanitizeTitle(input.title, stableLessonId);
  const totalQuestions = Math.max(1, sanitizeNonNegativeInt(input.totalQuestions, 5));
  const boundedScore = Math.min(totalQuestions, sanitizeNonNegativeInt(input.score, 0));
  const percentage = Math.round((boundedScore / totalQuestions) * 100);
  const timestamp =
    typeof input.now === 'number' && Number.isFinite(input.now)
      ? Math.floor(input.now)
      : Date.now();
  const cleanToken =
    typeof input.submissionToken === 'string' && input.submissionToken.trim().length > 0
      ? input.submissionToken.trim().slice(0, 120)
      : null;

  const existingRecord = current.completedLessons[stableLessonId];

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
    ? Array.from(new Set([...current.processedSubmissionTokens, cleanToken])).slice(
        -MAX_SUBMISSION_TOKENS
      )
    : current.processedSubmissionTokens;

  const nextState: LearningProgressState = {
    version: CURRENT_PROGRESS_VERSION,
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
  expectedLessonIds?: readonly string[]
): PathProgressSummary {
  const stablePathId = normalizeStableId(pathId, '');
  if (!stablePathId) {
    return {
      pathId: '',
      completedCount: 0,
      totalCount: 0,
      percentage: 0,
      completedLessonIds: [],
      averageBestPercentage: 0,
    };
  }

  const canonicalExpected =
    expectedLessonIds && expectedLessonIds.length > 0
      ? expectedLessonIds
      : CANONICAL_PATH_LESSONS[stablePathId] || [];

  const normalizedExpected = Array.from(
    new Set(canonicalExpected.map((id) => normalizeStableId(id, '')).filter(Boolean))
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
 * Recommends the next incomplete lesson in a learning path (or null if all completed).
 */
export function getRecommendedNextLessonId(
  state: LearningProgressState,
  pathId: string,
  orderedLessonIds?: readonly string[]
): string | null {
  const lessons =
    orderedLessonIds && orderedLessonIds.length > 0
      ? orderedLessonIds
      : CANONICAL_PATH_LESSONS[pathId] || [];
  if (lessons.length === 0) return null;

  const summary = getPathProgressSummary(state, pathId, lessons);
  const completedSet = new Set(summary.completedLessonIds);
  const next = lessons.find((id) => !completedSet.has(id));
  return next ?? null;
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
