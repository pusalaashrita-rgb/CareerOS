import { Router } from 'express';
import type { DatabaseSync } from 'node:sqlite';

export function createStudentsRouter(db: DatabaseSync) {
  const router = Router();

  router.get('/', (_req, res) => {
    const students = db.prepare('SELECT * FROM students ORDER BY id DESC').all();
    res.json({ students });
  });

  router.get('/:id', (req, res) => {
    const student = db.prepare('SELECT * FROM students WHERE id = ?').get(Number(req.params.id));
    if (!student) {
      res.status(404).json({ error: 'Student not found' });
      return;
    }
    res.json({ student });
  });

  router.post('/', (req, res) => {
    const { name, email = '', education_level, interests, goals } = req.body;
    if (!name || !education_level || !interests || !goals) {
      res.status(400).json({ error: 'name, education_level, interests, and goals are required' });
      return;
    }
    const stmt = db.prepare(
      'INSERT INTO students (name, email, education_level, interests, goals) VALUES (?, ?, ?, ?, ?)'
    );
    const result = stmt.run(name, email, education_level, interests, goals);
    const student = db.prepare('SELECT * FROM students WHERE id = ?').get(Number(result.lastInsertRowid));
    res.status(201).json({ student });
  });

  router.put('/:id', (req, res) => {
    const id = Number(req.params.id);
    const existing = db.prepare('SELECT * FROM students WHERE id = ?').get(id) as Record<string, unknown> | undefined;
    if (!existing) {
      res.status(404).json({ error: 'Student not found' });
      return;
    }
    const {
      name = existing.name,
      email = existing.email,
      education_level = existing.education_level,
      interests = existing.interests,
      goals = existing.goals,
      selected_career = existing.selected_career,
    } = req.body;

    db.prepare(
      'UPDATE students SET name = ?, email = ?, education_level = ?, interests = ?, goals = ?, selected_career = ? WHERE id = ?'
    ).run(
      String(name),
      String(email ?? ''),
      String(education_level),
      String(interests),
      String(goals),
      selected_career ? String(selected_career) : null,
      id
    );

    const updated = db.prepare('SELECT * FROM students WHERE id = ?').get(id);
    res.json({ student: updated });
  });

  return router;
}
