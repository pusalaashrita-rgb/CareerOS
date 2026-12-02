import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import { createDatabase } from './db.js';
import { createApp } from './index.js';

describe('Career Compass API', () => {
  const db = createDatabase(':memory:');
  const app = createApp(db);
  let studentId: number;

  beforeAll(async () => {
    const res = await request(app).post('/api/students').send({
      name: 'Test Student',
      email: 'test@example.com',
      education_level: 'College / University Student',
      interests: 'UI design and coding',
      goals: 'Become a frontend developer',
    });
    expect(res.status).toBe(201);
    studentId = res.body.student.id;
  });

  it('returns health status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('generates 3 personalised career recommendations from assessment', async () => {
    const res = await request(app).post(`/api/discover/${studentId}`).send({
      interests: 'UI design, drawing, web pages',
      favouriteSubjects: 'Art, Computer Science',
      strengths: 'Visual creativity and empathy',
      technicalSkills: 'HTML, Figma',
      nonTechnicalSkills: 'Communication',
      workingStyle: 'Collaborative team environment',
      careerGoals: 'Design user-friendly apps',
    });
    expect(res.status).toBe(201);
    expect(res.body.assessment.recommendations).toHaveLength(3);
  });

  it('generates a roadmap and toggles task completion', async () => {
    const genRes = await request(app)
      .post(`/api/roadmap/${studentId}/generate`)
      .send({ careerTitle: 'UI/UX Designer' });
    expect(genRes.status).toBe(201);
    expect(genRes.body.roadmap.stages.length).toBeGreaterThanOrEqual(3);

    const firstTask = genRes.body.roadmap.stages[0].tasks[0];
    const toggleRes = await request(app)
      .patch(`/api/roadmap/${studentId}/tasks/${firstTask.id}`)
      .send({ completed: true });
    expect(toggleRes.status).toBe(200);
    expect(toggleRes.body.roadmap.stages[0].tasks[0].completed).toBe(true);
  });

  it('evaluates a Career Try-Out Lab submission and returns an Exploration Report', async () => {
    const res = await request(app).post(`/api/lab/${studentId}/submit`).send({
      challengeId: 'ui-ux',
      submissionText:
        'I would group the 14 fields into 3 short steps, increase text contrast to WCAG AA, and use one primary CTA button.',
    });
    expect(res.status).toBe(201);
    expect(res.body.submission.report.strengthsDemonstrated.length).toBeGreaterThan(0);
  });

  it('responds contextually from the AI Career Agent', async () => {
    const res = await request(app).post(`/api/agent/${studentId}/chat`).send({
      message: 'What should I learn next?',
    });
    expect(res.status).toBe(201);
    expect(res.body.reply.content).toContain('UI/UX Designer');
  });
});
