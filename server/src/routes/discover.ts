import { Router } from 'express';
import type { DatabaseSync } from 'node:sqlite';
import { generateCareerRecommendations, type AssessmentAnswers } from '../services/gemini.js';

export function createDiscoverRouter(db: DatabaseSync) {
  const router = Router();

  router.get('/:studentId', (req, res) => {
    const row = db
      .prepare('SELECT * FROM assessments WHERE student_id = ? ORDER BY id DESC LIMIT 1')
      .get(Number(req.params.studentId)) as Record<string, unknown> | undefined;

    if (!row) {
      res.json({ assessment: null });
      return;
    }

    res.json({
      assessment: {
        id: row.id,
        student_id: row.student_id,
        answers: JSON.parse(String(row.answers_json)),
        recommendations: JSON.parse(String(row.recommendations_json)),
        isSampleMode: Boolean(row.is_sample_mode),
        created_at: row.created_at,
      },
    });
  });

  router.post('/:studentId', async (req, res) => {
    const studentId = Number(req.params.studentId);
    const student = db.prepare('SELECT * FROM students WHERE id = ?').get(studentId) as
      | { id: number; name: string; education_level: string; interests: string; goals: string }
      | undefined;

    if (!student) {
      res.status(404).json({ error: 'Student not found' });
      return;
    }

    const answers = req.body as AssessmentAnswers;
    if (!answers || !answers.interests || !answers.strengths) {
      res.status(400).json({ error: 'Assessment answers (interests, strengths, etc.) are required' });
      return;
    }

    const { recommendations, isSampleMode } = await generateCareerRecommendations(student, answers);

    const result = db
      .prepare(
        'INSERT INTO assessments (student_id, answers_json, recommendations_json, is_sample_mode) VALUES (?, ?, ?, ?)'
      )
      .run(studentId, JSON.stringify(answers), JSON.stringify(recommendations), isSampleMode ? 1 : 0);

    res.status(201).json({
      assessment: {
        id: Number(result.lastInsertRowid),
        student_id: studentId,
        answers,
        recommendations,
        isSampleMode,
      },
    });
  });

  return router;
}
