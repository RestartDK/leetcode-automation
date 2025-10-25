import { fetchQuestion } from './src/leetcode-api';
import { generateObsidianMarkdown, getObsidianFilePath } from './src/generators/obsidian-generator';
import { generatePythonCode, getCodeFilePath } from './src/generators/code-generator';

async function main() {
  // Get question number from command line arguments
  const questionNumber = process.argv[2];

  if (!questionNumber) {
    console.error('Error: Please provide a question number');
    console.log('Usage: bun index.ts <question-number>');
    process.exit(1);
  }

  const questionNum = parseInt(questionNumber, 10);

  if (isNaN(questionNum) || questionNum < 1) {
    console.error('Error: Invalid question number');
    process.exit(1);
  }

  try {
    console.log(`Fetching LeetCode question ${questionNum}...`);
    const question = await fetchQuestion(questionNum);

    console.log(`\nFound: ${question.questionFrontendId}. ${question.title}`);
    console.log(`Difficulty: ${question.difficulty}`);
    console.log(`Topics: ${question.topicTags.map(t => t.name).join(', ')}`);

    // Generate Obsidian markdown file
    console.log('\nGenerating Obsidian markdown file...');
    const obsidianMarkdown = generateObsidianMarkdown(question);
    const obsidianPath = getObsidianFilePath(question.questionFrontendId, question.title);

    await Bun.write(obsidianPath, obsidianMarkdown);
    console.log(`✓ Created: ${obsidianPath}`);

    // Generate Python code file
    console.log('\nGenerating Python code file...');
    const pythonCode = generatePythonCode(question);
    const codePath = getCodeFilePath(question.questionFrontendId, question.title);

    await Bun.write(codePath, pythonCode);
    console.log(`✓ Created: ${codePath}`);

    console.log('\n✨ Done! Happy coding!');
  } catch (error) {
    if (error instanceof Error) {
      console.error(`\nError: ${error.message}`);
    } else {
      console.error('\nAn unexpected error occurred');
    }
    process.exit(1);
  }
}

main();