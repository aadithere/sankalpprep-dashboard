export const student = {
  name: 'Rahul Sharma',
  firstName: 'Rahul',
  role: 'CBSE Class 10 Board Student',
  initials: 'RS',
  targetExam: 'CBSE Class 10 Boards 2027',
  targetCollege: 'Central Board of Secondary Education',
  language: 'English and Hindi Bilingual',
  scholarshipTier: 'Full Tuition Waiver for Economically Disadvantaged Scholars',
  cohort: '1,240 Enrolled Students Batch',
  mentor: 'Sankalp AI · Available 24×7',
  rollNo: 'SP-2027-04182',
  validTill: '31 March 2027'
};

export const today = {
  day: 'Saturday',
  date: '17 December'
};

export const study = {
  liveTests: [
    {
      title: 'CBSE Class 10 Maths Standard Mock Test 04',
      meta: '80 Marks · 38 Questions',
      time: 'Starts 6 PM',
      pattern: 'Mathematics',
      featured: true
    },
    {
      title: 'CBSE Class 10 Science Part Test 02',
      meta: '40 Marks · 20 Questions',
      time: 'Starts 6:30 PM',
      pattern: 'Science',
      featured: false
    }
  ],
  highYield: {
    title: 'CBSE Class 10 Science Previous Year Paper 2025',
    note: 'Verified Solutions Included',
    subjects: ['All Subjects', 'Mathematics', 'Science', 'Social Science', 'English']
  },
  dpp: [
    {
      id: 'dpp-1',
      title: 'Real Numbers DPP',
      subject: 'Mathematics',
      chapter: 'Real Numbers',
      minutes: 30,
      questions: 15,
      difficulty: 'Easy'
    },
    {
      id: 'dpp-2',
      title: 'Chemical Reactions and Equations',
      subject: 'Science',
      chapter: 'Chemical Reactions and Equations',
      minutes: 30,
      questions: 20,
      difficulty: 'Medium'
    },
    {
      id: 'dpp-3',
      title: 'Polynomials Practice Set',
      subject: 'Mathematics',
      chapter: 'Polynomials',
      minutes: 35,
      questions: 18,
      difficulty: 'Easy'
    },
    {
      id: 'dpp-4',
      title: 'Light – Reflection and Refraction',
      subject: 'Science',
      chapter: 'Light – Reflection and Refraction',
      minutes: 40,
      questions: 18,
      difficulty: 'Medium'
    },
    {
      id: 'dpp-5',
      title: 'Life Processes Quick Revision',
      subject: 'Science',
      chapter: 'Life Processes',
      minutes: 45,
      questions: 22,
      difficulty: 'Medium'
    },
    {
      id: 'dpp-6',
      title: 'Trigonometry Practice Drill',
      subject: 'Mathematics',
      chapter: 'Introduction to Trigonometry',
      minutes: 35,
      questions: 18,
      difficulty: 'Easy'
    }
  ],
  plan: [
    { time: '4:00 PM', title: 'Revise Light – Reflection and Refraction notes', note: '20 mins · Chapter 9', done: true },
    { time: '4:45 PM', title: 'Real Numbers DPP', note: '30 mins · 15 questions', done: false },
    { time: '5:45 PM', title: 'Chemical equations quick drill', note: '30 mins · Flashcards', done: false },
    { time: '6:00 PM', title: 'CBSE Class 10 Maths Mock Test 04', note: '3 hours · Live', done: false }
  ]
};

export const progress = {
  latestMock: {
    exam: 'CBSE Class 10 Boards 2027',
    title: 'CBSE Class 10 Full Mock Test 09',
    series: 'SankalpPrep Board Test Series',
    status: 'Completed Sunday, Dec 13',
    total: 274,
    max: 320,
    subjects: [
      { label: 'Mathematics', value: '74/80', pct: 93 },
      { label: 'Science', value: '71/80', pct: 89 },
      { label: 'English', value: '66/80', pct: 83 },
      { label: 'Social Science', value: '63/80', pct: 79 }
    ]
  },
  stats: [
    { id: 'score', label: 'Mock Score', value: 274, suffix: '/320', delta: '+6', tone: 'primary', icon: 'sparkles' },
    { id: 'rank', label: 'Cohort Rank', value: 112, prefix: '#', delta: '+18', tone: 'tertiary', icon: 'trophy' },
    { id: 'syllabus', label: 'Syllabus Done', value: 74, suffix: '%', delta: '+6%', tone: 'success', icon: 'flame' },
    { id: 'streak', label: 'Study Streak', value: 18, suffix: ' days', delta: '+3', tone: 'secondary', icon: 'flame' }
  ],
  scoreSeries: [
    { label: 'Mock 01', score: 236 },
    { label: 'Mock 02', score: 242 },
    { label: 'Mock 03', score: 239 },
    { label: 'Mock 04', score: 251 },
    { label: 'Mock 05', score: 258 },
    { label: 'Mock 06', score: 263 },
    { label: 'Mock 07', score: 267 },
    { label: 'Mock 08', score: 270 },
    { label: 'Mock 09', score: 274 }
  ],
  subjectMastery: [
    { label: 'Mathematics', pct: 93, tone: 'primary' },
    { label: 'Science', pct: 89, tone: 'tertiary' },
    { label: 'English', pct: 83, tone: 'success' },
    { label: 'Social Science', pct: 79, tone: 'secondary' }
  ],
  focusAreas: [
    { label: 'Trigonometric Identities', subject: 'Mathematics', accuracy: 54 },
    { label: 'Electricity Numericals', subject: 'Science', accuracy: 58 },
    { label: 'Federalism', subject: 'Social Science', accuracy: 61 }
  ]
};

export const explore = {
  subjects: ['All', 'Mathematics', 'Science', 'Social Science', 'English', 'Hindi', 'AI 417'],
  difficulties: ['Any difficulty', 'Easy', 'Medium', 'Hard'],
  chapters: [
    'Any chapter',
    'Real Numbers',
    'Polynomials',
    'Trigonometry',
    'Coordinate Geometry',
    'Chemical Reactions and Equations',
    'Metals and Non-metals',
    'Light – Reflection and Refraction',
    'Life Processes',
    'Electricity',
    'Nationalism in India',
    'Federalism',
    'Resources and Development'
  ],
  types: ['Any type', 'Multiple Choice', 'Assertion–Reason', 'Case Study', 'Numerical'],
  sorts: ['Most Relevant', 'Shortest first', 'Hardest first'],
  sets: [
    { id: 'set-1', title: 'Real Numbers: Board Question Bank', subtitle: 'CBSE Class 10 Maths Practice Set', questions: 25, difficulty: 'Easy', minutes: 25, subject: 'Mathematics', chapter: 'Real Numbers', type: 'Assertion–Reason', tone: 'blue' },
    { id: 'set-2', title: 'Chemical Reactions and Equations', subtitle: 'CBSE Class 10 Science NCERT Drill', questions: 30, difficulty: 'Medium', minutes: 20, subject: 'Science', chapter: 'Chemical Reactions and Equations', type: 'Multiple Choice', tone: 'mint' },
    { id: 'set-3', title: 'Life Processes: Nutrition and Respiration', subtitle: 'CBSE Class 10 Science High-Yield Concepts', questions: 40, difficulty: 'Easy', minutes: 30, subject: 'Science', chapter: 'Life Processes', type: 'Multiple Choice', tone: 'peach' },
    { id: 'set-4', title: 'Nationalism in India', subtitle: 'CBSE Class 10 History Question Bank', questions: 35, difficulty: 'Medium', minutes: 30, subject: 'Social Science', chapter: 'Nationalism in India', type: 'Case Study', tone: 'lilac' },
    { id: 'set-5', title: 'Light – Reflection and Refraction', subtitle: 'CBSE Class 10 Physics Numerical Drill', questions: 45, difficulty: 'Hard', minutes: 40, subject: 'Science', chapter: 'Light – Reflection and Refraction', type: 'Numerical', tone: 'blue' },
    { id: 'set-6', title: 'Metals and Non-metals', subtitle: 'CBSE Class 10 Chemistry Assertion–Reason Set', questions: 30, difficulty: 'Hard', minutes: 25, subject: 'Science', chapter: 'Metals and Non-metals', type: 'Assertion–Reason', tone: 'mint' },
    { id: 'set-7', title: 'Polynomials and Quadratic Equations', subtitle: 'Full Chapter CBSE Class 10 Practice', questions: 40, difficulty: 'Hard', minutes: 35, subject: 'Mathematics', chapter: 'Polynomials', type: 'Multiple Choice', tone: 'peach' },
    { id: 'set-8', title: 'Trigonometric Identities and Heights', subtitle: 'CBSE Class 10 Maths Board Practice Set', questions: 35, difficulty: 'Hard', minutes: 30, subject: 'Mathematics', chapter: 'Trigonometry', type: 'Case Study', tone: 'lilac' }
  ],
  tests: [
    { id: 'test-1', title: 'CBSE Class 10 Maths Standard Mock Test 09', subtitle: 'All-India Board Pattern Simulator', meta: '38 Questions · 3 Hours', extra: 'Board Pattern', pattern: 'Mathematics' },
    { id: 'test-2', title: 'CBSE Class 10 Science Full Mock Test 08', subtitle: 'Physics, Chemistry and Biology', meta: '39 Questions · 3 Hours', extra: 'AI Powered', pattern: 'Science' },
    { id: 'test-3', title: 'CBSE Class 10 Social Science Mock Test 07', subtitle: 'History, Geography, Civics and Economics', meta: '37 Questions · 3 Hours', extra: 'Board Pattern', pattern: 'Social Science' },
    { id: 'test-4', title: 'CBSE Class 10 English Mock Test 06', subtitle: 'Reading, Writing, Grammar and Literature', meta: '34 Questions · 3 Hours', extra: 'Board Pattern', pattern: 'English' },
    { id: 'test-5', title: 'CBSE Class 10 Science Board Paper 2025 Solved', subtitle: 'Official CBSE Question Paper with Solutions', meta: '39 Questions · 3 Hours', extra: 'Video Explanations', pattern: 'Science' },
    { id: 'test-6', title: 'CBSE Class 10 Maths Chapterwise Sprint: Trigonometry', subtitle: 'Targeted Practice for Board Exams', meta: '20 Questions · 45 Mins', extra: 'AI Powered', pattern: 'Mathematics' },
    { id: 'test-7', title: 'CBSE Class 10 AI 417 Practice Mock', subtitle: 'Project Cycle, Data and Evaluation', meta: '30 Questions · 1 Hour', extra: 'Board Pattern', pattern: 'AI 417' },
    { id: 'test-8', title: 'CBSE Class 10 Hindi Course B Mock Test 05', subtitle: 'Reading, Grammar and Literature', meta: '40 Questions · 1.5 Hours', extra: 'Board Pattern', pattern: 'Hindi' }
  ]
};

export const doubts = {
  threads: [
    {
      id: 'light-refraction',
      subject: 'Science',
      title: 'Light — why does a ray bend towards the normal?',
      time: '10:42 AM',
      unread: 0,
      messages: [
        {
          from: 'student',
          text: 'Why does light bend towards the normal when it goes from air into glass?',
          time: '10:38 AM'
        },
        {
          from: 'teacher',
          text: 'Glass is denser than air, so light slows down and bends towards the normal. At the second face it bends away. Use Snell’s law: sin i / sin r = n. Check the Light chapter notes.',
          time: '10:40 AM'
        },
        {
          from: 'student',
          text: 'Understood, I will draw the ray diagram for a glass slab and revise it. Thank you!',
          time: '10:42 AM'
        }
      ]
    },
    {
      id: 'balancing-equations',
      subject: 'Science',
      title: 'Chemical reactions — balancing iron and steam',
      time: 'Yesterday',
      unread: 0,
      messages: [
        {
          from: 'student',
          text: 'Why do we write Fe3O4 when iron reacts with steam?',
          time: '5:14 PM'
        },
        {
          from: 'teacher',
          text: 'Iron reacts with steam to form iron(II,III) oxide, Fe3O4, and hydrogen gas. Balance it as 3Fe + 4H2O → Fe3O4 + 4H2.',
          time: '5:26 PM'
        }
      ]
    },
    {
      id: 'life-processes',
      subject: 'Science',
      title: 'Life processes — why do fish die out of water?',
      time: '2 days ago',
      unread: 0,
      messages: [
        {
          from: 'student',
          text: 'Why do fish die when we take them out of water?',
          time: '11:02 AM'
        },
        {
          from: 'teacher',
          text: 'Fish use gills to take in oxygen dissolved in water. Out of water the gills collapse and cannot absorb oxygen from the air, so the fish cannot breathe.',
          time: '11:20 AM'
        }
      ]
    },
    {
      id: 'trigonometry-ratios',
      subject: 'Mathematics',
      title: 'Trigonometry — remembering ratios of 30° and 60°',
      time: '4 days ago',
      unread: 0,
      messages: [
        {
          from: 'student',
          text: 'What is an easy way to remember sin 30° = 1/2 and cos 30° = √3/2?',
          time: '4:12 PM'
        },
        {
          from: 'teacher',
          text: 'Draw an equilateral triangle with side 2 and drop a perpendicular. It splits the base into 1 and 1, so sin 30° = 1/2 and cos 30° = √3/2.',
          time: '4:30 PM'
        }
      ]
    }
  ],
  mentor: { name: 'Sankalp AI', role: 'AI Doubt Coach · 24×7', initials: 'AI' }
};

export const testHistory = {
  summary: [
    { id: 'avg', label: 'Average Score', value: 256, suffix: '/320', delta: '+6 pts', note: 'vs CBSE Mock 04', icon: 'sparkles' },
    { id: 'rank', label: 'Cohort Rank', value: 142, prefix: '#', delta: 'Top 12%', note: 'vs 1,240 aspirants', icon: 'trophy' }
  ],
  breakdowns: {
    'CBSE Class 10 Full Mock Test 05': [
      { label: 'Mathematics', score: 58, max: 80 },
      { label: 'Science', score: 56, max: 80 },
      { label: 'English', score: 53, max: 80 },
      { label: 'Social Science', score: 50, max: 80 }
    ],
    'CBSE Class 10 Full Mock Test 08': [
      { label: 'Mathematics', score: 70, max: 80 },
      { label: 'Science', score: 68, max: 80 },
      { label: 'English', score: 64, max: 80 },
      { label: 'Social Science', score: 60, max: 80 }
    ],
    'CBSE Class 10 Full Mock Test 09': [
      { label: 'Mathematics', score: 74, max: 80 },
      { label: 'Science', score: 71, max: 80 },
      { label: 'English', score: 66, max: 80 },
      { label: 'Social Science', score: 63, max: 80 }
    ]
  },
  // 12 weeks × 7 days (Mon..Sun), value = study intensity 0..4
  activity: [
    [2, 3, 2, 1, 3, 4, 2],
    [3, 4, 3, 2, 1, 3, 2],
    [1, 2, 4, 4, 3, 2, 1],
    [2, 3, 3, 4, 4, 2, 2],
    [3, 4, 2, 3, 3, 1, 2],
    [2, 2, 3, 4, 2, 3, 1],
    [4, 3, 3, 2, 4, 2, 2],
    [3, 4, 4, 3, 2, 3, 1],
    [2, 3, 2, 4, 4, 3, 2],
    [3, 4, 3, 3, 2, 4, 2],
    [4, 3, 4, 4, 3, 2, 2],
    [3, 4, 3, 2, 4, 4, 3]
  ],
  weekDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  tests: [
    { id: 'th-1', name: 'CBSE Class 10 Full Mock Test 09', date: '13 Dec 2026', pattern: 'Mathematics', score: 274, max: 320, accuracy: 78, rank: 112 },
    { id: 'th-2', name: 'CBSE Class 10 Science Mock Test 08', date: '06 Dec 2026', pattern: 'Science', score: 268, max: 320, accuracy: 76, rank: 128 },
    { id: 'th-3', name: 'CBSE Class 10 Full Mock Test 08', date: '29 Nov 2026', pattern: 'Mathematics', score: 262, max: 320, accuracy: 74, rank: 141 },
    { id: 'th-4', name: 'CBSE Class 10 Social Science Quiz 04', date: '22 Nov 2026', pattern: 'Social Science', score: 258, max: 320, accuracy: 73, rank: 136 },
    { id: 'th-5', name: 'CBSE Class 10 Maths Part Test 03', date: '15 Nov 2026', pattern: 'Mathematics', score: 252, max: 320, accuracy: 71, rank: 150 },
    { id: 'th-6', name: 'CBSE Class 10 Full Mock Test 07', date: '08 Nov 2026', pattern: 'Mathematics', score: 244, max: 320, accuracy: 68, rank: 168 },
    { id: 'th-7', name: 'CBSE Class 10 Science Mock Test 07', date: '01 Nov 2026', pattern: 'Science', score: 238, max: 320, accuracy: 66, rank: 179 },
    { id: 'th-8', name: 'CBSE Class 10 Full Mock Test 06', date: '25 Oct 2026', pattern: 'Mathematics', score: 232, max: 320, accuracy: 65, rank: 184 }
  ]
};

export const questionReview = {
  number: 14,
  paper: 'CBSE Class 10 Full Mock Test 09 · Section A',
  chapterTitle: 'Electricity · Series Circuits',
  subtitle: 'CBSE Class 10 Science Question Review',
  meta: [
    { label: 'Subject', value: 'Science' },
    { label: 'Chapter', value: 'Electricity' },
    { label: 'Question Type', value: 'Multiple Choice · Numerical' },
    { label: 'Difficulty', value: 'High' },
    { label: 'Target Exam', value: 'CBSE Class 10 Boards 2027' },
    { label: 'Marks', value: '+5 · 0' }
  ],
  stem: 'Two resistors of 4 Ω and 6 Ω are connected in series with a 12 V battery. What is the current in the circuit and the potential difference across the 6 Ω resistor?',
  options: [
    { key: 'A', text: '0.8 A and 4.8 V' },
    { key: 'B', text: '1.2 A and 7.2 V' },
    { key: 'C', text: '2 A and 12 V' },
    { key: 'D', text: '1.5 A and 6 V' }
  ],
  correct: 'B',
  explanation: [
    'The resistors are in series, so the total resistance is R = 4 Ω + 6 Ω = 10 Ω.',
    'By Ohm’s law, the current is I = V / R = 12 V / 10 Ω = 1.2 A.',
    'The same current flows through both resistors. The potential difference across the 6 Ω resistor is V = I × R = 1.2 A × 6 Ω = 7.2 V.',
    'So the correct choice is B: 1.2 A and 7.2 V.'
  ]
};
