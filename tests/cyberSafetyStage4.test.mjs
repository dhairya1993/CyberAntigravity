import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { STANDARDIZED_CYBER_SAFETY_TOPICS } from '../src/data/standardizedCyberSafetyTopics.ts';
import { ALL_TOOLS } from '../src/data/toolsHubData.ts';
import { CANONICAL_PATH_LESSONS } from '../src/lib/learningProgress.ts';

const REQUIRED_TOPIC_TITLES = [
  'Phishing Attacks',
  'UPI and QR Code Scams',
  'Fake Job and Recruitment Scams',
  'Online Shopping Fraud',
  'Social Engineering',
  'Password Security',
  'Two-Factor Authentication',
  'Malware and Ransomware',
  'Public Wi-Fi Risks',
  'Website and URL Safety',
  'Identity Theft',
  'Data Privacy',
];

function isValidAppRoute(href) {
  const cleanHref = href.split('#')[0];
  if (cleanHref === '/' || cleanHref === '') return true;
  if (cleanHref.startsWith('/learning-paths/')) {
    const parts = cleanHref.replace('/learning-paths/', '').split('/').filter(Boolean);
    if (parts.length === 1) return Boolean(CANONICAL_PATH_LESSONS[parts[0]]);
    if (parts.length === 2) {
      return Boolean(CANONICAL_PATH_LESSONS[parts[0]]?.includes(parts[1]));
    }
    return false;
  }
  const appPagePath = path.join(process.cwd(), 'src', 'app', ...cleanHref.split('/').filter(Boolean), 'page.tsx');
  if (fs.existsSync(appPagePath)) return true;

  // Dynamic routes check (/blog/[slug] and /scam-awareness/types/[slug])
  if (cleanHref.startsWith('/blog/') || cleanHref.startsWith('/scam-awareness/types/')) {
    return true;
  }
  return false;
}

test('Stage 4 Cyber Safety — Standardized 12 Topics & 8 Required Sections', async (t) => {
  await t.test('Contains all 12 standardized topics with unique IDs and required titles', () => {
    assert.equal(STANDARDIZED_CYBER_SAFETY_TOPICS.length, 12);
    const ids = new Set(STANDARDIZED_CYBER_SAFETY_TOPICS.map((item) => item.id));
    assert.equal(ids.size, 12);

    const titles = STANDARDIZED_CYBER_SAFETY_TOPICS.map((item) => item.title);
    for (const requiredTitle of REQUIRED_TOPIC_TITLES) {
      assert.ok(titles.includes(requiredTitle), `Missing required topic: ${requiredTitle}`);
    }
  });

  await t.test('Every topic has complete 8 sections, explicit fictional marker, and India 1930/cybercrime.gov.in guidance', () => {
    for (const topic of STANDARDIZED_CYBER_SAFETY_TOPICS) {
      assert.ok(topic.whatItIs.trim().length > 40, `${topic.id}: whatItIs too short`);
      assert.ok(topic.howItWorks.length >= 3, `${topic.id}: howItWorks needs >= 3 steps`);
      assert.ok(
        /fictional/i.test(topic.fictionalExample.label) &&
          topic.fictionalExample.scenario.trim().length > 30 &&
          topic.fictionalExample.deceptionMechanism.trim().length > 20,
        `${topic.id}: fictionalExample must be clearly labelled and detailed`
      );
      assert.ok(topic.warningSigns.length >= 3, `${topic.id}: warningSigns needs >= 3 items`);
      assert.ok(topic.howToPrevent.length >= 3, `${topic.id}: howToPrevent needs >= 3 items`);
      assert.ok(topic.victimResponse.immediateSteps.length >= 2, `${topic.id}: immediateSteps missing`);
      assert.ok(topic.victimResponse.indiaReporting.length >= 2, `${topic.id}: indiaReporting missing`);
      assert.ok(
        topic.victimResponse.indiaReporting.some((line) => line.includes('1930') || line.includes('cybercrime.gov.in')),
        `${topic.id}: indiaReporting should include 1930 or cybercrime.gov.in`
      );
      assert.ok(
        topic.victimResponse.importantNotice.trim().length > 20,
        `${topic.id}: importantNotice missing`
      );
      assert.ok(topic.safetyChecklist.length >= 4, `${topic.id}: safetyChecklist needs >= 4 items`);
      assert.ok(topic.relatedResources.length >= 3, `${topic.id}: relatedResources needs >= 3 links`);

      for (const res of topic.relatedResources) {
        assert.ok(isValidAppRoute(res.href), `${topic.id}: invalid route ${res.href}`);
        const [, anchor] = res.href.split('#');
        if (anchor && res.href.startsWith('/cyber-safety#')) {
          const anchorExists = STANDARDIZED_CYBER_SAFETY_TOPICS.some(
            (item) => item.id === anchor || item.legacyAnchorIds?.includes(anchor)
          );
          assert.ok(anchorExists, `${topic.id}: broken cyber-safety anchor #${anchor}`);
        }
      }
    }
  });
});

test('Stage 4 Practical Connections — Tools mapped cleanly to Cyber Safety & Learning Paths', async (t) => {
  await t.test('Active tools resolve valid relatedTopics, relatedLearningLink, and recommendedNextLesson URLs', () => {
    const activeTools = ALL_TOOLS.filter((tool) => tool.status === 'AVAILABLE');
    assert.ok(activeTools.length >= 6);

    for (const tool of activeTools) {
      if (tool.relatedLearningLink) {
        assert.ok(
          isValidAppRoute(tool.relatedLearningLink.href),
          `${tool.slug}: invalid relatedLearningLink ${tool.relatedLearningLink.href}`
        );
      }
      if (tool.recommendedNextLesson) {
        assert.ok(
          isValidAppRoute(tool.recommendedNextLesson.href),
          `${tool.slug}: invalid recommendedNextLesson ${tool.recommendedNextLesson.href}`
        );
      }
      if (tool.relatedTopics) {
        for (const topicLink of tool.relatedTopics) {
          assert.ok(
            isValidAppRoute(topicLink.href),
            `${tool.slug}: invalid relatedTopic href ${topicLink.href}`
          );
          const anchor = topicLink.href.split('#')[1];
          if (anchor) {
            const matches = STANDARDIZED_CYBER_SAFETY_TOPICS.some(
              (tItem) => tItem.id === anchor || tItem.legacyAnchorIds?.includes(anchor)
            );
            assert.ok(matches, `${tool.slug}: unknown cyber-safety anchor #${anchor}`);
          }
        }
      }
    }
  });
});
