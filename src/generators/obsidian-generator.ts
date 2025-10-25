import type { LeetCodeQuestion } from '../types';
import { getCurrentTimestamp, mapTopicToTag } from '../utils';
import { htmlToMarkdown } from '../leetcode-api';

/**
 * Generates an Obsidian markdown file for a LeetCode question
 */
export function generateObsidianMarkdown(question: LeetCodeQuestion): string {
  const timestamp = getCurrentTimestamp();
  const tags = question.topicTags.map(tag => mapTopicToTag(tag.name));
  const questionContent = htmlToMarkdown(question.content);

  const frontmatter = [
    '---',
    'tags:',
    ...tags.map(tag => `  - ${tag}`),
    `difficulty: ${question.difficulty}`,
    `modified: ${timestamp}`,
    `created: ${timestamp}`,
    '---',
  ].join('\n');

  const markdown = [
    frontmatter,
    '## Question',
    '',
    questionContent,
    '',
    '## Solution',
    '',
    'Similar to:',
    '',
    '```python',
    '# ENTER CODE HERE',
    '```',
    '',
    'Time Complexity:',
    'Space Complexity:',
    '',
    '## Attempts',
    '',
    '### Attempt 1',
  ].join('\n');

  return markdown;
}

/**
 * Gets the file path for the Obsidian markdown file
 */
export function getObsidianFilePath(questionNumber: string, title: string): string {
  const basePath = '/Users/danielkumlin/Vaults/Personal/projects/leetcode';
  const fileName = `${questionNumber}. ${title}.md`;
  return `${basePath}/${fileName}`;
}
