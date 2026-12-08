import type {
  LearningPathDefinition,
  LearningPathLesson,
} from '@/types/learningPaths';
import { CYBERSECURITY_FUNDAMENTALS_PATH } from './fundamentals';
import { ETHICAL_HACKING_FUNDAMENTALS_PATH } from './ethicalHacking';
import { NETWORK_SECURITY_PATH } from './networkSecurity';
import { WEB_APPLICATION_SECURITY_PATH } from './webSecurity';
import { PHISHING_SCAM_AWARENESS_PATH } from './phishingScams';
import { DIGITAL_PRIVACY_SECURITY_PATH } from './digitalPrivacy';

export const LEARNING_PATHS: LearningPathDefinition[] = [
  CYBERSECURITY_FUNDAMENTALS_PATH,
  ETHICAL_HACKING_FUNDAMENTALS_PATH,
  NETWORK_SECURITY_PATH,
  WEB_APPLICATION_SECURITY_PATH,
  PHISHING_SCAM_AWARENESS_PATH,
  DIGITAL_PRIVACY_SECURITY_PATH,
];

export const PATH_LESSON_IDS_MAP: Record<string, string[]> = Object.fromEntries(
  LEARNING_PATHS.map((p) => [p.pathId, p.lessons.map((l) => l.lessonId)])
);

export const LESSON_TO_PATH_REGISTRY: Record<string, string> = Object.fromEntries(
  LEARNING_PATHS.flatMap((p) => p.lessons.map((l) => [l.lessonId, p.pathId]))
);

export function getLearningPathBySlug(
  pathSlug: string
): LearningPathDefinition | undefined {
  return LEARNING_PATHS.find((p) => p.pathSlug === pathSlug);
}

export function getLessonBySlugs(
  pathSlug: string,
  lessonSlug: string
): {
  path: LearningPathDefinition;
  lesson: LearningPathLesson;
  prevLesson: LearningPathLesson | null;
  nextLesson: LearningPathLesson | null;
} | null {
  const path = getLearningPathBySlug(pathSlug);
  if (!path) return null;

  const index = path.lessons.findIndex((l) => l.lessonSlug === lessonSlug);
  if (index === -1) return null;

  return {
    path,
    lesson: path.lessons[index],
    prevLesson: index > 0 ? path.lessons[index - 1] : null,
    nextLesson: index < path.lessons.length - 1 ? path.lessons[index + 1] : null,
  };
}

export function getAllLearningPathLessonParams(): {
  pathSlug: string;
  lessonSlug: string;
}[] {
  return LEARNING_PATHS.flatMap((path) =>
    path.lessons.map((lesson) => ({
      pathSlug: path.pathSlug,
      lessonSlug: lesson.lessonSlug,
    }))
  );
}
