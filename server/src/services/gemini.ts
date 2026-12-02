import { GoogleGenAI } from '@google/genai';

export interface AssessmentAnswers {
  interests: string;
  favouriteSubjects: string;
  strengths: string;
  technicalSkills: string;
  nonTechnicalSkills: string;
  workingStyle: string;
  careerGoals: string;
}

export interface CareerRecommendation {
  title: string;
  matchScore: number;
  summary: string;
  whyItMatches: string;
  requiredSkills: string[];
  learningPath: string[];
  workEnvironment: string;
  growthOutlook: string;
}

export interface RoadmapTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface RoadmapStage {
  stageNumber: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  description: string;
  skillsToLearn: string[];
  milestones: string[];
  suggestedProjects: string[];
  tasks: RoadmapTask[];
}

export interface LabReport {
  challengeCompleted: string;
  studentApproach: string;
  strengthsDemonstrated: string[];
  areasToImprove: string[];
  suggestedNextSteps: string[];
  relatedResources: { title: string; url: string }[];
}

export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 0);
}

function getClient(): GoogleGenAI | null {
  if (!isGeminiConfigured()) return null;
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
}

function extractJson<T>(text: string): T {
  const cleaned = text
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  return JSON.parse(cleaned) as T;
}

export async function generateCareerRecommendations(
  studentProfile: { name: string; education_level: string; interests: string; goals: string },
  answers: AssessmentAnswers
): Promise<{ recommendations: CareerRecommendation[]; isSampleMode: boolean }> {
  const ai = getClient();
  if (ai) {
    try {
      const prompt = `You are Career Compass AI, an expert career advisor for students.
Analyze this student's profile and assessment answers and recommend EXACTLY 3 personalised career paths.
Do NOT give generic suggestions; tailor every detail to their answers.

Student Profile:
- Name: ${studentProfile.name}
- Education Level: ${studentProfile.education_level}
- Interests: ${studentProfile.interests}
- Goals: ${studentProfile.goals}

Assessment Answers:
- Interests & Hobbies: ${answers.interests}
- Favourite Subjects: ${answers.favouriteSubjects}
- Strengths & Abilities: ${answers.strengths}
- Technical Skills: ${answers.technicalSkills}
- Non-Technical Skills: ${answers.nonTechnicalSkills}
- Preferred Working Style: ${answers.workingStyle}
- Career Goals: ${answers.careerGoals}

Return ONLY valid JSON matching this schema (no markdown fences):
{
  "recommendations": [
    {
      "title": "Career Title",
      "matchScore": 92,
      "summary": "2-sentence overview of the career",
      "whyItMatches": "Specific explanation referencing the student's answers",
      "requiredSkills": ["Skill 1", "Skill 2", "Skill 3", "Skill 4"],
      "learningPath": ["Step 1", "Step 2", "Step 3", "Step 4"],
      "workEnvironment": "e.g. Collaborative remote/hybrid product teams",
      "growthOutlook": "Brief realistic outlook"
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      const parsed = extractJson<{ recommendations: CareerRecommendation[] }>(response.text ?? '');
      if (Array.isArray(parsed.recommendations) && parsed.recommendations.length > 0) {
        return { recommendations: parsed.recommendations.slice(0, 3), isSampleMode: false };
      }
    } catch (err) {
      console.warn('Gemini generateCareerRecommendations failed, using sample fallback:', err);
    }
  }

  return {
    isSampleMode: true,
    recommendations: buildSampleRecommendations(answers),
  };
}

function buildSampleRecommendations(answers: AssessmentAnswers): CareerRecommendation[] {
  const combined = `${answers.interests} ${answers.favouriteSubjects} ${answers.strengths} ${answers.technicalSkills}`.toLowerCase();

  if (combined.includes('design') || combined.includes('art') || combined.includes('ui') || combined.includes('creative')) {
    return [
      {
        title: 'UI/UX Designer',
        matchScore: 94,
        summary: 'Design intuitive, accessible digital interfaces and user journeys for web and mobile products.',
        whyItMatches: `Your interest in ${answers.interests || 'creative problem-solving'} and strengths in ${answers.strengths || 'visual thinking'} align strongly with user-centered design.`,
        requiredSkills: ['Wireframing & Prototyping', 'Figma', 'User Research', 'Visual Hierarchy', 'Accessibility'],
        learningPath: ['Design Fundamentals', 'Figma & Prototyping', 'User Research & Testing', 'Portfolio Case Studies'],
        workEnvironment: 'Collaborative product & design teams',
        growthOutlook: 'Strong demand across tech, SaaS, and digital agencies',
      },
      {
        title: 'Frontend Web Developer',
        matchScore: 88,
        summary: 'Bring designs to life in the browser using HTML, CSS, JavaScript, and modern frameworks like React.',
        whyItMatches: `Combines your creative eye with ${answers.technicalSkills || 'technical curiosity'} to build interactive user experiences.`,
        requiredSkills: ['HTML5 & CSS3', 'JavaScript (ES6+)', 'React', 'Responsive Design', 'Git'],
        learningPath: ['HTML & CSS', 'JavaScript Fundamentals', 'React & State Management', 'Deployed Portfolio'],
        workEnvironment: 'Agile engineering & product teams',
        growthOutlook: 'Consistently high demand for skilled frontend engineers',
      },
      {
        title: 'Product Manager',
        matchScore: 82,
        summary: 'Bridge user needs, business goals, and engineering execution to shape successful products.',
        whyItMatches: `Leverages your ${answers.nonTechnicalSkills || 'communication'} and ${answers.workingStyle || 'collaborative'} working style.`,
        requiredSkills: ['Product Strategy', 'User Discovery', 'Prioritisation', 'Data Literacy', 'Stakeholder Communication'],
        learningPath: ['Product Thinking', 'User Research', 'Metrics & Roadmapping', 'Capstone Product Spec'],
        workEnvironment: 'Cross-functional leadership across design & engineering',
        growthOutlook: 'High-impact career path with strong leadership growth',
      },
    ];
  }

  if (combined.includes('data') || combined.includes('math') || combined.includes('stat') || combined.includes('analy')) {
    return [
      {
        title: 'Data Analyst',
        matchScore: 93,
        summary: 'Turn raw datasets into clear insights, dashboards, and recommendations that guide decisions.',
        whyItMatches: `Your affinity for ${answers.favouriteSubjects || 'analytical subjects'} and ${answers.strengths || 'pattern recognition'} fits data storytelling.`,
        requiredSkills: ['SQL', 'Spreadsheets', 'Python or R', 'Data Visualisation', 'Statistics'],
        learningPath: ['Spreadsheet Mastery', 'SQL & Databases', 'Python & Pandas', 'Dashboard Portfolio'],
        workEnvironment: 'Analytics, finance, product, or operations teams',
        growthOutlook: 'Rapidly growing demand across nearly every industry',
      },
      {
        title: 'Business Analyst',
        matchScore: 87,
        summary: 'Evaluate business processes, gather requirements, and propose data-backed operational improvements.',
        whyItMatches: `Blends your analytical mindset with ${answers.nonTechnicalSkills || 'structured communication'}.`,
        requiredSkills: ['Requirements Gathering', 'Process Mapping', 'SQL', 'Stakeholder Management', 'Problem Solving'],
        learningPath: ['Business Fundamentals', 'Process & Requirements', 'Data Analysis Basics', 'Case Study Projects'],
        workEnvironment: 'Consulting, enterprise IT, or strategy teams',
        growthOutlook: 'Steady demand in tech-enabled enterprises',
      },
      {
        title: 'Software Developer',
        matchScore: 83,
        summary: 'Design, build, and maintain reliable software applications and backend systems.',
        whyItMatches: `Builds on your logical strengths in ${answers.strengths || 'problem-solving'} to create scalable tools.`,
        requiredSkills: ['Programming (Python/JS)', 'Data Structures', 'APIs', 'Git', 'Testing'],
        learningPath: ['Core Programming', 'Web & APIs', 'Databases', 'Full-Stack Projects'],
        workEnvironment: 'Engineering teams in startups or enterprises',
        growthOutlook: 'Strong long-term demand and versatility',
      },
    ];
  }

  return [
    {
      title: 'Web Development',
      matchScore: 92,
      summary: 'Build modern, responsive websites and full-stack web applications used by people worldwide.',
      whyItMatches: `Aligns with your interests in ${answers.interests || 'technology'} and strengths in ${answers.strengths || 'building solutions'}.`,
      requiredSkills: ['HTML & CSS', 'JavaScript', 'React', 'Node.js & APIs', 'Git'],
      learningPath: ['HTML Fundamentals', 'CSS & Responsive Design', 'JavaScript', 'React & Projects'],
      workEnvironment: 'Remote-friendly product & engineering teams',
      growthOutlook: 'High demand with clear entry-level project pathways',
    },
    {
      title: 'Data Analyst',
      matchScore: 86,
      summary: 'Explore datasets, uncover trends, and communicate actionable insights to teams.',
      whyItMatches: `Matches your curiosity in ${answers.favouriteSubjects || 'problem-solving'} and structured thinking.`,
      requiredSkills: ['SQL', 'Excel/Sheets', 'Python', 'Data Visualisation', 'Critical Thinking'],
      learningPath: ['Spreadsheets', 'SQL Queries', 'Python Analysis', 'Portfolio Dashboards'],
      workEnvironment: 'Cross-functional business & product teams',
      growthOutlook: 'Strong growth across tech, healthcare, and finance',
    },
    {
      title: 'Digital Marketer',
      matchScore: 81,
      summary: 'Plan and execute creative campaigns across search, social, and content channels to grow audiences.',
      whyItMatches: `Combines your ${answers.nonTechnicalSkills || 'communication skills'} with measurable experimentation.`,
      requiredSkills: ['Content Strategy', 'SEO Basics', 'Analytics', 'Copywriting', 'Campaign Planning'],
      learningPath: ['Marketing Fundamentals', 'Content & SEO', 'Analytics & A/B Testing', 'Live Campaign Project'],
      workEnvironment: 'Creative agencies, startups, or brand teams',
      growthOutlook: 'Consistent demand for data-literate marketers',
    },
  ];
}

export async function generateCareerRoadmap(
  careerTitle: string,
  studentProfile: { name: string; education_level: string; interests: string; goals: string }
): Promise<{ stages: RoadmapStage[]; isSampleMode: boolean }> {
  const ai = getClient();
  if (ai) {
    try {
      const prompt = `You are Career Compass AI. Create a personalised 6-stage learning roadmap for a student pursuing "${careerTitle}".
Student: ${studentProfile.name} (${studentProfile.education_level}), Interests: ${studentProfile.interests}, Goals: ${studentProfile.goals}.
Include Beginner (Stages 1-2), Intermediate (Stages 3-4), and Advanced (Stages 5-6) stages.
Each stage must have 3 actionable tasks with unique string IDs.

Return ONLY valid JSON (no markdown fences):
{
  "stages": [
    {
      "stageNumber": 1,
      "level": "Beginner",
      "title": "Stage Title",
      "description": "What the student will achieve",
      "skillsToLearn": ["Skill 1", "Skill 2"],
      "milestones": ["Milestone 1"],
      "suggestedProjects": ["Project 1"],
      "tasks": [
        { "id": "s1-t1", "title": "Actionable task", "completed": false }
      ]
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      const parsed = extractJson<{ stages: RoadmapStage[] }>(response.text ?? '');
      if (Array.isArray(parsed.stages) && parsed.stages.length > 0) {
        return { stages: parsed.stages, isSampleMode: false };
      }
    } catch (err) {
      console.warn('Gemini generateCareerRoadmap failed, using sample fallback:', err);
    }
  }

  return {
    isSampleMode: true,
    stages: buildSampleRoadmap(careerTitle),
  };
}

function buildSampleRoadmap(careerTitle: string): RoadmapStage[] {
  return [
    {
      stageNumber: 1,
      level: 'Beginner',
      title: `${careerTitle} Foundations`,
      description: `Build your core mental models and foundational vocabulary in ${careerTitle}.`,
      skillsToLearn: ['Core Concepts', 'Industry Terminology', 'Essential Tools Setup'],
      milestones: ['Set up your learning workspace', 'Complete your first foundational exercise'],
      suggestedProjects: [`Mini ${careerTitle} Starter Notebook`],
      tasks: [
        { id: 's1-t1', title: `Learn the core principles of ${careerTitle}`, completed: false },
        { id: 's1-t2', title: 'Set up your primary tools and workspace', completed: false },
        { id: 's1-t3', title: 'Complete 2 beginner practice exercises', completed: false },
      ],
    },
    {
      stageNumber: 2,
      level: 'Beginner',
      title: 'Core Building Blocks',
      description: 'Practice the fundamental hands-on techniques used daily by professionals.',
      skillsToLearn: ['Structured Problem Solving', 'Basic Workflows', 'Version Control / Documentation'],
      milestones: ['Finish a guided beginner tutorial', 'Document what you learned'],
      suggestedProjects: ['Guided Practice Mini-Project'],
      tasks: [
        { id: 's2-t1', title: 'Follow a structured beginner guide from start to finish', completed: false },
        { id: 's2-t2', title: 'Build a small solo practice piece without copying', completed: false },
        { id: 's2-t3', title: 'Review and refine your work using a checklist', completed: false },
      ],
    },
    {
      stageNumber: 3,
      level: 'Intermediate',
      title: 'Applied Skills & Patterns',
      description: 'Move from tutorials to solving realistic, multi-step problems independently.',
      skillsToLearn: ['Intermediate Frameworks', 'Debugging & Iteration', 'Best Practices'],
      milestones: ['Solve a real-world scenario from scratch'],
      suggestedProjects: [`Intermediate ${careerTitle} Case Study`],
      tasks: [
        { id: 's3-t1', title: 'Learn intermediate workflows and industry patterns', completed: false },
        { id: 's3-t2', title: 'Complete a multi-step scenario project', completed: false },
        { id: 's3-t3', title: 'Ask the AI Career Agent to review your approach', completed: false },
      ],
    },
    {
      stageNumber: 4,
      level: 'Intermediate',
      title: 'Collaboration & Tooling',
      description: 'Learn how professionals collaborate, test, and ship work in real teams.',
      skillsToLearn: ['Team Workflows', 'Quality Assurance', 'Feedback & Critique'],
      milestones: ['Complete a peer-style review or Career Try-Out Lab challenge'],
      suggestedProjects: ['Team-Ready Deliverable'],
      tasks: [
        { id: 's4-t1', title: 'Try the matching challenge in Career Try-Out Lab', completed: false },
        { id: 's4-t2', title: 'Practice writing clear documentation for your project', completed: false },
        { id: 's4-t3', title: 'Improve a previous project based on feedback', completed: false },
      ],
    },
    {
      stageNumber: 5,
      level: 'Advanced',
      title: 'Practical Capstone Project',
      description: `Design and execute an end-to-end ${careerTitle} project that solves a real problem.`,
      skillsToLearn: ['End-to-End Architecture', 'Performance & Polish', 'User/Stakeholder Focus'],
      milestones: ['Ship a complete capstone project'],
      suggestedProjects: [`End-to-End ${careerTitle} Capstone`],
      tasks: [
        { id: 's5-t1', title: 'Scope and plan your capstone project', completed: false },
        { id: 's5-t2', title: 'Build and test the core solution', completed: false },
        { id: 's5-t3', title: 'Polish edge cases and presentation', completed: false },
      ],
    },
    {
      stageNumber: 6,
      level: 'Advanced',
      title: 'Portfolio & Career Readiness',
      description: 'Package your best work into a clear portfolio and prepare for internships or entry roles.',
      skillsToLearn: ['Portfolio Storytelling', 'Interview Preparation', 'Networking'],
      milestones: ['Publish your portfolio', 'Complete mock interview practice'],
      suggestedProjects: ['Personal Career Portfolio'],
      tasks: [
        { id: 's6-t1', title: 'Write case studies for your top 2 projects', completed: false },
        { id: 's6-t2', title: 'Publish your portfolio online', completed: false },
        { id: 's6-t3', title: 'Practice explaining your projects with the AI Career Agent', completed: false },
      ],
    },
  ];
}

export async function evaluateLabSubmission(
  category: string,
  challengeTitle: string,
  challengePrompt: string,
  submissionText: string
): Promise<{ report: LabReport; isSampleMode: boolean }> {
  const ai = getClient();
  if (ai) {
    try {
      const prompt = `You are Career Compass AI evaluating a student's exploratory submission in the Career Try-Out Lab.
Note: This is an exploratory learning activity, NOT a scientifically validated aptitude test.

Category: ${category}
Challenge: ${challengeTitle}
Prompt: ${challengePrompt}
Student Submission:
"""
${submissionText}
"""

Return ONLY valid JSON (no markdown fences):
{
  "challengeCompleted": "${challengeTitle}",
  "studentApproach": "Concise summary of how the student approached the task",
  "strengthsDemonstrated": ["Strength 1", "Strength 2"],
  "areasToImprove": ["Area 1", "Area 2"],
  "suggestedNextSteps": ["Next step 1", "Next step 2"],
  "relatedResources": [
    { "title": "Resource Name", "url": "https://developer.mozilla.org" }
  ]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      const parsed = extractJson<LabReport>(response.text ?? '');
      if (parsed && parsed.studentApproach) {
        return { report: parsed, isSampleMode: false };
      }
    } catch (err) {
      console.warn('Gemini evaluateLabSubmission failed, using sample fallback:', err);
    }
  }

  const wordCount = submissionText.trim().split(/\s+/).length;
  return {
    isSampleMode: true,
    report: {
      challengeCompleted: challengeTitle,
      studentApproach: `You submitted a ${wordCount}-word response addressing the ${category} scenario, outlining your reasoning and proposed solution.`,
      strengthsDemonstrated: [
        'Willingness to engage with a realistic, hands-on scenario',
        wordCount > 25
          ? 'Provided structured detail to explain your thinking'
          : 'Concise and direct communication of your core idea',
      ],
      areasToImprove: [
        'Consider edge cases, constraints, or trade-offs in your solution',
        'Support your recommendations with specific examples or metrics where possible',
      ],
      suggestedNextSteps: [
        `Explore the ${category} learning resources in Learn & Upskill`,
        'Discuss your solution with the AI Career Agent to dive deeper into this role',
      ],
      relatedResources: [
        { title: 'MDN Web Docs', url: 'https://developer.mozilla.org/' },
        { title: 'freeCodeCamp', url: 'https://www.freecodecamp.org/' },
      ],
    },
  };
}

export async function chatWithCareerAgent(
  studentContext: {
    name: string;
    education_level: string;
    interests: string;
    goals: string;
    selected_career: string | null;
    completedTasks: string[];
    pendingTasks: string[];
    labCategoriesCompleted: string[];
  },
  history: { role: 'user' | 'assistant'; content: string }[],
  userMessage: string
): Promise<{ reply: string; isSampleMode: boolean }> {
  const ai = getClient();
  if (ai) {
    try {
      const systemContext = `You are the Career Compass AI Career Agent—a supportive, practical, personalised career companion for students.
Always ground your advice in the student's actual profile and progress below:
- Name: ${studentContext.name}
- Education Level: ${studentContext.education_level}
- Interests: ${studentContext.interests}
- Goals: ${studentContext.goals}
- Selected Career: ${studentContext.selected_career || 'Not selected yet'}
- Completed Roadmap Tasks (${studentContext.completedTasks.length}): ${studentContext.completedTasks.slice(0, 8).join(', ') || 'None yet'}
- Next Pending Roadmap Tasks: ${studentContext.pendingTasks.slice(0, 5).join(', ') || 'None'}
- Career Try-Out Lab Challenges Completed: ${studentContext.labCategoriesCompleted.join(', ') || 'None yet'}

Keep responses concise, encouraging, and actionable. Suggest specific next steps, weekly goals, or relevant Career Try-Out Lab challenges when helpful.`;

      const conversationText = history
        .slice(-8)
        .map((m) => `${m.role === 'user' ? 'Student' : 'AI Agent'}: ${m.content}`)
        .join('\n');

      const prompt = `${systemContext}\n\nRecent conversation:\n${conversationText}\nStudent: ${userMessage}\nAI Agent:`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      if (response.text && response.text.trim().length > 0) {
        return { reply: response.text.trim(), isSampleMode: false };
      }
    } catch (err) {
      console.warn('Gemini chatWithCareerAgent failed, using sample fallback:', err);
    }
  }

  const career = studentContext.selected_career || 'your chosen career';
  const nextTask = studentContext.pendingTasks[0];
  const completedCount = studentContext.completedTasks.length;

  let reply = `Hi ${studentContext.name}! `;
  if (!studentContext.selected_career) {
    reply += `I see you haven't selected a target career yet. I recommend completing the **Discover Careers** assessment or trying a quick challenge in the **Career Try-Out Lab** to see what excites you most!`;
  } else if (nextTask) {
    reply += `You've completed **${completedCount}** roadmap task(s) toward **${career}**. Your next recommended step is: **"${nextTask}"**. Set a weekly goal to finish that and check the **Learn & Upskill** page for matching guides.`;
  } else {
    reply += `You're making great progress in **${career}**! Keep building your portfolio projects and consider trying another role in the **Career Try-Out Lab** to broaden your perspective.`;
  }

  return { reply, isSampleMode: true };
}
