// Local question bank for CBSE Class 10 AI 417 repeat topics. Used when no AI key
// is set. With a key, Sankalp AI writes fresh questions from the repeat topics.
import { aiChat, hasKey, parseJsonLoose } from './ai';

export const quizTopics = [
  { id: 'mixed', label: 'Mixed repeat quiz', sub: 'All repeat topics' },
  { id: 'AI Project Cycle', label: 'AI Project Cycle', sub: 'Scoping, data, modelling, evaluation, deployment' },
  { id: 'Evaluation', label: 'Evaluation', sub: 'Accuracy, precision, recall, F1' },
  { id: 'Natural Language Processing', label: 'Natural Language Processing', sub: 'Chatbots, sentiment, speech' },
  { id: 'Data Science', label: 'Data Science', sub: 'Data types, cleaning, charts' },
  { id: 'Computer Vision', label: 'Computer Vision', sub: 'Images, pixels, classification' },
  { id: 'Employability Skills', label: 'Employability Skills', sub: 'Communication, ICT, green skills' }
];

export const questionBank = [
  {
    topic: 'AI Project Cycle',
    q: 'In the AI Project Cycle, which stage comes right after Data Exploration?',
    options: ['Deployment', 'Modelling', 'Problem Scoping', 'Data Acquisition'],
    answer: 1,
    explain: 'The cycle runs: Problem Scoping → Data Acquisition → Data Exploration → Modelling → Evaluation → Deployment.'
  },
  {
    topic: 'AI Project Cycle',
    q: 'A team writes the goal of their AI project as "reduce food waste in the school canteen". Which stage is this?',
    options: ['Problem Scoping', 'Modelling', 'Deployment', 'Evaluation'],
    answer: 0,
    explain: 'Setting the goal and understanding who is affected is part of Problem Scoping.'
  },
  {
    topic: 'AI Project Cycle',
    q: 'What is the main purpose of the Evaluation stage?',
    options: ['To collect raw data', 'To train the model', 'To check how well the model meets the goal', 'To release the app to users'],
    answer: 2,
    explain: 'Evaluation checks the model against the goal and picks the right metric before deployment.'
  },
  {
    topic: 'Evaluation',
    q: 'A model predicts 95 out of 100 emails correctly. What is its accuracy?',
    options: ['0.05', '0.90', '0.95', '9.5'],
    answer: 2,
    explain: 'Accuracy = correct predictions ÷ total predictions = 95 ÷ 100 = 0.95 (95%).'
  },
  {
    topic: 'Evaluation',
    q: 'Which metric matters most when the cost of missing a positive case is very high (for example, disease detection)?',
    options: ['Recall', 'Accuracy only', 'Learning rate', 'Training time'],
    answer: 0,
    explain: 'Recall measures how many real positive cases were found. Missing positives is costly, so recall matters most.'
  },
  {
    topic: 'Evaluation',
    q: 'Precision tells you:',
    options: ['How many positive predictions were actually correct', 'How many real positives were found', 'How fast the model trains', 'How much data was used'],
    answer: 0,
    explain: 'Precision = true positives ÷ (true positives + false positives). It checks the quality of positive predictions.'
  },
  {
    topic: 'Natural Language Processing',
    q: 'Which of these is a classic NLP task?',
    options: ['Face detection in a photo', 'Sentiment analysis of a review', 'Resizing an image', 'Adding two matrices'],
    answer: 1,
    explain: 'NLP works with human language, such as sentiment analysis, chatbots and translation.'
  },
  {
    topic: 'Natural Language Processing',
    q: 'A chatbot answering customer questions is an example of:',
    options: ['Computer Vision', 'Natural Language Processing', 'Data visualisation', 'Cloud storage'],
    answer: 1,
    explain: 'Chatbots read and generate human language, so they use NLP.'
  },
  {
    topic: 'Data Science',
    q: 'Which chart is best to show how a school bus fee changed from 2019 to 2026?',
    options: ['Pie chart', 'Line chart', 'Scatter plot of names', 'Word cloud'],
    answer: 1,
    explain: 'A line chart shows change over time clearly.'
  },
  {
    topic: 'Data Science',
    q: 'Which step should come before data visualisation?',
    options: ['Data cleaning', 'Deployment', 'Buying a GPU', 'Choosing a logo'],
    answer: 0,
    explain: 'Data is cleaned first: fix missing values, remove duplicates and correct types, then visualise.'
  },
  {
    topic: 'Computer Vision',
    q: 'In computer vision, a digital image is stored as:',
    options: ['A list of sentences', 'A grid of pixels', 'A sound wave', 'A spreadsheet of names'],
    answer: 1,
    explain: 'A computer sees an image as rows and columns of pixel values.'
  },
  {
    topic: 'Computer Vision',
    q: 'Which of these is a computer vision application?',
    options: ['Spam filter in email', 'Automatic number plate reading', 'Voice assistant setting an alarm', 'Calculating simple interest'],
    answer: 1,
    explain: 'Reading a number plate from a photo needs the machine to understand images, which is computer vision.'
  },
  {
    topic: 'Employability Skills',
    q: 'Which skill helps you stay calm and manage your time before a board exam?',
    options: ['Self-management', 'Green skills', 'Entrepreneurial skills', 'ICT skills'],
    answer: 0,
    explain: 'Self-management covers handling stress, time, and emotions.'
  },
  {
    topic: 'Employability Skills',
    q: 'Recycling and saving electricity at home is part of which skill?',
    options: ['ICT skills', 'Green skills', 'Communication skills', 'Entrepreneurial skills'],
    answer: 1,
    explain: 'Green skills are about protecting the environment and using resources wisely.'
  },
  {
    topic: 'Employability Skills',
    q: 'Listening carefully, asking questions and replying clearly are part of:',
    options: ['Communication skills', 'Data cleaning', 'Modelling', 'Image recognition'],
    answer: 0,
    explain: 'Active listening and clear speaking are communication skills.'
  },
  {
    topic: 'Introduction to AI',
    q: 'Which of these is an example of AI in daily life?',
    options: ['A paper dictionary', 'A voice assistant that understands your speech', 'A wall clock', 'A pencil box'],
    answer: 1,
    explain: 'A voice assistant uses speech recognition and NLP, which are AI.'
  }
];

export function pickLocalQuiz(topic, count = 6) {
  const pool = topic === 'mixed' ? questionBank : questionBank.filter(q => q.topic === topic);
  const source = pool.length ? pool : questionBank;
  const shuffled = [...source]
    .map(q => ({ q, r: Math.random() }))
    .sort((a, b) => a.r - b.r)
    .map(x => x.q);
  const picked = [];
  while (picked.length < count) picked.push(...shuffled);
  return picked.slice(0, count).map((x, i) => ({ id: `local-${i}`, ...x }));
}

function cleanQuestions(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item, i) => {
      if (!item || typeof item.q !== 'string' || !Array.isArray(item.options) || item.options.length !== 4) return null;
      let ans = item.answer;
      if (typeof ans === 'string') ans = 'ABCD'.indexOf(ans.trim().toUpperCase());
      ans = Number(ans);
      if (!Number.isInteger(ans) || ans < 0 || ans > 3) return null;
      return {
        id: `ai-${i}`,
        topic: String(item.topic || 'AI 417'),
        q: item.q.trim(),
        options: item.options.map(o => String(o)),
        answer: ans,
        explain: String(item.explain || ''),
        source: 'ai'
      };
    })
    .filter(Boolean);
}

export async function buildQuiz(cfg, topic, count = 6) {
  if (hasKey(cfg)) {
    try {
      const text = await aiChat(cfg, {
        system:
          'You are Sankalp AI, a CBSE Class 10 Artificial Intelligence (417) teacher. Reply with JSON only. No markdown.',
        json: true,
        maxTokens: 1400,
        prompt: `Write ${count} multiple choice questions for CBSE Class 10 AI 417. Topic: ${topic === 'mixed' ? 'repeat topics (AI Project Cycle, Evaluation, NLP, Computer Vision, Data Science, Employability Skills, Intro to AI)' : topic}. Repeat topics are preferred. Return JSON: {"questions":[{"topic":string,"q":string,"options":[4 strings],"answer":0-3 index,"explain":string}]}. Questions must be exam-style, one correct answer, simple English, no negative marking.`
      });
      const parsed = parseJsonLoose(text);
      const list = cleanQuestions(parsed?.questions);
      if (list.length >= 3) return { questions: list, source: 'ai' };
    } catch {
      /* fall back to the local bank */
    }
  }
  return { questions: pickLocalQuiz(topic, count), source: 'local' };
}
