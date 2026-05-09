'use strict';

/* ============================================================
   GRAMMATICA ITALIANA — Main Script
   Sections:
     1. Topic data  (lessons + exercises)
     2. App state
     3. Utilities
     4. Navigation
     5. Render: Home
     6. Render: Lesson
     7. Render: Exercise
     8. Exercise logic
     9. Render: Complete
    10. Init
   ============================================================ */


/* ============================================================
   1. TOPIC DATA
   ============================================================ */

const topics = [

  /* ── Topic 1: Nouns & Gender ── */
  {
    id: 1,
    title: 'Nouns & Gender',
    subtitle: 'Il genere dei sostantivi',
    level: 'Beginner',
    emoji: '🔤',
    lesson: {
      intro: 'In Italian, every noun has a gender — either masculine or feminine. There is no neutral gender. The gender of a noun affects the articles, adjectives, and all other words used alongside it.',
      rules: [
        {
          rule: 'Masculine nouns usually end in -o (singular) and -i (plural)',
          examples: [
            { it: 'il libro → i libri',     en: 'the book → the books'   },
            { it: 'il ragazzo → i ragazzi', en: 'the boy → the boys'     },
            { it: 'il tavolo → i tavoli',   en: 'the table → the tables' },
          ],
        },
        {
          rule: 'Feminine nouns usually end in -a (singular) and -e (plural)',
          examples: [
            { it: 'la casa → le case',       en: 'the house → the houses' },
            { it: 'la ragazza → le ragazze', en: 'the girl → the girls'   },
            { it: 'la porta → le porte',     en: 'the door → the doors'   },
          ],
        },
        {
          rule: 'Nouns ending in -e can be either gender; plural always ends in -i',
          examples: [
            { it: 'il fiore → i fiori  (masculine)', en: 'the flower → the flowers' },
            { it: 'la notte → le notti (feminine)',  en: 'the night → the nights'   },
            { it: 'il nome → i nomi    (masculine)', en: 'the name → the names'     },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'mc',
        question: "What gender is the noun 'libro' (book)?",
        options: ['Masculine', 'Feminine', 'It can be both', 'It has no gender'],
        answer: 'Masculine',
        explanation: "'Libro' ends in -o, which is the typical masculine ending in Italian.",
      },
      {
        type: 'fib',
        question: "The plural of 'casa' (house) is 'cas___'.",
        answer: 'e',
        hint: 'Feminine nouns ending in -a change to -e in the plural.',
        explanation: "'Casa' is feminine (-a ending), so the plural ending becomes -e → 'case'.",
      },
      {
        type: 'mc',
        question: 'Which of these nouns is feminine?',
        options: ['libro', 'ragazzo', 'tavolo', 'porta'],
        answer: 'porta',
        explanation: "'Porta' (door) ends in -a — the typical feminine ending. The others end in -o and are masculine.",
      },
      {
        type: 'fib',
        question: "The plural of 'ragazzo' (boy) is 'ragazz___'.",
        answer: 'i',
        hint: 'Masculine nouns ending in -o change to -i in the plural.',
        explanation: "'Ragazzo' is masculine (-o ending), so the plural ending becomes -i → 'ragazzi'.",
      },
      {
        type: 'mc',
        question: "What is the plural of 'fiore' (flower)?",
        options: ['fiori', 'fiore', 'fiora', 'fiorei'],
        answer: 'fiori',
        explanation: 'Nouns ending in -e — masculine or feminine — always take -i in the plural.',
      },
      {
        type: 'fib',
        question: "The plural of 'notte' (night) is 'nott___'.",
        answer: 'i',
        hint: 'All nouns ending in -e take -i in the plural.',
        explanation: "'Notte' ends in -e, so its plural takes -i → 'notti'.",
      },
    ],
  },

  /* ── Topic 2: Articles ── */
  {
    id: 2,
    title: 'Articles',
    subtitle: 'Gli articoli',
    level: 'Beginner',
    emoji: '📖',
    lesson: {
      intro: 'Italian articles must agree in gender and number with the noun they accompany. The correct form also depends on the first letter of the noun. There are definite articles (the) and indefinite articles (a/an).',
      rules: [
        {
          rule: "Definite articles (the): il, lo, la, l', i, gli, le",
          examples: [
            { it: 'il ragazzo',        en: 'the boy — masc. sing. before regular consonant'    },
            { it: 'lo studente',       en: 'the student — masc. sing. before s+cons, z, gn, ps' },
            { it: 'la ragazza',        en: 'the girl — fem. sing. before consonant'             },
            { it: "l'amico / l'amica", en: 'the friend (m/f) — before any vowel'               },
            { it: 'i ragazzi',         en: 'the boys — masc. plural (regular)'                  },
            { it: 'gli studenti',      en: 'the students — masc. plural before vowel/s+cons/z'  },
            { it: 'le ragazze',        en: 'the girls — fem. plural (all cases)'                },
          ],
        },
        {
          rule: "Indefinite articles (a/an): un, uno, una, un'",
          examples: [
            { it: 'un libro',  en: 'a book — masc. before regular consonant'    },
            { it: 'uno zaino', en: 'a backpack — masc. before z or s+consonant' },
            { it: 'una pizza', en: 'a pizza — fem. before consonant'            },
            { it: "un'amica",  en: "a female friend — fem. before vowel"        },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'mc',
        question: "Which definite article goes with 'libro' (book, masculine singular)?",
        options: ['il', 'lo', 'la', 'gli'],
        answer: 'il',
        explanation: "'Libro' is masculine singular and starts with a regular consonant, so it uses 'il'.",
      },
      {
        type: 'fib',
        question: "Complete: '___ studente studia molto.' (The student studies a lot.)",
        answer: 'lo',
        hint: "'Studente' starts with 'st' — s followed by a consonant. Which article handles that?",
        explanation: "Before s + consonant, Italian uses 'lo' instead of 'il' → 'lo studente'.",
      },
      {
        type: 'mc',
        question: "Which article correctly fills the blank: '___ amica di Marco è simpatica.'?",
        options: ['la', "l'", 'una', 'lo'],
        answer: "l'",
        explanation: "'Amica' starts with a vowel, so 'la' contracts to \"l'\" → l'amica.",
      },
      {
        type: 'fib',
        question: "Complete: 'Voglio ___ pizza.' (I want a pizza.) — use an indefinite article.",
        answer: 'una',
        hint: "'Pizza' is feminine and starts with a consonant.",
        explanation: "Feminine nouns starting with a consonant use the indefinite article 'una'.",
      },
      {
        type: 'mc',
        question: "What is the correct indefinite article for 'zaino' (backpack, masculine)?",
        options: ['un', 'uno', 'il', 'lo'],
        answer: 'uno',
        explanation: "'Zaino' starts with 'z', so it uses 'uno' — just as it takes 'lo' as the definite article.",
      },
      {
        type: 'fib',
        question: "Complete: '___ ragazze sono italiane.' (The girls are Italian.)",
        answer: 'le',
        hint: "'Ragazze' is feminine plural.",
        explanation: "All feminine plural nouns use the definite article 'le', regardless of initial letter.",
      },
    ],
  },

  /* ── Topic 3: Subject Pronouns ── */
  {
    id: 3,
    title: 'Subject Pronouns',
    subtitle: 'I pronomi soggetto',
    level: 'Beginner',
    emoji: '👤',
    lesson: {
      intro: 'Subject pronouns indicate who performs the action. In Italian they are often dropped because the verb ending already shows who is acting — but knowing them is essential for clarity and emphasis.',
      rules: [
        {
          rule: 'Singular pronouns',
          examples: [
            { it: 'io',  en: 'I'                               },
            { it: 'tu',  en: 'you (informal, singular)'        },
            { it: 'lui', en: 'he'                              },
            { it: 'lei', en: 'she'                             },
            { it: 'Lei', en: 'you (formal — always capitalized)' },
          ],
        },
        {
          rule: 'Plural pronouns',
          examples: [
            { it: 'noi',  en: 'we'           },
            { it: 'voi',  en: 'you (plural)' },
            { it: 'loro', en: 'they'         },
          ],
        },
        {
          rule: "Formal vs Informal: use 'tu' with friends/family; use 'Lei' with strangers, elders, or in formal settings",
          examples: [
            { it: 'Tu come ti chiami?',  en: "What's your name? (informal)" },
            { it: 'Lei come si chiama?', en: "What's your name? (formal)"   },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'mc',
        question: "What is the Italian subject pronoun for 'we'?",
        options: ['voi', 'loro', 'noi', 'lui'],
        answer: 'noi',
        explanation: "'Noi' = we. 'Voi' = you all. 'Loro' = they.",
      },
      {
        type: 'fib',
        question: "You are speaking with your professor in Italy. You address them with '___'.",
        answer: 'Lei',
        hint: 'The formal singular you is always written with a capital letter.',
        explanation: "In formal situations Italians use 'Lei' (capitalized). Lowercase 'lei' means 'she'.",
      },
      {
        type: 'mc',
        question: "Which pronoun means 'they'?",
        options: ['noi', 'voi', 'lui', 'loro'],
        answer: 'loro',
        explanation: "'Loro' = they.",
      },
      {
        type: 'fib',
        question: "Translate: 'She is Italian.' → '___ è italiana.'",
        answer: 'lei',
        hint: "Which pronoun means 'she'? Tip: lowercase.",
        explanation: "Lowercase 'lei' = she. Uppercase 'Lei' = formal you.",
      },
      {
        type: 'mc',
        question: "You meet your friend's parent for the first time. Which pronoun do you use?",
        options: ['tu', 'voi', 'Lei', 'loro'],
        answer: 'Lei',
        explanation: "With people you meet for the first time or in formal settings, use 'Lei' as a sign of respect.",
      },
      {
        type: 'fib',
        question: "Translate: 'You all are students.' → '___ siete studenti.'",
        answer: 'voi',
        hint: "Which pronoun is the plural of 'you'?",
        explanation: "'Voi' is the plural you, used when speaking to a group.",
      },
    ],
  },

  /* ── Topic 4: Essere & Avere ── */
  {
    id: 4,
    title: 'Essere & Avere',
    subtitle: 'To be & To have',
    level: 'Beginner',
    emoji: '⚡',
    lesson: {
      intro: "'Essere' (to be) and 'Avere' (to have) are the two most important verbs in Italian. Both are irregular and must be memorized. They are also used as auxiliary verbs in compound tenses like the passato prossimo.",
      rules: [
        {
          rule: 'ESSERE (to be) — present tense',
          examples: [
            { it: 'io sono',      en: 'I am'        },
            { it: 'tu sei',       en: 'you are'     },
            { it: 'lui / lei è',  en: 'he / she is' },
            { it: 'noi siamo',    en: 'we are'      },
            { it: 'voi siete',    en: 'you all are' },
            { it: 'loro sono',    en: 'they are'    },
          ],
        },
        {
          rule: 'AVERE (to have) — present tense',
          examples: [
            { it: 'io ho',          en: 'I have'       },
            { it: 'tu hai',         en: 'you have'     },
            { it: 'lui / lei ha',   en: 'he / she has' },
            { it: 'noi abbiamo',    en: 'we have'      },
            { it: 'voi avete',      en: 'you all have' },
            { it: 'loro hanno',     en: 'they have'    },
          ],
        },
        {
          rule: 'Common expressions with AVERE — not essere!',
          examples: [
            { it: 'avere fame',           en: 'to be hungry  (lit: to have hunger)' },
            { it: 'avere sete',           en: 'to be thirsty (lit: to have thirst)' },
            { it: 'avere freddo / caldo', en: 'to be cold / hot'                    },
            { it: 'avere … anni',         en: 'to be … years old'                   },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'conj',
        instruction: 'Complete the conjugation table for ESSERE (to be)',
        rows: [
          { pronoun: 'io',        answer: 'sono'  },
          { pronoun: 'tu',        answer: 'sei'   },
          { pronoun: 'lui / lei', answer: 'è'     },
          { pronoun: 'noi',       answer: 'siamo' },
          { pronoun: 'voi',       answer: 'siete' },
          { pronoun: 'loro',      answer: 'sono'  },
        ],
      },
      {
        type: 'mc',
        question: "Choose the correct form: 'Noi ___ italiani.' (We are Italian.)",
        options: ['siamo', 'sono', 'siete', 'sei'],
        answer: 'siamo',
        explanation: "With 'noi', essere conjugates as 'siamo'.",
      },
      {
        type: 'fib',
        question: "Complete: 'Io ___ fame.' (I am hungry.)",
        answer: 'ho',
        hint: "In Italian, 'to be hungry' uses avere (to have hunger). What is the io form of avere?",
        explanation: "Italians say 'avere fame'. The io form of avere is 'ho' → 'Io ho fame'.",
      },
      {
        type: 'conj',
        instruction: 'Complete the conjugation table for AVERE (to have)',
        rows: [
          { pronoun: 'io',        answer: 'ho'      },
          { pronoun: 'tu',        answer: 'hai'     },
          { pronoun: 'lui / lei', answer: 'ha'      },
          { pronoun: 'noi',       answer: 'abbiamo' },
          { pronoun: 'voi',       answer: 'avete'   },
          { pronoun: 'loro',      answer: 'hanno'   },
        ],
      },
      {
        type: 'mc',
        question: "How do you say 'They have a car'?",
        options: [
          'Loro sono una macchina.',
          'Loro hanno una macchina.',
          'Loro ha una macchina.',
          'Loro avete una macchina.',
        ],
        answer: 'Loro hanno una macchina.',
        explanation: "With 'loro', avere conjugates as 'hanno'.",
      },
      {
        type: 'fib',
        question: "Complete: 'Tu ___ di Roma?' (Are you from Rome?)",
        answer: 'sei',
        hint: "Use essere. Which form goes with 'tu'?",
        explanation: "The tu form of essere is 'sei' → 'Tu sei di Roma?'.",
      },
    ],
  },

  /* ── Topic 5: Present Tense ── */
  {
    id: 5,
    title: 'Present Tense',
    subtitle: 'Il presente indicativo',
    level: 'Intermediate',
    emoji: '🔄',
    lesson: {
      intro: 'Most Italian verbs are regular and follow predictable patterns based on their infinitive ending: -are, -ere, or -ire. To conjugate, remove the infinitive ending and add the correct suffix for each pronoun.',
      rules: [
        {
          rule: '-ARE verbs: remove -are, then add  -o · -i · -a · -iamo · -ate · -ano',
          examples: [
            { it: 'parlare → parl-', en: 'to speak (stem: parl-)' },
            { it: 'io parlo',        en: 'I speak'                },
            { it: 'tu parli',        en: 'you speak'              },
            { it: 'lui / lei parla', en: 'he/she speaks'          },
            { it: 'noi parliamo',    en: 'we speak'               },
            { it: 'voi parlate',     en: 'you all speak'          },
            { it: 'loro parlano',    en: 'they speak'             },
          ],
        },
        {
          rule: '-ERE verbs: remove -ere, then add  -o · -i · -e · -iamo · -ete · -ono',
          examples: [
            { it: 'scrivere → scriv-', en: 'to write (stem: scriv-)' },
            { it: 'io scrivo',         en: 'I write'                 },
            { it: 'tu scrivi',         en: 'you write'               },
            { it: 'lui / lei scrive',  en: 'he/she writes'           },
            { it: 'noi scriviamo',     en: 'we write'                },
            { it: 'voi scrivete',      en: 'you all write'           },
            { it: 'loro scrivono',     en: 'they write'              },
          ],
        },
        {
          rule: '-IRE verbs: remove -ire, then add  -o · -i · -e · -iamo · -ite · -ono',
          examples: [
            { it: 'dormire → dorm-', en: 'to sleep (stem: dorm-)' },
            { it: 'io dormo',        en: 'I sleep'                },
            { it: 'tu dormi',        en: 'you sleep'              },
            { it: 'lui / lei dorme', en: 'he/she sleeps'          },
            { it: 'noi dormiamo',    en: 'we sleep'               },
            { it: 'voi dormite',     en: 'you all sleep'          },
            { it: 'loro dormono',    en: 'they sleep'             },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'conj',
        instruction: 'Conjugate PARLARE (to speak) in the present tense',
        rows: [
          { pronoun: 'io',        answer: 'parlo'    },
          { pronoun: 'tu',        answer: 'parli'    },
          { pronoun: 'lui / lei', answer: 'parla'    },
          { pronoun: 'noi',       answer: 'parliamo' },
          { pronoun: 'voi',       answer: 'parlate'  },
          { pronoun: 'loro',      answer: 'parlano'  },
        ],
      },
      {
        type: 'mc',
        question: "How do you conjugate 'scrivere' (to write) for 'voi'?",
        options: ['scrivono', 'scrivete', 'scriviamo', 'scrivo'],
        answer: 'scrivete',
        explanation: "For -ere verbs, voi takes the ending -ete → scrivete.",
      },
      {
        type: 'fib',
        question: "Complete: 'Loro _______ molto.' — use the correct form of 'dormire' (to sleep).",
        answer: 'dormono',
        hint: 'For -ire verbs, loro takes the ending -ono.',
        explanation: "The loro form of -ire verbs ends in -ono → 'dormono'.",
      },
      {
        type: 'conj',
        instruction: 'Conjugate SCRIVERE (to write) in the present tense',
        rows: [
          { pronoun: 'io',        answer: 'scrivo'    },
          { pronoun: 'tu',        answer: 'scrivi'    },
          { pronoun: 'lui / lei', answer: 'scrive'    },
          { pronoun: 'noi',       answer: 'scriviamo' },
          { pronoun: 'voi',       answer: 'scrivete'  },
          { pronoun: 'loro',      answer: 'scrivono'  },
        ],
      },
      {
        type: 'mc',
        question: "Which sentence is correct? 'She eats pizza.'",
        options: [
          'Lei mangio la pizza.',
          'Lei mangi la pizza.',
          'Lei mangia la pizza.',
          'Lei mangiano la pizza.',
        ],
        answer: 'Lei mangia la pizza.',
        explanation: "'Mangiare' is -are. For lei the ending is -a → mangia.",
      },
      {
        type: 'fib',
        question: "Complete: 'Noi _______ italiano.' — use the correct form of 'parlare' (to speak).",
        answer: 'parliamo',
        hint: 'For -are verbs, noi takes the ending -iamo.',
        explanation: "The noi form of -are verbs ends in -iamo → 'parliamo'.",
      },
    ],
  },

  /* ── Topic 6: Adjectives ── */
  {
    id: 6,
    title: 'Adjectives',
    subtitle: 'Gli aggettivi',
    level: 'Intermediate',
    emoji: '🎨',
    lesson: {
      intro: 'Italian adjectives must agree with the noun they describe in both gender and number. Most follow two main patterns based on their ending.',
      rules: [
        {
          rule: 'Group 1 — 4 forms: -o (m.s.) · -a (f.s.) · -i (m.pl.) · -e (f.pl.)',
          examples: [
            { it: 'il ragazzo alto',  en: 'the tall boy (masc. sing.)'  },
            { it: 'la ragazza alta',  en: 'the tall girl (fem. sing.)'  },
            { it: 'i ragazzi alti',   en: 'the tall boys (masc. plur.)' },
            { it: 'le ragazze alte',  en: 'the tall girls (fem. plur.)' },
          ],
        },
        {
          rule: 'Group 2 — 2 forms: -e (sing.) · -i (pl.) — same for masc. and fem.',
          examples: [
            { it: 'il ragazzo intelligente',  en: 'the intelligent boy (m.s.)'    },
            { it: 'la ragazza intelligente',  en: 'the intelligent girl (f.s.)'   },
            { it: 'i ragazzi intelligenti',   en: 'the intelligent boys (m.pl.)'  },
            { it: 'le ragazze intelligenti',  en: 'the intelligent girls (f.pl.)' },
          ],
        },
        {
          rule: 'Position: adjectives usually come AFTER the noun',
          examples: [
            { it: 'una macchina rossa',    en: 'a red car  (NOT: una rossa macchina)' },
            { it: 'un libro interessante', en: 'an interesting book'                   },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'mc',
        question: "How do you say 'a tall girl' in Italian?",
        options: ['una alta ragazza', 'una ragazza alto', 'una ragazza alta', 'un ragazza alta'],
        answer: 'una ragazza alta',
        explanation: "'Alta' agrees with 'ragazza' (feminine singular) and comes after the noun.",
      },
      {
        type: 'fib',
        question: "Complete: 'I ragazzi sono alt___.' (The boys are tall.)",
        answer: 'i',
        hint: "'Ragazzi' is masculine plural — what ending does 'alto' take?",
        explanation: "Masculine plural → 'alti'. The ending is -i.",
      },
      {
        type: 'mc',
        question: "Which is correct? 'The intelligent girls' →",
        options: [
          'le ragazze intelligente',
          'le ragazze intelligenti',
          'le ragazze intelligento',
          'la ragazza intelligenti',
        ],
        answer: 'le ragazze intelligenti',
        explanation: "'Intelligente' ends in -e, so the plural for both genders is 'intelligenti'.",
      },
      {
        type: 'fib',
        question: "Complete: 'Ho una macchina ross___.' (I have a red car.)",
        answer: 'a',
        hint: "'Macchina' is feminine singular — how does the -o of 'rosso' change?",
        explanation: "Feminine singular → 'rossa'. The -o changes to -a.",
      },
      {
        type: 'mc',
        question: 'Where does a descriptive adjective usually go in Italian?',
        options: ['Before the noun', 'After the noun', 'Before the article', 'At the start of the sentence'],
        answer: 'After the noun',
        explanation: "Descriptive adjectives follow the noun: 'una macchina rossa' (a red car).",
      },
      {
        type: 'fib',
        question: "Complete: 'È un film interessant___.' (It's an interesting film.)",
        answer: 'e',
        hint: "'Interessante' is a Group 2 adjective. What does the singular form end in?",
        explanation: "Group 2 adjectives end in -e in the singular (same for both genders).",
      },
    ],
  },

]; // end topics


/* ============================================================
   2. APP STATE
   ============================================================ */

const state = {
  topicId:       null,
  exerciseIndex: 0,
};


/* ============================================================
   3. UTILITIES
   ============================================================ */

const getApp = () => document.getElementById('app');

/* Strip accents and lowercase so users can type "e" for "è", etc. */
function normalize(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[àáâ]/g, 'a')
    .replace(/[èéê]/g, 'e')
    .replace(/[ìíî]/g, 'i')
    .replace(/[òóô]/g, 'o')
    .replace(/[ùúû]/g, 'u');
}

function answersMatch(userInput, correct) {
  return normalize(userInput) === normalize(correct);
}


/* ============================================================
   4. NAVIGATION
   ============================================================ */

function navigateTo(view, topicId = null, exerciseIndex = 0) {
  state.topicId       = topicId;
  state.exerciseIndex = exerciseIndex;

  if      (view === 'home')     renderHome();
  else if (view === 'lesson')   renderLesson(topicId);
  else if (view === 'exercise') renderExercise(topicId, exerciseIndex);
  else if (view === 'complete') renderComplete(topicId);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}


/* ============================================================
   5. RENDER: HOME
   ============================================================ */

function renderHome() {
  const cards = topics.map((t, i) => `
    <div class="topic-card" onclick="navigateTo('lesson', ${t.id})">
      <div class="card-top">
        <span class="card-emoji">${t.emoji}</span>
        <span class="tag ${t.level.toLowerCase()}">${t.level}</span>
      </div>
      <div class="card-num">Topic ${i + 1}</div>
      <div class="card-title">${t.title}</div>
      <div class="card-subtitle">${t.subtitle}</div>
      <div class="card-footer">📝&nbsp;<strong>${t.exercises.length}</strong>&nbsp;exercises</div>
    </div>
  `).join('');

  getApp().innerHTML = `
    <div class="fade-in">
      <div class="home-hero">
        <h1>Learn <em>Italian</em> Grammar</h1>
        <p>Master Italian grammar step by step — from your very first noun to confident conversation.</p>
        <div class="level-tags">
          <span class="tag beginner">🟢 Beginner</span>
          <span class="tag intermediate">🟡 Intermediate</span>
        </div>
      </div>
      <div class="topic-grid">${cards}</div>
    </div>
  `;
}


/* ============================================================
   6. RENDER: LESSON
   ============================================================ */

function renderLesson(topicId) {
  const t   = topics.find(t => t.id === topicId);
  const idx = topics.findIndex(t => t.id === topicId);

  const rulesHTML = t.lesson.rules.map(r => `
    <div class="rule">
      <div class="rule-label">${r.rule}</div>
      <table class="ex-table">
        ${r.examples.map(e => `<tr><td>${e.it}</td><td>${e.en}</td></tr>`).join('')}
      </table>
    </div>
  `).join('');

  getApp().innerHTML = `
    <div class="fade-in">
      <div class="breadcrumb">
        <span class="bc-link" onclick="navigateTo('home')">← All Topics</span>
        <span class="bc-sep">/</span>
        <span>${t.title}</span>
      </div>
      <div class="lesson-meta">Topic ${idx + 1} · ${t.level}</div>
      <h2 class="lesson-title">${t.title}</h2>
      <div class="lesson-subtitle">${t.subtitle}</div>
      <div class="lesson-intro">${t.lesson.intro}</div>
      ${rulesHTML}
      <div class="practice-cta">
        <h3>Ready to practice?</h3>
        <p>${t.exercises.length} exercises — test what you just learned.</p>
        <button class="btn btn-white btn-lg" onclick="navigateTo('exercise', ${t.id}, 0)">
          Start Exercises →
        </button>
      </div>
    </div>
  `;
}


/* ============================================================
   7. RENDER: EXERCISE
   ============================================================ */

function renderExercise(topicId, exerciseIndex) {
  const t   = topics.find(t => t.id === topicId);
  const ex  = t.exercises[exerciseIndex];
  const pct = Math.round((exerciseIndex / t.exercises.length) * 100);

  let body = '';
  if      (ex.type === 'mc')   body = renderMC(ex);
  else if (ex.type === 'fib')  body = renderFIB(ex);
  else if (ex.type === 'conj') body = renderConj(ex);

  getApp().innerHTML = `
    <div class="fade-in">
      <div class="ex-header">
        <h2>${t.title} — Practice</h2>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
        <div class="progress-label">Exercise ${exerciseIndex + 1} of ${t.exercises.length}</div>
      </div>
      <div class="ex-card">
        ${body}
        <div id="feedback"></div>
        <div class="ex-actions">
          <button class="btn btn-ghost" onclick="navigateTo('lesson', ${topicId})">← Back to Lesson</button>
          <div id="next-area"></div>
        </div>
      </div>
    </div>
  `;

  /* Keyboard enhancements — added after HTML is in the DOM */
  if (ex.type === 'fib') {
    const inp = document.getElementById('fib-input');
    if (inp) {
      inp.focus();
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') submitFIB(); });
    }
  }

  if (ex.type === 'conj') {
    const inputs = document.querySelectorAll('.conj-input');
    inputs.forEach((inp, i) => {
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (i < inputs.length - 1) inputs[i + 1].focus();
          else submitConj();
        }
      });
    });
    if (inputs.length) inputs[0].focus();
  }
}

/* Multiple choice template */
function renderMC(ex) {
  const opts = ex.options.map((opt, i) => `
    <button class="opt-btn" onclick="pickOption(this, ${i})">${opt}</button>
  `).join('');
  return `
    <span class="ex-type-tag">🔘 Multiple Choice</span>
    <div class="ex-question">${ex.question}</div>
    <div class="options">${opts}</div>
  `;
}

/* Fill in the blank template */
function renderFIB(ex) {
  const hintHTML = ex.hint ? `<div class="fib-hint">💡 ${ex.hint}</div>` : '';
  return `
    <span class="ex-type-tag">✏️ Fill in the Blank</span>
    <div class="ex-question">${ex.question}</div>
    <div class="fib-wrap">
      ${hintHTML}
      <div class="fib-row">
        <input type="text" id="fib-input" class="fib-input" placeholder="Type your answer…"
          autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">
        <button class="btn btn-primary" id="fib-btn" onclick="submitFIB()">Check</button>
      </div>
    </div>
  `;
}

/* Conjugation table template */
function renderConj(ex) {
  const rows = ex.rows.map((row, i) => `
    <tr>
      <td>${row.pronoun}</td>
      <td>
        <input type="text" class="conj-input" id="conj-${i}" placeholder="…"
          autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">
        <div class="conj-answer" id="ca-${i}"></div>
      </td>
    </tr>
  `).join('');
  return `
    <span class="ex-type-tag">📋 Conjugation Table</span>
    <div class="ex-question">${ex.instruction}</div>
    <table class="conj-table">
      <thead><tr><th>Pronoun</th><th>Form</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <button class="btn btn-primary" id="conj-check-btn" onclick="submitConj()">Check Answers</button>
  `;
}


/* ============================================================
   8. EXERCISE LOGIC
   ============================================================ */

/* User clicks a multiple-choice option */
function pickOption(btn, idx) {
  const ex   = topics.find(t => t.id === state.topicId).exercises[state.exerciseIndex];
  const opts = document.querySelectorAll('.opt-btn');

  opts.forEach(b => (b.disabled = true));

  const isCorrect = ex.options[idx] === ex.answer;
  btn.classList.add(isCorrect ? 'correct' : 'wrong');

  if (!isCorrect) {
    opts.forEach(b => {
      if (b.textContent.trim() === ex.answer) b.classList.add('correct');
    });
  }

  showFeedback(isCorrect, ex.explanation);
  showNext();
}

/* User clicks Check or presses Enter in fill-blank */
function submitFIB() {
  const ex    = topics.find(t => t.id === state.topicId).exercises[state.exerciseIndex];
  const input = document.getElementById('fib-input');
  const btn   = document.getElementById('fib-btn');

  if (!input || input.value.trim() === '') return;

  const isCorrect = answersMatch(input.value, ex.answer);
  input.disabled = true;
  if (btn) btn.disabled = true;
  input.classList.add(isCorrect ? 'correct' : 'wrong');

  const msg = isCorrect
    ? ex.explanation
    : `Correct answer: <strong>${ex.answer}</strong>. ${ex.explanation}`;

  showFeedback(isCorrect, msg);
  showNext();
}

/* User clicks Check Answers or presses Enter on last conjugation input */
function submitConj() {
  const ex      = topics.find(t => t.id === state.topicId).exercises[state.exerciseIndex];
  const checkBtn = document.getElementById('conj-check-btn');
  let   correct  = 0;

  ex.rows.forEach((row, i) => {
    const input = document.getElementById(`conj-${i}`);
    const hint  = document.getElementById(`ca-${i}`);
    if (!input) return;

    const ok = answersMatch(input.value, row.answer);
    input.disabled = true;
    input.classList.add(ok ? 'correct' : 'wrong');

    if (ok) {
      correct++;
    } else if (hint) {
      hint.textContent   = `✓ ${row.answer}`;
      hint.style.display = 'block';
    }
  });

  if (checkBtn) checkBtn.style.display = 'none';

  const total = ex.rows.length;
  const allOk = correct === total;
  const msg   = allOk
    ? 'Perfect! All forms are correct.'
    : `You got ${correct} of ${total} correct. The right answers are shown above.`;

  showFeedback(allOk, msg);
  showNext();
}

/* Render the green or red feedback box */
function showFeedback(isCorrect, message) {
  const el = document.getElementById('feedback');
  if (!el) return;
  el.innerHTML = `
    <div class="feedback ${isCorrect ? 'correct-fb' : 'wrong-fb'}">
      <span class="fb-icon">${isCorrect ? '✅' : '❌'}</span>
      <div class="fb-body">
        <strong>${isCorrect ? 'Correct!' : 'Not quite!'}</strong>
        <span>${message}</span>
      </div>
    </div>
  `;
}

/* Show Next Exercise or Complete Topic button */
function showNext() {
  const area   = document.getElementById('next-area');
  const t      = topics.find(t => t.id === state.topicId);
  const isLast = state.exerciseIndex >= t.exercises.length - 1;

  area.innerHTML = isLast
    ? `<button class="btn btn-primary" onclick="navigateTo('complete', ${state.topicId})">Complete Topic 🎉</button>`
    : `<button class="btn btn-primary" onclick="navigateTo('exercise', ${state.topicId}, ${state.exerciseIndex + 1})">Next Exercise →</button>`;
}


/* ============================================================
   9. RENDER: COMPLETE
   ============================================================ */

function renderComplete(topicId) {
  const t    = topics.find(t => t.id === topicId);
  const idx  = topics.findIndex(t => t.id === topicId);
  const next = topics[idx + 1];

  const nextBtn = next
    ? `<button class="btn btn-primary" onclick="navigateTo('lesson', ${next.id})">Next: ${next.title} →</button>`
    : `<button class="btn btn-primary" onclick="navigateTo('home')">Back to All Topics 🎓</button>`;

  getApp().innerHTML = `
    <div class="complete fade-in">
      <span class="complete-trophy">🏆</span>
      <h2>Topic Complete!</h2>
      <p>You've finished <strong>${t.title}</strong>. Every lesson brings you one step closer to fluency.</p>
      <p class="complete-bravo">Ottimo lavoro! 🇮🇹</p>
      <div class="complete-btns">
        <button class="btn btn-secondary" onclick="navigateTo('lesson', ${topicId})">Review Lesson</button>
        <button class="btn btn-secondary" onclick="navigateTo('exercise', ${topicId}, 0)">Practice Again</button>
        ${nextBtn}
      </div>
    </div>
  `;
}


/* ============================================================
   10. INIT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => navigateTo('home'));
