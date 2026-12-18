// Real CBSE Class 10 Mathematics Standard (041) questions, session 2026-27.
// Source: official CBSE sample question paper and marking scheme
// (cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/MathsStandard-SQP.pdf).

const objectiveQuestions = [
  {
    id: 'm1',
    topic: 'Real Numbers',
    q: 'The greatest number which divides both 134 and 188, leaving remainders 4 and 6 respectively, is:',
    options: ['13', '26', '39', '65'],
    answer: 1,
    explain: 'Subtract the remainders: 134 − 4 = 130 and 188 − 6 = 182. HCF(130, 182) = 26.',
    source: 'CBSE SQP 2026-27 · Q1'
  },
  {
    id: 'm2',
    topic: 'Polynomials',
    q: 'If f(x) = px² + qx + r, p ≠ 0 and p + r = q, then one of the zeroes of f(x) is:',
    options: ['q/p', 'r/p', '−r/p', '−q/p'],
    answer: 2,
    explain: 'Put q = p + r: f(x) = px² + (p + r)x + r = (x + 1)(px + r). The zeroes are −1 and −r/p.',
    source: 'CBSE SQP 2026-27 · Q2'
  },
  {
    id: 'm3',
    topic: 'Pair of Linear Equations',
    q: 'Tarun solved a pair of linear equations and found their only point of intersection as (5, −1). One of the lines was x − y = 6.\nWhich of the following could have been the other line?\nI: 3x − 3y = 18\nII: 2x − 3y = 13\nIII: 2x − 3y = 16',
    options: ['I only', 'II only', 'I and II', 'II and III'],
    answer: 1,
    explain: '(5, −1) also lies on 3x − 3y = 18, but that is the same line as x − y = 6, so there would be infinite solutions. Only 2x − 3y = 13 gives one point of intersection.',
    source: 'CBSE SQP 2026-27 · Q3'
  },
  {
    id: 'm4',
    topic: 'Quadratic Equations',
    q: 'If (1 − p) is a root of the quadratic equation x² + px + 1 − p = 0, then its roots are:',
    options: ['0, 1', '−1, 1', '0, −1', '−1, 2'],
    answer: 2,
    explain: 'Substituting x = 1 − p gives p = 1. The equation becomes x² + x = 0, so x(x + 1) = 0. The roots are 0 and −1.',
    source: 'CBSE SQP 2026-27 · Q4'
  },
  {
    id: 'm5',
    topic: 'Arithmetic Progressions',
    q: 'The middle term of the A.P. 10, 7, 4, ..., −62 is:',
    options: ['−26', '−29', '−32', '−35'],
    answer: 0,
    explain: '−62 = 10 + (n − 1)(−3) gives n = 25. The middle term is the 13th term: a₁₃ = 10 + 12(−3) = −26.',
    source: 'CBSE SQP 2026-27 · Q5'
  },
  {
    id: 'm6',
    topic: 'Triangles',
    q: 'The perimeters of two similar triangles are 56 cm and 70 cm. If one side of the first triangle is 14 cm, then the corresponding side of the second triangle is:',
    options: ['5 cm', '7.5 cm', '10 cm', '17.5 cm'],
    answer: 3,
    explain: 'Ratio of perimeters equals ratio of corresponding sides: 56/70 = 14/x, so x = 14 × 70/56 = 17.5 cm.',
    source: 'CBSE SQP 2026-27 · Q6'
  },
  {
    id: 'm7',
    topic: 'Coordinate Geometry',
    q: 'The point which lies on the perpendicular bisector of the line segment joining A(−3, −4) and B(3, 4) is:',
    options: ['(0, 0)', '(0, 3)', '(3, 0)', '(0, 4)'],
    answer: 0,
    explain: 'The perpendicular bisector passes through the midpoint of AB. Midpoint = ((−3 + 3)/2, (−4 + 4)/2) = (0, 0).',
    source: 'CBSE SQP 2026-27 · Q7'
  },
  {
    id: 'm8',
    topic: 'Trigonometry',
    q: 'If tan (A + B) = √3 and tan (A − B) = 1/√3, 0° < A + B < 90° and A > B, then the values of A and B are:',
    options: ['60°, 30°', '60°, 45°', '45°, 15°', '60°, 15°'],
    answer: 2,
    explain: 'tan(A + B) = √3 gives A + B = 60°. tan(A − B) = 1/√3 gives A − B = 30°. Adding and subtracting: A = 45°, B = 15°.',
    source: 'CBSE SQP 2026-27 · Q8'
  },
  {
    id: 'm9',
    topic: 'Probability',
    q: 'T-shirts marked with numbers 4 to 99 are placed in a box. Gunika randomly takes out one T-shirt. The probability that she gets a T-shirt marked with a number that is either a perfect square or a perfect cube is:',
    options: ['1/12', '1/32', '11/96', '5/48'],
    answer: 3,
    explain: 'Total outcomes = 96. Perfect squares: 4, 9, 16, 25, 36, 49, 64, 81. Perfect cubes: 8, 27, 64. Common: 64. Favourable = 8 + 3 − 1 = 10. P = 10/96 = 5/48.',
    source: 'CBSE SQP 2026-27 · Q9'
  },
  {
    id: 'm10',
    topic: 'Areas Related to Circles',
    q: 'The diameter of a car wheel is 21 cm. The number of complete revolutions it will make in moving 66 km is:',
    options: ['10⁴', '10⁵', '10⁶', '10⁷'],
    answer: 1,
    explain: 'Circumference = (22/7) × 21 = 66 cm. Distance = 66 km = 66 × 10⁵ cm. Revolutions = (66 × 10⁵)/66 = 10⁵.',
    source: 'CBSE SQP 2026-27 · Q10'
  },
  {
    id: 'm11',
    topic: 'Surface Areas and Volumes',
    q: 'Two cubes each of volume 64 cm³ are joined end to end to form a solid. The surface area of the resultant cuboid is:',
    options: ['192 cm²', '160 cm²', '96 cm²', '80 cm²'],
    answer: 1,
    explain: 'Side of each cube = 4 cm. The cuboid is 8 cm × 4 cm × 4 cm. TSA = 2(8×4 + 4×4 + 8×4) = 2(32 + 16 + 32) = 160 cm².',
    source: 'CBSE SQP 2026-27 · Q11'
  },
  {
    id: 'm12',
    topic: 'Statistics',
    q: 'The mean age of a combined group of men and women is 35 years. The mean ages of the men and women are 38 years and 30 years respectively. The percentage of women in the group is:',
    options: ['15', '25.5', '35', '37.5'],
    answer: 3,
    explain: '(38x + 30y)/(x + y) = 35 gives 3x = 5y, so x : y = 5 : 3. Percentage of women = 3/8 × 100 = 37.5%.',
    source: 'CBSE SQP 2026-27 · Q12'
  },
  {
    id: 'm13',
    topic: 'Probability',
    q: 'Two dice are rolled simultaneously. The probability of getting a number less than 4 on each die is:',
    options: ['1/4', '1/9', '1/36', '1/6'],
    answer: 0,
    explain: 'Total outcomes = 36. Favourable outcomes: (1,1) to (3,3) in 3 × 3 = 9 ways. P = 9/36 = 1/4.',
    source: 'CBSE SQP 2026-27 · Q13'
  },
  {
    id: 'm14',
    topic: 'Coordinate Geometry',
    q: 'PM is a median of △PQR with vertices P(5, −6), Q(6, 4) and R(0, 0). The length of PM is:',
    options: ['2√17 units', '2√15 units', '√101 units', '10 units'],
    answer: 0,
    explain: 'M is the midpoint of QR = (3, 2). PM = √((5 − 3)² + (−6 − 2)²) = √(4 + 64) = √68 = 2√17 units.',
    source: 'CBSE SQP 2026-27 · Q14'
  },
  {
    id: 'm15',
    topic: 'Areas Related to Circles',
    q: 'The arc of a circle is of length 6π cm and the sector it bounds has an area of 24π cm². The radius of the circle is:',
    options: ['4 cm', '8 cm', '16 cm', '18 cm'],
    answer: 1,
    explain: 'Area of sector = (1/2) × l × r, so 24π = (1/2) × 6π × r. This gives r = 8 cm.',
    source: 'CBSE SQP 2026-27 · Q15'
  },
  {
    id: 'm16',
    topic: 'Statistics',
    q: 'The mean and median of a data set are 35.5 and 32 respectively. The value of the mode for this data is:',
    options: ['23', '26', '25', '30'],
    answer: 2,
    explain: 'Mode = 3 × Median − 2 × Mean = 3(32) − 2(35.5) = 96 − 71 = 25.',
    source: 'CBSE SQP 2026-27 · Q16'
  },
  {
    id: 'm17',
    topic: 'Trigonometry',
    q: 'A flying kite is tied to a point on the ground with a string 52 m long. The string makes an angle θ with the ground such that tan θ = 12/5. The height of the kite above the ground is:',
    options: ['40 m', '45.5 m', '48 m', '50 m'],
    answer: 2,
    explain: 'tan θ = 12/5 gives sin θ = 12/13. Height = 52 × 12/13 = 48 m.',
    source: 'CBSE SQP 2026-27 · Q17'
  },
  {
    id: 'm18',
    topic: 'Probability',
    q: '2 cards of diamonds and 4 cards of spades are missing from a pack of 52 cards. A card is drawn at random from this pack. The probability of getting a heart is:',
    options: ['13/52', '13/46', '11/52', '11/46'],
    answer: 1,
    explain: 'Cards left = 52 − (2 + 4) = 46. All 13 hearts are present, so P(heart) = 13/46.',
    source: 'CBSE SQP 2026-27 · Q18'
  },
  {
    id: 'm19',
    topic: 'Coordinate Geometry',
    q: 'Assertion (A): If three vertices of a parallelogram taken in order are (−1, −6), (2, −5) and (7, 2), then its fourth vertex is (4, 1).\nReason (R): Diagonals of a parallelogram bisect each other.',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is not the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true'
    ],
    answer: 0,
    explain: 'Using diagonals bisect each other: fourth vertex = (−1 + 7 − 2, −6 + 2 + 5) = (4, 1). Both statements are true and R explains A.',
    source: 'CBSE SQP 2026-27 · Q19'
  },
  {
    id: 'm20',
    topic: 'Polynomials',
    q: 'Assertion (A): If the zeroes of the polynomial (2k − 1)x² + 4x − 3 are reciprocal of each other, then k = −1.\nReason (R): If a = c, then the zeroes of the polynomial ax² + bx + c, a ≠ 0, are reciprocal of each other.',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is not the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true'
    ],
    answer: 0,
    explain: 'Zeroes are reciprocal when a = c: 2k − 1 = −3 gives k = −1. Both statements are true and R explains A.',
    source: 'CBSE SQP 2026-27 · Q20'
  }
];

const subjectiveSections = [
  { id: 'B', name: 'Section B · Very Short Answer', note: '2 marks each. Show the main steps.', questions: 5, marks: 10 },
  { id: 'C', name: 'Section C · Short Answer', note: '3 marks each. Give full working or proof.', questions: 6, marks: 18 },
  { id: 'D', name: 'Section D · Long Answer', note: '5 marks each. Show every step.', questions: 4, marks: 20 },
  { id: 'E', name: 'Section E · Case Study', note: '4 marks each. Answer all parts.', questions: 3, marks: 12 }
];

const subjectiveQuestions = [
  // ---------- Section B (2 marks each) ----------
  {
    id: 'ms1',
    number: 1,
    section: 'B',
    marks: 2,
    q: 'A hall has a length of 9.75 m, breadth of 6.75 m and height of 5.25 m. What is the length of the longest unmarked ruler that can exactly measure the dimensions of the hall?',
    model:
      'Convert to cm: 975 cm, 675 cm, 525 cm.\n975 = 3 × 5² × 13, 675 = 3³ × 5², 525 = 3 × 5² × 7.\nHCF(975, 675, 525) = 3 × 5² = 75.\nThe longest ruler is 75 cm, or 0.75 m.',
    keyPoints: [
      { label: 'Uses HCF of 975, 675 and 525', any: ['hcf', '975', '675', '525'] },
      { label: 'Answer 75 cm (0.75 m)', re: [/\b75\b/] }
    ],
    source: 'CBSE SQP 2026-27 · Q21(A)'
  },
  {
    id: 'ms2',
    number: 2,
    section: 'B',
    marks: 2,
    q: 'ABCD is a trapezium in which AB is parallel to DC and its diagonals intersect each other at O. Show that AO/BO = CO/DO.',
    model:
      'In △AOB and △COD:\n∠OAB = ∠OCD (alternate interior angles, AB ∥ DC)\n∠OBA = ∠ODC (alternate interior angles)\n∠AOB = ∠COD (vertically opposite angles)\nSo △AOB ~ △COD (AA criterion).\nHence AO/CO = BO/DO, which gives AO/BO = CO/DO.',
    keyPoints: [
      { label: 'Pair of equal alternate angles (AB ∥ DC)', any: ['alternate', 'oab', 'ocd', 'oba', 'odc'] },
      { label: 'Triangles are similar (AA)', any: ['similar', 'aa'] },
      { label: 'Ratio from similarity (AO/BO = CO/DO)', any: ['ao/co', 'ao/bo', 'co/do', 'bo/do', 'proportion'] }
    ],
    source: 'CBSE SQP 2026-27 · Q22(A)'
  },
  {
    id: 'ms3',
    number: 3,
    section: 'B',
    marks: 2,
    q: 'If tan θ = 1/5, then find the value of (cosec²θ − sec²θ)/(cosec²θ + sec²θ).',
    model:
      'cot θ = 5.\nsec²θ = 1 + tan²θ = 1 + 1/25 = 26/25.\ncosec²θ = 1 + cot²θ = 1 + 25 = 26.\n(cosec²θ − sec²θ)/(cosec²θ + sec²θ) = (26 − 26/25)/(26 + 26/25) = 24/26 = 12/13.',
    keyPoints: [
      { label: 'sec²θ = 26/25', re: [/26\s*\/\s*25/, /\b1\.04\b/] },
      { label: 'cosec²θ = 26', re: [/cosec\S*\s*=\s*26\b/, /\b26\b/] },
      { label: 'Answer 12/13', re: [/12\s*\/\s*13/, /\b0\.92/] }
    ],
    source: 'CBSE SQP 2026-27 · Q23'
  },
  {
    id: 'ms4',
    number: 4,
    section: 'B',
    marks: 2,
    q: 'Find the area of a sector of a circle with diameter 28 cm, if the length of the corresponding arc is 22 cm.',
    model: 'Radius r = 28/2 = 14 cm.\nArea of sector = (1/2) × l × r = (1/2) × 22 × 14 = 154 cm².',
    keyPoints: [
      { label: 'Radius = 14 cm', any: ['14'] },
      { label: 'Formula Area = 1/2 × l × r', any: ['1/2', 'half', 'l × r', 'length of arc'] },
      { label: 'Answer 154 cm²', re: [/\b154\b/] }
    ],
    source: 'CBSE SQP 2026-27 · Q24'
  },
  {
    id: 'ms5',
    number: 5,
    section: 'B',
    marks: 2,
    q: 'Two dice are thrown simultaneously. Find the probability that the product of the numbers appearing on them is a prime number.',
    model:
      'Total outcomes = 36.\nThe product is prime only when one die shows 1 and the other shows a prime (2, 3 or 5).\nFavourable outcomes: (1,2), (1,3), (1,5), (2,1), (3,1), (5,1) = 6.\nP = 6/36 = 1/6.',
    keyPoints: [
      { label: 'Total outcomes = 36', re: [/\b36\b/] },
      { label: 'Favourable outcomes = 6', re: [/\b6\b/] },
      { label: 'Answer 1/6', re: [/1\s*\/\s*6\b/] }
    ],
    source: 'CBSE SQP 2026-27 · Q25'
  },

  // ---------- Section C (3 marks each) ----------
  {
    id: 'ms6',
    number: 6,
    section: 'C',
    marks: 3,
    q: 'Given that √3 is an irrational number, prove that (2 + 3√3) is an irrational number.',
    model:
      'Let us assume 2 + 3√3 is a rational number.\nThen 2 + 3√3 = a/b, where a and b are integers and b ≠ 0.\nSo 3√3 = a/b − 2 = (a − 2b)/b, which gives √3 = (a − 2b)/(3b).\nThe right side is a rational number, so √3 would be rational.\nThis contradicts the fact that √3 is irrational.\nSo our assumption is wrong, and 2 + 3√3 is irrational.',
    keyPoints: [
      { label: 'Assumes 2 + 3√3 is rational = a/b', any: ['assume', 'a/b', 'rational'] },
      { label: 'Shows √3 is rational', any: ['contradict', 'irrational'] },
      { label: 'Conclusion: 2 + 3√3 is irrational', any: ['hence', 'therefore', 'irrational', 'assumption'] }
    ],
    source: 'CBSE SQP 2026-27 · Q26'
  },
  {
    id: 'ms7',
    number: 7,
    section: 'C',
    marks: 3,
    q: 'If α and β are the zeroes of the quadratic polynomial 2x² − 8x + 5, find the value of (α + 1/β)(β + 1/α).',
    model:
      'α + β = 8/2 = 4 and αβ = 5/2.\n(α + 1/β)(β + 1/α) = αβ + 1 + 1 + 1/(αβ) = αβ + 2 + 1/(αβ).\n= 5/2 + 2 + 2/5 = (25 + 20 + 4)/10 = 49/10.',
    keyPoints: [
      { label: 'α + β = 4', re: [/\b4\b/] },
      { label: 'αβ = 5/2', re: [/5\s*\/\s*2/, /\b2\.5\b/] },
      { label: 'Simplifies to αβ + 2 + 1/(αβ)', any: ['αβ', 'ab', '1/', '2'] },
      { label: 'Answer 49/10 (4.9)', re: [/49\s*\/\s*10/, /\b4\.9\b/] }
    ],
    source: 'CBSE SQP 2026-27 · Q27'
  },
  {
    id: 'ms8',
    number: 8,
    section: 'C',
    marks: 3,
    q: 'Ridhi drew a polygon with n sides. The smallest exterior angle is 8° and each subsequent exterior angle is 4° more than the previous one. Find the number of sides of the polygon.',
    model:
      'The exterior angles form an A.P. with a = 8 and d = 4.\nSum of all exterior angles of a polygon = 360°.\nSₙ = n/2 [2(8) + (n − 1)4] = 360\nn(n + 3) = 180, so n² + 3n − 180 = 0.\n(n + 15)(n − 12) = 0, so n = 12 (n = −15 is rejected).\nThe polygon has 12 sides.',
    keyPoints: [
      { label: 'Exterior angles are in A.P. and sum to 360°', any: ['360', 'a.p', 'ap', 'exterior'] },
      { label: 'Equation n² + 3n − 180 = 0', any: ['n2', 'n²', '3n', '180'] },
      { label: 'Answer 12 sides', re: [/\b12\b/] }
    ],
    source: 'CBSE SQP 2026-27 · Q28(A)'
  },
  {
    id: 'ms9',
    number: 9,
    section: 'C',
    marks: 3,
    q: 'Prove that a parallelogram circumscribing a circle is a rhombus.',
    model:
      'Let ABCD be a parallelogram touching the circle at P, Q, R and S.\nTangents from an external point are equal, so AS = AR, BS = BP, CQ = CP and DQ = DR.\nAdding: AS + BS + CQ + DQ = AR + BP + CP + DR, so AB + CD = AD + BC.\nIn a parallelogram AB = CD and AD = BC, so 2AB = 2AD, hence AB = AD.\nAdjacent sides are equal, so ABCD is a rhombus.',
    keyPoints: [
      { label: 'Equal tangents from each vertex (AS = AR etc.)', any: ['tangent', 'as = ar', 'equal'] },
      { label: 'AB + CD = AD + BC', any: ['ab + cd', 'ad + bc', 'ab+cd', 'ad+bc'] },
      { label: 'AB = AD, so it is a rhombus', any: ['rhombus', 'adjacent sides'] }
    ],
    source: 'CBSE SQP 2026-27 · Q29'
  },
  {
    id: 'ms10',
    number: 10,
    section: 'C',
    marks: 3,
    q: 'In what ratio does the x-axis divide the line segment joining the points (−4, −6) and (−1, 7)? Also, find the coordinates of the point of division.',
    model:
      'Let the x-axis divide AB at P(x, 0) in the ratio k : 1.\nUsing the section formula for the y-coordinate: (7k − 6)/(k + 1) = 0, so k = 6/7.\nRatio = 6 : 7.\nx = (−4 × 7 + (−1) × 6)/13 = −34/13.\nPoint of division = (−34/13, 0).',
    keyPoints: [
      { label: 'Takes ratio k : 1 and y = 0', any: ['k : 1', 'k:1', 'y = 0', 'x-axis', 'ratio'] },
      { label: 'Ratio 6 : 7', re: [/6\s*:\s*7/] },
      { label: 'Point (−34/13, 0)', re: [/34\s*\/\s*13/, /34\s*\/\s*13/] }
    ],
    source: 'CBSE SQP 2026-27 · Q30'
  },
  {
    id: 'ms11',
    number: 11,
    section: 'C',
    marks: 3,
    q: 'During a maths class, Ms. Isha asked students to simplify:\ncos θ/(1 − sin θ) + (1 − sin θ)/cos θ\nJyoti wrote: = [cos²θ + (1 − sin θ)²]/[(1 − sin θ) cos θ] and then replaced (1 − sin θ)² with cos²θ to get 2cos θ/(1 − sin θ).\nIdentify the step where Jyoti made an error, correct it and find the correct answer.',
    model:
      'Jyoti\'s error is replacing (1 − sin θ)² with cos²θ.\nActually (1 − sin θ)² = 1 − 2 sin θ + sin²θ = 2 − 2 sin θ = 2(1 − sin θ).\nSo the expression = 2(1 − sin θ)/[(1 − sin θ) cos θ] = 2/cos θ = 2 sec θ.',
    keyPoints: [
      { label: 'Identifies the wrong step (cos²θ + (1−sinθ)² written as 2cos²θ)', any: ['error', 'wrong', 'step', 'cos2', 'cos²'] },
      { label: 'Correct expansion: (1 − sinθ)² = 1 − 2sinθ + sin²θ = 2(1 − sinθ)', any: ['1 - 2', '1 − 2', '2(1', '2 - 2', '2 − 2'] },
      { label: 'Answer 2 sec θ', any: ['2 sec', '2/cos', '2 / cos', 'sec θ', 'secθ'] }
    ],
    source: 'CBSE SQP 2026-27 · Q31(A)'
  },

  // ---------- Section D (5 marks each) ----------
  {
    id: 'ms12',
    number: 12,
    section: 'D',
    marks: 5,
    q: 'In a rectangular park measuring 50 m × 40 m, the gram panchayat plans to construct a rectangular swimming pool in the middle, surrounded by a uniform-width grass strip throughout the park. Find the dimensions of the swimming pool, if the area of the grassy strip is 1184 m².',
    model:
      'Let the width of the grass strip be x m.\nPool length = 50 − 2x, pool breadth = 40 − 2x.\nArea of pool = 50 × 40 − 1184 = 2000 − 1184 = 816 m².\n(50 − 2x)(40 − 2x) = 816\n2000 − 180x + 4x² = 816\n4x² − 180x + 1184 = 0, so x² − 45x + 296 = 0.\nx = (45 ± √(2025 − 1184))/2 = (45 ± 29)/2.\nx = 8 or x = 37 (rejected, because 40 − 2x must be positive).\nPool dimensions: 50 − 16 = 34 m and 40 − 16 = 24 m.',
    keyPoints: [
      { label: 'Takes strip width x and pool sides 50 − 2x, 40 − 2x', any: ['50 - 2x', '50 − 2x', '40 - 2x', '40 − 2x', 'x'] },
      { label: 'Area of pool = 816 m²', re: [/\b816\b/] },
      { label: 'Quadratic x² − 45x + 296 = 0', any: ['45x', '296', 'x2', 'x²'] },
      { label: 'x = 8 (rejects 37)', re: [/\b8\b/] },
      { label: 'Pool is 34 m × 24 m', re: [/\b34\b/] }
    ],
    source: 'CBSE SQP 2026-27 · Q32'
  },
  {
    id: 'ms13',
    number: 13,
    section: 'D',
    marks: 5,
    q: 'Prove that a line drawn parallel to one side of a triangle to intersect the other two sides in distinct points divides the other two sides in the same ratio. Using this theorem, show that in trapezium PQRS with PQ ∥ SR, where X on PS and Y on QR and XY ∥ PQ, PX/XS = QY/YR.',
    model:
      'Basic Proportionality Theorem: In △ABC, if DE ∥ BC, then AD/DB = AE/EC.\nProof: Join BE and CD. ar(△ADE)/ar(△BDE) = AD/DB (same height from E).\nar(△ADE)/ar(△CDE) = AE/EC (same height from D).\n△BDE and △CDE lie on the same base DE and between the same parallels DE and BC, so ar(△BDE) = ar(△CDE).\nHence AD/DB = AE/EC.\nApplication: In trapezium PQRS, PQ ∥ SR and XY ∥ PQ, so XY ∥ SR. Join SQ, meeting XY at O.\nIn △PQS, XO ∥ PQ, so PX/XS = SO/OQ (by BPT).\nIn △SQR, OY ∥ SR, so SO/OQ = QY/YR (by BPT).\nFrom both results, PX/XS = QY/YR.',
    keyPoints: [
      { label: 'BPT statement: DE ∥ BC gives AD/DB = AE/EC', any: ['bpt', 'basic proportionality', 'ad/db', 'ae/ec', 'parallel'] },
      { label: 'Proof uses areas of triangles or similar triangles', any: ['area', 'similar', 'ar(', 'same height'] },
      { label: 'Joins SQ (diagonal) meeting XY at O', any: ['sq', 'diagonal', 'join'] },
      { label: 'In △PQS: PX/XS = SO/OQ', any: ['so/oq', 'px/xs'] },
      { label: 'In △SQR: SO/OQ = QY/YR, hence PX/XS = QY/YR', any: ['qy/yr', 'hence', 'therefore'] }
    ],
    source: 'CBSE SQP 2026-27 · Q33'
  },
  {
    id: 'ms14',
    number: 14,
    section: 'D',
    marks: 5,
    q: 'A tent is in the shape of a cylinder surmounted by a conical top. The height and radius of the cylindrical part are 3 m and 14 m. The total height of the tent is 13.5 m. Find the area of the canvas required, keeping a provision of 26 m² for stitching and wastage. Also, find the cost of the canvas at ₹250 per m².',
    model:
      'Radius r = 14 m. Cylinder height h = 3 m. Cone height = 13.5 − 3 = 10.5 m.\nSlant height l = √(14² + 10.5²) = √(196 + 110.25) = √306.25 = 17.5 m.\nCSA of cylinder = 2πrh = 2 × (22/7) × 14 × 3 = 264 m².\nCSA of cone = πrl = (22/7) × 14 × 17.5 = 770 m².\nTotal canvas = 264 + 770 = 1034 m².\nWith wastage = 1034 + 26 = 1060 m².\nCost = 1060 × 250 = ₹2,65,000.',
    keyPoints: [
      { label: 'Slant height l = 17.5 m', re: [/\b17\.5\b/] },
      { label: 'CSA of cylinder = 264 m²', re: [/\b264\b/] },
      { label: 'CSA of cone = 770 m²', re: [/\b770\b/] },
      { label: 'Total canvas 1060 m² with wastage', re: [/\b1060\b/, /\b1034\b/] },
      { label: 'Cost ₹2,65,000', re: [/2,?65,?000/] }
    ],
    source: 'CBSE SQP 2026-27 · Q34(A)'
  },
  {
    id: 'ms15',
    number: 15,
    section: 'D',
    marks: 5,
    q: 'Manish is standing on level ground and observes a kite flying 200 m away from him at an angle of elevation of 30°. Mahesh, standing on the roof of a 50 m high building on the opposite side of the kite, observes the same kite at an angle of elevation of 45°. Find the distance between the kite and Mahesh.',
    model:
      'Let the height of the kite be h and the point below it on the ground be C.\nIn △ACM (Manish): sin 30° = h/200, so h = 200 × 1/2 = 100 m.\nMahesh is on a 50 m building, so the kite is 100 − 50 = 50 m above his level.\nIn the triangle for Mahesh, tan 45° = 50/d, so d = 50 m (horizontal distance).\nDistance from Mahesh to the kite = √(50² + 50²) = 50√2 ≈ 70.7 m.',
    keyPoints: [
      { label: 'Height of kite = 100 m', re: [/\b100\b/] },
      { label: 'Uses 30°: sin 30° = 1/2', any: ['sin 30', '1/2', '30'] },
      { label: 'Kite is 50 m above Mahesh (tan 45° = 1)', any: ['45', '50'] },
      { label: 'Distance = 50√2 ≈ 70.7 m', re: [/50\s*(√|root|sqrt)\s*2/, /\b70\.7/] }
    ],
    source: 'CBSE SQP 2026-27 · Q35(A)'
  },

  // ---------- Section E · Case Study (4 marks each) ----------
  {
    id: 'ms16',
    number: 16,
    section: 'E',
    marks: 4,
    q: 'A company makes sanitizer bottles in two sizes, small and large. A small bottle costs ₹10 and a large bottle costs ₹15. In June, the company sold 1000 bottles and recorded a total sale of ₹12,750. In July, the price of each bottle was raised by ₹2. The company sold 2500 bottles and recorded a total sale of ₹34,250.\n(i) Write a linear equation in two variables for the June sale.\n(ii) Write a linear equation in two variables for the July sale.\n(iii) How many bottles of each type were sold in June?',
    model:
      '(i) Let x = small bottles and y = large bottles. June: x + y = 1000 and 10x + 15y = 12750.\n(ii) July prices: small ₹12, large ₹17. July: x + y = 2500 and 12x + 17y = 34250.\n(iii) From x + y = 1000, x = 1000 − y.\n10(1000 − y) + 15y = 12750 → 10000 + 5y = 12750 → y = 550, x = 450.\nIn June: 450 small bottles and 550 large bottles.',
    keyPoints: [
      { label: 'June: x + y = 1000 and 10x + 15y = 12750', any: ['12750', '10x', '15y'] },
      { label: 'July: x + y = 2500 and 12x + 17y = 34250', any: ['34250', '12x', '17y'] },
      { label: 'Small bottles = 450', re: [/\b450\b/] },
      { label: 'Large bottles = 550', re: [/\b550\b/] }
    ],
    source: 'CBSE SQP 2026-27 · Q36'
  },
  {
    id: 'ms17',
    number: 17,
    section: 'E',
    marks: 4,
    q: 'A circular meditation garden has radius 9 m. Arjun stands at a point P outside the garden, 18 m from the centre O, and draws two tangents PA and PB to the circle.\n(i) What is the measure of ∠OAP?\n(ii) Find the length of the tangent PA.\n(iii) Find the measure of ∠AOB.',
    model:
      '(i) A tangent is perpendicular to the radius at the point of contact, so ∠OAP = 90°.\n(ii) In right △OAP: PA² = OP² − OA² = 18² − 9² = 324 − 81 = 243.\nPA = √243 = 9√3 m ≈ 15.59 m.\n(iii) sin ∠OPA = OA/OP = 9/18 = 1/2, so ∠OPA = 30°. By symmetry ∠OPB = 30°, so ∠APB = 60°.\n∠AOB = 180° − ∠APB = 180° − 60° = 120°.',
    keyPoints: [
      { label: '∠OAP = 90° (tangent ⊥ radius)', any: ['90'] },
      { label: 'PA = 9√3 ≈ 15.59 m', re: [/9\s*(√|root|sqrt)\s*3/, /\b15\.59\b/, /\b15\.6\b/, /√243/] },
      { label: '∠OPA = 30°, so ∠APB = 60°', any: ['30', '60'] },
      { label: '∠AOB = 120°', re: [/\b120\b/] }
    ],
    source: 'CBSE SQP 2026-27 · Q37'
  },
  {
    id: 'ms18',
    number: 18,
    section: 'E',
    marks: 4,
    q: 'A school recorded marks (out of 50) of Class X students in a weekly test:\nMarks: 0–10, 10–20, 20–30, 30–40, 40–50\nNumber of students: 3, 6, 12, 15, 14\n(i) Identify the class with the most common performance range.\n(ii) Find the class interval containing the median.\n(iii) Find the mean of the data.',
    model:
      '(i) The highest frequency is 15, so the modal class is 30–40.\n(ii) Total frequency N = 3 + 6 + 12 + 15 + 14 = 50. N/2 = 25.\nCumulative frequencies: 3, 9, 21, 36, 50. The class containing 25 is 30–40.\n(iii) Mean = Σfᵢxᵢ / Σfᵢ, using midpoints 5, 15, 25, 35, 45.\nΣfᵢxᵢ = 3(5) + 6(15) + 12(25) + 15(35) + 14(45) = 15 + 90 + 300 + 525 + 630 = 1560.\nMean = 1560/50 = 31.2.',
    keyPoints: [
      { label: 'Modal class 30–40', re: [/30\s*[–-]\s*40/] },
      { label: 'Median class 30–40 (N/2 = 25)', re: [/\b25\b/, /\b50\b/] },
      { label: 'Σfᵢxᵢ = 1560', re: [/\b1560\b/] },
      { label: 'Mean = 31.2', re: [/\b31\.2\b/] }
    ],
    source: 'CBSE SQP 2026-27 · Q38'
  }
];

export default {
  id: 'maths',
  name: 'Mathematics',
  short: 'Maths',
  code: '041',
  label: 'Mathematics Standard (041)',
  accent: 'primary',
  papers: ['CBSE SQP 2026-27'],
  objectiveMinutes: 20,
  subjectiveMinutes: 150,
  objectiveQuestions,
  subjectiveSections,
  subjectiveQuestions
};
