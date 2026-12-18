// Exam dates for the countdown card. Only announced dates get a live countdown.
// Dates checked: CBSE 2027 date sheet (released 6 Nov 2026).

export const TRACKS_META = {
  cbse10: { id: 'cbse10', title: 'Class 10 Boards', sub: 'CBSE · Maths, Science, English, SST, AI 417' },
  cbse12: { id: 'cbse12', title: 'Class 12 Boards', sub: 'CBSE 2027 board exams' }
};

export const SESSIONS = {
  cbse10: [
    { id: '2026-27', label: '2026-27', sub: 'Boards start 16 Feb 2027' },
    { id: '2027-28', label: '2027-28', sub: 'Date sheet not announced yet' }
  ],
  cbse12: [
    { id: '2026-27', label: '2026-27', sub: 'Boards start 16 Feb 2027' },
    { id: '2027-28', label: '2027-28', sub: 'Date sheet not announced yet' }
  ]
};

const EXAMS = {
  'cbse10:2026-27': {
    name: 'CBSE Class 10 Boards',
    announced: true,
    start: '2027-02-16',
    end: '2027-03-09',
    note: 'Announced by CBSE. Theory exams: 16 Feb – 9 Mar 2027.'
  },
  'cbse10:2027-28': {
    name: 'CBSE Class 10 Boards',
    announced: false,
    expected: 'February 2028',
    note: 'CBSE has not announced the 2027-28 date sheet yet.'
  },
  'cbse12:2026-27': {
    name: 'CBSE Class 12 Boards',
    announced: true,
    start: '2027-02-16',
    end: '2027-04-09',
    note: 'Announced by CBSE. Theory exams: 16 Feb – 9 Apr 2027.'
  },
  'cbse12:2027-28': {
    name: 'CBSE Class 12 Boards',
    announced: false,
    expected: 'February 2028',
    note: 'CBSE has not announced the 2027-28 date sheet yet.'
  }
};

export function inferTrackId(trackTitle = '') {
  const t = String(trackTitle).toLowerCase();
  if (t.includes('class 12')) return 'cbse12';
  return 'cbse10';
}

export function defaultSession(trackId) {
  const list = SESSIONS[trackId] || SESSIONS.cbse10;
  return list[0].id;
}

export function daysUntil(dateIso) {
  const target = new Date(`${dateIso}T00:00:00`);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.ceil((target - today) / 86400000);
}

export function formatExamDate(iso) {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function getExamInfo(trackId, session) {
  const tid = TRACKS_META[trackId] ? trackId : inferTrackId(trackId ? TRACKS_META[trackId]?.title : '');
  const sid = session || defaultSession(tid);
  const info = EXAMS[`${tid}:${sid}`] || EXAMS[`${tid}:${defaultSession(tid)}`];
  const days = info.announced ? daysUntil(info.start) : null;
  return { ...info, trackId: tid, session: sid, days };
}
