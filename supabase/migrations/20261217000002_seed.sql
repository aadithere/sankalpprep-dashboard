-- SankalpPrep demo data (matches the dashboard mock data)

insert into public.students (id, name, first_name, role, initials, target_exam, target_college, language, scholarship_tier, cohort, mentor, roll_no, valid_till)
values (
  '11111111-1111-4111-8111-111111111111',
  'Rahul Sharma', 'Rahul', 'NEET and JEE 2027 Aspirant', 'RS', 'NEET and JEE 2027',
  'All India Institute of Medical Sciences Delhi', 'English and Hindi Bilingual',
  'Full Tuition Waiver for Economically Disadvantaged Scholars', '1,240 Enrolled Students Batch',
  'Active Expert Faculty Assigned', 'SP-2027-04182', '31 March 2027'
)
on conflict (id) do nothing;

insert into public.dpp_sets (id, title, subject, chapter, minutes, questions, difficulty, sort_order) values
  ('dpp-1', 'Rotational Motion Numerics', 'Physics', 'Mechanics II', 45, 15, 'Hard', 1),
  ('dpp-2', 'Chemical Bonding & Molecular Orbitals', 'Chemistry', 'Inorganic Chemistry', 30, 20, 'Medium', 2),
  ('dpp-3', 'Definite Integrals & Area Under Curves', 'Mathematics', 'Calculus II', 60, 25, 'Hard', 3),
  ('dpp-4', 'Ray Optics & Optical Instruments', 'Physics', 'Optics', 40, 18, 'Medium', 4),
  ('dpp-5', 'Aldehydes, Ketones & Carboxylic Acids', 'Chemistry', 'Organic Chemistry', 50, 22, 'Hard', 5),
  ('dpp-6', 'Trigonometric Equations & Identities', 'Mathematics', 'Trigonometry', 35, 18, 'Easy', 6)
on conflict (id) do nothing;

insert into public.practice_sets (id, title, subtitle, subject, chapter, question_type, difficulty, questions, minutes, tone, sort_order) values
  ('set-1', 'Rotational Motion Advanced Numericals', 'Mechanics Practice Set for JEE Advanced', 'Physics', 'Mechanics', 'Numerical', 'Hard', 45, 25, 'blue', 1),
  ('set-2', 'Chemical Bonding & Molecular Orbitals', 'Inorganic Chemistry PYQ Bank', 'Chemistry', 'Inorganic Chemistry', 'Multiple Choice', 'Medium', 30, 20, 'mint', 2),
  ('set-3', 'Plant Physiology Respiration Cycle', 'Botany High-Yield NEET Concepts', 'Botany', 'Botany', 'Multiple Choice', 'Easy', 50, 30, 'peach', 3),
  ('set-4', 'Human Locomotion and Movement', 'Zoology NCERT Drill Series', 'Zoology', 'Zoology', 'Multiple Choice', 'Medium', 40, 25, 'lilac', 4),
  ('set-5', 'Electrostatics and Capacitance', 'Class 12 Physics Question Bank', 'Physics', 'Optics', 'Numerical', 'Hard', 60, 40, 'blue', 5),
  ('set-6', 'Coordination Compounds Isomerism', 'Chemistry Problem Solving Session', 'Chemistry', 'Inorganic Chemistry', 'Assertion–Reason', 'Hard', 35, 25, 'mint', 6),
  ('set-7', 'Genetics and Molecular Basis of Inheritance', 'Full Chapter NEET Practice', 'Botany', 'Botany', 'Multiple Choice', 'Hard', 75, 50, 'peach', 7),
  ('set-8', 'Integral Calculus Definite Integrals', 'JEE Mathematics Practice Set', 'Mathematics', 'Calculus', 'Numerical', 'Hard', 50, 45, 'lilac', 8)
on conflict (id) do nothing;

insert into public.mock_tests (id, student_id, name, label, series, pattern, taken_on, score, max_score, accuracy, rank) values
  ('22222222-2222-4222-8222-222222222201', '11111111-1111-4111-8111-111111111111', 'All-India Mock Test 09', 'Mock 09', 'SankalpPrep National Test Series', 'NEET', '2026-12-13', 540, 720, 78, 112),
  ('22222222-2222-4222-8222-222222222202', '11111111-1111-4111-8111-111111111111', 'JEE Main CBT Mock 08', 'Mock 08', 'JEE Main Test Series', 'JEE', '2026-12-06', 528, 720, 76, 128),
  ('22222222-2222-4222-8222-222222222203', '11111111-1111-4111-8111-111111111111', 'All-India Mock Test 08', 'Mock 07', 'SankalpPrep National Test Series', 'NEET', '2026-11-29', 512, 720, 74, 141),
  ('22222222-2222-4222-8222-222222222204', '11111111-1111-4111-8111-111111111111', 'Chemistry Inorganic Quiz 04', 'Mock 06', 'SankalpPrep Chapter Series', 'NEET', '2026-11-22', 508, 720, 73, 136),
  ('22222222-2222-4222-8222-222222222205', '11111111-1111-4111-8111-111111111111', 'JEE Advanced Part Test 03', 'Mock 05', 'JEE Advanced Test Series', 'JEE', '2026-11-15', 495, 720, 71, 150),
  ('22222222-2222-4222-8222-222222222206', '11111111-1111-4111-8111-111111111111', 'All-India Mock Test 07', 'Mock 04', 'SankalpPrep National Test Series', 'NEET', '2026-11-08', 462, 720, 68, 168),
  ('22222222-2222-4222-8222-222222222207', '11111111-1111-4111-8111-111111111111', 'JEE Main CBT Mock 07', 'Mock 03', 'JEE Main Test Series', 'JEE', '2026-11-01', 448, 720, 66, 179),
  ('22222222-2222-4222-8222-222222222208', '11111111-1111-4111-8111-111111111111', 'All-India Mock Test 06', 'Mock 02', 'SankalpPrep National Test Series', 'NEET', '2026-10-25', 436, 720, 65, 184),
  ('22222222-2222-4222-8222-222222222209', '11111111-1111-4111-8111-111111111111', 'All-India Mock Test 05', 'Mock 01', 'SankalpPrep National Test Series', 'NEET', '2026-10-18', 421, 720, 63, 196)
on conflict (id) do nothing;

insert into public.mock_subject_scores (mock_test_id, subject, score, max_score) values
  ('22222222-2222-4222-8222-222222222201', 'Physics', 138, 180),
  ('22222222-2222-4222-8222-222222222201', 'Chemistry', 152, 180),
  ('22222222-2222-4222-8222-222222222201', 'Biology', 250, 360),
  ('22222222-2222-4222-8222-222222222202', 'Physics', 128, 180),
  ('22222222-2222-4222-8222-222222222202', 'Chemistry', 140, 180),
  ('22222222-2222-4222-8222-222222222202', 'Biology', 260, 360),
  ('22222222-2222-4222-8222-222222222203', 'Physics', 122, 180),
  ('22222222-2222-4222-8222-222222222203', 'Chemistry', 138, 180),
  ('22222222-2222-4222-8222-222222222203', 'Biology', 252, 360)
on conflict (mock_test_id, subject) do nothing;

insert into public.doubts (id, student_id, subject, title, created_at) values
  ('33333333-3333-4333-8333-333333333301', '11111111-1111-4111-8111-111111111111', 'Physics', 'Ray optics — apparent depth at oblique angles', now() - interval '150 minutes'),
  ('33333333-3333-4333-8333-333333333302', '11111111-1111-4111-8111-111111111111', 'Chemistry', 'Hybridisation in SF4 and ClF3', now() - interval '1 day 3 hours'),
  ('33333333-3333-4333-8333-333333333303', '11111111-1111-4111-8111-111111111111', 'Chemistry', 'Sign of entropy change in isothermal expansion', now() - interval '2 days 2 hours'),
  ('33333333-3333-4333-8333-333333333304', '11111111-1111-4111-8111-111111111111', 'Mathematics', 'Choosing u and dv in integration by parts', now() - interval '4 days 3 hours')
on conflict (id) do nothing;

insert into public.doubt_messages (doubt_id, sender, body, created_at) values
  ('33333333-3333-4333-8333-333333333301', 'student', 'Sir, in ray optics, why does the apparent depth formula change when viewed from an oblique angle rather than normal incidence?', now() - interval '150 minutes'),
  ('33333333-3333-4333-8333-333333333301', 'teacher', 'Good question, Rahul. At oblique angles, paraxial approximations break down and wavefronts refract differently across the interface. Check module 4 notes.', now() - interval '148 minutes'),
  ('33333333-3333-4333-8333-333333333301', 'student', 'Understood, I will revise the Snell''s law derivation for non-paraxial rays right away. Thank you!', now() - interval '146 minutes'),
  ('33333333-3333-4333-8333-333333333302', 'student', 'Why is SF4 see-saw shaped when it has sp3d hybridisation? Should it not be trigonal bipyramidal?', now() - interval '1 day 2 hours 50 minutes'),
  ('33333333-3333-4333-8333-333333333302', 'teacher', 'The lone pair occupies an equatorial position to reduce repulsion. That leaves two axial and two equatorial bonds — the see-saw shape.', now() - interval '1 day 2 hours 30 minutes'),
  ('33333333-3333-4333-8333-333333333303', 'student', 'For an ideal gas expanding isothermally into vacuum, is the entropy change zero because q = 0?', now() - interval '2 days 1 hour 50 minutes'),
  ('33333333-3333-4333-8333-333333333303', 'teacher', 'No. Entropy is a state function. Use the reversible path: ΔS = nR ln(V2/V1). Free expansion is irreversible, so q = 0 does not mean ΔS = 0.', now() - interval '2 days 1 hour 35 minutes'),
  ('33333333-3333-4333-8333-333333333304', 'student', 'What is the fastest way to pick u and dv for integration by parts?', now() - interval '4 days 2 hours 50 minutes'),
  ('33333333-3333-4333-8333-333333333304', 'teacher', 'Use the ILATE order: Inverse, Logarithmic, Algebraic, Trigonometric, Exponential. Pick u as the first one that appears.', now() - interval '4 days 2 hours 35 minutes')
on conflict do nothing;

insert into public.study_activity (student_id, week_index, day_index, level)
select
  '11111111-1111-4111-8111-111111111111',
  w,
  d,
  case when (w * 7 + d * 3) % 11 = 0 then 0 else 1 + ((w * 3 + d * 5) % 4) end
from generate_series(0, 11) as w
cross join generate_series(0, 6) as d
on conflict (student_id, week_index, day_index) do nothing;
