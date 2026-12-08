import { test, describe, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

import { CYBERSECURITY_FUNDAMENTALS_PATH } from '../src/data/learningPaths/fundamentals.ts';
import { ETHICAL_HACKING_FUNDAMENTALS_PATH } from '../src/data/learningPaths/ethicalHacking.ts';
import { NETWORK_SECURITY_PATH } from '../src/data/learningPaths/networkSecurity.ts';
import { WEB_APPLICATION_SECURITY_PATH } from '../src/data/learningPaths/webSecurity.ts';
import { PHISHING_SCAM_AWARENESS_PATH } from '../src/data/learningPaths/phishingScams.ts';
import { DIGITAL_PRIVACY_SECURITY_PATH } from '../src/data/learningPaths/digitalPrivacy.ts';

import {
  CANONICAL_PATH_LESSONS,
  CANONICAL_LESSON_TO_PATH,
  LEARNING_PROGRESS_STORAGE_KEY,
  CURRENT_PROGRESS_VERSION,
  isValidCanonicalPathId,
  isValidCanonicalLessonId,
  getCanonicalParentPathId,
  resolveCanonicalIds,
  evaluateQuizAnswers,
  sanitizeLearningProgressState,
  loadLearningProgressState,
  recordLessonQuizCompletion,
  getPathProgressSummary,
  getRecommendedNextLessonId,
  resetLearningProgressState,
} from '../src/lib/learningProgress.ts';

const ALL_PATHS = [
  CYBERSECURITY_FUNDAMENTALS_PATH,
  ETHICAL_HACKING_FUNDAMENTALS_PATH,
  NETWORK_SECURITY_PATH,
  WEB_APPLICATION_SECURITY_PATH,
  PHISHING_SCAM_AWARENESS_PATH,
  DIGITAL_PRIVACY_SECURITY_PATH,
];

class MockLocalStorage {
  constructor() {
    this.store = {};
  }
  getItem(key) {
    return Object.prototype.hasOwnProperty.call(this.store, key) ? this.store[key] : null;
  }
  setItem(key, value) {
    this.store[key] = String(value);
  }
  removeItem(key) {
    delete this.store[key];
  }
  clear() {
    this.store = {};
  }
}

function installMockWindow(storage) {
  globalThis.window = {
    localStorage: storage,
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => true,
  };
}

describe('Stage 3 Learning Paths — Curriculum & Data Integrity', () => {
  test('Contains 6 learning paths and 30 complete lessons with no placeholders', () => {
    assert.equal(ALL_PATHS.length, 6);
    const seenPathIds = new Set();
    const seenLessonIds = new Set();
    let totalLessons = 0;
    let totalQuestions = 0;

    for (const path of ALL_PATHS) {
      assert.ok(path.pathId && path.pathSlug === path.pathId);
      assert.equal(seenPathIds.has(path.pathId), false, `Duplicate pathId ${path.pathId}`);
      seenPathIds.add(path.pathId);

      assert.equal(path.lessons.length, 5, `Path ${path.pathId} should have 5 complete lessons`);
      assert.ok(path.learningObjectives.length >= 3);
      assert.ok(path.prerequisites.length >= 1);

      for (const lesson of path.lessons) {
        totalLessons += 1;
        assert.notEqual(
          lesson.lessonId,
          path.pathId,
          `Lesson ${lesson.lessonId} must not share ID with parent path ${path.pathId}`
        );
        assert.equal(lesson.pathId, path.pathId);
        assert.equal(seenLessonIds.has(lesson.lessonId), false, `Duplicate lessonId ${lesson.lessonId}`);
        seenLessonIds.add(lesson.lessonId);

        assert.ok(lesson.learningObjectives.length >= 3);
        assert.ok(lesson.theoryParagraphs.length >= 3);
        assert.ok(lesson.importantConcepts.length >= 3);
        assert.ok(lesson.practicalExamples.length >= 2);
        assert.ok(lesson.fictionalScenario.title && lesson.fictionalScenario.resolution);
        assert.ok(lesson.defensivePractices.length >= 3);
        assert.ok(lesson.keyTakeaways.length >= 3);
        assert.ok(lesson.relatedTools.length >= 1);

        // No placeholder copy
        const joinedText = [
          lesson.summary,
          ...lesson.theoryParagraphs,
          lesson.fictionalScenario.context,
        ]
          .join(' ')
          .toLowerCase();
        assert.equal(joinedText.includes('coming soon'), false);
        assert.equal(joinedText.includes('lorem ipsum'), false);
        assert.equal(joinedText.includes('todo'), false);

        // 5-question knowledge check
        assert.equal(lesson.knowledgeCheck.length, 5, `Lesson ${lesson.lessonId} must have 5 questions`);
        for (const q of lesson.knowledgeCheck) {
          totalQuestions += 1;
          assert.equal(q.options.length, 4);
          assert.equal(
            q.options.filter((o) => o.id === q.correctOptionId).length,
            1,
            `Question ${q.id} must have 1 valid correct answer`
          );
        }
      }
    }

    assert.equal(totalLessons, 30);
    assert.equal(totalQuestions, 150);
  });

  test('Lesson-to-path mapping in learningProgress.ts matches all 6 paths and 30 lessons 1:1', () => {
    assert.equal(Object.keys(CANONICAL_PATH_LESSONS).length, 6);
    assert.equal(Object.keys(CANONICAL_LESSON_TO_PATH).length, 30);

    for (const path of ALL_PATHS) {
      assert.equal(isValidCanonicalPathId(path.pathId), true);
      assert.deepEqual(
        CANONICAL_PATH_LESSONS[path.pathId],
        path.lessons.map((l) => l.lessonId)
      );
      for (const lesson of path.lessons) {
        assert.equal(isValidCanonicalLessonId(lesson.lessonId), true);
        assert.equal(getCanonicalParentPathId(lesson.lessonId), path.pathId);
      }
    }
  });
});

describe('Stage 3 Learning Paths — Progress, Migration, Validation & Quiz Integration', () => {
  let mockStorage;

  beforeEach(() => {
    mockStorage = new MockLocalStorage();
    installMockWindow(mockStorage);
    resetLearningProgressState();
  });

  test('Lesson completion maps to its true parent path even if caller passes mismatched pathId', () => {
    const res = recordLessonQuizCompletion({
      lessonId: 'sql-injection-prevention',
      pathId: 'sql-injection-prevention', // erroneous caller collision attempt
      title: 'SQL Injection Prevention',
      score: 5,
      totalQuestions: 5,
      submissionToken: 'sqli-1',
      now: 1000,
    });

    assert.equal(res.isDuplicateSubmission, false);
    assert.equal(res.record?.lessonId, 'sql-injection-prevention');
    assert.equal(res.record?.pathId, 'web-application-security');
    assert.equal(
      res.state.paths['sql-injection-prevention'],
      undefined,
      'Must NOT create a separate path per lesson'
    );
    assert.deepEqual(res.state.paths['web-application-security'].completedLessonIds, [
      'sql-injection-prevention',
    ]);
  });

  test('Path progress calculation and recommended next lesson update accurately', () => {
    recordLessonQuizCompletion({
      lessonId: 'networking-fundamentals',
      pathId: 'network-security',
      title: 'Networking Fundamentals',
      score: 4,
      totalQuestions: 5,
      submissionToken: 'net-1',
    });
    recordLessonQuizCompletion({
      lessonId: 'tcp-ip-and-dns',
      pathId: 'network-security',
      title: 'TCP/IP and DNS',
      score: 5,
      totalQuestions: 5,
      submissionToken: 'net-2',
    });

    const state = loadLearningProgressState();
    const summary = getPathProgressSummary(state, 'network-security');

    assert.equal(summary.completedCount, 2);
    assert.equal(summary.totalCount, 5);
    assert.equal(summary.percentage, 40);
    assert.equal(summary.averageBestPercentage, 90);
    assert.equal(getRecommendedNextLessonId(state, 'network-security'), 'firewalls');
  });

  test('Safe migration of Stage 2 v1 progress preserves scores, timestamps, and moves lesson under parent path', () => {
    const stage2LegacyPayload = {
      version: 1,
      completedLessons: {
        'cybersecurity-fundamentals': {
          lessonId: 'cybersecurity-fundamentals',
          pathId: 'cybersecurity-fundamentals',
          title: 'Cybersecurity Fundamentals',
          completed: true,
          lastScore: 4,
          bestScore: 5,
          totalQuestions: 5,
          lastPercentage: 80,
          bestPercentage: 100,
          attempts: 2,
          firstCompletedAt: 1700000000000,
          lastAttemptAt: 1700000500000,
        },
      },
      paths: {
        'cybersecurity-fundamentals': {
          pathId: 'cybersecurity-fundamentals',
          completedLessonIds: ['cybersecurity-fundamentals'],
          lastUpdatedAt: 1700000500000,
        },
      },
      processedSubmissionTokens: ['legacy-tok-1'],
      lastUpdatedAt: 1700000500000,
    };

    mockStorage.setItem(LEARNING_PROGRESS_STORAGE_KEY, JSON.stringify(stage2LegacyPayload));

    const migrated = loadLearningProgressState();
    assert.equal(migrated.version, CURRENT_PROGRESS_VERSION);
    assert.equal(migrated.completedLessons['cybersecurity-fundamentals'], undefined);

    const preserved = migrated.completedLessons['intro-to-cybersecurity'];
    assert.ok(preserved, 'Legacy completion must migrate to intro-to-cybersecurity');
    assert.equal(preserved.pathId, 'cybersecurity-fundamentals');
    assert.equal(preserved.bestScore, 5);
    assert.equal(preserved.bestPercentage, 100);
    assert.equal(preserved.lastScore, 4);
    assert.equal(preserved.attempts, 2);
    assert.equal(preserved.firstCompletedAt, 1700000000000);
    assert.equal(preserved.lastAttemptAt, 1700000500000);

    const summary = getPathProgressSummary(migrated, 'cybersecurity-fundamentals');
    assert.deepEqual(summary.completedLessonIds, ['intro-to-cybersecurity']);
    assert.equal(summary.completedCount, 1);
    assert.equal(summary.totalCount, 5);
    assert.equal(summary.percentage, 20);
  });

  test('Invalid path and lesson IDs are handled safely without corrupting state', () => {
    assert.equal(isValidCanonicalPathId('nonexistent-path'), false);
    assert.equal(isValidCanonicalLessonId('nonexistent-lesson'), false);
    assert.equal(getCanonicalParentPathId('nonexistent-lesson'), null);
    assert.equal(getCanonicalParentPathId('__proto__'), null);
    assert.equal(resolveCanonicalIds('', 'cybersecurity-fundamentals'), null);
    assert.equal(resolveCanonicalIds('__proto__', 'cybersecurity-fundamentals'), null);

    const emptyAttempt = recordLessonQuizCompletion({
      lessonId: '   ',
      pathId: 'cybersecurity-fundamentals',
      score: 5,
      totalQuestions: 5,
    });
    assert.equal(emptyAttempt.isInvalidId, true);
    assert.equal(emptyAttempt.record, null);

    const protoAttempt = recordLessonQuizCompletion({
      lessonId: 'constructor',
      pathId: 'cybersecurity-fundamentals',
      score: 5,
      totalQuestions: 5,
    });
    assert.equal(protoAttempt.isInvalidId, true);

    const state = loadLearningProgressState();
    const invalidPathSummary = getPathProgressSummary(state, 'nonexistent-path');
    assert.equal(invalidPathSummary.completedCount, 0);
    assert.equal(invalidPathSummary.totalCount, 0);
    assert.equal(invalidPathSummary.percentage, 0);
  });

  test('Quiz integration: evaluating all 150 questions yields 100% and records cleanly without duplicates', () => {
    for (const path of ALL_PATHS) {
      for (const lesson of path.lessons) {
        const answers = Object.fromEntries(
          lesson.knowledgeCheck.map((q) => [q.id, q.correctOptionId])
        );
        const evalResult = evaluateQuizAnswers(lesson.knowledgeCheck, answers);
        assert.equal(evalResult.score, 5);
        assert.equal(evalResult.percentage, 100);

        const tok = `${lesson.lessonId}:attempt:1`;
        const recorded = recordLessonQuizCompletion({
          lessonId: lesson.lessonId,
          pathId: path.pathId,
          title: lesson.title,
          score: evalResult.score,
          totalQuestions: evalResult.totalQuestions,
          submissionToken: tok,
        });
        assert.equal(recorded.isDuplicateSubmission, false);

        const dup = recordLessonQuizCompletion({
          lessonId: lesson.lessonId,
          pathId: path.pathId,
          title: lesson.title,
          score: evalResult.score,
          totalQuestions: evalResult.totalQuestions,
          submissionToken: tok,
        });
        assert.equal(dup.isDuplicateSubmission, true);
      }
    }

    const fullState = loadLearningProgressState();
    for (const path of ALL_PATHS) {
      const summary = getPathProgressSummary(fullState, path.pathId);
      assert.equal(summary.completedCount, 5);
      assert.equal(summary.percentage, 100);
      assert.equal(summary.averageBestPercentage, 100);
      assert.equal(getRecommendedNextLessonId(fullState, path.pathId), null);
    }

    // Confirm sanitization keeps invalid/polluted structure clean
    const cleaned = sanitizeLearningProgressState({ __proto__: { admin: true } });
    assert.equal(cleaned.version, CURRENT_PROGRESS_VERSION);
  });
});
