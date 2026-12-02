import { Router } from 'express';
import type { DatabaseSync } from 'node:sqlite';
import { chatWithCareerAgent, type RoadmapStage } from '../services/gemini.js';

export function createAgentRouter(db: DatabaseSync) {
  const router = Router();

  router.get('/:studentId/messages', (req, res) => {
    const messages = db
      .prepare('SELECT * FROM chat_messages WHERE student_id = ? ORDER BY id ASC')
      .all(Number(req.params.studentId));
    res.json({ messages });
  });

  router.post('/:studentId/chat', async (req, res) => {
    const studentId = Number(req.params.studentId);
    const { message } = req.body as { message?: string };

    if (!message || !message.trim()) {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    const student = db.prepare('SELECT * FROM students WHERE id = ?').get(studentId) as
      | {
          id: number;
          name: string;
          education_level: string;
          interests: string;
          goals: string;
          selected_career: string | null;
        }
      | undefined;

    if (!student) {
      res.status(404).json({ error: 'Student not found' });
      return;
    }

    const roadmapRow = db
      .prepare('SELECT stages_json FROM roadmaps WHERE student_id = ? ORDER BY id DESC LIMIT 1')
      .get(studentId) as { stages_json: string } | undefined;

    const completedTasks: string[] = [];
    const pendingTasks: string[] = [];
    if (roadmapRow) {
      const stages = JSON.parse(roadmapRow.stages_json) as RoadmapStage[];
      for (const stage of stages) {
        for (const task of stage.tasks) {
          if (task.completed) completedTasks.push(task.title);
          else pendingTasks.push(task.title);
        }
      }
    }

    const labRows = db
      .prepare('SELECT DISTINCT category FROM lab_submissions WHERE student_id = ?')
      .all(studentId) as { category: string }[];
    const labCategoriesCompleted = labRows.map((r) => r.category);

    const historyRows = db
      .prepare('SELECT role, content FROM chat_messages WHERE student_id = ? ORDER BY id ASC')
      .all(studentId) as { role: 'user' | 'assistant'; content: string }[];

    db.prepare('INSERT INTO chat_messages (student_id, role, content, is_sample_mode) VALUES (?, ?, ?, 0)').run(
      studentId,
      'user',
      message.trim()
    );

    const { reply, isSampleMode } = await chatWithCareerAgent(
      {
        ...student,
        completedTasks,
        pendingTasks,
        labCategoriesCompleted,
      },
      historyRows,
      message.trim()
    );

    const result = db
      .prepare('INSERT INTO chat_messages (student_id, role, content, is_sample_mode) VALUES (?, ?, ?, ?)')
      .run(studentId, 'assistant', reply, isSampleMode ? 1 : 0);

    res.status(201).json({
      reply: {
        id: Number(result.lastInsertRowid),
        student_id: studentId,
        role: 'assistant',
        content: reply,
        isSampleMode,
      },
    });
  });

  return router;
}
