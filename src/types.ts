export interface LeetCodeQuestion {
  questionId: string;
  questionFrontendId: string;
  title: string;
  titleSlug: string;
  content: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  topicTags: Array<{ name: string }>;
  codeSnippets: Array<{
    lang: string;
    langSlug: string;
    code: string;
  }>;
}

export interface LeetCodeApiResponse {
  data: {
    question: LeetCodeQuestion;
  };
}

export interface ProblemsetQuestion {
  frontendQuestionId: string;
  titleSlug: string;
}

export interface ProblemsetResponse {
  data: {
    problemsetQuestionList: {
      total: number;
      questions: ProblemsetQuestion[];
    };
  };
}
