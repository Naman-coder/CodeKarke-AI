import { Bug, Coffee, Database, Leaf, ListChecks, Sparkles, Terminal } from 'lucide-react'

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Courses', href: '#courses' },
  { label: 'Practice', href: '#practice' },
  { label: 'About', href: '#about' },
]

export const courses = [
  { title: 'Core Java', description: 'Learn Java fundamentals and write your first object-oriented programs.', icon: Coffee },
  { title: 'SQL', description: 'Query, join, and summarize data from relational databases.', icon: Database },
  { title: 'Spring Boot', description: 'Build Java web applications and create REST APIs.', icon: Leaf },
  { title: 'AI-Assisted Development', description: 'Use AI tools to plan, write, and review code with confidence.', icon: Sparkles },
]

export const heroExercise = {
  choices: ['12', '34', '7'],
  answer: '34',
  explanation: 'Java reads the expression from left to right. When + follows text, Java joins the next value to the text. It joins 3 and then 4, so the output is Total: 34.',
}

export const exercises = [
  {
    title: 'Predict the Output',
    description: 'Read a short Java snippet and predict what it prints.',
    icon: Terminal,
    prompt: 'What does this code print?',
    code: 'int score = 4;\nSystem.out.println(score * 2 + 1);',
    choices: ['8', '9', '12'],
    answer: '9',
    explanation: 'Java multiplies 4 by 2 before adding 1.',
  },
  {
    title: 'Debug the Code',
    description: 'Spot a common coding mistake and choose the fix.',
    icon: Bug,
    prompt: 'Which change lets this loop visit every array element safely?',
    code: 'int[] scores = {4, 8, 9};\nfor (int i = 0; i <= scores.length; i++) {\n    System.out.println(scores[i]);\n}',
    choices: ['Change <= to <', 'Start at i = 1', 'Use i--'],
    answer: 'Change <= to <',
    explanation: 'The last valid index is scores.length - 1 because array indices start at zero.',
  },
  {
    title: 'Practice Quiz',
    description: 'Check your understanding with a quick question.',
    icon: ListChecks,
    prompt: 'Which SQL clause filters rows before grouping?',
    choices: ['ORDER BY', 'HAVING', 'WHERE'],
    answer: 'WHERE',
    explanation: 'WHERE filters individual rows before GROUP BY. HAVING filters the resulting groups.',
  },
]

