// Real CBSE Class 10 Artificial Intelligence (417) questions.
// Source: official CBSE sample question papers and marking schemes for
// 2026-27 and 2025-26 (skilleducation.cbseit.in / cbseacademic.nic.in).
// Each objective answer matches the CBSE marking scheme.

export const objectiveTestMeta = {
  id: 'objective-20',
  title: 'Objective Test',
  subtitle: '20 questions · 1 mark each · no negative marking',
  questions: 20,
  marks: 20,
  minutes: 20,
  papers: ['CBSE SQP 2026-27', 'CBSE SQP 2025-26']
};

export const subjectiveTestMeta = {
  id: 'board-60',
  title: 'Board Pattern Test',
  subtitle: '20 questions · 60 marks · type or scan your answers',
  questions: 20,
  marks: 60,
  minutes: 150,
  papers: ['CBSE SQP 2026-27', 'CBSE SQP 2025-26']
};

export const objectiveQuestions = [
  {
    id: 'o1',
    topic: 'Employability Skills',
    q: 'Which of the following is NOT an element of communication within the communication process cycle?',
    options: ['Channel', 'Receiver', 'Sender', 'Time'],
    answer: 3,
    explain: 'Channel, receiver and sender are parts of the communication cycle. Time is not an element of the cycle.',
    source: 'CBSE SQP 2026-27 · Q1(i)'
  },
  {
    id: 'o2',
    topic: 'Employability Skills',
    q: 'Ravi works hard to get the best student award at the end of the year. What type of motivation is this?',
    options: ['Internal', 'External', 'Both internal and external', 'Not any specific type of motivation'],
    answer: 1,
    explain: 'Ravi is motivated by an outside reward (the award). This is external motivation.',
    source: 'CBSE SQP 2026-27 · Q1(iii)'
  },
  {
    id: 'o3',
    topic: 'Employability Skills',
    q: "What is the action called when you place the mouse pointer over a file in File Explorer and it displays the file's details without clicking?",
    options: ['Click', 'Drag', 'Scroll', 'Hover'],
    answer: 3,
    explain: 'Resting the pointer on an item without clicking is called hover.',
    source: 'CBSE SQP 2025-26 · Q1(iv)'
  },
  {
    id: 'o4',
    topic: 'Employability Skills',
    q: 'Narayana Peesapaty made edible cutlery out of a grain. The spoons can be eaten, and if they are not eaten they decompose in the soil and enrich it. Identify the SDG covered in this case.',
    options: ['Responsible Consumption and Production', 'Zero Hunger', 'Clean Water and Sanitation', 'Affordable and Clean Energy'],
    answer: 0,
    explain: 'Edible cutlery reduces waste and uses resources wisely. This is SDG 12: Responsible Consumption and Production.',
    source: 'CBSE SQP 2026-27 · Q1(vi)'
  },
  {
    id: 'o5',
    topic: 'Computer Vision',
    q: 'Assertion (A): Computer vision enables machines to interpret and understand images and videos.\nReason (R): Computer vision systems use sensors to feel the texture of objects.',
    options: [
      'Both A and R are true, and R is the correct explanation of A',
      'Both A and R are true, but R is not the correct explanation of A',
      'A is true, but R is false',
      'A is false, but R is true'
    ],
    answer: 2,
    explain: 'A is true. Computer vision works with images and videos, not by feeling texture with sensors. So R is false.',
    source: 'CBSE SQP 2026-27 · Q2(ii)'
  },
  {
    id: 'o6',
    topic: 'AI Project Cycle',
    q: "What is the main purpose of the 'Model Building' stage in the AI project cycle?",
    options: ['Visualizing data', 'Collecting feedback', 'Training and testing AI algorithms', 'Choosing the target audience'],
    answer: 2,
    explain: 'Model Building is the stage where AI algorithms are trained and tested on the prepared data.',
    source: 'CBSE SQP 2026-27 · Q2(iii)'
  },
  {
    id: 'o7',
    topic: 'Evaluation',
    q: 'A high F1 score generally suggests:',
    options: [
      'A significant imbalance between precision and recall',
      'A good balance between precision and recall',
      'A model that only performs well on specific data points',
      'The need for more training data'
    ],
    answer: 1,
    explain: 'F1 score is the harmonic mean of precision and recall. A high F1 score means both are good and balanced.',
    source: 'CBSE SQP 2026-27 · Q2(iv)'
  },
  {
    id: 'o8',
    topic: 'Evaluation',
    q: 'An AI model is deployed to issue flood warnings for surrounding villages so that residents and authorities can take preventive measures. One day the model alerts a possible flood, but it turns out to be a false alarm. What does this scenario represent?',
    options: ['True Positive', 'True Negative', 'False Positive', 'False Negative'],
    answer: 2,
    explain: 'The model predicted a flood (positive), but there was no flood. A wrong positive prediction is a False Positive.',
    source: 'CBSE SQP 2026-27 · Q2(vi)'
  },
  {
    id: 'o9',
    topic: 'Natural Language Processing',
    q: 'Which of the following sentences uses "bark" to refer to the outer covering of a tree?',
    options: [
      "The dog's bark startled the sleeping baby.",
      'The bark of the tree was rough and peeling.',
      'He barked orders at the team during the meeting.',
      'She heard a bark echo through the alley.'
    ],
    answer: 1,
    explain: '"The bark of the tree was rough and peeling" uses bark to mean the outer covering of a tree.',
    source: 'CBSE SQP 2026-27 · Q3(i)'
  },
  {
    id: 'o10',
    topic: 'Ethics',
    q: 'What does the ethical principle of "Non-maleficence" mean?',
    options: ['Always tell the truth', 'Do no harm', 'Share data openly', 'Collect as much data as possible'],
    answer: 1,
    explain: 'Non-maleficence means do no harm. AI systems should not cause harm to people.',
    source: 'CBSE SQP 2026-27 · Q3(iii)'
  },
  {
    id: 'o11',
    topic: 'Modelling',
    q: 'A video game AI is being trained to learn strategies by playing against itself and receiving rewards for winning and penalties for losing. Identify the type of learning.',
    options: ['Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Rule-Based Learning'],
    answer: 2,
    explain: 'Learning from rewards and penalties by interacting with the environment is reinforcement learning.',
    source: 'CBSE SQP 2026-27 · Q3(v)'
  },
  {
    id: 'o12',
    topic: 'Natural Language Processing',
    q: "Which of the following is a lemma of the word 'happier'?",
    options: ['happiest', 'happiness', 'happily', 'happy'],
    answer: 3,
    explain: "A lemma is the base dictionary form of a word. The base form of 'happier' is 'happy'.",
    source: 'CBSE SQP 2026-27 · Q4(ii)'
  },
  {
    id: 'o13',
    topic: 'Ethics',
    q: 'Which of the following is an example of following an ethical framework?',
    options: [
      'Using personal data without permission',
      'Testing AI for bias before deployment',
      'Hiding how AI makes decisions',
      'Using only one type of data source'
    ],
    answer: 1,
    explain: 'Testing AI for bias before deployment shows fairness and accountability, which are part of an ethical framework.',
    source: 'CBSE SQP 2026-27 · Q4(iii)'
  },
  {
    id: 'o14',
    topic: 'Natural Language Processing',
    q: 'How many tokens are in the sentence: AI, ML and NLP are changing the world.',
    options: ['8', '9', '10', '11'],
    answer: 2,
    explain: 'Tokens: AI, comma, ML, and, NLP, are, changing, the, world, full stop = 10 tokens. Punctuation marks count as tokens.',
    source: 'CBSE SQP 2026-27 · Q4(iv)'
  },
  {
    id: 'o15',
    topic: 'Evaluation',
    q: 'A new medical test is being evaluated for its ability to detect a particular disease. Out of 200 tests conducted: 80 tests correctly identified the presence of the disease; 30 tests incorrectly identified the disease when it was not present; 40 tests failed to detect the disease even though it was present. What is the precision of the test?',
    options: ['0.73', '0.50', '0.64', '0.57'],
    answer: 0,
    explain: 'Precision = TP / (TP + FP) = 80 / (80 + 30) = 80 / 110 ≈ 0.73.',
    source: 'CBSE SQP 2026-27 · Q4(vi)'
  },
  {
    id: 'o16',
    topic: 'Natural Language Processing',
    q: 'What is the main objective of keyword extraction in NLP?',
    options: [
      'Translate text into another language',
      'Identify the most relevant words or phrases that represent the main topics of a text',
      'Remove stopwords from a document',
      'Generate a summary of the entire document'
    ],
    answer: 1,
    explain: 'Keyword extraction finds the most relevant words or phrases that represent the main topics of a text.',
    source: 'CBSE SQP 2026-27 · Q5(i)'
  },
  {
    id: 'o17',
    topic: 'AI Project Cycle',
    q: 'What happens during the Data Exploration stage?',
    options: ['We build the AI model', 'We create a project plan', 'We clean, visualize, and understand the data', 'We publish the results'],
    answer: 2,
    explain: 'In Data Exploration we clean the data, visualize it and understand its patterns.',
    source: 'CBSE SQP 2026-27 · Q5(v)'
  },
  {
    id: 'o18',
    topic: 'Evaluation',
    q: 'A house was predicted to cost ₹4,53,000, but the actual selling price was ₹4,88,000. What is the error rate of this prediction (rounded to three decimal places)?',
    options: ['0.058', '0.071', '0.092', '0.117'],
    answer: 1,
    explain: 'Error rate = |predicted − actual| ÷ actual = |4,53,000 − 4,88,000| ÷ 4,88,000 = 35,000 ÷ 4,88,000 ≈ 0.071.',
    source: 'CBSE SQP 2025-26 · Q5(ii)'
  },
  {
    id: 'o19',
    topic: 'Data Science',
    q: 'In the given fruit dataset, what do we call Fruit, Color and Price?',
    options: ['Instances', 'Values', 'Models', 'Features'],
    answer: 3,
    explain: 'Fruit, Color and Price are the attributes or columns of the dataset. In machine learning these are called features.',
    source: 'CBSE SQP 2025-26 · Q3(ii)'
  },
  {
    id: 'o20',
    topic: 'Evaluation',
    q: 'In a spam email detection system, out of 1000 emails received, 300 are spam. The system correctly identifies 240 spam emails as spam, but it also marks 60 legitimate emails as spam. What is the precision of the system?',
    options: ['0.80', '0.70', '0.75', '0.90'],
    answer: 0,
    explain: 'Precision = TP / (TP + FP) = 240 / (240 + 60) = 240 / 300 = 0.80.',
    source: 'CBSE SQP 2025-26 · Q3(iii)'
  }
];

export const subjectiveSections = [
  { id: 'A', name: 'Section A · Employability Skills', note: 'Answer each question in 20–30 words. 2 marks each.', questions: 5, marks: 10 },
  { id: 'B', name: 'Section B · Short Answer', note: 'Answer each question in 20–30 words. 2 marks each.', questions: 5, marks: 10 },
  { id: 'C', name: 'Section C · Long Answer & Case Study', note: 'Answer in 50–80 words. 4 marks each.', questions: 10, marks: 40 }
];

export const subjectiveQuestions = [
  // ---------- Section A · Employability Skills (2 marks each) ----------
  {
    id: 's1',
    number: 1,
    section: 'A',
    marks: 2,
    q: 'List the different types of verbal communication.',
    model:
      'Verbal communication includes sounds, words, language and speech. The types are: Interpersonal Communication, Written Communication, Small Group Communication and Public Communication.',
    keyPoints: [
      { label: 'Interpersonal communication', any: ['interpersonal'] },
      { label: 'Written communication', any: ['written'] },
      { label: 'Small group communication', any: ['small group'] },
      { label: 'Public communication', any: ['public'] }
    ],
    source: 'CBSE SQP 2026-27 · Q6'
  },
  {
    id: 's2',
    number: 2,
    section: 'A',
    marks: 2,
    q: 'What is SMART in goal setting?',
    model:
      'SMART is a goal-setting framework that ensures goals are Specific, Measurable, Achievable, Relevant, and Time-bound. It helps people create clear, realistic goals with defined outcomes and deadlines.',
    keyPoints: [
      { label: 'Specific', any: ['specific'] },
      { label: 'Measurable', any: ['measurable'] },
      { label: 'Achievable', any: ['achievable'] },
      { label: 'Relevant', any: ['relevant'] },
      { label: 'Time-bound', any: ['time-bound', 'time bound', 'timebound'] }
    ],
    source: 'CBSE SQP 2026-27 · Q7'
  },
  {
    id: 's3',
    number: 3,
    section: 'A',
    marks: 2,
    q: 'Explain how the Trojan Horse virus works.',
    model:
      "A Trojan Horse virus disguises itself as a legitimate program to trick users into installing it. Once activated, it can damage files, steal information, or give hackers remote access to the infected computer without the user's knowledge.",
    keyPoints: [
      { label: 'Disguises itself as a legitimate program', any: ['disguise', 'legitimate', 'trick', 'looks like'] },
      { label: 'Users install it by mistake', any: ['install', 'download', 'opens'] },
      { label: 'Damages files / steals data / gives remote access', any: ['damage', 'steal', 'remote access', 'hack', 'information'] }
    ],
    source: 'CBSE SQP 2026-27 · Q9'
  },
  {
    id: 's4',
    number: 4,
    section: 'A',
    marks: 2,
    q: 'What is a pronoun? Give an example.',
    model:
      "Words used in place of a noun are called pronouns. Example: Kavita bought a book. She has a great book collection. Here 'She' is used in place of the noun 'Kavita'.",
    keyPoints: [
      { label: 'Words used in place of a noun', any: ['place of a noun', 'instead of a noun', 'replaces a noun', 'noun'] },
      { label: 'A correct example (he, she, it, they, we…)', any: ['she', 'he', 'it', 'they', 'we', 'example', 'kavita'] }
    ],
    source: 'CBSE SQP 2025-26 · Q6'
  },
  {
    id: 's5',
    number: 5,
    section: 'A',
    marks: 2,
    q: 'What is organic farming? Mention any two benefits of practising organic farming.',
    model:
      'Organic farming is farming where farmers do not use chemical pesticides and fertilisers to increase production. Benefits: (1) It helps grow better quality, chemical-free crops. (2) It maintains the soil quality for future use.',
    keyPoints: [
      { label: 'No chemical pesticides or fertilisers', any: ['chemical', 'pesticide', 'fertiliser', 'fertilizer'] },
      { label: 'Better quality / chemical-free crops', any: ['quality', 'chemical-free', 'chemical free', 'healthy'] },
      { label: 'Maintains soil quality', any: ['soil'] }
    ],
    source: 'CBSE SQP 2025-26 · Q10'
  },

  // ---------- Section B · Short Answer (2 marks each) ----------
  {
    id: 's6',
    number: 6,
    section: 'B',
    marks: 2,
    q: 'What is bioethics? List any two principles of bioethics.',
    model:
      'Bioethics is an ethical framework used in healthcare and life sciences. It deals with ethical issues related to health, medicine and biological sciences, and makes sure AI in healthcare follows ethical standards. Principles: respect for autonomy, do not harm, ensure maximum benefit for all, give justice.',
    keyPoints: [
      { label: 'Ethics in healthcare / life sciences', any: ['health', 'medicine', 'medical', 'biological', 'life science'] },
      { label: 'Any two principles (autonomy, do not harm, benefit, justice)', any: ['autonomy', 'do no harm', 'do not harm', 'benefit', 'justice'] }
    ],
    source: 'CBSE SQP 2026-27 · Q11'
  },
  {
    id: 's7',
    number: 7,
    section: 'B',
    marks: 2,
    q: 'What is an association rule in machine learning? Explain how association rules help in finding relationships between products using an example.',
    model:
      'An association rule is an unsupervised learning method used to find interesting relationships between variables in a database. Example: in a supermarket, customers buy bread, butter and milk. From these purchase patterns we can predict that a customer who buys bread will most probably buy butter.',
    keyPoints: [
      { label: 'Unsupervised method that finds relationships or patterns', any: ['unsupervised', 'relationship', 'pattern', 'correlation'] },
      { label: 'A shop / market basket example (bread and butter)', any: ['bread', 'butter', 'milk', 'supermarket', 'market basket', 'shop', 'customer'] }
    ],
    source: 'CBSE SQP 2026-27 · Q12'
  },
  {
    id: 's8',
    number: 8,
    section: 'B',
    marks: 2,
    q: 'What is the need for model evaluation? Why is it important to evaluate a model on unseen data?',
    model:
      'Model evaluation helps us understand the strengths, weaknesses and suitability of a model for the task. We should not evaluate a model on the same data used to build it, because the model will simply remember the training set and always predict the correct label for it. This is called overfitting.',
    keyPoints: [
      { label: 'Understands strengths, weaknesses or performance', any: ['strength', 'weakness', 'performance', 'suitability', 'accuracy'] },
      { label: 'Unseen data avoids overfitting', any: ['overfitting', 'overfit', 'unseen', 'new data', 'memorise', 'memorize', 'remember'] }
    ],
    source: 'CBSE SQP 2026-27 · Q14'
  },
  {
    id: 's9',
    number: 9,
    section: 'B',
    marks: 2,
    q: 'A newspaper company uses an AI model that can automatically sort articles into categories like Sports, Politics, Health, and Technology. Identify this NLP application and explain how it helps.',
    model:
      'The company is using text classification, a type of NLP. It helps by automatically sorting news articles into groups like Sports, Politics, Health and Technology. This saves time, makes it easier for readers to find news they like, and helps the company manage news better.',
    keyPoints: [
      { label: 'Text classification', any: ['text classification', 'classification'] },
      { label: 'How it helps (sorting, saves time, readers, manages news)', any: ['sort', 'save time', 'reader', 'categor', 'manage', 'organis', 'organiz'] }
    ],
    source: 'CBSE SQP 2026-27 · Q16'
  },
  {
    id: 's10',
    number: 10,
    section: 'B',
    marks: 2,
    q: 'What is a "byte image" format in the context of digital images?',
    model:
      'The most common pixel format is the byte image. Each pixel value is stored as an 8-bit integer, giving a range of values from 0 to 255. 0 is black and 255 is white. Since 1 byte = 8 bits, each pixel uses 1 byte of data.',
    keyPoints: [
      { label: 'Each pixel stored as an 8-bit integer', any: ['8-bit', '8 bit', '8bit', 'eight bit', 'byte'] },
      { label: 'Range from 0 to 255', any: ['255', '0 to 255', '0-255'] }
    ],
    source: 'CBSE SQP 2025-26 · Q15'
  },

  // ---------- Section C · Long Answer & Case Study (4 marks each) ----------
  {
    id: 's11',
    number: 11,
    section: 'C',
    marks: 4,
    q: 'Read the case study and answer the questions. A school installs AI-powered cameras to monitor student behaviour and reduce bullying. The AI can recognise facial expressions and body language, then alert teachers if it detects aggression or stress. Some parents and students support it for safety. Others are concerned about constant surveillance and personal privacy.\n(a) What ethical concerns should be discussed before installing the AI-powered cameras?\n(b) How can the system avoid violating user privacy? Should the AI be allowed to make decisions without human oversight?',
    model:
      'Ethical concerns: respect for privacy, fairness and accountability (the AI should not wrongly target students), transparency and trust with consent from students and parents. (b) To protect privacy, collect only necessary information, keep it safe, and use it only to keep students safe. The AI should not make decisions on its own: a teacher or adult should always check and decide.',
    keyPoints: [
      { label: 'Privacy / consent / dignity', any: ['privacy', 'consent', 'personal space', 'dignity'] },
      { label: 'Fairness / accountability / transparency', any: ['fair', 'accountab', 'transparen', 'trust', 'bias'] },
      { label: 'Collect only needed data and keep it safe', any: ['necessary', 'only needed', 'collect only', 'safe', 'secure', 'protect'] },
      { label: 'Human oversight — a teacher decides', any: ['human', 'teacher', 'oversight', 'adult', 'check'] }
    ],
    source: 'CBSE SQP 2026-27 · Q17'
  },
  {
    id: 's12',
    number: 12,
    section: 'C',
    marks: 4,
    q: 'You are designing a smart assistant that can recognise objects in pictures, like a dog or a tree. You decide to use a neural network for this task.\nExplain what a neural network is and how it would process the image using the input layer, hidden layers, and output layer. What role does each layer play in helping the assistant learn and give the correct answer?',
    model:
      'Neural networks are loosely modelled after how neurons in the human brain behave. They are divided into layers, and each layer has nodes that pass information to the next layer. Input layer: acquires data and feeds it to the network; no processing happens here. Hidden layers: do the processing using weights and biases and an activation function. Weights are adjusted by trial and error based on the error between the desired output and the actual output. Output layer: receives the final processed data and gives the final output to the user.',
    keyPoints: [
      { label: 'Inspired by the brain, layers of nodes', any: ['brain', 'neuron', 'node', 'layer'] },
      { label: 'Input layer acquires the data', any: ['input'] },
      { label: 'Hidden layers process with weights and biases', any: ['hidden', 'weight', 'bias', 'activation'] },
      { label: 'Output layer gives the final answer', any: ['output'] }
    ],
    source: 'CBSE SQP 2026-27 · Q18'
  },
  {
    id: 's13',
    number: 13,
    section: 'C',
    marks: 4,
    q: 'Imagine you are building a help chatbot for a school website to answer routine queries like "What are the school timings?" or "When will exams be held?"\n(a) Would you use a rule-based or learning-based approach?\n(b) Explain the approach you have chosen.\n(c) What are the limitations of your chosen approach in this situation?\n(d) Suggest one way to improve the chatbot if students start asking new types of questions that are not covered in the original rules.',
    model:
      '(a) Rule-based approach. (b) In the rule-based approach, the relationships and patterns are defined by the developer. The machine follows the rules or instructions given by the developer. (c) The learning is static. Once trained, the machine does not consider changes in the data. If it is tested on a dataset different from the rules and data given at training time, it fails and does not learn from its mistake. (d) Switch to a learning-based model that can learn from new questions over time.',
    keyPoints: [
      { label: 'Rule-based approach', any: ['rule-based', 'rule based', 'rule based', 'rule'] },
      { label: 'Rules or instructions are defined by the developer', any: ['developer', 'pre-written', 'prewritten', 'instruction', 'defined'] },
      { label: 'Static and fails on new questions', any: ['static', 'new question', 'new type', 'fail', 'not learn', 'cannot adapt', 'does not learn'] },
      { label: 'Switch to a learning-based model', any: ['learning-based', 'learning based', 'machine learning', 'learn from'] }
    ],
    source: 'CBSE SQP 2026-27 · Q19'
  },
  {
    id: 's14',
    number: 14,
    section: 'C',
    marks: 4,
    q: 'A sentiment analyzer is used to classify responses as positive (1) or negative (0). Out of 500 responses:\n• True Positives (TP): 150 responses were correctly classified as positive.\n• False Positives (FP): 100 responses were incorrectly classified as positive.\n• True Negatives (TN): 200 responses were correctly classified as negative.\n• False Negatives (FN): 50 responses were incorrectly classified as negative.\nCalculate accuracy, precision, recall and F1-score.',
    model:
      'Accuracy = (TP + TN) / total = (150 + 200) / 500 = 350 / 500 = 0.70 = 70%.\nPrecision = TP / (TP + FP) = 150 / (150 + 100) = 0.60.\nRecall = TP / (TP + FN) = 150 / (150 + 50) = 0.75.\nF1 score = 2 × precision × recall / (precision + recall) = 2 × 0.60 × 0.75 / (0.60 + 0.75) ≈ 0.667.',
    keyPoints: [
      { label: 'Accuracy = 70%', re: [/\b70\s*%/, /\b0\.70?\b/] },
      { label: 'Precision = 0.60', re: [/\b0\.60?\b/, /\b60\s*%/] },
      { label: 'Recall = 0.75', re: [/\b0\.75\b/, /\b75\s*%/] },
      { label: 'F1 score ≈ 0.667', re: [/\b0\.66\d*\b/, /\b0\.67\b/, /\b66\.?7\b/] }
    ],
    source: 'CBSE SQP 2026-27 · Q20'
  },
  {
    id: 's15',
    number: 15,
    section: 'C',
    marks: 4,
    q: 'Answer the questions for the given documents.\nDocument 1: "The cat sat on the mat"\nDocument 2: "The dog is barking"\nDocument 3: "Both are good pets"\n(a) Find out the frequency of a word in one document.\n(b) Construct the document frequency table.\n(c) Draw the inverse document frequency table.\n(d) What is the formula of TF-IDF for any word W?',
    model:
      '(a) Term frequency is the frequency of a word in one document. It is found in the document vector table, which shows the frequency of each word of the vocabulary in each document.\n(b) Document frequency is the number of documents in which a word occurs, irrespective of how many times it appears in a document.\n(c) Inverse document frequency divides the total number of documents by the document frequency.\n(d) TF-IDF(W) = TF(W) × log(IDF(W)), where the log is to the base 10.',
    keyPoints: [
      { label: 'Term frequency = word count in one document', any: ['term frequency', 'frequency of a word', 'count'] },
      { label: 'Document frequency = number of documents with the word', any: ['document frequency', 'number of documents'] },
      { label: 'IDF = total documents / document frequency', any: ['inverse', 'idf', 'total number of documents', 'denominator'] },
      { label: 'TF-IDF formula', any: ['tfidf', 'tf-idf', 'tf(w)', 'log'] }
    ],
    source: 'CBSE SQP 2026-27 · Q21'
  },
  {
    id: 's16',
    number: 16,
    section: 'C',
    marks: 4,
    q: 'Read the case study and answer the questions. A school develops an AI system to shortlist students for a competitive scholarship. The algorithm is trained to prioritise students who complete online application forms quickly, assuming that faster completion reflects confidence, competence and tech-savviness. However, students who are not fluent in English, or who do not have access to a computer at home, take longer to fill out the form. As a result, many deserving students are unfairly rejected by the algorithm.\n(a) Identify two reasons why the algorithm gave biased results.\n(b) Mention two bioethics principles that can help solve such a problem and explain how they apply.',
    model:
      '(a) 1. The algorithm unfairly penalised students who are not fluent in English, assuming slower form completion means lower competence. 2. Students without a computer or stable internet at home took longer; this delay is due to socio-economic factors, not lack of ability.\n(b) Do Not Harm: the algorithm harms students from less privileged backgrounds by reducing their chances; the system should be redesigned to avoid unfair disadvantage. Give Justice: all students must be treated fairly; do not discriminate based on language fluency or digital access. Use diverse data and adjust the evaluation criteria.',
    keyPoints: [
      { label: 'Language barrier reason', any: ['english', 'language', 'fluen'] },
      { label: 'No computer or internet access reason', any: ['computer', 'internet', 'access', 'socio', 'economic'] },
      { label: 'Do not harm principle', any: ['do not harm', 'do no harm', 'harm'] },
      { label: 'Justice / fairness principle', any: ['justice', 'fair', 'discriminat'] }
    ],
    source: 'CBSE SQP 2025-26 · Q17'
  },
  {
    id: 's17',
    number: 17,
    section: 'C',
    marks: 4,
    q: 'Answer the following.\n(a) What is the name of the learning model that works with unlabeled data to identify hidden patterns or structures in the data?\n(b) Name the two main categories of this learning model.\n(c) Explain each category briefly and provide one example for each.',
    model:
      '(a) Unsupervised learning. (b) Clustering and Association. (c) Clustering finds similarities between objects and places them in the same cluster; example: grouping customers by purchasing behaviour. Association finds relationships or correlations between variables in large datasets; example: market basket analysis (customers who buy bread often buy butter).',
    keyPoints: [
      { label: 'Unsupervised learning', any: ['unsupervised'] },
      { label: 'Clustering and association', any: ['clustering', 'association'] },
      { label: 'Clustering explanation or example', any: ['customer', 'group', 'similar'] },
      { label: 'Association explanation or example', any: ['market basket', 'bread', 'butter', 'relationship', 'correlation'] }
    ],
    source: 'CBSE SQP 2025-26 · Q18'
  },
  {
    id: 's18',
    number: 18,
    section: 'C',
    marks: 4,
    q: 'Identify the name of the application of Machine Learning (ML) or Deep Learning (DL) being used in the following scenarios.\n(a) A fitness tracker uses AI to monitor your heart rate and learn what is normal for you. One evening the tracker suddenly flags a spike in your heart rate as an anomaly.\n(b) A wildlife camera uses AI to monitor animals in a forest. It records movement and classifies animals into categories like "bird", "mammal", "insect".\n(c) A smart refrigerator has an internal camera and an AI system. Its screen shows a real-time image of the inside, and each item gets an AI-generated label like "Milk Carton", "Apple", "Ice Cream".\n(d) An app unlocks your bike when you scribble a numerical code like "5281" on the phone screen with your finger, even if your handwriting is messy.',
    model:
      '(a) Anomaly Detection. (b) Object Classification. (c) Object Identification. (d) Digit Recognition.',
    keyPoints: [
      { label: 'Anomaly detection', any: ['anomaly'] },
      { label: 'Object classification', any: ['classification', 'classify'] },
      { label: 'Object identification', any: ['identification', 'identify', 'label'] },
      { label: 'Digit recognition', any: ['digit', 'handwriting', 'recognition'] }
    ],
    source: 'CBSE SQP 2025-26 · Q19'
  },
  {
    id: 's19',
    number: 19,
    section: 'C',
    marks: 4,
    q: 'Read the paragraph and answer the questions. A school tested an AI model designed to predict whether students would pass or fail their final exams. Out of 100 students, the model correctly predicted that 40 students would pass and they actually did. It also correctly identified 30 students who were going to fail. However, the model predicted that 20 students would pass, but they ended up failing. Additionally, it predicted that 10 students would fail, but they actually passed.\n(a) Draw the confusion matrix based on the above information.\n(b) Calculate the accuracy of this classification model. Show your working.\n(c) Write the total number of wrong predictions made by the model.',
    model:
      '(a) Confusion matrix: Reality Yes / Prediction Yes = 40 (TP); Reality Yes / Prediction No = 10 (FN); Reality No / Prediction Yes = 20 (FP); Reality No / Prediction No = 30 (TN).\n(b) Accuracy = (TP + TN) / total = (40 + 30) / 100 = 70 / 100 = 0.70 = 70%.\n(c) Wrong predictions = FP + FN = 20 + 10 = 30.',
    keyPoints: [
      { label: 'Matrix values: 40 TP, 30 TN, 20 FP, 10 FN', any: ['40', '30', '20', '10'] },
      { label: 'Accuracy = 70%', re: [/\b70\s*%/, /\b0\.70?\b/] },
      { label: 'Wrong predictions = 30', re: [/\b30\b/] }
    ],
    source: 'CBSE SQP 2025-26 · Q20'
  },
  {
    id: 's20',
    number: 20,
    section: 'C',
    marks: 4,
    q: 'Read the three documents and answer the questions. After text pre-processing (removing punctuation, converting to lowercase and tokenizing):\nDocument 1: [students, love, studying, ai]\nDocument 2: [ai, is, transforming, education]\nDocument 3: [teachers, and, students, explore, ai, tools]\n(a) Create the dictionary (vocabulary) of unique words from all three documents.\n(b) Construct the document vector for Document 3 using the dictionary.\n(c) Explain how Bag of Words helps in feature extraction.\n(d) Why is the order of words not considered important in Bag of Words?',
    model:
      '(a) Vocabulary: students, love, studying, ai, is, transforming, education, teachers, and, explore, tools.\n(b) Document 3 vector: students 1, love 0, studying 0, ai 1, is 0, transforming 0, education 0, teachers 1, and 1, explore 1, tools 1 → [1, 0, 0, 1, 0, 0, 0, 1, 1, 1, 1].\n(c) Bag of Words converts text documents into fixed-length numerical vectors based on the frequency or presence of words from a defined vocabulary. This lets machine learning models process text like numeric input for tasks such as text classification and sentiment analysis.\n(d) BoW treats text as a bag of words and ignores grammar, syntax and word order. It only considers the frequency or presence of words.',
    keyPoints: [
      { label: 'Vocabulary of unique words', any: ['students', 'vocabulary', 'unique'] },
      { label: 'Document vector for Document 3', any: ['vector', 'teachers', 'explore', 'tools'] },
      { label: 'Fixed-length numerical vectors / word frequency', any: ['fixed', 'numerical', 'frequency', 'count'] },
      { label: 'Ignores word order, grammar or syntax', any: ['order', 'grammar', 'syntax', 'bag'] }
    ],
    source: 'CBSE SQP 2025-26 · Q21'
  }
];

export const objectiveMaxMarks = objectiveQuestions.length;
export const subjectiveMaxMarks = subjectiveQuestions.reduce((sum, q) => sum + q.marks, 0);

function matchesKeyPoint(text, kp) {
  if (Array.isArray(kp.any) && kp.any.some(word => text.includes(String(word).toLowerCase()))) return true;
  if (Array.isArray(kp.re) && kp.re.some(pattern => pattern.test(text))) return true;
  return false;
}

// Check a written answer against the CBSE marking-scheme key points.
export function gradeSubjectiveAnswer(question, answer) {
  const text = String(answer || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
  const total = question.keyPoints.length;
  if (!text || !total) {
    return {
      marks: 0,
      matched: [],
      missed: question.keyPoints.map(k => k.label),
      empty: !text
    };
  }
  const matched = [];
  const missed = [];
  question.keyPoints.forEach(kp => {
    if (matchesKeyPoint(text, kp)) matched.push(kp.label);
    else missed.push(kp.label);
  });
  const raw = (question.marks * matched.length) / total;
  const marks = Math.min(question.marks, Math.round(raw * 2) / 2);
  return { marks, matched, missed, empty: false };
}

export function gradeObjective(answers) {
  let correct = 0;
  objectiveQuestions.forEach((q, i) => {
    if (answers[i] === q.answer) correct += 1;
  });
  const total = objectiveQuestions.length;
  const score = correct;
  const percent = Math.round((score / total) * 100);
  return { correct, total, score, max: objectiveMaxMarks, percent };
}

export function gradeSubjective(answers) {
  const results = subjectiveQuestions.map(q => ({
    id: q.id,
    number: q.number,
    section: q.section,
    marks: q.marks,
    ...gradeSubjectiveAnswer(q, answers[q.id] || '')
  }));
  const score = results.reduce((sum, r) => sum + r.marks, 0);
  const max = subjectiveMaxMarks;
  const bySection = subjectiveSections.map(sec => {
    const rows = results.filter(r => r.section === sec.id);
    return {
      ...sec,
      scored: rows.reduce((sum, r) => sum + r.marks, 0),
      attempted: rows.filter(r => !r.empty).length
    };
  });
  return { results, score, max, percent: Math.round((score / max) * 100), bySection };
}
