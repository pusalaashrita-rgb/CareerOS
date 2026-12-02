export interface Student {
  id: number;
  name: string;
  email: string;
  education_level: string;
  interests: string;
  goals: string;
  selected_career: string | null;
  created_at?: string;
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

export interface LabChallenge {
  id: string;
  category: string;
  title: string;
  professionIntro: string;
  challengeInvolves: string;
  prompt: string;
  placeholder: string;
}

export interface LabReport {
  challengeCompleted: string;
  studentApproach: string;
  strengthsDemonstrated: string[];
  areasToImprove: string[];
  suggestedNextSteps: string[];
  relatedResources: { title: string; url: string }[];
}

export interface LearningResource {
  title: string;
  provider: string;
  type: 'Documentation' | 'Course' | 'Interactive' | 'Guide';
  stageLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  url: string;
  description: string;
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }
  return data as T;
}

export const api = {
  health: () => request<{ status: string; geminiConfigured: boolean }>('/api/health'),
  getStudent: (id: number) => request<{ student: Student }>(`/api/students/${id}`),
  createStudent: (body: Omit<Student, 'id' | 'selected_career'>) =>
    request<{ student: Student }>('/api/students', { method: 'POST', body: JSON.stringify(body) }),
  updateStudent: (id: number, body: Partial<Student>) =>
    request<{ student: Student }>(`/api/students/${id}`, { method: 'PUT', body: JSON.stringify(body) }),

  getAssessment: (studentId: number) =>
    request<{
      assessment: {
        id: number;
        recommendations: CareerRecommendation[];
        isSampleMode: boolean;
      } | null;
    }>(`/api/discover/${studentId}`),
  submitAssessment: (studentId: number, answers: Record<string, string>) =>
    request<{
      assessment: {
        id: number;
        recommendations: CareerRecommendation[];
        isSampleMode: boolean;
      };
    }>(`/api/discover/${studentId}`, { method: 'POST', body: JSON.stringify(answers) }),

  getRoadmap: (studentId: number) =>
    request<{
      roadmap: {
        id: number;
        career_title: string;
        stages: RoadmapStage[];
        isSampleMode: boolean;
      } | null;
    }>(`/api/roadmap/${studentId}`),
  generateRoadmap: (studentId: number, careerTitle: string) =>
    request<{
      roadmap: {
        id: number;
        career_title: string;
        stages: RoadmapStage[];
        isSampleMode: boolean;
      };
    }>(`/api/roadmap/${studentId}/generate`, {
      method: 'POST',
      body: JSON.stringify({ careerTitle }),
    }),
  toggleTask: (studentId: number, taskId: string, completed: boolean) =>
    request<{
      roadmap: {
        id: number;
        career_title: string;
        stages: RoadmapStage[];
        isSampleMode: boolean;
      };
    }>(`/api/roadmap/${studentId}/tasks/${taskId}`, {
      method: 'PATCH',
      body: JSON.stringify({ completed }),
    }),

  getResources: (career: string) =>
    request<{ resources: LearningResource[] }>(`/api/resources?career=${encodeURIComponent(career)}`),

  getChallenges: () => request<{ challenges: LabChallenge[] }>('/api/lab/challenges'),
  getSubmissions: (studentId: number) =>
    request<{
      submissions: {
        id: number;
        category: string;
        challenge_title: string;
        submission_text: string;
        report: LabReport;
        isSampleMode: boolean;
        created_at: string;
      }[];
    }>(`/api/lab/${studentId}/submissions`),
  submitChallenge: (studentId: number, challengeId: string, submissionText: string) =>
    request<{
      submission: {
        id: number;
        category: string;
        challenge_title: string;
        report: LabReport;
        isSampleMode: boolean;
      };
    }>(`/api/lab/${studentId}/submit`, {
      method: 'POST',
      body: JSON.stringify({ challengeId, submissionText }),
    }),

  getMessages: (studentId: number) =>
    request<{
      messages: { id: number; role: 'user' | 'assistant'; content: string; is_sample_mode: number }[];
    }>(`/api/agent/${studentId}/messages`),
  sendMessage: (studentId: number, message: string) =>
    request<{
      reply: { id: number; role: 'assistant'; content: string; isSampleMode: boolean };
    }>(`/api/agent/${studentId}/chat`, { method: 'POST', body: JSON.stringify({ message }) }),
};
