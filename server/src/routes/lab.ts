import { Router } from 'express';
import type { DatabaseSync } from 'node:sqlite';
import { evaluateLabSubmission } from '../services/gemini.js';

export interface LabChallenge {
  id: string;
  category: string;
  title: string;
  professionIntro: string;
  challengeInvolves: string;
  prompt: string;
  placeholder: string;
}

export const LAB_CHALLENGES: LabChallenge[] = [
  {
    id: 'software-dev',
    category: 'Software Developer',
    title: 'Debug & Design a Student Grade Filter',
    professionIntro:
      'Software Developers break down real-world problems into logical steps, write clean code, and handle edge cases.',
    challengeInvolves: 'Logical thinking, handling edge cases, and explaining a simple algorithm.',
    prompt:
      'Imagine you are building a feature that takes a list of student scores (e.g. [85, -5, 92, 105, 74]) and returns only valid passing scores (between 50 and 100 inclusive), sorted highest to lowest. Describe your step-by-step logic (or write pseudocode/JavaScript) and mention at least 2 edge cases you would handle.',
    placeholder: 'Write your step-by-step logic, pseudocode, or code here...',
  },
  {
    id: 'ui-ux',
    category: 'UI/UX Designer',
    title: 'Redesign a Cluttered Course Sign-Up Screen',
    professionIntro:
      'UI/UX Designers craft intuitive, accessible interfaces that help users accomplish goals without confusion.',
    challengeInvolves: 'Visual hierarchy, user empathy, and simplifying a cluttered flow.',
    prompt:
      'A student portal sign-up page currently has 14 form fields on one screen, tiny grey text on a light-grey background, and two identical buttons labelled "Submit" and "Continue". What 3–4 specific UI/UX improvements would you make and why?',
    placeholder: 'Describe your UI/UX improvements and reasoning...',
  },
  {
    id: 'data-analyst',
    category: 'Data Analyst',
    title: 'Spot Trends in Campus Study App Usage',
    professionIntro:
      'Data Analysts explore datasets, spot patterns, and turn numbers into clear recommendations.',
    challengeInvolves: 'Interpreting metrics, questioning assumptions, and suggesting next actions.',
    prompt:
      'A study app had 1,000 sign-ups in Week 1, 800 active users in Week 2, and 250 active users in Week 3. Average session length is 4 minutes. What questions would you ask about this data, what might be happening, and what 2 metrics would you track next?',
    placeholder: 'Share your analysis, hypotheses, and metrics...',
  },
  {
    id: 'digital-marketer',
    category: 'Digital Marketer',
    title: 'Launch a Campaign for a Student Coding Club',
    professionIntro:
      'Digital Marketers understand audiences, craft compelling messages, and measure campaign results.',
    challengeInvolves: 'Audience targeting, messaging, channel selection, and measuring success.',
    prompt:
      'You have 2 weeks to attract 50 first-year college students to a beginner-friendly coding club workshop. Outline your target message, 2 channels you would use, and how you would measure if the campaign worked.',
    placeholder: 'Outline your mini marketing campaign here...',
  },
  {
    id: 'business-analyst',
    category: 'Business Analyst',
    title: 'Solve a Campus Cafeteria Queue Bottleneck',
    professionIntro:
      'Business Analysts diagnose operational problems, gather stakeholder needs, and propose practical solutions.',
    challengeInvolves: 'Root-cause thinking, stakeholder impact, and structured recommendations.',
    prompt:
      'Students complain that the campus cafeteria takes 25 minutes during the 12:30 PM rush, causing many to leave without buying lunch. Propose 3 practical solutions, explain the trade-offs of each, and say which one you would test first.',
    placeholder: 'Write your business analysis and recommendations...',
  },
];

export function createLabRouter(db: DatabaseSync) {
  const router = Router();

  router.get('/challenges', (_req, res) => {
    res.json({ challenges: LAB_CHALLENGES });
  });

  router.get('/:studentId/submissions', (req, res) => {
    const rows = db
      .prepare('SELECT * FROM lab_submissions WHERE student_id = ? ORDER BY id DESC')
      .all(Number(req.params.studentId)) as Record<string, unknown>[];

    const submissions = rows.map((r) => ({
      id: r.id,
      student_id: r.student_id,
      category: r.category,
      challenge_title: r.challenge_title,
      submission_text: r.submission_text,
      report: JSON.parse(String(r.report_json)),
      isSampleMode: Boolean(r.is_sample_mode),
      created_at: r.created_at,
    }));

    res.json({ submissions });
  });

  router.post('/:studentId/submit', async (req, res) => {
    const studentId = Number(req.params.studentId);
    const { challengeId, submissionText } = req.body as { challengeId?: string; submissionText?: string };

    const student = db.prepare('SELECT id FROM students WHERE id = ?').get(studentId);
    if (!student) {
      res.status(404).json({ error: 'Student not found' });
      return;
    }

    const challenge = LAB_CHALLENGES.find((c) => c.id === challengeId);
    if (!challenge) {
      res.status(400).json({ error: 'Invalid challengeId' });
      return;
    }

    if (!submissionText || submissionText.trim().length < 10) {
      res.status(400).json({ error: 'Please write at least 10 characters for your submission.' });
      return;
    }

    const { report, isSampleMode } = await evaluateLabSubmission(
      challenge.category,
      challenge.title,
      challenge.prompt,
      submissionText.trim()
    );

    const result = db
      .prepare(
        'INSERT INTO lab_submissions (student_id, category, challenge_title, submission_text, report_json, is_sample_mode) VALUES (?, ?, ?, ?, ?, ?)'
      )
      .run(
        studentId,
        challenge.category,
        challenge.title,
        submissionText.trim(),
        JSON.stringify(report),
        isSampleMode ? 1 : 0
      );

    res.status(201).json({
      submission: {
        id: Number(result.lastInsertRowid),
        student_id: studentId,
        category: challenge.category,
        challenge_title: challenge.title,
        submission_text: submissionText.trim(),
        report,
        isSampleMode,
      },
    });
  });

  return router;
}
