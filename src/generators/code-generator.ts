import type { LeetCodeQuestion } from '../types';
import { toKebabCase } from '../utils';

/**
 * Generates a Python file with the starter code
 */
export function generatePythonCode(question: LeetCodeQuestion): string {
  // Try to find Python3 code snippet
  const pythonSnippet = question.codeSnippets.find(
    snippet => snippet.langSlug === 'python3' || snippet.langSlug === 'python'
  );

  if (!pythonSnippet) {
    // If no Python snippet exists, create a basic template
    return `# ${question.title}\n# Difficulty: ${question.difficulty}\n\nclass Solution:\n    pass\n`;
  }

  return pythonSnippet.code;
}

/**
 * Gets the file path for the Python code file
 */
export function getCodeFilePath(questionNumber: string, title: string): string {
  const basePath = '/Users/danielkumlin/Projects/leetcode-practice/questions';
  const kebabTitle = toKebabCase(title);
  const fileName = `${questionNumber}-${kebabTitle}.py`;
  return `${basePath}/${fileName}`;
}
