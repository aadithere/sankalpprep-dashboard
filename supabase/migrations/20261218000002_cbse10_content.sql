-- Replace NEET/JEE mock content with CBSE Class 10 content.
-- Applied to project tfsimdrtvknxplfpvary as migration sankalpprep_cbse10_content.

update public.students
set role = 'CBSE Class 10 Board Student',
    target_exam = 'CBSE Class 10 Boards 2027',
    target_college = 'Central Board of Secondary Education'
where id = '11111111-1111-4111-8111-111111111111';

insert into public.dpp_sets (id, title, subject, chapter, minutes, questions, difficulty, sort_order) values
  ('dpp-1', 'Real Numbers DPP', 'Mathematics', 'Real Numbers', 30, 15, 'Easy', 1),
  ('dpp-2', 'Chemical Reactions and Equations', 'Science', 'Chemical Reactions and Equations', 30, 20, 'Medium', 2),
  ('dpp-3', 'Polynomials Practice Set', 'Mathematics', 'Polynomials', 35, 18, 'Easy', 3),
  ('dpp-4', 'Light – Reflection and Refraction', 'Science', 'Light – Reflection and Refraction', 40, 18, 'Medium', 4),
  ('dpp-5', 'Life Processes Quick Revision', 'Science', 'Life Processes', 45, 22, 'Medium', 5),
  ('dpp-6', 'Trigonometry Practice Drill', 'Mathematics', 'Introduction to Trigonometry', 35, 18, 'Easy', 6)
on conflict (id) do update set
  title = excluded.title,
  subject = excluded.subject,
  chapter = excluded.chapter,
  minutes = excluded.minutes,
  questions = excluded.questions,
  difficulty = excluded.difficulty,
  sort_order = excluded.sort_order;

insert into public.practice_sets (id, title, subtitle, subject, chapter, question_type, difficulty, questions, minutes, tone, sort_order) values
  ('set-1', 'Real Numbers: Board Question Bank', 'CBSE Class 10 Maths Practice Set', 'Mathematics', 'Real Numbers', 'Assertion–Reason', 'Easy', 25, 25, 'blue', 1),
  ('set-2', 'Chemical Reactions and Equations', 'CBSE Class 10 Science NCERT Drill', 'Science', 'Chemical Reactions and Equations', 'Multiple Choice', 'Medium', 30, 20, 'mint', 2),
  ('set-3', 'Life Processes: Nutrition and Respiration', 'CBSE Class 10 Science High-Yield Concepts', 'Science', 'Life Processes', 'Multiple Choice', 'Easy', 40, 30, 'peach', 3),
  ('set-4', 'Nationalism in India', 'CBSE Class 10 History Question Bank', 'Social Science', 'Nationalism in India', 'Case Study', 'Medium', 35, 30, 'lilac', 4),
  ('set-5', 'Light – Reflection and Refraction', 'CBSE Class 10 Physics Numerical Drill', 'Science', 'Light – Reflection and Refraction', 'Numerical', 'Hard', 45, 40, 'blue', 5),
  ('set-6', 'Metals and Non-metals', 'CBSE Class 10 Chemistry Assertion–Reason Set', 'Science', 'Metals and Non-metals', 'Assertion–Reason', 'Hard', 30, 25, 'mint', 6),
  ('set-7', 'Polynomials and Quadratic Equations', 'Full Chapter CBSE Class 10 Practice', 'Mathematics', 'Polynomials', 'Multiple Choice', 'Hard', 40, 35, 'peach', 7),
  ('set-8', 'Trigonometric Identities and Heights', 'CBSE Class 10 Maths Board Practice Set', 'Mathematics', 'Trigonometry', 'Case Study', 'Hard', 35, 30, 'lilac', 8)
on conflict (id) do update set
  title = excluded.title,
  subtitle = excluded.subtitle,
  subject = excluded.subject,
  chapter = excluded.chapter,
  question_type = excluded.question_type,
  difficulty = excluded.difficulty,
  questions = excluded.questions,
  minutes = excluded.minutes,
  tone = excluded.tone,
  sort_order = excluded.sort_order;

alter table public.mock_tests drop constraint if exists mock_tests_pattern_check;

update public.mock_tests as m
set name = v.name,
    label = v.label,
    series = v.series,
    pattern = v.pattern,
    score = v.score,
    max_score = 320,
    accuracy = v.accuracy,
    rank = v.rank
from (values
  ('22222222-2222-4222-8222-222222222201'::uuid, 'CBSE Class 10 Full Mock Test 09', 'Mock 09', 'SankalpPrep Board Test Series', 'Mathematics', 274, 78, 112),
  ('22222222-2222-4222-8222-222222222202'::uuid, 'CBSE Class 10 Science Mock Test 08', 'Mock 08', 'SankalpPrep Board Test Series', 'Science', 268, 76, 128),
  ('22222222-2222-4222-8222-222222222203'::uuid, 'CBSE Class 10 Full Mock Test 08', 'Mock 07', 'SankalpPrep Board Test Series', 'Mathematics', 262, 74, 141),
  ('22222222-2222-4222-8222-222222222204'::uuid, 'CBSE Class 10 Social Science Quiz 04', 'Mock 06', 'SankalpPrep Chapter Series', 'Social Science', 258, 73, 136),
  ('22222222-2222-4222-8222-222222222205'::uuid, 'CBSE Class 10 Maths Part Test 03', 'Mock 05', 'SankalpPrep Chapter Series', 'Mathematics', 252, 71, 150),
  ('22222222-2222-4222-8222-222222222206'::uuid, 'CBSE Class 10 Full Mock Test 07', 'Mock 04', 'SankalpPrep Board Test Series', 'Mathematics', 244, 68, 168),
  ('22222222-2222-4222-8222-222222222207'::uuid, 'CBSE Class 10 Science Mock Test 07', 'Mock 03', 'SankalpPrep Board Test Series', 'Science', 238, 66, 179),
  ('22222222-2222-4222-8222-222222222208'::uuid, 'CBSE Class 10 Full Mock Test 06', 'Mock 02', 'SankalpPrep Board Test Series', 'Mathematics', 232, 65, 184),
  ('22222222-2222-4222-8222-222222222209'::uuid, 'CBSE Class 10 Full Mock Test 05', 'Mock 01', 'SankalpPrep Board Test Series', 'Mathematics', 226, 63, 196)
) as v(id, name, label, series, pattern, score, accuracy, rank)
where m.id = v.id;

alter table public.mock_tests
  add constraint mock_tests_pattern_check
  check (pattern in ('Mathematics', 'Science', 'Social Science', 'English', 'Hindi', 'AI 417'));

delete from public.mock_subject_scores
where mock_test_id in (
  '22222222-2222-4222-8222-222222222201',
  '22222222-2222-4222-8222-222222222202',
  '22222222-2222-4222-8222-222222222203'
);

insert into public.mock_subject_scores (mock_test_id, subject, score, max_score) values
  ('22222222-2222-4222-8222-222222222201', 'Mathematics', 74, 80),
  ('22222222-2222-4222-8222-222222222201', 'Science', 71, 80),
  ('22222222-2222-4222-8222-222222222201', 'English', 66, 80),
  ('22222222-2222-4222-8222-222222222201', 'Social Science', 63, 80),
  ('22222222-2222-4222-8222-222222222202', 'Mathematics', 72, 80),
  ('22222222-2222-4222-8222-222222222202', 'Science', 69, 80),
  ('22222222-2222-4222-8222-222222222202', 'English', 65, 80),
  ('22222222-2222-4222-8222-222222222202', 'Social Science', 62, 80),
  ('22222222-2222-4222-8222-222222222203', 'Mathematics', 70, 80),
  ('22222222-2222-4222-8222-222222222203', 'Science', 68, 80),
  ('22222222-2222-4222-8222-222222222203', 'English', 63, 80),
  ('22222222-2222-4222-8222-222222222203', 'Social Science', 61, 80);

update public.doubts as d
set subject = v.subject,
    title = v.title
from (values
  ('33333333-3333-4333-8333-333333333301'::uuid, 'Science', 'Light — why does a ray bend towards the normal?'),
  ('33333333-3333-4333-8333-333333333302'::uuid, 'Science', 'Chemical reactions — balancing iron and steam'),
  ('33333333-3333-4333-8333-333333333303'::uuid, 'Science', 'Life processes — why do fish die out of water?'),
  ('33333333-3333-4333-8333-333333333304'::uuid, 'Mathematics', 'Trigonometry — remembering ratios of 30° and 60°')
) as v(id, subject, title)
where d.id = v.id;

delete from public.doubt_messages
where doubt_id in (
  '33333333-3333-4333-8333-333333333301',
  '33333333-3333-4333-8333-333333333302',
  '33333333-3333-4333-8333-333333333303',
  '33333333-3333-4333-8333-333333333304'
);

insert into public.doubt_messages (doubt_id, sender, body, created_at) values
  ('33333333-3333-4333-8333-333333333301', 'student', 'Why does light bend towards the normal when it goes from air into glass?', now() - interval '150 minutes'),
  ('33333333-3333-4333-8333-333333333301', 'teacher', 'Glass is denser than air, so light slows down and bends towards the normal. At the second face it bends away. Use Snell''s law: sin i / sin r = n. Check the Light chapter notes.', now() - interval '148 minutes'),
  ('33333333-3333-4333-8333-333333333301', 'student', 'Understood, I will draw the ray diagram for a glass slab and revise it. Thank you!', now() - interval '146 minutes'),
  ('33333333-3333-4333-8333-333333333302', 'student', 'Why do we write Fe3O4 when iron reacts with steam?', now() - interval '1 day 2 hours 50 minutes'),
  ('33333333-3333-4333-8333-333333333302', 'teacher', 'Iron reacts with steam to form iron(II,III) oxide, Fe3O4, and hydrogen gas. Balance it as 3Fe + 4H2O → Fe3O4 + 4H2.', now() - interval '1 day 2 hours 30 minutes'),
  ('33333333-3333-4333-8333-333333333303', 'student', 'Why do fish die when we take them out of water?', now() - interval '2 days 1 hour 50 minutes'),
  ('33333333-3333-4333-8333-333333333303', 'teacher', 'Fish use gills to take in oxygen dissolved in water. Out of water the gills collapse and cannot absorb oxygen from the air, so the fish cannot breathe.', now() - interval '2 days 1 hour 35 minutes'),
  ('33333333-3333-4333-8333-333333333304', 'student', 'What is an easy way to remember sin 30° = 1/2 and cos 30° = √3/2?', now() - interval '4 days 2 hours 50 minutes'),
  ('33333333-3333-4333-8333-333333333304', 'teacher', 'Draw an equilateral triangle with side 2 and drop a perpendicular. It splits the base into 1 and 1, so sin 30° = 1/2 and cos 30° = √3/2.', now() - interval '4 days 2 hours 35 minutes');

update public.demo_peers
set track = 'Class 10 Boards'
where track <> 'Class 10 Boards';

update public.profiles
set track = 'Class 10 Boards',
    track_id = 'cbse10',
    session = '2026-27'
where track ilike '%neet%' or track ilike '%jee%' or track_id in ('neet', 'jee');
