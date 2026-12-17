export const student = {
  name: 'Rahul Sharma',
  firstName: 'Rahul',
  role: 'NEET and JEE 2027 Aspirant',
  initials: 'RS',
  targetExam: 'NEET and JEE 2027',
  targetCollege: 'All India Institute of Medical Sciences Delhi',
  language: 'English and Hindi Bilingual',
  scholarshipTier: 'Full Tuition Waiver for Economically Disadvantaged Scholars',
  cohort: '1,240 Enrolled Students Batch',
  mentor: 'Active Expert Faculty Assigned',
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
      title: 'NEET Full Syllabus Grand Test 04',
      meta: '720 Marks · 200 Questions',
      time: 'Starts 6 PM',
      pattern: 'NEET',
      featured: true
    },
    {
      title: 'JEE Advanced Part Test 02',
      meta: '360 Marks · 54 Questions',
      time: 'Starts 6:30 PM',
      pattern: 'JEE',
      featured: false
    }
  ],
  highYield: {
    title: 'AIIMS Previous Year Paper 2025',
    note: 'Verified Solutions Included',
    subjects: ['All Subjects', 'Physics', 'Chemistry', 'Mathematics']
  },
  dpp: [
    {
      id: 'dpp-1',
      title: 'Rotational Motion Numerics',
      subject: 'Physics',
      chapter: 'Mechanics II',
      minutes: 45,
      questions: 15,
      difficulty: 'Hard'
    },
    {
      id: 'dpp-2',
      title: 'Chemical Bonding & Molecular Orbitals',
      subject: 'Chemistry',
      chapter: 'Inorganic Chemistry',
      minutes: 30,
      questions: 20,
      difficulty: 'Medium'
    },
    {
      id: 'dpp-3',
      title: 'Definite Integrals & Area Under Curves',
      subject: 'Mathematics',
      chapter: 'Calculus II',
      minutes: 60,
      questions: 25,
      difficulty: 'Hard'
    },
    {
      id: 'dpp-4',
      title: 'Ray Optics & Optical Instruments',
      subject: 'Physics',
      chapter: 'Optics',
      minutes: 40,
      questions: 18,
      difficulty: 'Medium'
    },
    {
      id: 'dpp-5',
      title: 'Aldehydes, Ketones & Carboxylic Acids',
      subject: 'Chemistry',
      chapter: 'Organic Chemistry',
      minutes: 50,
      questions: 22,
      difficulty: 'Hard'
    },
    {
      id: 'dpp-6',
      title: 'Trigonometric Equations & Identities',
      subject: 'Mathematics',
      chapter: 'Trigonometry',
      minutes: 35,
      questions: 18,
      difficulty: 'Easy'
    }
  ],
  plan: [
    { time: '4:00 PM', title: 'Revise Ray Optics notes', note: '20 mins · Module 4', done: true },
    { time: '4:45 PM', title: 'Rotational Motion DPP', note: '45 mins · 15 questions', done: false },
    { time: '5:45 PM', title: 'Organic reactions quick drill', note: '30 mins · Flashcards', done: false },
    { time: '6:00 PM', title: 'NEET Grand Test 04', note: '3 hours · Live', done: false }
  ]
};

export const progress = {
  latestMock: {
    exam: 'NEET and JEE 2027',
    title: 'All-India Mock Test 09',
    series: 'SankalpPrep National Test Series',
    status: 'Completed Sunday, Dec 13',
    total: 540,
    max: 720,
    subjects: [
      { label: 'Physics', value: '138/180', pct: 77 },
      { label: 'Chemistry', value: '152/180', pct: 84 },
      { label: 'Biology', value: '250/360', pct: 69 }
    ]
  },
  stats: [
    { id: 'score', label: 'Mock Score', value: 540, suffix: '/720', delta: '+35', tone: 'primary', icon: 'sparkles' },
    { id: 'rank', label: 'Cohort Rank', value: 112, prefix: '#', delta: '+18', tone: 'tertiary', icon: 'trophy' },
    { id: 'syllabus', label: 'Syllabus Done', value: 74, suffix: '%', delta: '+6%', tone: 'success', icon: 'flame' },
    { id: 'streak', label: 'Study Streak', value: 18, suffix: ' days', delta: '+3', tone: 'secondary', icon: 'flame' }
  ],
  scoreSeries: [
    { label: 'Mock 01', score: 421 },
    { label: 'Mock 02', score: 448 },
    { label: 'Mock 03', score: 436 },
    { label: 'Mock 04', score: 462 },
    { label: 'Mock 05', score: 495 },
    { label: 'Mock 06', score: 508 },
    { label: 'Mock 07', score: 512 },
    { label: 'Mock 08', score: 528 },
    { label: 'Mock 09', score: 540 }
  ],
  subjectMastery: [
    { label: 'Physics', pct: 77, tone: 'primary' },
    { label: 'Chemistry', pct: 84, tone: 'tertiary' },
    { label: 'Biology', pct: 69, tone: 'success' }
  ],
  focusAreas: [
    { label: 'Rotational Motion', subject: 'Physics', accuracy: 54 },
    { label: 'Definite Integrals', subject: 'Mathematics', accuracy: 58 },
    { label: 'Plant Physiology', subject: 'Botany', accuracy: 61 }
  ]
};

export const explore = {
  subjects: ['All', 'Physics', 'Chemistry', 'Botany', 'Zoology', 'Mathematics'],
  difficulties: ['Any difficulty', 'Easy', 'Medium', 'Hard'],
  chapters: ['Any chapter', 'Mechanics', 'Optics', 'Physical Chemistry', 'Inorganic Chemistry', 'Organic Chemistry', 'Botany', 'Zoology', 'Calculus'],
  types: ['Any type', 'Multiple Choice', 'Numerical', 'Assertion–Reason'],
  sorts: ['Most Relevant', 'Shortest first', 'Hardest first'],
  sets: [
    { id: 'set-1', title: 'Rotational Motion Advanced Numericals', subtitle: 'Mechanics Practice Set for JEE Advanced', questions: 45, difficulty: 'Hard', minutes: 25, subject: 'Physics', chapter: 'Mechanics', type: 'Numerical', tone: 'blue' },
    { id: 'set-2', title: 'Chemical Bonding & Molecular Orbitals', subtitle: 'Inorganic Chemistry PYQ Bank', questions: 30, difficulty: 'Medium', minutes: 20, subject: 'Chemistry', chapter: 'Inorganic Chemistry', type: 'Multiple Choice', tone: 'mint' },
    { id: 'set-3', title: 'Plant Physiology Respiration Cycle', subtitle: 'Botany High-Yield NEET Concepts', questions: 50, difficulty: 'Easy', minutes: 30, subject: 'Botany', chapter: 'Botany', type: 'Multiple Choice', tone: 'peach' },
    { id: 'set-4', title: 'Human Locomotion and Movement', subtitle: 'Zoology NCERT Drill Series', questions: 40, difficulty: 'Medium', minutes: 25, subject: 'Zoology', chapter: 'Zoology', type: 'Multiple Choice', tone: 'lilac' },
    { id: 'set-5', title: 'Electrostatics and Capacitance', subtitle: 'Class 12 Physics Question Bank', questions: 60, difficulty: 'Hard', minutes: 40, subject: 'Physics', chapter: 'Optics', type: 'Numerical', tone: 'blue' },
    { id: 'set-6', title: 'Coordination Compounds Isomerism', subtitle: 'Chemistry Problem Solving Session', questions: 35, difficulty: 'Hard', minutes: 25, subject: 'Chemistry', chapter: 'Inorganic Chemistry', type: 'Assertion–Reason', tone: 'mint' },
    { id: 'set-7', title: 'Genetics and Molecular Basis of Inheritance', subtitle: 'Full Chapter NEET Practice', questions: 75, difficulty: 'Hard', minutes: 50, subject: 'Botany', chapter: 'Botany', type: 'Multiple Choice', tone: 'peach' },
    { id: 'set-8', title: 'Integral Calculus Definite Integrals', subtitle: 'JEE Mathematics Practice Set', questions: 50, difficulty: 'Hard', minutes: 45, subject: 'Mathematics', chapter: 'Calculus', type: 'Numerical', tone: 'lilac' }
  ],
  tests: [
    { id: 'test-1', title: 'All India NEET Grand Mock Test 14', subtitle: 'Full Syllabus 720 Marks Exam Simulator', meta: '200 Questions · 3 Hours', extra: '540 Avg Score', pattern: 'NEET' },
    { id: 'test-2', title: 'JEE Main Full Length CBT Mock 08', subtitle: 'Physics, Chemistry & Mathematics', meta: '90 Questions · 3 Hours', extra: 'Active Faculty', pattern: 'JEE' },
    { id: 'test-3', title: 'Physics Chapterwise Sprint Test: Mechanics', subtitle: 'Targeted Practice for SankalpPrep Aspirants', meta: '45 Questions · 1 Hour', extra: '18 Day Streak', pattern: 'JEE' },
    { id: 'test-4', title: 'Chemistry Inorganic Rapid Fire Quiz', subtitle: 'Block Chemistry Special Test', meta: '50 Questions · 45 Mins', extra: '74% Syllabus', pattern: 'NEET' },
    { id: 'test-5', title: 'Biology Unit Test: Human Physiology', subtitle: 'NCERT Line-by-Line Question Series', meta: '90 Questions · 90 Mins', extra: 'Active Faculty', pattern: 'NEET' },
    { id: 'test-6', title: 'Mathematics Calculus Mastery Test', subtitle: 'Limits, Continuity & Differentiability', meta: '30 Questions · 1 Hour', extra: 'JEE Advanced', pattern: 'JEE' },
    { id: 'test-7', title: 'NEET Previous Year Paper 2025 Solved', subtitle: 'Official NTA Question Paper with Solutions', meta: '200 Questions · 3 Hours', extra: 'Video Explanations', pattern: 'NEET' },
    { id: 'test-8', title: 'JEE Advanced Paper 1 Mock Simulation', subtitle: 'Multi-Correct & Numerical Grid Questions', meta: '54 Questions · 3 Hours', extra: 'Expert Faculty', pattern: 'JEE' }
  ]
};

export const doubts = {
  threads: [
    {
      id: 'ray-optics',
      subject: 'Physics',
      title: 'Ray optics — apparent depth at oblique angles',
      time: '10:42 AM',
      unread: 0,
      messages: [
        {
          from: 'student',
          text: 'Sir, in ray optics, why does the apparent depth formula change when viewed from an oblique angle rather than normal incidence?',
          time: '10:38 AM'
        },
        {
          from: 'teacher',
          text: 'Good question, Rahul. At oblique angles, paraxial approximations break down and wavefronts refract differently across the interface. Check module 4 notes.',
          time: '10:40 AM'
        },
        {
          from: 'student',
          text: 'Understood, I will revise the Snell’s law derivation for non-paraxial rays right away. Thank you!',
          time: '10:42 AM'
        }
      ]
    },
    {
      id: 'hybridisation',
      subject: 'Chemistry',
      title: 'Hybridisation in SF4 and ClF3',
      time: 'Yesterday',
      unread: 0,
      messages: [
        {
          from: 'student',
          text: 'Why is SF4 see-saw shaped when it has sp3d hybridisation? Should it not be trigonal bipyramidal?',
          time: '5:14 PM'
        },
        {
          from: 'teacher',
          text: 'The lone pair occupies an equatorial position to reduce repulsion. That leaves two axial and two equatorial bonds — the see-saw shape.',
          time: '5:26 PM'
        }
      ]
    },
    {
      id: 'entropy',
      subject: 'Chemistry',
      title: 'Sign of entropy change in isothermal expansion',
      time: '2 days ago',
      unread: 0,
      messages: [
        {
          from: 'student',
          text: 'For an ideal gas expanding isothermally into vacuum, is the entropy change zero because q = 0?',
          time: '11:02 AM'
        },
        {
          from: 'teacher',
          text: 'No. Entropy is a state function. Use the reversible path: ΔS = nR ln(V2/V1). Free expansion is irreversible, so q = 0 does not mean ΔS = 0.',
          time: '11:20 AM'
        }
      ]
    },
    {
      id: 'integration',
      subject: 'Mathematics',
      title: 'Choosing u and dv in integration by parts',
      time: '4 days ago',
      unread: 0,
      messages: [
        {
          from: 'student',
          text: 'What is the fastest way to pick u and dv for integration by parts?',
          time: '4:12 PM'
        },
        {
          from: 'teacher',
          text: 'Use the ILATE order: Inverse, Logarithmic, Algebraic, Trigonometric, Exponential. Pick u as the first one that appears.',
          time: '4:30 PM'
        }
      ]
    }
  ],
  mentor: { name: 'Dr. Meera Nair', role: 'Faculty Mentor · Physics', initials: 'MN' }
};

export const testHistory = {
  summary: [
    { id: 'avg', label: 'Average Score', value: 540, suffix: '/720', delta: '+35 pts', note: 'vs All-India Mock 04', icon: 'sparkles' },
    { id: 'rank', label: 'Cohort Rank', value: 142, prefix: '#', delta: 'Top 12%', note: 'vs 1,240 aspirants', icon: 'trophy' }
  ],
  breakdowns: {
    'Full-Length Mock 05': [
      { label: 'Physics', score: 124, max: 180 },
      { label: 'Chemistry', score: 138, max: 180 },
      { label: 'Biology', score: 272, max: 360 }
    ],
    'Full-Length Mock 08': [
      { label: 'Physics', score: 131, max: 180 },
      { label: 'Chemistry', score: 144, max: 180 },
      { label: 'Biology', score: 262, max: 360 }
    ],
    'Full-Length Mock 09': [
      { label: 'Physics', score: 138, max: 180 },
      { label: 'Chemistry', score: 152, max: 180 },
      { label: 'Biology', score: 250, max: 360 }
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
    { id: 'th-1', name: 'All-India Mock Test 09', date: '13 Dec 2026', pattern: 'NEET', score: 540, max: 720, accuracy: 78, rank: 112 },
    { id: 'th-2', name: 'JEE Main CBT Mock 08', date: '06 Dec 2026', pattern: 'JEE', score: 528, max: 720, accuracy: 76, rank: 128 },
    { id: 'th-3', name: 'All-India Mock Test 08', date: '29 Nov 2026', pattern: 'NEET', score: 512, max: 720, accuracy: 74, rank: 141 },
    { id: 'th-4', name: 'Chemistry Inorganic Quiz 04', date: '22 Nov 2026', pattern: 'NEET', score: 508, max: 720, accuracy: 73, rank: 136 },
    { id: 'th-5', name: 'JEE Advanced Part Test 03', date: '15 Nov 2026', pattern: 'JEE', score: 495, max: 720, accuracy: 71, rank: 150 },
    { id: 'th-6', name: 'All-India Mock Test 07', date: '08 Nov 2026', pattern: 'NEET', score: 462, max: 720, accuracy: 68, rank: 168 },
    { id: 'th-7', name: 'JEE Main CBT Mock 07', date: '01 Nov 2026', pattern: 'JEE', score: 448, max: 720, accuracy: 66, rank: 179 },
    { id: 'th-8', name: 'All-India Mock Test 06', date: '25 Oct 2026', pattern: 'NEET', score: 436, max: 720, accuracy: 65, rank: 184 }
  ]
};

export const questionReview = {
  number: 14,
  paper: 'All-India Mock Test 09 · Section A',
  chapterTitle: 'Electrostatics Potential and Capacitance',
  subtitle: 'NEET and JEE 2027 Physics Question Review',
  meta: [
    { label: 'Exam', value: 'Physics' },
    { label: 'Chapter', value: 'Electrostatic Potential' },
    { label: 'Question Type', value: 'Multiple Choice · Numerical' },
    { label: 'Difficulty', value: 'High' },
    { label: 'Target Exam', value: 'NEET and JEE 2027' },
    { label: 'Marks', value: '+4 · −1' }
  ],
  stem: 'A parallel plate capacitor of capacitance 12 μF is charged to a potential difference of 60 V. The battery is then disconnected, and a dielectric slab of dielectric constant 3 completely fills the space between the plates. What are the new capacitance and the energy stored in the capacitor?',
  options: [
    { key: 'A', text: '4 μF and 7.2 mJ' },
    { key: 'B', text: '36 μF and 64.8 mJ' },
    { key: 'C', text: '36 μF and 7.2 mJ' },
    { key: 'D', text: '12 μF and 21.6 mJ' }
  ],
  correct: 'C',
  explanation: [
    'The battery is disconnected, so the charge Q stays constant. Initially, Q = C·V = 12 μF × 60 V = 720 μC.',
    'With the dielectric fully filling the gap, the new capacitance is C′ = K·C = 3 × 12 μF = 36 μF.',
    'Initial energy U = ½·C·V² = ½ × 12 μF × (60 V)² = 21.6 mJ.',
    'New energy U′ = Q² / (2C′) = (720 μC)² / (2 × 36 μF) = 7.2 mJ, which is also U / K.',
    'So the correct choice is C: 36 μF and 7.2 mJ.'
  ]
};
