/**
 * Converts a LeetCode question title to kebab-case for file naming
 * Example: "Two Sum" -> "two-sum"
 */
export function toKebabCase(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Formats the current date in ISO format for Obsidian frontmatter
 */
export function getCurrentTimestamp(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const offsetHours = Math.floor(Math.abs(offset) / 60);
  const offsetMinutes = Math.abs(offset) % 60;
  const offsetSign = offset <= 0 ? '+' : '-';

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}${offsetSign}${String(offsetHours).padStart(2, '0')}:${String(offsetMinutes).padStart(2, '0')}`;
}

/**
 * Maps LeetCode topic tags to Obsidian tag format
 */
export function mapTopicToTag(topic: string): string {
  const tagMap: Record<string, string> = {
    'Array': 'Leetcode/Arrays',
    'Hash Table': 'Leetcode/Hash-Table',
    'Linked List': 'Leetcode/Linked-Lists',
    'Math': 'Leetcode/Math',
    'Two Pointers': 'Leetcode/Two-pointers',
    'String': 'Leetcode/Strings',
    'Binary Search': 'Leetcode/Binary-Search',
    'Divide and Conquer': 'Leetcode/Divide-and-Conquer',
    'Dynamic Programming': 'Leetcode/Dynamic-Programming',
    'Backtracking': 'Leetcode/Backtracking',
    'Stack': 'Leetcode/Stack',
    'Heap (Priority Queue)': 'Leetcode/Heap',
    'Greedy': 'Leetcode/Greedy',
    'Depth-First Search': 'Leetcode/DFS',
    'Breadth-First Search': 'Leetcode/BFS',
    'Tree': 'Leetcode/Trees',
    'Graph': 'Leetcode/Graphs',
    'Sliding Window': 'Leetcode/Sliding-Window',
  };

  return tagMap[topic] || `Leetcode/${topic.replace(/\s+/g, '-')}`;
}
