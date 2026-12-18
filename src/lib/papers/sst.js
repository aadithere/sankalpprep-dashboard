// Real CBSE Class 10 Social Science (087) questions, session 2026-27.
// Source: official CBSE sample question paper and marking scheme
// (cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/SocialScience-SQP.pdf).

const objectiveQuestions = [
  {
    id: 'ss1',
    topic: 'History',
    q: 'Most conservative regimes set up in 1815 introduced strict censorship laws. What was the primary purpose of these laws?\na. To regulate information written about the rulers and their policies.\nb. To control the growing demand for modernising the army.\nc. To restrict the spread of ideas of liberty and freedom expressed through newspapers and other publications.\nd. To prevent the circulation of views suggesting that modernisation could strengthen traditional institutions.',
    options: ['Only a and b', 'Only a and c', 'Only b and d', 'Only c and d'],
    answer: 1,
    explain: 'The laws regulated information about rulers (a) and restricted ideas of liberty and freedom in newspapers and publications (c). So only a and c is correct.',
    source: 'CBSE SQP 2026-27 · Q1'
  },
  {
    id: 'ss2',
    topic: 'History',
    q: "Who among the following people established the 'Swaraj Party'?",
    options: [
      'Sardar Vallabhbhai Patel and Bipin Chandra Pal',
      'Bal Gangadhar Tilak and Lala Lajpat Rai',
      'Jawaharlal Nehru and Subhash Chandra Bose',
      'C.R. Das and Motilal Nehru'
    ],
    answer: 3,
    explain: 'C.R. Das and Motilal Nehru formed the Swaraj Party inside the Congress to return to the councils.',
    source: 'CBSE SQP 2026-27 · Q2'
  },
  {
    id: 'ss3',
    topic: 'History',
    q: 'Read the statements and choose the correct answer.\nStatement I: A good example of thriving pre-modern commercial and cultural ties connecting far-flung regions of the world are the silk routes.\nStatement II: The significance of Chinese silk cargoes travelling the silk route to the west is indicated by the term "silk routes".',
    options: [
      'Statement (I) is correct and (II) is incorrect',
      'Statement (I) is incorrect and (II) is correct',
      'Both (I) and (II) are correct',
      'Both (I) and (II) are incorrect'
    ],
    answer: 2,
    explain: 'Both statements are true. The silk routes linked Asia, Europe and Africa, and silk was a main cargo.',
    source: 'CBSE SQP 2026-27 · Q3'
  },
  {
    id: 'ss4',
    topic: 'History',
    q: 'Arrange the following events in chronological order, from the earliest to the latest.\nI. Print culture created the conditions for the French Revolution.\nII. Martin Luther\'s writings led to the Protestant Reformation.\nIII. Menocchio reinterpreted the message of the Bible.\nIV. Johann Gutenberg invented the printing press.',
    options: ['III II I IV', 'I II III IV', 'IV III II I', 'IV II III I'],
    answer: 3,
    explain: 'Gutenberg\'s press (IV) came first, then Luther\'s Reformation (II), then Menocchio (III), and print culture before the French Revolution (I).',
    source: 'CBSE SQP 2026-27 · Q4'
  },
  {
    id: 'ss5',
    topic: 'Geography',
    q: 'A mineral deposit that is known but cannot be used currently due to lack of technology fits into which category of resources?',
    options: ['Renewable resource', 'Developed resource', 'Potential resource', 'Reserve'],
    answer: 2,
    explain: 'A resource that exists but is not used yet for lack of technology is a potential resource.',
    source: 'CBSE SQP 2026-27 · Q10'
  },
  {
    id: 'ss6',
    topic: 'Geography',
    q: 'Which option is the correct match?\nColumn I: 1. Equitable distribution of resources, 2. Sustainable existence, 3. Resource planning\nColumn II: X. Ensures long-term survival of all life forms, Y. Prevents concentration of resources in a few hands, Z. Balances current development with conservation for the future',
    options: ['1-Y, 2-X, 3-Z', '1-Z, 2-Y, 3-X', '1-X, 2-Z, 3-Y', '1-Y, 2-Z, 3-X'],
    answer: 0,
    explain: 'Equitable distribution prevents concentration (Y). Sustainable existence ensures survival of all life (X). Resource planning balances development and conservation (Z).',
    source: 'CBSE SQP 2026-27 · Q11'
  },
  {
    id: 'ss7',
    topic: 'Geography',
    q: 'Which statements about placer deposits are correct?\n(a) They are commonly found in valley floors and at the base of hills\n(b) They mainly contain minerals that easily dissolve in water\n(c) Gold and platinum are typical minerals found in such deposits\n(d) They are formed due to deposition by running water',
    options: ['(a), (b), (d)', '(b), (c), (d)', '(a), (b), (c)', '(a), (c), (d)'],
    answer: 3,
    explain: 'Placer deposits do not dissolve in water. They are found in valley floors, formed by running water, and contain gold and platinum.',
    source: 'CBSE SQP 2026-27 · Q12'
  },
  {
    id: 'ss8',
    topic: 'Geography',
    q: 'A steel company needs iron ore with the best physical properties for high-quality steel. Which mining region is most suitable?',
    options: ['Maharashtra–Goa belt', 'Odisha–Jharkhand belt', 'Durg–Bastar–Chandrapur belt', 'Ballari–Chitradurga belt'],
    answer: 2,
    explain: 'The Durg–Bastar–Chandrapur belt has very high-grade hematite ore, which is best for steel.',
    source: 'CBSE SQP 2026-27 · Q13'
  },
  {
    id: 'ss9',
    topic: 'Geography',
    q: "Despite India's strong capacity in spinning, the weaving sector produces relatively lower-quality fabric. What is the most appropriate reason?",
    options: [
      'Overdependence on imported cotton yarn',
      'Limited use of high-quality yarn due to decentralised weaving structure',
      'Excessive mechanisation of weaving mills',
      'Decline in traditional weaving skills'
    ],
    answer: 1,
    explain: 'Weaving is spread over handlooms, powerlooms and small units. They use less of high-quality yarn, so the fabric quality is lower.',
    source: 'CBSE SQP 2026-27 · Q14'
  },
  {
    id: 'ss10',
    topic: 'Geography',
    q: 'Assertion (A): Bengaluru has developed as one of the leading centres of the IT and electronics industry in India.\nReason (R): The city is located close to major ports, which has been the primary factor encouraging the growth of electronics and IT industries there.',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is not the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true'
    ],
    answer: 2,
    explain: 'A is true. Bengaluru is not close to major ports; IT grew there because of skilled people, climate and education. So R is false.',
    source: 'CBSE SQP 2026-27 · Q15'
  },
  {
    id: 'ss11',
    topic: 'Political Science',
    q: 'Assertion (A): Power sharing arrangements can also be seen in the way political parties, pressure groups and movements control or influence those in power.\nReason (R): It ensures that power does not remain in one hand.',
    options: [
      'Both (A) and (R) are true and (R) is the correct explanation of (A).',
      'Both (A) and (R) are true and (R) is not the correct explanation of (A).',
      '(A) is true, but (R) is false.',
      '(A) is false, but (R) is true.'
    ],
    answer: 0,
    explain: 'Competition among parties and pressure groups shares power and keeps it from staying in one hand. Both are true and R explains A.',
    source: 'CBSE SQP 2026-27 · Q20'
  },
  {
    id: 'ss12',
    topic: 'Political Science',
    q: 'From a prudential viewpoint, which argument best supports the idea of power sharing?',
    options: [
      'It is morally correct',
      'It upholds democratic ideals',
      'It reduces the chances of social unrest',
      'It guarantees equal economic growth for all sections.'
    ],
    answer: 2,
    explain: 'Prudential reasons look at outcomes. Power sharing avoids conflict and social unrest.',
    source: 'CBSE SQP 2026-27 · Q21'
  },
  {
    id: 'ss13',
    topic: 'Political Science',
    q: 'A political party conducts regular elections, yet the same leaders hold power for decades and key decisions are made by a small group. This best reflects:',
    options: ['A federal party structure', 'Lack of internal democracy', 'Dynastic succession', 'Strong ideological unity'],
    answer: 1,
    explain: 'Regular organisational elections without real choice means the party lacks internal democracy.',
    source: 'CBSE SQP 2026-27 · Q22'
  },
  {
    id: 'ss14',
    topic: 'Political Science',
    q: 'Which of the following has been successfully eliminated by democracies?',
    options: [
      'Economic inequalities among people.',
      'The idea of political inequality',
      'Conflicts among people.',
      'Differences of opinion about how marginalised sections are to be treated.'
    ],
    answer: 1,
    explain: 'Democracy removes the idea of political inequality: every adult has an equal right to vote. Economic inequality still exists.',
    source: 'CBSE SQP 2026-27 · Q23'
  },
  {
    id: 'ss15',
    topic: 'Economics',
    q: 'Why do citizens of a country often hold different opinions about the goals of national development?',
    options: [
      'People living in different conditions may prioritise different needs and goals.',
      'Many citizens fail to understand how development plans are made.',
      'National development follows only one universally accepted definition.',
      'Everyone is expected to agree with a single idea of development.'
    ],
    answer: 0,
    explain: 'People have different lives, jobs and needs, so they want different things from development.',
    source: 'CBSE SQP 2026-27 · Q29'
  },
  {
    id: 'ss16',
    topic: 'Economics',
    q: 'Choose the correct entries for the table on economic activities.\nPrimary — 1. ______ — provides inputs for secondary activities\nSecondary — Manufacturing of garments — 2. ______\nTertiary — Banking, transport, communication — supports both primary and secondary sectors',
    options: [
      '1: Manufacturing of furniture, 2: Supports tertiary sector',
      '1: IT services, 2: Provides raw materials to secondary sector',
      '1: Farming/mining, 2: Relies on raw materials from primary sector',
      '1: Banking/transport, 2: Relies on outputs from tertiary sector'
    ],
    answer: 2,
    explain: 'Farming and mining are primary activities. The secondary sector takes raw materials from the primary sector.',
    source: 'CBSE SQP 2026-27 · Q30'
  },
  {
    id: 'ss17',
    topic: 'Economics',
    q: "A country's GDP is ₹900 crore. The primary sector contributes ₹300 crore and the tertiary sector contributes ₹400 crore. What is the secondary sector's contribution, and which sector contributes the most to GDP?",
    options: ['₹200 crore, tertiary sector', '₹200 crore, primary sector', '₹300 crore, tertiary sector', '₹200 crore, secondary sector'],
    answer: 0,
    explain: 'Secondary = 900 − 300 − 400 = ₹200 crore. The tertiary sector (₹400 crore) contributes the most.',
    source: 'CBSE SQP 2026-27 · Q31'
  },
  {
    id: 'ss18',
    topic: 'Economics',
    q: 'Why is money described as a medium of exchange?',
    options: [
      'It is used to compare the value of different goods.',
      'People accept it in return for goods and services, making trade easier.',
      'Money helps individuals save their wealth safely for the future.',
      'It enables record-keeping of every transaction made in the economy.'
    ],
    answer: 1,
    explain: 'Money is accepted as payment for goods and services. It removes the need to barter.',
    source: 'CBSE SQP 2026-27 · Q32'
  },
  {
    id: 'ss19',
    topic: 'Economics',
    q: 'Which of the following factors is NOT included in the terms of credit?',
    options: ['Interest rate', 'Mode of repayment', 'Collateral', 'Inflation rate'],
    answer: 3,
    explain: 'Terms of credit include interest rate, collateral, documentation and mode of repayment. Inflation rate is not one of them.',
    source: 'CBSE SQP 2026-27 · Q33'
  },
  {
    id: 'ss20',
    topic: 'Economics',
    q: 'Assertion (A): Multi-National Companies help in integrating production and markets across countries.\nReason (R): They set up production units in one country and export goods and components to other countries.',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is not the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true'
    ],
    answer: 0,
    explain: 'MNCs spread production across countries and sell in many markets. This integrates production and markets, so R explains A.',
    source: 'CBSE SQP 2026-27 · Q34'
  }
];

const subjectiveSections = [
  { id: 'A', name: 'Section A · History', note: 'Answer all questions. Keep to the word limit.', questions: 5, marks: 16 },
  { id: 'B', name: 'Section B · Geography', note: 'Answer all questions. Keep to the word limit.', questions: 4, marks: 14 },
  { id: 'C', name: 'Section C · Political Science', note: 'Answer all questions. Keep to the word limit.', questions: 5, marks: 16 },
  { id: 'D', name: 'Section D · Economics', note: 'Answer all questions. Keep to the word limit.', questions: 4, marks: 14 }
];

const subjectiveQuestions = [
  // ---------- Section A · History ----------
  {
    id: 'sss1',
    number: 1,
    section: 'A',
    marks: 2,
    q: '"Most powerful weapon of the Spanish conqueror was not a conventional military weapon at all." Justify the statement with two reasons.',
    model:
      '1. The Spanish used germs such as smallpox. These diseases spread deep into the continent before any other European could reach there.\n2. The original inhabitants of America had no immunity against diseases from Europe. The disease wiped out whole communities and made conquest easy.',
    keyPoints: [
      { label: 'Germs / smallpox as the weapon', any: ['smallpox', 'germ', 'disease'] },
      { label: 'Original inhabitants had no immunity', any: ['immunity', 'immune'] },
      { label: 'Disease wiped out communities / helped conquest', any: ['wipe', 'erase', 'eas', 'conquest', 'biological'] }
    ],
    source: 'CBSE SQP 2026-27 · Q5'
  },
  {
    id: 'sss2',
    number: 2,
    section: 'A',
    marks: 3,
    q: '"The female figures became an allegory of the nation during the 19th century in Europe." Elaborate on the statement with examples.',
    model:
      '1. Artists personified the nation as a female figure. She did not stand for any real woman; she gave the abstract nation a concrete form.\n2. In France the female figure was named Marianne. She carried a red cap, the tricolour and the cockade, symbols of Liberty and the Republic.\n3. In Germany Germania became the allegory of the nation. She wears a crown of oak leaves, because oak stands for heroism.',
    keyPoints: [
      { label: 'Nation shown as a female figure (abstract idea)', any: ['female', 'woman', 'allegory', 'personif'] },
      { label: 'Marianne in France (red cap, tricolour, cockade)', any: ['marianne', 'france', 'tricolour'] },
      { label: 'Germania in Germany (oak leaves = heroism)', any: ['germania', 'german', 'oak'] }
    ],
    source: 'CBSE SQP 2026-27 · Q6(A)'
  },
  {
    id: 'sss3',
    number: 3,
    section: 'A',
    marks: 5,
    q: 'Evaluate the economic consequences of the Non-Cooperation Movement for colonial rule in India.',
    model:
      '1. Foreign goods were boycotted, liquor shops were picketed, and foreign cloth was burnt in huge bonfires.\n2. The import of foreign cloth halved between 1921 and 1922. Its value fell from ₹102 crore to ₹57 crore.\n3. In many places merchants and traders refused to trade in foreign goods or finance foreign trade.\n4. People began to discard imported clothes and wear only Indian clothes.\n5. Production of Indian textile mills and handlooms went up, and khadi became very popular.',
    keyPoints: [
      { label: 'Boycott of foreign goods, liquor picketing, burning foreign cloth', any: ['boycott', 'picketed', 'burn', 'bonfire'] },
      { label: 'Foreign cloth imports halved (₹102 crore to ₹57 crore)', any: ['halv', '102', '57'] },
      { label: 'Merchants refused to trade in or finance foreign goods', any: ['merchant', 'trader', 'refuse', 'financ'] },
      { label: 'People wore Indian clothes / khadi', any: ['khadi', 'indian cloth', 'indian clothes'] },
      { label: 'Indian mills and handlooms produced more', any: ['production', 'handloom', 'mill', 'went up', 'increas'] }
    ],
    source: 'CBSE SQP 2026-27 · Q7(A)'
  },
  {
    id: 'sss4',
    number: 4,
    section: 'A',
    marks: 4,
    q: 'Read the text and answer the questions.\nPrint comes to India\nThe printing press first came to Goa with Portuguese missionaries in the mid-sixteenth century. Jesuit priests learnt Konkani and printed several tracts. By 1674, about 50 books had been printed in Konkani and Kanara. Catholic priests printed the first Tamil book in 1579 at Cochin, and in 1713 the first Malayalam book. By 1710, Dutch Protestant missionaries had printed 32 Tamil texts. From 1780, James Augustus Hickey edited the Bengal Gazette, a weekly magazine that claimed to be independent of colonial influence.\n4.1 Identify the newspaper that marked the beginning of English newspaper printing in India.\n4.2 Explain how James Augustus Hickey demonstrated independence through his newspaper.\n4.3 Evaluate how early printing activities contributed to the spread of knowledge in India before English newspapers became popular.',
    model:
      '4.1 The Bengal Gazette.\n4.2 Hickey published a private weekly that claimed to be open to all and not influenced by the colonial authorities.\n4.3 Early printing helped spread knowledge by printing books and religious texts in regional languages such as Konkani, Tamil and Malayalam. This made written material accessible to local people and helped ideas circulate much before English newspapers became popular.',
    keyPoints: [
      { label: 'Bengal Gazette', any: ['bengal gazette'] },
      { label: 'Private weekly, open to all, not influenced by colonial authorities', any: ['private', 'open to all', 'independent', 'colonial'] },
      { label: 'Books and texts in regional languages (Konkani, Tamil, Malayalam)', any: ['konkani', 'tamil', 'malayalam', 'regional', 'local language'] },
      { label: 'Ideas circulated / knowledge reached local people', any: ['circulat', 'spread', 'knowledge', 'accessible', 'ideas'] }
    ],
    source: 'CBSE SQP 2026-27 · Q8'
  },
  {
    id: 'sss5',
    number: 5,
    section: 'A',
    marks: 2,
    q: 'Name the place:\nA. Where the Civil Disobedience Movement was launched.\nB. Where Gandhiji organised Satyagraha in favour of cotton mill workers.',
    model: 'A. Dandi (Gujarat).\nB. Ahmedabad (Gujarat).',
    keyPoints: [
      { label: 'A: Dandi', any: ['dandi'] },
      { label: 'B: Ahmedabad', any: ['ahmedabad'] }
    ],
    source: 'CBSE SQP 2026-27 · Q9'
  },

  // ---------- Section B · Geography ----------
  {
    id: 'sss6',
    number: 6,
    section: 'B',
    marks: 2,
    q: 'A drought-prone district wants to adopt a sustainable water conservation method using traditional knowledge. Suggest two suitable rainwater harvesting practices that could be implemented.',
    model:
      '1. Rooftop rainwater harvesting: rainwater from rooftops is collected and stored in tanks for domestic use, reducing dependence on surface and groundwater in dry periods.\n2. Johads or khadins: these structures store rainwater and let it seep into the ground. This recharges groundwater and supports irrigation in water-scarce areas.',
    keyPoints: [
      { label: 'Rooftop rainwater harvesting stored in tanks', any: ['rooftop', 'roof', 'tank'] },
      { label: 'Johads / khadins / traditional structures recharge groundwater', any: ['johad', 'khadin', 'check dam', 'recharge', 'seep'] }
    ],
    source: 'CBSE SQP 2026-27 · Q16'
  },
  {
    id: 'sss7',
    number: 7,
    section: 'B',
    marks: 5,
    q: 'A farmer plans to shift from food crops to plantation crops and has to choose between tea and coffee. Highlight the difference in the conditions associated with their growth.',
    model:
      '1. Tea needs high rainfall distributed throughout the year. Coffee prefers seasonal rainfall.\n2. Tea needs a frost-free climate and grows in tropical and sub-tropical regions. Coffee (Arabica) suits moderate temperatures and well-drained slopes, such as the Western Ghats.\n3. Tea plantations need large-scale labour. Coffee needs comparatively less labour.\n4. Coffee cultivation is geographically more restricted, while tea can be grown in several regions of India.',
    keyPoints: [
      { label: 'Tea: high rainfall all year, frost-free climate', any: ['high rainfall', 'throughout', 'frost'] },
      { label: 'Coffee: seasonal rainfall, moderate temperature, well-drained slopes', any: ['seasonal', 'slope', 'moderate', 'western ghats'] },
      { label: 'Tea needs more labour; coffee needs less', any: ['labour', 'labor'] },
      { label: 'Coffee is more restricted geographically; tea grows in more regions', any: ['restricted', 'several regions', 'more regions'] }
    ],
    source: 'CBSE SQP 2026-27 · Q17(A)'
  },
  {
    id: 'sss8',
    number: 8,
    section: 'B',
    marks: 4,
    q: 'Read the text and answer the questions.\nRole of Communities in Forest Conservation\nIn many parts of India, especially in tribal and mountainous regions, local communities depend on forests for fuel, fodder and livelihood. Over time, people realised that uncontrolled exploitation by contractors and commercial interests was destroying forests and threatening their survival. This led to community-led conservation efforts where people protected forests through traditional practices and movements. One such movement began in the Himalayan region, where villagers protected trees by hugging them.\n8.1 State any one objective of community-based forest conservation.\n8.2 How does people\'s participation lead to more effective forest resource management? Elaborate with two examples.\n8.3 Name the forest conservation movement referred to in the source.',
    model:
      '8.1 To protect forest resources and use them sustainably by involving local communities.\n8.2 Local communities have traditional knowledge of forests, which helps in sustainable management. People also develop a sense of responsibility and ownership, which stops over-exploitation. Examples: the Beej Bachao Andolan in Tehri and Navdanya, and Joint Forest Management (JFM).\n8.3 The Chipko Movement.',
    keyPoints: [
      { label: 'Objective: protect and sustainably use forests with local people', any: ['protect', 'sustainab', 'local communit', 'involv'] },
      { label: 'Traditional knowledge helps management', any: ['traditional knowledge', 'traditional'] },
      { label: 'Ownership and responsibility stop over-exploitation', any: ['ownership', 'responsib', 'over-exploit', 'over explo'] },
      { label: 'Examples: Beej Bachao Andolan / Navdanya / Joint Forest Management', any: ['beej bachao', 'navdanya', 'joint forest', 'jfm'] },
      { label: 'Chipko Movement', any: ['chipko'] }
    ],
    source: 'CBSE SQP 2026-27 · Q18'
  },
  {
    id: 'sss9',
    number: 9,
    section: 'B',
    marks: 3,
    q: 'Answer any three:\n(i) Name one of the largest water resource projects of India, built over the Narmada River in Gujarat.\n(ii) Name an iron and steel plant in Tamil Nadu.\n(iii) State the location of the cotton textile industry in the capital city of Maharashtra.\n(iv) Where is the Meenambakkam international airport located?',
    model:
      '(i) Sardar Sarovar Dam.\n(ii) Salem Iron and Steel Plant.\n(iii) Mumbai.\n(iv) Chennai.',
    keyPoints: [
      { label: 'Sardar Sarovar Dam', any: ['sardar sarovar'] },
      { label: 'Salem Steel Plant', any: ['salem'] },
      { label: 'Mumbai', any: ['mumbai'] },
      { label: 'Chennai', any: ['chennai', 'meenambakkam'] }
    ],
    source: 'CBSE SQP 2026-27 · Q19'
  },

  // ---------- Section C · Political Science ----------
  {
    id: 'sss10',
    number: 10,
    section: 'C',
    marks: 2,
    q: 'How were powers shared between the central and state government in Belgium to avoid the division of the country? Explain.',
    model:
      '1. The Constitution says the number of Dutch-speaking and French-speaking ministers shall be equal in the central government.\n2. Many powers of the central government were given to the state governments of the two regions. These state governments are not subordinate to the central government.\n3. Brussels has a separate government in which both communities have equal representation.',
    keyPoints: [
      { label: 'Equal Dutch- and French-speaking ministers in the centre', any: ['equal', 'dutch', 'french'] },
      { label: 'Powers given to state governments; not subordinate to the centre', any: ['state government', 'not subordinate', 'given to'] },
      { label: 'Brussels has a separate government with equal representation', any: ['brussels'] }
    ],
    source: 'CBSE SQP 2026-27 · Q24'
  },
  {
    id: 'sss11',
    number: 11,
    section: 'C',
    marks: 2,
    q: 'Why is democracy regarded as the best form of government for involving the maximum number of citizens as stakeholders in political power? Explain with suitable arguments.',
    model:
      '1. People are the source of political power. They have the right and opportunity to take part in governing themselves through institutions of self-government.\n2. Democracy ensures that citizens take part in political processes, have representation in government, and get a chance to join decision-making.\n3. It allows public debate and expression of opinion. People can hold the government accountable, which reduces conflict and gives the government legitimacy.',
    keyPoints: [
      { label: 'People are the source of political power; right to participate', any: ['people', 'participat', 'source'] },
      { label: 'Representation and decision-making', any: ['represent', 'decision'] },
      { label: 'Accountability, debate, transparency, stability', any: ['accountab', 'debate', 'transparen', 'stabil', 'legitimacy'] }
    ],
    source: 'CBSE SQP 2026-27 · Q25'
  },
  {
    id: 'sss12',
    number: 12,
    section: 'C',
    marks: 3,
    q: 'The focus on caste in politics can give the impression that elections are all about caste and nothing else. However, that is far from true. Analyse this statement with three valid arguments.',
    model:
      '1. No constituency has a clear majority of one caste. Every candidate and party must win the confidence of more than one caste and community.\n2. No party wins the votes of all voters of a caste. A "vote bank" only means that a large share of that caste votes for the party.\n3. Many parties may put up candidates from the same caste, so voters often have more than one candidate from their caste, or none at all.\n4. The ruling party and sitting MLA or MP often lose elections, which could not happen if caste preferences were fixed.',
    keyPoints: [
      { label: 'No constituency has a single-caste majority; parties need many castes', any: ['constituency', 'majority', 'more than one caste'] },
      { label: 'No party gets all votes of a caste', any: ['vote bank', 'all the voters', 'all voters'] },
      { label: 'Many parties field candidates from the same caste', any: ['same caste', 'candidates', 'more than one candidate'] },
      { label: 'Ruling party / sitting MP often loses', any: ['ruling party', 'lose', 'sitting'] }
    ],
    source: 'CBSE SQP 2026-27 · Q26'
  },
  {
    id: 'sss13',
    number: 13,
    section: 'C',
    marks: 5,
    q: 'Explain any five provisions of the constitutional amendments of 1992 which strengthened the third tier of democracy in India.',
    model:
      '1. It is now constitutionally mandatory to hold regular elections to local government bodies.\n2. Seats are reserved in elected bodies and executive heads for the Scheduled Castes, Scheduled Tribes and Other Backward Classes.\n3. At least one-third of all positions are reserved for women.\n4. An independent State Election Commission has been created in each State to conduct panchayat and municipal elections.\n5. State governments are required to share some powers and revenue with local government bodies.',
    keyPoints: [
      { label: 'Regular elections to local bodies are mandatory', any: ['regular election', 'mandatory', 'local government'] },
      { label: 'Reservation for SC, ST and OBC', any: ['scheduled caste', 'scheduled tribe', 'obc', 'reserved'] },
      { label: 'One-third seats reserved for women', any: ['one-third', 'one third', '1/3', 'women'] },
      { label: 'State Election Commission', any: ['state election commission'] },
      { label: 'Share of powers and revenue with local bodies', any: ['share', 'revenue', 'powers'] }
    ],
    source: 'CBSE SQP 2026-27 · Q27(A)'
  },
  {
    id: 'sss14',
    number: 14,
    section: 'C',
    marks: 4,
    q: 'Read the text and answer the questions.\nNeed for political parties\nPolitical parties are one of the most visible institutions in a democracy. For most ordinary citizens, democracy is equal to political parties. Even people who know little about the Constitution often know something about political parties. Yet visibility does not mean popularity. Most people are critical of parties and blame them for all that is wrong with democracy. Parties have become identified with social and political divisions. About a hundred years ago, few countries had any political party. Now there are few that do not have parties.\n14.1 Modern democracies cannot exist without political parties. Analyse this statement by giving one reason.\n14.2 Highlight any two functions of a political party.\n14.3 Why has India opted for a multi-party system? Give one reason.',
    model:
      '14.1 Without parties, every candidate would be independent. No one could make promises to people about major policy changes, and the usefulness of the government would remain uncertain.\n14.2 (any two) Parties contest elections. They put forward policies and programmes. They make laws. The majority party forms and runs the government. Defeated parties act as opposition. They shape public opinion. They give people access to government schemes.\n14.3 India has a multi-party system because of its vast social and geographical diversity: many religions, cultures, languages and regions. One or two parties cannot represent all these interests.',
    keyPoints: [
      { label: 'Without parties, candidates would be independent and policies uncertain', any: ['independent', 'promise', 'policy', 'uncertain'] },
      { label: 'Functions: contest elections / policies / laws / government / opposition', any: ['contest', 'polic', 'laws', 'government', 'opposition'] },
      { label: 'India: multi-party system due to social and geographical diversity', any: ['diversity', 'religions', 'cultures', 'languages', 'regions', 'multi-party'] }
    ],
    source: 'CBSE SQP 2026-27 · Q28'
  },

  // ---------- Section D · Economics ----------
  {
    id: 'sss15',
    number: 15,
    section: 'D',
    marks: 3,
    q: 'Ravi noticed that in many villages of India, more people work on farms than are actually needed, and many of them do not get proper wages or regular work. What is the reason behind this situation? Suggest any two ways to tackle this problem effectively.',
    model:
      'This is disguised unemployment. People work on farms even though their work is not needed, so they do not get proper wages. Causes: excess labour in agriculture, lack of other jobs, poverty and population pressure, and lack of skills.\nSolutions: (two) diversify rural work into small industries, dairy and poultry; land reforms and consolidation; skill development for non-agricultural jobs.',
    keyPoints: [
      { label: 'Disguised unemployment', any: ['disguised'] },
      { label: 'Excess labour on farms / lack of other jobs / lack of skills', any: ['excess labour', 'excess labor', 'other jobs', 'skills', 'population'] },
      { label: 'Solutions: diversify rural jobs / land reform / skill training', any: ['diversif', 'dairy', 'poultry', 'land reform', 'skill', 'train'] }
    ],
    source: 'CBSE SQP 2026-27 · Q35'
  },
  {
    id: 'sss16',
    number: 16,
    section: 'D',
    marks: 3,
    q: 'Explain how Self-Help Groups (SHGs) help banks to minimise risk when providing loans to poor women who do not have any collateral.',
    model:
      'SHG members are responsible together for repayment. This gives banks assurance of repayment.\nThe group monitors individual members and follows up on non-repayment cases.\nRegular savings and organised meetings show discipline and reliability, so banks feel confident to give loans.',
    keyPoints: [
      { label: 'Collective responsibility for repayment', any: ['collective', 'responsible', 'repay'] },
      { label: 'Group monitors members and follows up on non-repayment', any: ['monitor', 'follow up', 'non-repayment', 'non repayment'] },
      { label: 'Regular savings and meetings show discipline', any: ['savings', 'meeting', 'discipline', 'reliab'] }
    ],
    source: 'CBSE SQP 2026-27 · Q36'
  },
  {
    id: 'sss17',
    number: 17,
    section: 'D',
    marks: 3,
    q: 'Improvements in technology and liberalisation together have accelerated globalisation. Evaluate.',
    model:
      '1. Technology such as transport, telecommunication and the Internet allows fast movement of goods, services and information across countries.\n2. Liberalisation removes trade barriers and allows foreign investment. This makes it easier for businesses to work globally.\n3. Together they increase interconnection between countries, integrate markets, and expand opportunities for trade and investment.',
    keyPoints: [
      { label: 'Technology (transport, telecom, Internet) moves goods and information fast', any: ['technology', 'transport', 'internet', 'telecom'] },
      { label: 'Liberalisation removes trade barriers and allows foreign investment', any: ['liberalis', 'trade barrier', 'foreign investment', 'fdi'] },
      { label: 'Countries become connected; markets integrate', any: ['interconnect', 'integrat', 'trade', 'investment'] }
    ],
    source: 'CBSE SQP 2026-27 · Q37'
  },
  {
    id: 'sss18',
    number: 18,
    section: 'D',
    marks: 5,
    q: 'Two classmates study the development indicators of three states:\nHaryana: Infant Mortality Rate 28, Literacy Rate 82%, Net Attendance Ratio 73%\nKerala: Infant Mortality Rate 6, Literacy Rate 94%, Net Attendance Ratio 94%\nBihar: Infant Mortality Rate 27, Literacy Rate 62%, Net Attendance Ratio 69%\nAnalyse how the development levels of these states differ. What inferences can be drawn? What areas should each state focus on to improve its overall development?',
    model:
      'Kerala performs the best on both indicators (highest literacy, lowest infant mortality). Bihar is the weakest, and Haryana lies in between with moderate literacy but a high infant mortality rate.\nInferences: higher literacy is linked with better health outcomes, since Kerala\'s high literacy (94%) matches a very low IMR (6). Bihar\'s low literacy (62%) and high IMR (27) show weaker access to quality education and healthcare. Long-term social investment pays off, and development across Indian states is uneven.\nSuggestions: Haryana should improve maternal and child healthcare to lower its high IMR and keep improving education quality. Bihar must expand literacy and basic health facilities. Kerala should maintain and strengthen its education and healthcare systems.',
    keyPoints: [
      { label: 'Kerala performs best; Bihar weakest; Haryana in between', any: ['kerala', 'bihar', 'haryana'] },
      { label: 'Higher literacy linked with lower infant mortality', any: ['literacy', 'infant', 'health'] },
      { label: 'Uneven development between states / social investment pays off', any: ['uneven', 'social investment', 'different speeds'] },
      { label: 'Haryana focus: maternal and child healthcare to cut IMR', any: ['haryana', 'maternal', 'child'] },
      { label: 'Bihar focus: literacy and basic health facilities', any: ['bihar', 'literacy', 'health facilities'] }
    ],
    source: 'CBSE SQP 2026-27 · Q38(A)'
  }
];

export default {
  id: 'sst',
  name: 'Social Science',
  short: 'SST',
  code: '087',
  label: 'Social Science (087)',
  accent: 'warning',
  papers: ['CBSE SQP 2026-27'],
  objectiveMinutes: 20,
  subjectiveMinutes: 150,
  objectiveQuestions,
  subjectiveSections,
  subjectiveQuestions
};
