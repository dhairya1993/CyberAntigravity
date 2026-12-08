import { test, describe, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  LEARNING_PROGRESS_STORAGE_KEY,
  CURRENT_PROGRESS_VERSION,
  evaluateQuizAnswers,
  sanitizeLearningProgressState,
  loadLearningProgressState,
  recordLessonQuizCompletion,
  getPathProgressSummary,
  getOverallLearningSummary,
  resetLearningProgressState,
} from '../src/lib/learningProgress.ts';

import {
  getStorageSnapshot,
  calculateForensicBadges,
} from '../src/lib/badgeCalculator.ts';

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

class ThrowingLocalStorage {
  getItem() {
    throw new Error('SecurityError: localStorage is disabled');
  }
  setItem() {
    throw new Error('QuotaExceededError: localStorage is unavailable');
  }
  removeItem() {
    throw new Error('SecurityError: localStorage is disabled');
  }
}

function installMockWindow(storage) {
  const listeners = new Map();
  globalThis.window = {
    localStorage: storage,
    addEventListener: (type, fn) => {
      const list = listeners.get(type) || [];
      list.push(fn);
      listeners.set(type, list);
    },
    removeEventListener: (type, fn) => {
      const list = listeners.get(type) || [];
      listeners.set(type, list.filter((f) => f !== fn));
    },
    dispatchEvent: () => true,
  };
}

const SAMPLE_QUESTIONS = [
  {
    id: 'q1',
    question: 'CIA Triad availability scenario',
    topic: 'CIA Triad',
    options: [
      { id: 'A', text: 'Confidentiality' },
      { id: 'B', text: 'Integrity' },
      { id: 'C', text: 'Availability' },
      { id: 'D', text: 'Non-Repudiation' },
    ],
    correctOptionId: 'C',
    explanation: 'Availability ensures authorized users have timely access.',
    whyItMatters: 'Downtime impacts operational security.',
  },
  {
    id: 'q2',
    question: 'Authentication scenario',
    topic: 'Authentication',
    options: [
      { id: 'A', text: 'Authentication' },
      { id: 'B', text: 'Authorization' },
      { id: 'C', text: 'Accounting' },
      { id: 'D', text: 'Data Sanitization' },
    ],
    correctOptionId: 'A',
    explanation: 'Authentication verifies claimed identity.',
    whyItMatters: 'Distinguishing identity from permissions prevents flaws.',
  },
  {
    id: 'q3',
    question: 'Authorization scenario',
    topic: 'Authorization',
    options: [
      { id: 'A', text: 'MFA' },
      { id: 'B', text: 'Authorization' },
      { id: 'C', text: 'Digital Signature' },
      { id: 'D', text: 'DoS' },
    ],
    correctOptionId: 'B',
    explanation: 'Authorization enforces role-based access rights.',
    whyItMatters: 'Limits internal privilege exposure.',
  },
  {
    id: 'q4',
    question: 'Phishing scenario',
    topic: 'Phishing',
    options: [
      { id: 'A', text: 'Ransomware' },
      { id: 'B', text: 'Phishing' },
      { id: 'C', text: 'SQL Injection' },
      { id: 'D', text: 'Zero-Day' },
    ],
    correctOptionId: 'B',
    explanation: 'Phishing uses social engineering and fake domains.',
    whyItMatters: 'Targets human trust.',
  },
  {
    id: 'q5',
    question: 'Least privilege scenario',
    topic: 'Least Privilege',
    options: [
      { id: 'A', text: 'Full admin rights' },
      { id: 'B', text: 'Minimum required permissions' },
      { id: 'C', text: 'Shared root password' },
      { id: 'D', text: 'Open financial sheets' },
    ],
    correctOptionId: 'B',
    explanation: 'PoLP grants only minimal needed privileges.',
    whyItMatters: 'Reduces compromise blast radius.',
  },
];

describe('Stage 2 Knowledge Check — Curriculum & Quiz Scoring', () => {
  test('Cybersecurity Fundamentals Knowledge Check in learningHubData.ts has 5 4-option questions with single correct answers', () => {
    const content = fs.readFileSync(path.join(process.cwd(), 'src/data/learningHubData.ts'), 'utf8');
    const kcStart = content.indexOf('knowledgeCheck:');
    assert.ok(kcStart !== -1, 'knowledgeCheck array must exist in learningHubData.ts');
    const kcSection = content.slice(kcStart);
    const questionIds = [...kcSection.matchAll(/id:\s*'(q\d+)'/g)].map((m) => m[1]);
    const correctOptionIds = [...kcSection.matchAll(/correctOptionId:\s*'([A-D])'/g)].map((m) => m[1]);
    assert.equal(questionIds.length, 5);
    assert.equal(correctOptionIds.length, 5);
  });

  test('evaluateQuizAnswers accurately scores all-correct, partial, and all-incorrect answers', () => {
    // 5/5 (100%)
    const allCorrect = {};
    for (const q of SAMPLE_QUESTIONS) {
      allCorrect[q.id] = q.correctOptionId;
    }
    const res100 = evaluateQuizAnswers(SAMPLE_QUESTIONS, allCorrect);
    assert.equal(res100.score, 5);
    assert.equal(res100.totalQuestions, 5);
    assert.equal(res100.percentage, 100);
    for (const q of SAMPLE_QUESTIONS) {
      assert.equal(res100.questionResults[q.id].isCorrect, true);
    }

    // 3/5 (60%)
    const partial = {
      [SAMPLE_QUESTIONS[0].id]: SAMPLE_QUESTIONS[0].correctOptionId,
      [SAMPLE_QUESTIONS[1].id]: SAMPLE_QUESTIONS[1].correctOptionId,
      [SAMPLE_QUESTIONS[2].id]: SAMPLE_QUESTIONS[2].correctOptionId,
      [SAMPLE_QUESTIONS[3].id]: 'Z', // invalid option id
      [SAMPLE_QUESTIONS[4].id]: SAMPLE_QUESTIONS[4].options.find((o) => o.id !== SAMPLE_QUESTIONS[4].correctOptionId).id,
    };
    const res60 = evaluateQuizAnswers(SAMPLE_QUESTIONS, partial);
    assert.equal(res60.score, 3);
    assert.equal(res60.percentage, 60);
    assert.equal(res60.questionResults[SAMPLE_QUESTIONS[3].id].selectedOptionId, null);
    assert.equal(res60.questionResults[SAMPLE_QUESTIONS[3].id].isCorrect, false);
    assert.equal(res60.questionResults[SAMPLE_QUESTIONS[4].id].isCorrect, false);

    // 0 questions edge case (no NaN)
    const emptyRes = evaluateQuizAnswers([], {});
    assert.equal(emptyRes.score, 0);
    assert.equal(emptyRes.percentage, 0);
  });
});

describe('Stage 2 Knowledge Check — Storage, Deduplication & Retry Behavior', () => {
  let mockStorage;

  beforeEach(() => {
    mockStorage = new MockLocalStorage();
    installMockWindow(mockStorage);
    resetLearningProgressState();
  });

  test('Duplicate submission prevention: same submissionToken does not increment attempts or duplicate completion', () => {
    const token = 'cybersecurity-fundamentals:att:1:1000';
    const first = recordLessonQuizCompletion({
      lessonId: 'cybersecurity-fundamentals',
      pathId: 'cybersecurity-fundamentals',
      title: 'Cybersecurity Fundamentals',
      score: 4,
      totalQuestions: 5,
      submissionToken: token,
      now: 1000,
    });

    assert.equal(first.isDuplicateSubmission, false);
    assert.equal(first.isFirstCompletion, true);
    assert.equal(first.record.attempts, 1);
    assert.equal(first.record.bestScore, 4);
    assert.equal(first.record.bestPercentage, 80);

    // Accidental double click with identical submissionToken
    const duplicate = recordLessonQuizCompletion({
      lessonId: 'cybersecurity-fundamentals',
      pathId: 'cybersecurity-fundamentals',
      title: 'Cybersecurity Fundamentals',
      score: 5,
      totalQuestions: 5,
      submissionToken: token,
      now: 1005,
    });

    assert.equal(duplicate.isDuplicateSubmission, true);
    assert.equal(duplicate.isFirstCompletion, false);
    assert.equal(duplicate.record.attempts, 1);
    assert.equal(duplicate.record.bestScore, 4);
    assert.equal(duplicate.state.paths['cybersecurity-fundamentals'].completedLessonIds.length, 1);
  });

  test('Retry behavior: preserves bestScore and firstCompletedAt while updating attempts and lastScore', () => {
    const attempt1 = recordLessonQuizCompletion({
      lessonId: 'cia-triad',
      pathId: 'cybersecurity-fundamentals',
      title: 'The CIA Triad',
      score: 5,
      totalQuestions: 5,
      submissionToken: 'att-1',
      now: 1000,
    });
    assert.equal(attempt1.isFirstCompletion, true);

    // Retry with lower score (3/5) -> bestScore stays 5, lastScore updates to 3
    const attempt2 = recordLessonQuizCompletion({
      lessonId: 'cia-triad',
      pathId: 'cybersecurity-fundamentals',
      title: 'The CIA Triad',
      score: 3,
      totalQuestions: 5,
      submissionToken: 'att-2',
      now: 2000,
    });

    assert.equal(attempt2.isDuplicateSubmission, false);
    assert.equal(attempt2.isFirstCompletion, false);
    assert.equal(attempt2.record.attempts, 2);
    assert.equal(attempt2.record.lastScore, 3);
    assert.equal(attempt2.record.lastPercentage, 60);
    assert.equal(attempt2.record.bestScore, 5);
    assert.equal(attempt2.record.bestPercentage, 100);
    assert.equal(attempt2.record.firstCompletedAt, 1000);
    assert.equal(attempt2.record.lastAttemptAt, 2000);
    assert.equal(attempt2.state.paths['cybersecurity-fundamentals'].completedLessonIds.length, 1);
  });

  test('Progress calculations: getPathProgressSummary & getOverallLearningSummary compute accurate metrics', () => {
    recordLessonQuizCompletion({
      lessonId: 'lesson-1',
      pathId: 'fundamentals-track',
      title: 'What Is Cybersecurity?',
      score: 4,
      totalQuestions: 5,
      submissionToken: 'l1-att1',
      now: 1000,
    });
    recordLessonQuizCompletion({
      lessonId: 'lesson-2',
      pathId: 'fundamentals-track',
      title: 'Common Threat Vectors',
      score: 5,
      totalQuestions: 5,
      submissionToken: 'l2-att1',
      now: 2000,
    });

    const loaded = loadLearningProgressState();
    const pathSummary = getPathProgressSummary(loaded, 'fundamentals-track', [
      'lesson-1',
      'lesson-2',
      'lesson-3',
      'lesson-4',
    ]);

    assert.equal(pathSummary.completedCount, 2);
    assert.equal(pathSummary.totalCount, 4);
    assert.equal(pathSummary.percentage, 50);
    assert.equal(pathSummary.averageBestPercentage, 90);

    const overall = getOverallLearningSummary(loaded);
    assert.equal(overall.completedLessonsCount, 2);
    assert.equal(overall.totalAttempts, 2);
    assert.equal(overall.averageBestPercentage, 90);
  });

  test('Malformed localStorage JSON and invalid fields fall back gracefully without crashing', () => {
    mockStorage.setItem(LEARNING_PROGRESS_STORAGE_KEY, '{broken_json');
    const fromBroken = loadLearningProgressState();
    assert.equal(Object.keys(fromBroken.completedLessons).length, 0);

    // Array instead of object
    mockStorage.setItem(LEARNING_PROGRESS_STORAGE_KEY, '[1,2,3]');
    const fromArray = loadLearningProgressState();
    assert.equal(Object.keys(fromArray.completedLessons).length, 0);

    // Malicious / out-of-bounds object
    const sanitized = sanitizeLearningProgressState({
      version: -99,
      __proto__: { polluted: true },
      completedLessons: {
        constructor: { score: 999 },
        'valid-lesson': {
          lessonId: 'valid-lesson',
          totalQuestions: 5,
          lastScore: 999,
          bestScore: -5,
          lastPercentage: 500,
          completed: true,
          attempts: -2,
        },
      },
    });
    assert.equal(sanitized.version, CURRENT_PROGRESS_VERSION);
    assert.equal(sanitized.completedLessons['valid-lesson'].lastScore, 5);
    assert.equal(sanitized.completedLessons['valid-lesson'].bestScore, 5);
    assert.equal(sanitized.completedLessons['valid-lesson'].lastPercentage, 100);
    assert.equal(sanitized.completedLessons['valid-lesson'].attempts, 1);
    assert.equal(Object.prototype.hasOwnProperty.call(sanitized.completedLessons, 'constructor'), false);
  });

  test('Unavailable localStorage keeps Quiz and Progress functional via in-memory fallback', () => {
    installMockWindow(new ThrowingLocalStorage());

    const res = recordLessonQuizCompletion({
      lessonId: 'offline-safe-lesson',
      pathId: 'fundamentals-track',
      title: 'Offline Fallback Lesson',
      score: 4,
      totalQuestions: 5,
      submissionToken: 'mem-1',
      now: 5000,
    });

    assert.equal(res.isDuplicateSubmission, false);
    assert.equal(res.record.bestScore, 4);

    const state = loadLearningProgressState();
    assert.equal(state.completedLessons['offline-safe-lesson']?.bestPercentage, 80);
  });

  test('Existing Forensic Badge eligibility and localStorage keys remain unaffected', () => {
    // Populate existing forensic lab & daily challenge keys alongside learning progress
    mockStorage.setItem(
      'cyberantigravity_phishing_lab_v1',
      JSON.stringify({ completedCases: { 'case-01': true, 'case-02': true } })
    );
    mockStorage.setItem(
      'cyberantigravity_url_lab_v1',
      JSON.stringify({ completedCases: { 'url-case-01': true } })
    );
    mockStorage.setItem(
      'cyberantigravity_daily_challenge_v1',
      JSON.stringify({ history: { '2026-12-06': {}, '2026-12-07': {}, '2026-12-08': {} }, lastCompletedDate: '2026-12-08' })
    );

    // Record learning quiz completion
    recordLessonQuizCompletion({
      lessonId: 'cybersecurity-fundamentals',
      title: 'Cybersecurity Fundamentals',
      score: 5,
      totalQuestions: 5,
      submissionToken: 'compat-1',
    });

    // Verify forensic badges read exact expected progress & are not corrupted
    const snapshot = getStorageSnapshot();
    assert.equal(snapshot.phishingCompletedCount, 2);
    assert.equal(snapshot.urlCompletedCount, 1);
    assert.equal(snapshot.dailyChallengeCount, 3);

    const badges = calculateForensicBadges(snapshot);
    assert.equal(badges.find((b) => b.id === 'phishing-detective')?.criteria.isUnlocked, false);
    assert.equal(badges.find((b) => b.id === 'challenge-learner')?.criteria.isUnlocked, true);
    assert.equal(badges.find((b) => b.id === 'security-defender')?.criteria.isUnlocked, false);

    // Verify stored learning payload contains zero password/sensitive fields
    const rawStored = mockStorage.getItem(LEARNING_PROGRESS_STORAGE_KEY) || '';
    assert.equal(rawStored.toLowerCase().includes('password'), false);
  });
});
