export type PathDifficulty = 'Beginner' | 'Intermediate' | 'Intermediate/Advanced';

export type PathAccentColor = 'cyan' | 'amber' | 'sky' | 'purple' | 'rose' | 'emerald';

export interface LearningPathQuizQuestion {
  id: string;
  question: string;
  topic: string;
  options: {
    id: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  correctOptionId: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  whyItMatters: string;
}

export interface LearningPathLessonConcept {
  title: string;
  description: string;
  tag?: string;
}

export interface LearningPathLessonExample {
  title: string;
  detail: string;
  defensiveTakeaway: string;
}

export interface LearningPathFictionalScenario {
  title: string;
  context: string;
  whatHappened: string;
  resolution: string;
}

export interface LearningPathToolLink {
  title: string;
  href: string;
  description: string;
}

export interface LearningPathRelatedLink {
  title: string;
  href: string;
}

export interface LearningPathLesson {
  lessonId: string;
  lessonSlug: string;
  pathId: string;
  order: number;
  title: string;
  estimatedMinutes: number;
  summary: string;
  learningObjectives: string[];
  theoryParagraphs: string[];
  importantConcepts: LearningPathLessonConcept[];
  practicalExamples: LearningPathLessonExample[];
  fictionalScenario: LearningPathFictionalScenario;
  defensivePractices: string[];
  keyTakeaways: string[];
  knowledgeCheck: LearningPathQuizQuestion[];
  relatedTools: LearningPathToolLink[];
  relatedTopics: LearningPathRelatedLink[];
}

export interface LearningPathDefinition {
  pathId: string;
  pathSlug: string;
  title: string;
  shortDescription: string;
  difficulty: PathDifficulty;
  estimatedDuration: string;
  accentColor: PathAccentColor;
  iconName: 'Shield' | 'Terminal' | 'Network' | 'Code2' | 'MailWarning' | 'Lock';
  prerequisites: string[];
  learningObjectives: string[];
  lessons: LearningPathLesson[];
}
