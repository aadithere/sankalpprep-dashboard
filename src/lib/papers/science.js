// Real CBSE Class 10 Science (086) questions, session 2026-27.
// Source: official CBSE sample question paper and marking scheme
// (cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/Science-SQP.pdf).

const objectiveQuestions = [
  {
    id: 'sc1',
    topic: 'Life Processes',
    q: 'During photosynthesis, what happens to carbon dioxide and water as glucose is formed?',
    options: [
      'Carbon dioxide gains hydrogen, while water loses electrons.',
      'Carbon dioxide loses oxygen, while water gains oxygen.',
      'Carbon dioxide is oxidised, while water is reduced.',
      'Both carbon dioxide and water undergo reduction.'
    ],
    answer: 0,
    explain: 'Carbon dioxide is reduced to glucose: it gains hydrogen. Water is oxidised: it loses electrons and releases oxygen.',
    source: 'CBSE SQP 2026-27 · Q1'
  },
  {
    id: 'sc2',
    topic: 'Life Processes',
    q: 'Which of the following statements is incorrect about the experiment to show that sunlight is necessary for photosynthesis?',
    options: [
      'The leaf should be destarched before conducting the experiment.',
      'The leaf kept in darkness will show the presence of starch.',
      'The leaf exposed to sunlight will show the presence of starch.',
      'Starch is the end product of photosynthesis.'
    ],
    answer: 1,
    explain: 'A leaf kept in darkness cannot photosynthesise, so it will not show starch. That statement is incorrect.',
    source: 'CBSE SQP 2026-27 · Q2'
  },
  {
    id: 'sc3',
    topic: 'Life Processes',
    q: 'During urine formation, tubular reabsorption and secretion take place in the kidneys. Which set correctly lists substances that are reabsorbed?',
    options: ['Glucose and salts', 'Glucose and starch', 'Glycogen and salts', 'Glycogen and starch'],
    answer: 0,
    explain: 'Glucose and salts are useful and are reabsorbed from the filtrate back into the blood. Starch and glycogen are not present in the filtrate.',
    source: 'CBSE SQP 2026-27 · Q3'
  },
  {
    id: 'sc4',
    topic: 'How do Organisms Reproduce?',
    q: "In a controlled experiment, the anthers of a mustard plant's flowers were removed in the bud stage before they matured, and the bud was covered with a paper bag. What is the most likely result?",
    options: [
      'They will still produce seeds and fruit through self-pollination.',
      'They will attract more insects and produce larger flowers but no fruit.',
      'They will not produce any seeds or fruits.',
      'They will produce seeds and fruits that are genetically identical to the parent.'
    ],
    answer: 2,
    explain: 'Removing the anthers removes the male gametes, and the bag stops cross-pollination. So no pollination, seeds or fruit form.',
    source: 'CBSE SQP 2026-27 · Q4'
  },
  {
    id: 'sc5',
    topic: 'How do Organisms Reproduce?',
    q: 'The vas deferens and the oviduct are targets for surgical contraception (vasectomy and tubectomy). Which common biological event is prevented by blocking both these structures?',
    options: [
      'The production of gametes (sperm and egg).',
      'The implantation of the fertilised egg into the uterine wall.',
      'The successful meeting and fusion of the male and the female gametes.',
      'The release of hormones — testosterone and estrogen.'
    ],
    answer: 2,
    explain: 'Vasectomy blocks sperm and tubectomy blocks the egg. In both cases sperm and egg cannot meet and fuse.',
    source: 'CBSE SQP 2026-27 · Q5'
  },
  {
    id: 'sc6',
    topic: 'Heredity',
    q: 'The male gamete of an apple plant has seventeen chromosomes. What is the number of chromosomes in the female gamete and in the cells of the adult plant respectively?',
    options: ['17, 17', '17, 34', '34, 34', '34, 51'],
    answer: 1,
    explain: 'Both gametes are haploid, so the female gamete has 17 chromosomes. The adult plant is diploid: 17 × 2 = 34.',
    source: 'CBSE SQP 2026-27 · Q6'
  },
  {
    id: 'sc7',
    topic: 'Our Environment',
    q: 'A fish living in a pond feeds on small aquatic insect larvae. These larvae feed on green algae and small photosynthetic bacteria. What is the trophic level of the fish in this food chain?',
    options: ['Producer', 'Primary Consumer', 'Secondary Consumer', 'Tertiary Consumer'],
    answer: 2,
    explain: 'Algae and bacteria are producers, larvae are primary consumers, and the fish that eats the larvae is a secondary consumer.',
    source: 'CBSE SQP 2026-27 · Q7'
  },
  {
    id: 'sc8',
    topic: 'Life Processes',
    q: 'Assertion (A): The rate of breathing in aquatic organisms is much lower than in terrestrial organisms.\nReason (R): The amount of oxygen dissolved in water is less as compared to the amount of oxygen in air.',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is not the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true'
    ],
    answer: 3,
    explain: 'Aquatic animals breathe faster because water has less dissolved oxygen. So A is false, but R is true.',
    source: 'CBSE SQP 2026-27 · Q8'
  },
  {
    id: 'sc9',
    topic: 'Our Environment',
    q: 'Assertion (A): In an ecosystem, 1% of energy is available for transfer from one trophic level to the next.\nReason (R): An average of 10% of the food eaten by organisms is available for flow in the form of chemical energy.',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is not the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true'
    ],
    answer: 3,
    explain: 'About 10% of energy passes to the next trophic level, not 1%. So A is false and R is true.',
    source: 'CBSE SQP 2026-27 · Q9'
  },
  {
    id: 'sc10',
    topic: 'Chemical Reactions',
    q: 'Chameleons have crystals in their skin that reflect light and produce colour. By adjusting the spacing between these crystals, they alter the wavelengths of light reflected and change skin colour. The change in colour is a:',
    options: [
      'chemical change because change in colour takes place.',
      'chemical change because wavelength of reflected light changes.',
      'physical change because the space between crystals is adjusted.',
      'physical change because light is reflected by crystals.'
    ],
    answer: 2,
    explain: 'No new substance forms. Only the spacing between crystals changes, so it is a physical change.',
    source: 'CBSE SQP 2026-27 · Q17'
  },
  {
    id: 'sc11',
    topic: 'Acids, Bases and Salts',
    q: 'Rishita summarises the chlor-alkali process:\nI. Hydrogen — formed at cathode — used as a fuel\nII. Chlorine — formed at anode — used to make margarines\nIII. Sodium hydroxide — formed near cathode — used to make soap\nIV. Sodium hydroxide — formed near anode — used to make bleaching powder\nWhich options are correctly matched?',
    options: ['I, II and III', 'I and III', 'II and IV', 'I, II, III and IV'],
    answer: 1,
    explain: 'Hydrogen is formed at the cathode and used as fuel; sodium hydroxide forms near the cathode and is used to make soap. Chlorine is not used to make margarine and NaOH does not form near the anode.',
    source: 'CBSE SQP 2026-27 · Q18'
  },
  {
    id: 'sc12',
    topic: 'Carbon and its Compounds',
    q: 'Manjeet compares soap and detergent in hard water. Soap forms scum in hard water, while detergent lathers easily. Which inference is correct?',
    options: [
      'Ca²⁺ and Mg²⁺ ions react with soap to form insoluble compounds, whereas detergents do not form such insoluble salts.',
      'Soap is acidic, and detergents are basic.',
      'Soap reacts with Na⁺ ions in hard water to form scum, while detergents do not react with Na⁺ ions.',
      'Detergents form lather easily because they are ionic compounds and react with Ca²⁺ and Mg²⁺ ions, while soaps do not react with hard water.'
    ],
    answer: 0,
    explain: 'Hard water has Ca²⁺ and Mg²⁺ ions. They form insoluble scum with soap. Detergents form soluble salts, so they lather well.',
    source: 'CBSE SQP 2026-27 · Q19'
  },
  {
    id: 'sc13',
    topic: 'Acids, Bases and Salts',
    q: 'Which of the following salts contain water of crystallisation?\n(i) Plaster of Paris\n(ii) Washing soda\n(iii) Baking soda\n(iv) Gypsum',
    options: ['(i), (ii) and (iii)', '(i), (iii) and (iv)', '(ii), (iii) and (iv)', '(i), (ii) and (iv)'],
    answer: 3,
    explain: 'Plaster of Paris is CaSO₄·½H₂O, washing soda is Na₂CO₃·10H₂O and gypsum is CaSO₄·2H₂O. Baking soda (NaHCO₃) has no water of crystallisation.',
    source: 'CBSE SQP 2026-27 · Q20'
  },
  {
    id: 'sc14',
    topic: 'Carbon and its Compounds',
    q: 'The unsaturated hydrocarbon with three carbon atoms is:',
    options: ['propene', 'propane', 'pentane', 'pentene'],
    answer: 0,
    explain: 'Propene (C₃H₆) has three carbon atoms and a double bond, so it is unsaturated. Propane is saturated; pentane and pentene have five carbons.',
    source: 'CBSE SQP 2026-27 · Q21'
  },
  {
    id: 'sc15',
    topic: 'Chemical Reactions',
    q: 'A food label shows E304 and E307b added to flavoured biscuits. These are antioxidants. In the food industry, nitrogen is used as a/an:',
    options: ['preservative', 'oxidising agent', 'antioxidant', 'colouring agent'],
    answer: 2,
    explain: 'Nitrogen is an unreactive gas that stops oxidation of food. It works as an antioxidant.',
    source: 'CBSE SQP 2026-27 · Q22'
  },
  {
    id: 'sc16',
    topic: 'Metals and Non-metals',
    q: 'Electrical wires made of aluminium:',
    options: [
      'corrode easily as aluminium is a very reactive metal.',
      'corrode easily because porous flaky aluminium oxide is formed.',
      'do not corrode easily as aluminium oxide forms a protective layer.',
      'do not corrode easily as aluminium is less reactive than metals like sodium, magnesium and zinc.'
    ],
    answer: 2,
    explain: 'Aluminium reacts with air to form a thin oxide layer. This layer protects the metal inside from further corrosion.',
    source: 'CBSE SQP 2026-27 · Q23'
  },
  {
    id: 'sc17',
    topic: 'Acids, Bases and Salts',
    q: 'Assertion (A): Onion extract loses its smell when added to baking soda solution, whereas it retains its smell when added to lemon juice.\nReason (R): Onion acts as an olfactory indicator.',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is not the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true'
    ],
    answer: 1,
    explain: 'Both statements are true. Onion is an olfactory indicator, but the reason does not by itself explain why the smell goes in a base. The marking scheme answer is B.',
    source: 'CBSE SQP 2026-27 · Q24'
  },
  {
    id: 'sc18',
    topic: 'Light',
    q: 'A student wants to find the focal length of a convex lens using sunlight. Which procedure gives the most accurate result?',
    options: [
      'Move the lens close to a wall and measure the blurred circle.',
      'Hold the lens above a sheet of paper and adjust until the smallest, brightest spot is formed.',
      'Measure the thickness of the lens with a scale.',
      'Look through the lens at a distant object.'
    ],
    answer: 1,
    explain: 'Sunlight is parallel. The sharpest, brightest spot is formed at the focus, so the lens-to-paper distance equals the focal length.',
    source: 'CBSE SQP 2026-27 · Q30'
  },
  {
    id: 'sc19',
    topic: 'Electricity',
    q: 'An electrical appliance rated 1000 W is operated at 250 V. What current does it draw?',
    options: ['0.25 A', '2.5 A', '4.0 A', '10 A'],
    answer: 2,
    explain: 'I = P/V = 1000/250 = 4.0 A.',
    source: 'CBSE SQP 2026-27 · Q31'
  },
  {
    id: 'sc20',
    topic: 'Light',
    q: 'Assertion (A): The apparent depth of a coin in water is less than its real depth.\nReason (R): Light bends away from the normal when it travels from water to air.',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is not the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true'
    ],
    answer: 0,
    explain: 'When light leaves water into air it bends away from the normal. This makes the coin appear raised (shallower). Both are true and R explains A.',
    source: 'CBSE SQP 2026-27 · Q32'
  }
];

const subjectiveSections = [
  { id: 'A', name: 'Section A · Biology', note: 'Answer all questions. Write in simple English.', questions: 7, marks: 21 },
  { id: 'B', name: 'Section B · Chemistry', note: 'Write balanced equations where needed.', questions: 5, marks: 17 },
  { id: 'C', name: 'Section C · Physics', note: 'Show the formula and steps for numericals.', questions: 7, marks: 22 }
];

const subjectiveQuestions = [
  // ---------- Section A · Biology ----------
  {
    id: 'scs1',
    number: 1,
    section: 'A',
    marks: 2,
    q: 'A) Due to narrowing of the bile duct, the bile secretion from the liver to the small intestine was obstructed. How will the process of digestion be affected?\nB) How does the length of the intestine depend on the nature of food habit in different animals?',
    model:
      '(A) Bile makes the food alkaline for pancreatic enzymes and breaks fats into small globules. If the bile duct is blocked, fats are not digested properly.\n(B) Herbivores eating grass need a longer small intestine to digest cellulose. Meat is easy to digest, so carnivores like tigers have a shorter small intestine.',
    keyPoints: [
      { label: 'Bile makes food alkaline / helps pancreatic enzymes', any: ['alkaline', 'pancreatic'] },
      { label: 'Bile salts break fats into small globules; fats not digested well', any: ['fat', 'globule', 'emulsif'] },
      { label: 'Herbivores have a longer intestine for cellulose', any: ['herbivore', 'cellulose', 'longer'] },
      { label: 'Carnivores have a shorter intestine (meat is easy to digest)', any: ['carnivore', 'shorter', 'meat'] }
    ],
    source: 'CBSE SQP 2026-27 · Q10'
  },
  {
    id: 'scs2',
    number: 2,
    section: 'A',
    marks: 2,
    q: 'Which parts of the brain perform actions for which we do not have any thinking control? What are such actions called? Give two examples.',
    model:
      'The mid-brain and hind-brain control actions on which we have no thinking control. Such actions are called involuntary actions. Examples: blood pressure, salivation, vomiting (any two).',
    keyPoints: [
      { label: 'Mid-brain and hind-brain', any: ['mid-brain', 'midbrain', 'hind-brain', 'hindbrain'] },
      { label: 'Involuntary actions', any: ['involuntary'] },
      { label: 'Two examples (blood pressure, salivation, vomiting)', any: ['blood pressure', 'salivation', 'vomiting', 'heartbeat', 'heart beat'] }
    ],
    source: 'CBSE SQP 2026-27 · Q11(A)'
  },
  {
    id: 'scs3',
    number: 3,
    section: 'A',
    marks: 2,
    q: 'What changes are observed in the uterus after implantation of the young embryo in a human female?',
    model:
      'The uterine lining thickens and is richly supplied with blood vessels to nourish the embryo. A placental connection develops between the uterus and the embryo.',
    keyPoints: [
      { label: 'Uterine lining thickens', any: ['thicken', 'lining'] },
      { label: 'Rich blood supply to nourish the embryo', any: ['blood', 'nourish'] },
      { label: 'Placenta develops between uterus and embryo', any: ['placenta', 'placental'] }
    ],
    source: 'CBSE SQP 2026-27 · Q12'
  },
  {
    id: 'scs4',
    number: 4,
    section: 'A',
    marks: 3,
    q: 'How do muscles move at the cellular level and respond when processed messages are received from the brain?',
    model:
      'When a nerve impulse reaches the muscle, the muscle cells change their shape and become shorter.\nMuscle cells have special proteins that change both their shape and arrangement in response to nervous electrical impulses.\nThis new arrangement of proteins gives the muscle cell a shorter form, so the muscle moves.',
    keyPoints: [
      { label: 'Nerve impulse reaches the muscle', any: ['nerve', 'impulse', 'message'] },
      { label: 'Special proteins change shape and arrangement', any: ['protein', 'arrange', 'shape'] },
      { label: 'Muscle cells shorten', any: ['shorten', 'shorter', 'contract'] }
    ],
    source: 'CBSE SQP 2026-27 · Q13'
  },
  {
    id: 'scs5',
    number: 5,
    section: 'A',
    marks: 3,
    q: 'Study the food chain: Algae → Small insect larvae → Fish → Large fish.\n(A) The energy available at the fourth trophic level is 10 kJ. What is the energy available at the producer level?\n(B) Is it possible to have three more trophic levels in this food chain? Justify.\n(C) Which trophic level will have the most pesticide, if it washed into the water body from fields? Why?',
    model:
      '(A) Energy is 10% at each step. Producer = 10 kJ × 10 × 10 × 10 = 10,000 kJ.\n(B) No. Energy loss at each step is so large that very little usable energy would be left for more levels.\n(C) The large fish (fourth trophic level). Pesticides are not broken down, so they collect and increase in amount at each higher level (biological magnification).',
    keyPoints: [
      { label: 'Producer energy = 10,000 kJ', re: [/10,?000/] },
      { label: 'No, too much energy is lost at each step', any: ['energy', 'loss', 'lost', 'no'] },
      { label: 'Large fish / highest trophic level', any: ['large fish', 'fourth', 'highest', 'top'] },
      { label: 'Biological magnification', any: ['magnification', 'accumulat', 'increases', 'concentrat'] }
    ],
    source: 'CBSE SQP 2026-27 · Q14'
  },
  {
    id: 'scs6',
    number: 6,
    section: 'A',
    marks: 4,
    q: 'Neha crossed a pea plant with white flowers (vv) with a pea plant with violet flowers (VV).\n(A) What percentage of plants in F1 and F2 will have violet flowers? Give a reason.\n(B) In a second experiment she crossed violet tall (VVTT) with white short (vvtt). What percentage of F2 plants will be tall with white flowers?\n(D) What percentage of plants in F1 and F2 of the second experiment will be short with white flowers? Give a reason.',
    model:
      '(A) F1: 100% violet (Vv). F2: 75% violet (1/4 VV and 2/4 Vv) because violet is the dominant trait.\n(B) 3/16 or 18.75% of F2 plants are tall with white flowers (T-vv), a mix of a dominant and a recessive trait.\n(D) F1: 0% short white, because only dominant traits show. F2: 1/16 or 6.25% are short and white (vvtt), as both traits are recessive.',
    keyPoints: [
      { label: 'F1 violet = 100% (Vv)', any: ['100', 'all', 'f1'] },
      { label: 'F2 violet = 75% or 3/4', any: ['75', '3/4'] },
      { label: 'Tall white = 3/16 or 18.75%', any: ['3/16', '18.75'] },
      { label: 'Short white = 1/16 or 6.25% in F2 and 0% in F1', any: ['1/16', '6.25', 'zero', '0%'] }
    ],
    source: 'CBSE SQP 2026-27 · Q15'
  },
  {
    id: 'scs7',
    number: 7,
    section: 'A',
    marks: 5,
    q: 'Answer both parts.\nI. How many chambers are present in the hearts of birds and mammals? How are they able to maintain their body temperature? Give a reason.\nII. How many chambers are present in the heart of a fish? How does blood circulate in it?',
    model:
      'I. Birds and mammals have a four-chambered heart. The right and left sides are fully separated, so oxygenated and deoxygenated blood do not mix. This gives a highly efficient oxygen supply for the high energy needed to keep body temperature constant.\nII. Fish have a two-chambered heart. Blood is pumped to the gills, gets oxygenated there, and passes directly to the rest of the body. Blood goes through the heart only once in one full cycle.',
    keyPoints: [
      { label: 'Four-chambered heart in birds and mammals', any: ['four', '4'] },
      { label: 'Oxygenated and deoxygenated blood do not mix', any: ['mix', 'separat', 'oxygenated'] },
      { label: 'Efficient oxygen supply for high energy / body temperature', any: ['energy', 'temperature', 'efficient'] },
      { label: 'Fish: two-chambered heart, blood goes to gills then body', any: ['two', '2', 'gills'] },
      { label: 'Blood passes through the heart once', any: ['once', 'single circulation', 'one cycle'] }
    ],
    source: 'CBSE SQP 2026-27 · Q16(A)'
  },

  // ---------- Section B · Chemistry ----------
  {
    id: 'scs8',
    number: 8,
    section: 'B',
    marks: 2,
    q: 'Carbon forms millions of compounds, whereas silicon, which is just below it in the Periodic Table, forms only a few compounds. Explain the reason.',
    model:
      'Carbon has a small atomic size, so it forms strong and stable C–C bonds and shows extensive catenation. Silicon is larger, so its Si–Si bonds are weaker and it cannot show catenation to the same extent. Hence silicon forms fewer compounds.',
    keyPoints: [
      { label: 'Carbon is small; strong C–C bonds', any: ['small', 'c-c', 'c–c', 'strong'] },
      { label: 'Catenation', any: ['catenation'] },
      { label: 'Silicon is larger; weak Si–Si bonds and little catenation', any: ['larger', 'bigger', 'weak', 'si-si', 'si–si'] }
    ],
    source: 'CBSE SQP 2026-27 · Q25'
  },
  {
    id: 'scs9',
    number: 9,
    section: 'B',
    marks: 3,
    q: 'An organic compound "X" with formula C₂H₆O is blended with petrol to reduce harmful emissions. It is also used as a solvent in medicines such as tincture iodine and cough syrups.\n(i) Name the compound "X" and draw its electron dot structure.\n(ii) Write the name and formula of the next homologue of "X".\n(iii) Write the reaction of "X" with acetic acid to form a sweet-smelling substance.',
    model:
      '(i) X is ethanol, C₂H₅OH. Its electron dot structure has C–C bonded to H atoms, with O bonded to one C and one H, showing lone pairs on O.\n(ii) Next homologue: propanol, C₃H₇OH.\n(iii) Esterification: C₂H₅OH + CH₃COOH —conc. H₂SO₄→ CH₃COOC₂H₅ + H₂O. The product is ethyl ethanoate (ester).',
    keyPoints: [
      { label: 'X is ethanol (C₂H₅OH)', any: ['ethanol', 'c2h5oh', 'c₂h₅oh'] },
      { label: 'Propanol, C₃H₇OH', any: ['propanol', 'c3h7oh', 'c₃h₇oh'] },
      { label: 'Reaction with acetic acid gives ethyl ethanoate', any: ['ethyl ethanoate', 'ester', 'ch3cooc2h5', 'ch₃cooc₂h₅'] },
      { label: 'Conc. H₂SO₄ / water formed', any: ['h2so4', 'h₂so₄', 'conc'] }
    ],
    source: 'CBSE SQP 2026-27 · Q26(A)'
  },
  {
    id: 'scs10',
    number: 10,
    section: 'B',
    marks: 3,
    q: 'Give a reason for each:\nA. A sports electrolyte drink conducts electricity, but coconut oil does not.\nB. Milkiness disappears when excess carbon dioxide is passed through lime water.\nC. An iron bridge near the sea rusts much faster than an iron bridge in a dry hilly region.',
    model:
      'A. The sports drink has ions (electrolytes) that carry current. Coconut oil has no ions, so it does not conduct.\nB. Lime water turns milky due to insoluble calcium carbonate. Excess CO₂ reacts with it to form soluble calcium hydrogen carbonate, so the milkiness disappears.\nC. Air near the sea has high moisture (humidity), which speeds up rusting. The dry hilly air has little moisture, so rusting is slow.',
    keyPoints: [
      { label: 'Sports drink has ions; oil has none', any: ['ion', 'electrolyte'] },
      { label: 'CaCO₃ → calcium hydrogen carbonate (soluble)', any: ['hydrogen carbonate', 'bicarbonate', 'cahco3', 'soluble'] },
      { label: 'Sea air has moisture; dry air has little moisture', any: ['moisture', 'humidity', 'water', 'dry'] }
    ],
    source: 'CBSE SQP 2026-27 · Q27'
  },
  {
    id: 'scs11',
    number: 11,
    section: 'B',
    marks: 4,
    q: 'Aavya and Vihan test the heat conduction of rods of five metals: aluminium, silver, copper, iron and zinc. The rods have equal length and thickness, and the central point is heated. Candles at the rod ends fall at different times.\nA. Which metal is the best conductor of heat?\nB. Gold is a better conductor than aluminium but not as good as copper. Which time would a gold rod take: (i) 15 s, (ii) 20 s, (iii) 35 s, (iv) 10 s?\nC. If the length of all rods is increased by 20% with no change in thickness, will the time for the candles to drop change? How and why?',
    model:
      'A. Silver (the candle falls first for silver).\nB. (ii) 20 s, because gold conducts better than aluminium but less well than copper.\nC. Yes, the time will increase for all metals. Heat travels by conduction: particles vibrate and pass heat to the next particle. A longer rod means heat must travel a longer distance, so it takes more time. The order of the metals stays the same.',
    keyPoints: [
      { label: 'A: Silver', any: ['silver'] },
      { label: 'B: 20 s', re: [/\b20\s*s\b|\b20\b/] },
      { label: 'C: Yes, time increases for all metals', any: ['yes', 'increase', 'more time', 'longer'] },
      { label: 'C: Heat travels farther by conduction, order stays the same', any: ['distance', 'conduct', 'vibrat', 'order'] }
    ],
    source: 'CBSE SQP 2026-27 · Q28'
  },
  {
    id: 'scs12',
    number: 12,
    section: 'B',
    marks: 5,
    q: 'A. In the chemistry lab, Alisha, Drishti and Bhushan discuss rusting of iron and formation of ammonia.\nAlisha: Making ammonia from nitrogen and hydrogen is a reduction reaction.\nDrishti: Both rusting of iron and formation of ammonia are redox reactions.\nBhushan: Rusting of iron is an oxidation reaction.\nI. Who all do you agree with and why?\nII. Find the errors in these equations and rewrite them correctly:\n(i) MgCl₂ + AgNO₃ → AgCl₂ + MgNO₃\n(ii) Al + H₂SO₄ → Al₂SO₄ + H₂O',
    model:
      'I. Drishti is correct. Oxidation and reduction go together. In ammonia formation, nitrogen is reduced and hydrogen is oxidised. In rusting, iron is oxidised and oxygen is reduced. Alisha and Bhushan are only partly correct.\nII. (i) MgCl₂ + 2AgNO₃ → 2AgCl + Mg(NO₃)₂\n(ii) 2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂',
    keyPoints: [
      { label: 'Agrees with Drishti (both are redox reactions)', any: ['drishti', 'redox'] },
      { label: 'Nitrogen reduced / hydrogen oxidised; iron oxidised / oxygen reduced', any: ['nitrogen', 'hydrogen', 'iron', 'oxygen'] },
      { label: 'Correct equation: MgCl₂ + 2AgNO₃ → 2AgCl + Mg(NO₃)₂', any: ['2agno3', '2agno₃', 'agcl', 'mg(no3)2', 'mg(no₃)₂'] },
      { label: 'Correct equation: 2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂', any: ['2al', '3h2so4', '3h₂so₄', 'al2(so4)3', 'al₂(so₄)₃', '3h2', '3h₂'] }
    ],
    source: 'CBSE SQP 2026-27 · Q29(A)'
  },

  // ---------- Section C · Physics ----------
  {
    id: 'scs13',
    number: 13,
    section: 'C',
    marks: 2,
    q: 'A. State Snell\'s Law of refraction.\nB. Define the refractive index of a material with respect to another material, and give the mathematical expression.',
    model:
      'A. For light of a given colour and for a given pair of media, the ratio of the sine of the angle of incidence to the sine of the angle of refraction is a constant.\nsin i / sin r = constant.\nB. The refractive index of medium 2 with respect to medium 1 is the ratio of the speed of light in medium 1 to the speed of light in medium 2.\nn₂₁ = sin i / sin r = v₁ / v₂.',
    keyPoints: [
      { label: 'Ratio sin i / sin r is constant', any: ['sin i', 'sin r', 'sini', 'sinr'] },
      { label: 'Given pair of media and colour of light', any: ['media', 'colour', 'constant'] },
      { label: 'n₂₁ = v₁ / v₂ (ratio of speeds)', any: ['v1/v2', 'v₁/v₂', 'speed', 'refractive index'] }
    ],
    source: 'CBSE SQP 2026-27 · Q33'
  },
  {
    id: 'scs14',
    number: 14,
    section: 'C',
    marks: 2,
    q: 'A. I. State Joule\'s law of heating.\nII. What happens to the heat produced in a conductor if its resistance is doubled while other values stay the same?\nB. Why is the heat produced double the earlier amount? Show with the formula.',
    model:
      'I. The heat produced in a resistor is directly proportional to the square of the current, to the resistance and to the time for which current flows. H = I²Rt.\nII. If R becomes 2R and I and t stay the same, H becomes I²(2R)t = 2I²Rt = 2H. So the heat doubles.',
    keyPoints: [
      { label: 'H = I²Rt', any: ['i2rt', 'i²rt', 'h = i'] },
      { label: 'Directly proportional to square of current, resistance and time', any: ['square', 'proportional', 'time'] },
      { label: 'Heat doubles when R doubles', any: ['double', '2h', '2h'] }
    ],
    source: 'CBSE SQP 2026-27 · Q34(A)'
  },
  {
    id: 'scs15',
    number: 15,
    section: 'C',
    marks: 3,
    q: 'A concave lens forms an image that is 1/3 the size of the object. The object is placed 24 cm in front of the lens. Determine:\nA. the type of lens.\nB. the image distance.\nC. the focal length of the lens.',
    model:
      'A. Concave (diverging) lens.\nB. Magnification m = v/u = +1/3 for an upright, diminished virtual image.\nWith u = −24 cm, v = (1/3)(−24) = −8 cm. The image is 8 cm from the lens on the same side as the object.\nC. Lens formula: 1/v − 1/u = 1/f.\n1/f = 1/(−8) − 1/(−24) = −3/24 + 1/24 = −2/24 = −1/12.\nSo f = −12 cm.',
    keyPoints: [
      { label: 'Concave lens', any: ['concave', 'diverging'] },
      { label: 'Image distance v = −8 cm', re: [/-8\b/, /−8\b/] },
      { label: 'Image is virtual, on the same side', any: ['virtual', 'same side'] },
      { label: 'Focal length f = −12 cm', re: [/-12\b/, /−12\b/] }
    ],
    source: 'CBSE SQP 2026-27 · Q35'
  },
  {
    id: 'scs16',
    number: 16,
    section: 'C',
    marks: 3,
    q: 'A. State the Right-Hand Thumb Rule and describe how it helps find the direction of the magnetic field around a current-carrying conductor.\nB. Explain how the magnetic field changes with distance from the conductor.',
    model:
      'A. Hold a current-carrying straight conductor in your right hand with the thumb pointing along the current. The curled fingers give the direction of the magnetic field lines around it.\nB. The magnetic field around a long straight conductor decreases when the distance from the conductor increases. It is inversely proportional to the distance.',
    keyPoints: [
      { label: 'Right hand with thumb along the current', any: ['right hand', 'thumb', 'current'] },
      { label: 'Curled fingers give the field direction', any: ['finger', 'field'] },
      { label: 'Field decreases as distance increases (inversely proportional)', any: ['decreas', 'inverse', 'distance'] }
    ],
    source: 'CBSE SQP 2026-27 · Q36'
  },
  {
    id: 'scs17',
    number: 17,
    section: 'C',
    marks: 3,
    q: 'A 15 V battery is connected in series with three resistors of 2 Ω, 3 Ω and 5 Ω.\nA. Find the total resistance in the circuit.\nB. Find the total current supplied by the battery.\nC. Find the voltage drop across the 3 Ω resistor.',
    model:
      'A. Total resistance R = 2 + 3 + 5 = 10 Ω.\nB. I = V/R = 15/10 = 1.5 A.\nC. Voltage across 3 Ω = I × R = 1.5 × 3 = 4.5 V.',
    keyPoints: [
      { label: 'R = 10 Ω', re: [/10\s*Ω/, /10\s*ohm/, /\b10\b/] },
      { label: 'I = 1.5 A', re: [/\b1\.5\b/] },
      { label: 'V = 4.5 V', re: [/\b4\.5\b/] }
    ],
    source: 'CBSE SQP 2026-27 · Q37'
  },
  {
    id: 'scs18',
    number: 18,
    section: 'C',
    marks: 4,
    q: 'A school uses an electromagnetic door lock. A solenoid pulls an iron bolt to unlock the door when current flows. When the switch is off, a spring pushes the bolt back and the door locks.\nA. Why is an iron core kept inside the solenoid?\nB. How can we find the magnetic poles of this solenoid?\nC. If the current in the solenoid increases from 1 A to 2 A, how does the magnetic effect change, and what is its effect on unlocking the door?',
    model:
      'A. The iron core concentrates and amplifies the magnetic field, so the solenoid pulls the bolt with a stronger force.\nB. Use the right-hand thumb rule: curl the fingers in the direction of the current, and the thumb points to the north pole. Or bring a bar magnet with a known north pole near an end: repulsion shows the north pole.\nC. The magnetic field is directly proportional to the current, so doubling the current doubles the field. The stronger pull unlocks the door more easily.',
    keyPoints: [
      { label: 'Iron core strengthens the magnetic field', any: ['iron', 'strength', 'concentrat', 'amplif'] },
      { label: 'Right-hand rule or bar magnet test for poles', any: ['right-hand', 'right hand', 'thumb', 'bar magnet', 'repulsion', 'north'] },
      { label: 'Field increases with current (doubles)', any: ['increase', 'double', 'proportional'] },
      { label: 'Stronger pull on the bolt', any: ['strong', 'pull', 'unlock'] }
    ],
    source: 'CBSE SQP 2026-27 · Q38'
  },
  {
    id: 'scs19',
    number: 19,
    section: 'C',
    marks: 5,
    q: 'Answer all parts.\nI. What is dispersion of light?\nII. Which colour of light deviates the least during dispersion through a prism?\nIII. Why does the sky appear dark to an astronaut in outer space?\nIV. Describe how white light splits into different colours when it passes through a glass prism, and draw a simple labelled diagram.',
    model:
      'I. Dispersion is the splitting of white light into its component colours because different colours bend by different amounts.\nII. Red deviates the least (it has the longest wavelength).\nIII. There is no atmosphere in space, so there are no particles to scatter sunlight. The sky looks dark.\nIV. White light enters the prism, refracts at the first face, travels through the glass and refracts again at the second face. Each colour bends by a different amount: red bends least and violet bends most. A labelled diagram shows a triangular prism, the white incident ray, and the band of colours (VIBGYOR) spreading on a screen.',
    keyPoints: [
      { label: 'Splitting of white light into colours', any: ['split', 'colours', 'colors', 'component'] },
      { label: 'Red deviates the least', any: ['red'] },
      { label: 'No atmosphere in space to scatter light', any: ['no atmosphere', 'no air', 'vacuum', 'atmosphere', 'scatter'] },
      { label: 'Each colour bends by a different amount in the prism', any: ['refract', 'bend', 'deviat', 'prism'] },
      { label: 'Diagram: prism with white ray in and VIBGYOR out', any: ['vibgyor', 'diagram', 'screen', 'violet'] }
    ],
    source: 'CBSE SQP 2026-27 · Q39(B)'
  }
];

export default {
  id: 'science',
  name: 'Science',
  short: 'Science',
  code: '086',
  label: 'Science (086)',
  accent: 'tertiary',
  papers: ['CBSE SQP 2026-27'],
  objectiveMinutes: 20,
  subjectiveMinutes: 150,
  objectiveQuestions,
  subjectiveSections,
  subjectiveQuestions
};
