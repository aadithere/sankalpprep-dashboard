// All Test Centre subjects. Every question comes from a real CBSE Class 10
// sample question paper (2026-27) and its marking scheme.

import {
  gradeSubjectiveAnswer,
  objectiveQuestions as aiObjectiveQuestions,
  objectiveTestMeta,
  subjectiveQuestions as aiSubjectiveQuestions,
  subjectiveSections as aiSubjectiveSections,
  subjectiveTestMeta
} from './testPapers';
import maths from './papers/maths';
import science from './papers/science';
import sst from './papers/sst';
import english from './papers/english';

const ai417 = {
  id: 'ai417',
  name: 'AI',
  short: 'AI 417',
  code: '417',
  label: 'Artificial Intelligence (417)',
  accent: 'primary',
  papers: ['CBSE SQP 2026-27', 'CBSE SQP 2025-26'],
  objectiveMinutes: objectiveTestMeta.minutes,
  subjectiveMinutes: subjectiveTestMeta.minutes,
  objectiveQuestions: aiObjectiveQuestions,
  subjectiveSections: aiSubjectiveSections,
  subjectiveQuestions: aiSubjectiveQuestions
};

export const testSubjects = [maths, science, english, sst, ai417];

export const sectionTones = ['primary', 'tertiary', 'warning', 'success'];

export function getSubject(id) {
  return testSubjects.find(s => s.id === id) || testSubjects[0];
}

export function gradeObjectivePaper(questions, answers) {
  let correct = 0;
  questions.forEach((q, i) => {
    if (answers[i] === q.answer) correct += 1;
  });
  const total = questions.length;
  return { correct, total, score: correct, max: total, percent: Math.round((correct / total) * 100) };
}

export function gradeSubjectivePaper(sections, questions, answers) {
  const results = questions.map(q => ({
    id: q.id,
    number: q.number,
    section: q.section,
    marks: q.marks,
    ...gradeSubjectiveAnswer(q, answers[q.id] || '')
  }));
  const score = results.reduce((sum, r) => sum + r.marks, 0);
  const max = questions.reduce((sum, q) => sum + q.marks, 0);
  const bySection = sections.map(sec => {
    const rows = results.filter(r => r.section === sec.id);
    return {
      ...sec,
      scored: rows.reduce((sum, r) => sum + r.marks, 0),
      attempted: rows.filter(r => !r.empty).length
    };
  });
  return { results, score, max, percent: Math.round((score / max) * 100), bySection };
}
