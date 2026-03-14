export interface Subtopic {
  id: string;
  name: string;
}

export interface Topic {
  id: string;
  name: string;
  subtopics: Subtopic[];
}

export interface Subchapter {
  id: string;
  name: string;
  topics: Topic[];
}

export interface Chapter {
  id: string;
  name: string;
  subchapters: Subchapter[];
}

export interface Subject {
  id: string;
  name: string;
  nameBn: string;
  nameHi: string;
  icon: string;
  colorClass: string;
  chapters: Chapter[];
}

export const subjects: Subject[] = [
  {
    id: "general-intelligence",
    name: "General Intelligence",
    nameBn: "সাধারণ বুদ্ধিমত্তা",
    nameHi: "सामान्य बुद्धिमत्ता",
    icon: "🧠",
    colorClass: "subject-card-orange",
    chapters: [
      {
        id: "analogy",
        name: "Analogy",
        subchapters: [
          {
            id: "word-analogy",
            name: "Word Analogy",
            topics: [
              {
                id: "relationship-analogy",
                name: "Relationship Analogy",
                subtopics: [
                  { id: "synonym-analogy", name: "Synonym Analogy" },
                  { id: "antonym-analogy", name: "Antonym Analogy" },
                ],
              },
              {
                id: "letter-analogy",
                name: "Letter Analogy",
                subtopics: [
                  { id: "letter-pair-analogy", name: "Letter Pair Analogy" },
                ],
              },
            ],
          },
          {
            id: "number-analogy",
            name: "Number Analogy",
            topics: [
              {
                id: "arithmetic-analogy",
                name: "Arithmetic Analogy",
                subtopics: [
                  {
                    id: "addition-based-analogy",
                    name: "Addition-Based Analogy",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "classification",
        name: "Classification",
        subchapters: [
          {
            id: "word-classification",
            name: "Word Classification",
            topics: [
              {
                id: "odd-one-out",
                name: "Odd One Out",
                subtopics: [
                  {
                    id: "semantic-classification",
                    name: "Semantic Classification",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "series-completion",
        name: "Series Completion",
        subchapters: [
          {
            id: "number-series",
            name: "Number Series",
            topics: [
              {
                id: "arithmetic-series",
                name: "Arithmetic Series",
                subtopics: [
                  { id: "consecutive-numbers", name: "Consecutive Numbers" },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "english",
    name: "English",
    nameBn: "ইংরেজি",
    nameHi: "अंग्रेज़ी",
    icon: "📖",
    colorClass: "subject-card-blue",
    chapters: [
      {
        id: "grammar",
        name: "Grammar",
        subchapters: [
          {
            id: "parts-of-speech",
            name: "Parts of Speech",
            topics: [
              {
                id: "nouns",
                name: "Nouns",
                subtopics: [
                  { id: "types-of-nouns", name: "Types of Nouns" },
                  {
                    id: "countable-uncountable",
                    name: "Countable vs Uncountable",
                  },
                ],
              },
              {
                id: "verbs",
                name: "Verbs",
                subtopics: [{ id: "tenses-overview", name: "Tenses Overview" }],
              },
            ],
          },
        ],
      },
      {
        id: "vocabulary",
        name: "Vocabulary",
        subchapters: [
          {
            id: "synonyms-antonyms",
            name: "Synonyms & Antonyms",
            topics: [
              {
                id: "common-synonyms",
                name: "Common Synonyms",
                subtopics: [
                  {
                    id: "frequently-asked-synonyms",
                    name: "Frequently Asked Synonyms",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "arithmetic",
    name: "Arithmetic & Quantitative Aptitude",
    nameBn: "পাটিগণিত ও পরিমাণগত যোগ্যতা",
    nameHi: "अंकगणित और मात्रात्मक योग्यता",
    icon: "🔢",
    colorClass: "subject-card-green",
    chapters: [
      {
        id: "number-system",
        name: "Number System",
        subchapters: [
          {
            id: "types-of-numbers",
            name: "Types of Numbers",
            topics: [
              {
                id: "natural-numbers",
                name: "Natural Numbers",
                subtopics: [
                  {
                    id: "properties-natural-numbers",
                    name: "Properties of Natural Numbers",
                  },
                ],
              },
              {
                id: "integers",
                name: "Integers",
                subtopics: [
                  {
                    id: "operations-on-integers",
                    name: "Operations on Integers",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "percentage",
        name: "Percentage",
        subchapters: [
          {
            id: "basic-percentage",
            name: "Basic Percentage",
            topics: [
              {
                id: "percentage-calculations",
                name: "Percentage Calculations",
                subtopics: [
                  { id: "finding-percentage", name: "Finding Percentage" },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "general-knowledge",
    name: "General Knowledge",
    nameBn: "সাধারণ জ্ঞান",
    nameHi: "सामान्य ज्ञान",
    icon: "🌍",
    colorClass: "subject-card-purple",
    chapters: [
      {
        id: "indian-history",
        name: "Indian History",
        subchapters: [
          {
            id: "ancient-india",
            name: "Ancient India",
            topics: [
              {
                id: "indus-valley",
                name: "Indus Valley Civilization",
                subtopics: [
                  { id: "key-features-ivc", name: "Key Features of IVC" },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "indian-geography",
        name: "Indian Geography",
        subchapters: [
          {
            id: "physical-geography",
            name: "Physical Geography",
            topics: [
              {
                id: "mountains-rivers",
                name: "Mountains & Rivers",
                subtopics: [
                  { id: "himalayan-rivers", name: "Himalayan Rivers" },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "current-affairs",
    name: "Current Affairs",
    nameBn: "সাম্প্রতিক ঘটনাবলী",
    nameHi: "करंट अफेयर्स",
    icon: "📰",
    colorClass: "subject-card-red",
    chapters: [
      {
        id: "national-affairs",
        name: "National Affairs",
        subchapters: [
          {
            id: "government-schemes",
            name: "Government Schemes",
            topics: [
              {
                id: "recent-schemes",
                name: "Recent Schemes 2024-25",
                subtopics: [
                  { id: "pm-schemes-overview", name: "PM Schemes Overview" },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "computer-knowledge",
    name: "Computer Knowledge",
    nameBn: "কম্পিউটার জ্ঞান",
    nameHi: "कंप्यूटर ज्ञान",
    icon: "💻",
    colorClass: "subject-card-teal",
    chapters: [
      {
        id: "basic-computer",
        name: "Basic Computer",
        subchapters: [
          {
            id: "hardware-software",
            name: "Hardware & Software",
            topics: [
              {
                id: "input-devices",
                name: "Input Devices",
                subtopics: [
                  { id: "types-input-devices", name: "Types of Input Devices" },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "static-gk",
    name: "Static GK",
    nameBn: "স্থির সাধারণ জ্ঞান",
    nameHi: "स्थिर सामान्य ज्ञान",
    icon: "📌",
    colorClass: "subject-card-yellow",
    chapters: [
      {
        id: "awards-honours",
        name: "Awards & Honours",
        subchapters: [
          {
            id: "national-awards",
            name: "National Awards",
            topics: [
              {
                id: "bharat-ratna",
                name: "Bharat Ratna",
                subtopics: [
                  {
                    id: "recent-bharat-ratna",
                    name: "Recent Bharat Ratna Awardees",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export interface MockQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  subject: string;
}

export const synonymAnalogyQuestions: MockQuestion[] = [
  {
    id: 1,
    question: "Happy : Joyful :: Sad : ?",
    options: ["Angry", "Sorrowful", "Tired", "Bored"],
    correctAnswer: 1,
    explanation:
      "'Happy' and 'Joyful' are synonyms. Similarly, 'Sad' and 'Sorrowful' are synonyms. The relationship is one of synonym analogy.",
    subject: "General Intelligence",
  },
  {
    id: 2,
    question: "Doctor : Hospital :: Teacher : ?",
    options: ["Student", "School", "Book", "Chalk"],
    correctAnswer: 1,
    explanation:
      "A Doctor works in a Hospital. Similarly, a Teacher works in a School. This is a workplace relationship analogy.",
    subject: "General Intelligence",
  },
  {
    id: 3,
    question: "Bird : Nest :: Fish : ?",
    options: ["Water", "River", "Aquarium", "Pond"],
    correctAnswer: 2,
    explanation:
      "A Bird lives in a Nest. An Aquarium is the artificial home made specifically for Fish. The relationship is creature to its home/shelter.",
    subject: "General Intelligence",
  },
  {
    id: 4,
    question: "Sun : Day :: Moon : ?",
    options: ["Sky", "Star", "Night", "Light"],
    correctAnswer: 2,
    explanation:
      "The Sun is associated with Day. Similarly, the Moon is associated with Night. This is a celestial body to time-of-day analogy.",
    subject: "General Intelligence",
  },
  {
    id: 5,
    question: "King : Queen :: Brother : ?",
    options: ["Father", "Mother", "Sister", "Uncle"],
    correctAnswer: 2,
    explanation:
      "King is the male counterpart of Queen. Similarly, Brother is the male counterpart of Sister. This is a gender relationship analogy.",
    subject: "General Intelligence",
  },
];

export interface TestCard {
  id: string;
  name: string;
  questions: number;
  duration: string;
  difficulty: "Easy" | "Medium" | "Hard";
  price: number;
  isFree: boolean;
  attempts: number;
  type: "subtopic" | "topic" | "chapter" | "full";
  subject: string;
}

export const testCards: TestCard[] = [
  {
    id: "st1",
    name: "Synonym Analogy Practice",
    questions: 5,
    duration: "10 min",
    difficulty: "Easy",
    price: 2,
    isFree: true,
    attempts: 234,
    type: "subtopic",
    subject: "General Intelligence",
  },
  {
    id: "st2",
    name: "Antonym Analogy Practice",
    questions: 5,
    duration: "10 min",
    difficulty: "Easy",
    price: 2,
    isFree: false,
    attempts: 189,
    type: "subtopic",
    subject: "General Intelligence",
  },
  {
    id: "st3",
    name: "Types of Nouns Quiz",
    questions: 5,
    duration: "10 min",
    difficulty: "Easy",
    price: 2,
    isFree: false,
    attempts: 156,
    type: "subtopic",
    subject: "English",
  },
  {
    id: "tt1",
    name: "Relationship Analogy Test",
    questions: 15,
    duration: "20 min",
    difficulty: "Medium",
    price: 5,
    isFree: false,
    attempts: 98,
    type: "topic",
    subject: "General Intelligence",
  },
  {
    id: "tt2",
    name: "Parts of Speech Test",
    questions: 20,
    duration: "25 min",
    difficulty: "Medium",
    price: 5,
    isFree: false,
    attempts: 112,
    type: "topic",
    subject: "English",
  },
  {
    id: "ct1",
    name: "Analogy Chapter Mock Test",
    questions: 40,
    duration: "45 min",
    difficulty: "Hard",
    price: 10,
    isFree: false,
    attempts: 67,
    type: "chapter",
    subject: "General Intelligence",
  },
  {
    id: "ct2",
    name: "Grammar Complete Test",
    questions: 50,
    duration: "60 min",
    difficulty: "Hard",
    price: 10,
    isFree: false,
    attempts: 54,
    type: "chapter",
    subject: "English",
  },
  {
    id: "fl1",
    name: "SSC CGL Full Mock Test - Set 1",
    questions: 100,
    duration: "3 hrs",
    difficulty: "Hard",
    price: 15,
    isFree: false,
    attempts: 432,
    type: "full",
    subject: "All Subjects",
  },
  {
    id: "fl2",
    name: "Railway RRB NTPC Mock Test",
    questions: 100,
    duration: "90 min",
    difficulty: "Hard",
    price: 15,
    isFree: false,
    attempts: 387,
    type: "full",
    subject: "All Subjects",
  },
  {
    id: "fl3",
    name: "Banking IBPS PO Mock Test",
    questions: 100,
    duration: "3 hrs",
    difficulty: "Hard",
    price: 15,
    isFree: false,
    attempts: 298,
    type: "full",
    subject: "All Subjects",
  },
];

export const dailyQuestions = [
  {
    en: "If WATER is coded as 25, FIRE is coded as 28, then AIR is coded as:",
    bn: "যদি WATER = 25, FIRE = 28 হয়, তাহলে AIR = ?",
    hi: "यदि WATER = 25, FIRE = 28 है, तो AIR = ?",
    options: ["21", "24", "27", "22"],
    answer: 0,
    hint: "Count the number of letters and add position values",
  },
  {
    en: "Find the odd one out: Rose, Lotus, Mango, Jasmine",
    bn: "বেমানান খুঁজুন: গোলাপ, পদ্ম, আম, যূথী",
    hi: "विषम खोजें: गुलाब, कमल, आम, चमेली",
    options: ["Rose", "Lotus", "Mango", "Jasmine"],
    answer: 2,
    hint: "Three of these are flowers",
  },
  {
    en: "2, 6, 12, 20, 30, ?",
    bn: "2, 6, 12, 20, 30, ?",
    hi: "2, 6, 12, 20, 30, ?",
    options: ["40", "42", "44", "45"],
    answer: 1,
    hint: "n(n+1) pattern",
  },
];

export const socialPosts = [
  {
    platform: "Facebook",
    icon: "📘",
    date: "Today, 9:00 AM",
    content: {
      en: "🌟 Daily Practice Question – CARE Institution\n\nQ: Happy : Joyful :: Angry : ?\nA) Furious B) Calm C) Happy D) Sad\n\n📚 Answer in comments! | #SSC #Railway #Banking #CARE",
      bn: "🌟 আজকের প্রশ্ন – CARE Institution\n\nQ: Happy : Joyful :: Angry : ?\nA) Furious B) Calm C) Happy D) Sad\n\n📚 উত্তর কমেন্টে লিখুন! | #SSC #Railway",
      hi: "🌟 आज का प्रश्न – CARE Institution\n\nQ: Happy : Joyful :: Angry : ?\nA) Furious B) Calm C) Happy D) Sad\n\n📚 उत्तर कमेंट में लिखें! | #SSC #Railway",
    },
  },
  {
    platform: "Instagram",
    icon: "📸",
    date: "Today, 10:00 AM",
    content: {
      en: "✏️ Today's GK Question:\nThe Indus Valley Civilization flourished around:\nA) 2500 BCE B) 500 BCE C) 1000 CE D) 300 BCE\n#GK #CompetitiveExams #CAREInstitution",
      bn: "✏️ আজকের GK প্রশ্ন:\nসিন্ধু সভ্যতা কোন সময়ে বিকশিত হয়েছিল?\n#GK #পরীক্ষা #CAREInstitution",
      hi: "✏️ आज का GK प्रश्न:\nसिंधु घाटी सभ्यता कब फली-फूली?\n#GK #प्रतियोगिता #CAREInstitution",
    },
  },
  {
    platform: "Telegram",
    icon: "✈️",
    date: "Today, 11:00 AM",
    content: {
      en: "📊 Current Affairs Flash – March 2025\n\n• India's GDP growth rate: 6.4%\n• New Railway stations inaugurated: 15\n• PM Kisan Samman installment: ₹2000\n\nJoin CARE Institution for daily updates! 🎯",
      bn: "📊 সাম্প্রতিক তথ্য – মার্চ 2025\n\n• ভারতের GDP বৃদ্ধির হার: 6.4%\nCAREInstitution-এ যোগ দিন! 🎯",
      hi: "📊 करंट अफेयर्स – मार्च 2025\n\n• भारत की GDP वृद्धि दर: 6.4%\nCARE Institution से जुड़ें! 🎯",
    },
  },
];
