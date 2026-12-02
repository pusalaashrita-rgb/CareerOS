import { Router } from 'express';

export interface LearningResource {
  title: string;
  provider: string;
  type: 'Documentation' | 'Course' | 'Interactive' | 'Guide';
  stageLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  url: string;
  description: string;
}

const GENERAL_RESOURCES: LearningResource[] = [
  {
    title: 'MDN Web Docs — Learn Web Development',
    provider: 'Mozilla',
    type: 'Documentation',
    stageLevel: 'Beginner',
    url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
    description: 'Structured beginner-friendly guides covering HTML, CSS, JavaScript, and accessibility.',
  },
  {
    title: 'freeCodeCamp Curriculum',
    provider: 'freeCodeCamp',
    type: 'Interactive',
    stageLevel: 'Beginner',
    url: 'https://www.freecodecamp.org/learn/',
    description: 'Hands-on coding challenges and projects for web development, Python, and data analysis.',
  },
  {
    title: 'web.dev Learn',
    provider: 'Google Chrome Developers',
    type: 'Guide',
    stageLevel: 'Intermediate',
    url: 'https://web.dev/learn',
    description: 'Modern best practices for responsive design, CSS, performance, and accessibility.',
  },
  {
    title: 'React Official Documentation',
    provider: 'Meta / React',
    type: 'Documentation',
    stageLevel: 'Intermediate',
    url: 'https://react.dev/learn',
    description: 'Official interactive guide to thinking in React, components, hooks, and state.',
  },
  {
    title: 'Figma Learn — Design Basics',
    provider: 'Figma',
    type: 'Guide',
    stageLevel: 'Beginner',
    url: 'https://help.figma.com/hc/en-us/categories/360002051613',
    description: 'Official tutorials on wireframing, prototyping, components, and UI/UX workflows.',
  },
  {
    title: 'Kaggle Learn',
    provider: 'Kaggle',
    type: 'Interactive',
    stageLevel: 'Beginner',
    url: 'https://www.kaggle.com/learn',
    description: 'Short, practical micro-courses on Python, SQL, Pandas, and data visualisation.',
  },
  {
    title: 'Khan Academy — Computing & Statistics',
    provider: 'Khan Academy',
    type: 'Course',
    stageLevel: 'Beginner',
    url: 'https://www.khanacademy.org/computing',
    description: 'Foundational lessons in computer science, SQL, and probability & statistics.',
  },
  {
    title: 'GitHub Docs — Get Started',
    provider: 'GitHub',
    type: 'Documentation',
    stageLevel: 'Advanced',
    url: 'https://docs.github.com/en/get-started',
    description: 'Learn Git, pull requests, and publishing portfolio projects.',
  },
];

export function createResourcesRouter() {
  const router = Router();

  router.get('/', (req, res) => {
    const career = String(req.query.career || '').toLowerCase();
    // Return all verified resources, prioritising those most relevant to the career
    const sorted = [...GENERAL_RESOURCES].sort((a, b) => {
      const aMatch = a.description.toLowerCase().includes(career) || a.title.toLowerCase().includes(career) ? 1 : 0;
      const bMatch = b.description.toLowerCase().includes(career) || b.title.toLowerCase().includes(career) ? 1 : 0;
      return bMatch - aMatch;
    });
    res.json({ resources: sorted });
  });

  return router;
}
