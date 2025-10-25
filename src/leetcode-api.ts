import type { LeetCodeQuestion, LeetCodeApiResponse, ProblemsetResponse } from './types';

const LEETCODE_GRAPHQL_ENDPOINT = 'https://leetcode.com/graphql';

/**
 * Fetches a LeetCode question by its question number
 * @param questionNumber The frontend question ID (e.g., 1, 2, 3)
 * @returns The question data
 */
export async function fetchQuestion(questionNumber: number): Promise<LeetCodeQuestion> {
  // First, we need to get the titleSlug from the question number
  const titleSlug = await getTitleSlugByNumber(questionNumber);

  const query = `
    query getQuestionDetail($titleSlug: String!) {
      question(titleSlug: $titleSlug) {
        questionId
        questionFrontendId
        title
        titleSlug
        content
        difficulty
        topicTags {
          name
        }
        codeSnippets {
          lang
          langSlug
          code
        }
      }
    }
  `;

  const response = await fetch(LEETCODE_GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Referer': 'https://leetcode.com',
    },
    body: JSON.stringify({
      query,
      variables: { titleSlug },
    }),
  });

  if (!response.ok) {
    throw new Error(`LeetCode API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json() as LeetCodeApiResponse;

  if (!data.data?.question) {
    throw new Error(`Question ${questionNumber} not found`);
  }

  return data.data.question;
}

/**
 * Gets the titleSlug for a question number by querying all problems
 */
async function getTitleSlugByNumber(questionNumber: number): Promise<string> {
  const query = `
    query problemsetQuestionList {
      problemsetQuestionList: questionList(
        categorySlug: ""
        limit: -1
        skip: 0
        filters: {}
      ) {
        total: totalNum
        questions: data {
          frontendQuestionId: questionFrontendId
          titleSlug
        }
      }
    }
  `;

  const response = await fetch(LEETCODE_GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Referer': 'https://leetcode.com',
    },
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    throw new Error(`LeetCode API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json() as ProblemsetResponse;
  const questions = data.data.problemsetQuestionList.questions;

  const question = questions.find(
    (q: { frontendQuestionId: string }) => q.frontendQuestionId === String(questionNumber)
  );

  if (!question) {
    throw new Error(`Question ${questionNumber} not found`);
  }

  return question.titleSlug;
}

/**
 * Converts HTML content to markdown format
 */
export function htmlToMarkdown(html: string): string {
  return html
    // Remove HTML tags but preserve code blocks
    .replace(/<pre>(.*?)<\/pre>/gs, (_, code) => {
      const cleanCode = code
        .replace(/<[^>]*>/g, '')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"');
      return `\`\`\`\n${cleanCode}\`\`\``;
    })
    // Convert code tags
    .replace(/<code>(.*?)<\/code>/g, '`$1`')
    // Convert strong/b tags
    .replace(/<strong>(.*?)<\/strong>/g, '**$1**')
    .replace(/<b>(.*?)<\/b>/g, '**$1**')
    // Convert em/i tags
    .replace(/<em>(.*?)<\/em>/g, '*$1*')
    .replace(/<i>(.*?)<\/i>/g, '*$1*')
    // Convert paragraphs
    .replace(/<p>/g, '\n')
    .replace(/<\/p>/g, '\n')
    // Convert line breaks
    .replace(/<br\s*\/?>/g, '\n')
    // Convert lists
    .replace(/<ul>/g, '\n')
    .replace(/<\/ul>/g, '\n')
    .replace(/<ol>/g, '\n')
    .replace(/<\/ol>/g, '\n')
    .replace(/<li>(.*?)<\/li>/g, '- $1\n')
    // Remove remaining HTML tags
    .replace(/<[^>]*>/g, '')
    // Decode HTML entities
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    // Clean up extra newlines
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
