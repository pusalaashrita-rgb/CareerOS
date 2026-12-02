import { Router } from 'express';
import type { DatabaseSync } from 'node:sqlite';
import { generateCareerRoadmap, type RoadmapStage } from '../services/gemini.js';

export function createRoadmapRouter(db: DatabaseSync) {
  const router = Router();

  router.get('/:studentId', (req, res) => {
    const row = db
      .prepare('SELECT * FROM roadmaps WHERE student_id = ? ORDER BY id DESC LIMIT 1')
      .get(Number(req.params.studentId)) as Record<string, unknown> | undefined;

    if (!row) {
      res.json({ roadmap: null });
      return;
    }

    res.json({
      roadmap: {
        id: row.id,
        student_id: row.student_id,
        career_title: row.career_title,
        stages: JSON.parse(String(row.stages_json)),
        isSampleMode: Boolean(row.is_sample_mode),
        updated_at: row.updated_at,
      },
    });
  });

  router.post('/:studentId/generate', async (req, res) => {
    const studentId = Number(req.params.studentId);
    const { careerTitle } = req.body as { careerTitle?: string };

    const student = db.prepare('SELECT * FROM students WHERE id = ?').get(studentId) as
      | { id: number; name: string; education_level: string; interests: string; goals: string; selected_career: string | null }
      | undefined;

    if (!student) {
      res.status(404).json({ error: 'Student not found' });
      return;
    }

    const targetCareer = careerTitle || student.selected_career;
    if (!targetCareer) {
      res.status(400).json({ error: 'careerTitle is required' });
      return;
    }

    db.prepare('UPDATE students SET selected_career = ? WHERE id = ?').run(targetCareer, studentId);

    const { stages, isSampleMode } = await generateCareerRoadmap(targetCareer, student);

    db.prepare('DELETE FROM roadmaps WHERE student_id = ?').run(studentId);
    const result = db
      .prepare(
        'INSERT INTO roadmaps (student_id, career_title, stages_json, is_sample_mode) VALUES (?, ?, ?, ?)'
      )
      .run(studentId, targetCareer, JSON.stringify(stages), isSampleMode ? 1 : 0);

    res.status(201).json({
      roadmap: {
        id: Number(result.lastInsertRowid),
        student_id: studentId,
        career_title: targetCareer,
        stages,
        isSampleMode,
      },
    });
  });

  router.patch('/:studentId/tasks/:taskId', (req, res) => {
    const studentId = Number(req.params.studentId);
    const { taskId } = req.params;
    const { completed } = req.body as { completed: boolean };

    const row = db
      .prepare('SELECT * FROM roadmaps WHERE student_id = ? ORDER BY id DESC LIMIT 1')
      .get(studentId) as Record<string, unknown> | undefined;

    if (!row) {
      res.status(404).json({ error: 'Roadmap not found' });
      return;
    }

    const stages = JSON.parse(String(row.stages_json)) as RoadmapStage[];
    let found = false;
    for (const stage of stages) {
      for (const task of stage.tasks) {
        if (task.id === taskId) {
          task.completed = Boolean(completed);
          found = true;
        }
      }
    }

    if (!found) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    db.prepare("UPDATE roadmaps SET stages_json = ?, updated_at = datetime('now') WHERE id = ?").run(
      JSON.stringify(stages),
      Number(row.id)
    );

    res.json({
      roadmap: {
        id: row.id,
        student_id: studentId,
        career_title: row.career_title,
        stages,
        isSampleMode: Boolean(row.is_sample_mode),
      },
    });
  });

  return router;
}
