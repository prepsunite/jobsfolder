export const SLOT_START_BY_TOPIC = {
  'selecting-words': 13,
  spellings: 16,
  'sentence-correction': 16,
  'sentence-improvement': 16,
};

export const QUESTIONS = [
  // ══════════════════════════════════════════════════════════════════
  // selecting-words (38 Qs: 11 EASY, 17 MEDIUM, 10 HARD) — Q13..Q50
  // ══════════════════════════════════════════════════════════════════
  {
    topic_id: 'selecting-words',
    difficulty: 'EASY',
    statement:
      'Choose the most appropriate word to fill the blank: Before signing the vendor contract, the legal team had to ______ every clause for hidden liability.',
    options: ['neglect', 'scrutinize', 'fabricate', 'postpone'],
    correctIndex: 1,
    explanation:
      '"Scrutinize" means to examine or inspect closely and thoroughly, which fits checking every contract clause for hidden liability. "Neglect", "fabricate", and "postpone" contradict careful legal review.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'EASY',
    statement:
      'Select the best word to complete the sentence: Due to heavy monsoon rains, the outdoor campus orientation was ______ until next Monday.',
    options: ['enforced', 'accelerated', 'deferred', 'retained'],
    correctIndex: 2,
    explanation:
      '"Deferred" means postponed to a later time ("until next Monday"). "Enforced" (imposed), "accelerated" (sped up), and "retained" (kept) do not convey rescheduling.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'EASY',
    statement:
      'Choose the precise word: The quarterly report offered a ______ overview of revenue growth, omitting unnecessary technical jargon.',
    options: ['concise', 'tedious', 'hostile', 'obscure'],
    correctIndex: 0,
    explanation:
      '"Concise" means brief yet comprehensive, matching an overview that omits unnecessary jargon. "Tedious" (tiresomely long), "hostile", and "obscure" (unclear) convey the opposite.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'EASY',
    statement:
      'Select the right word: The dark-mode theme and minimalist icons ______ each other well, creating a clean user interface.',
    options: ['compliment', 'complain', 'compel', 'complement'],
    correctIndex: 3,
    explanation:
      '"Complement" (with an "e") means to enhance or go well together with something. "Compliment" (with an "i") means to praise politely, which does not apply to two UI elements.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'EASY',
    statement:
      'Fill in the blank accurately: All engineering interns must ______ the company\'s data-privacy guidelines when handling customer records.',
    options: ['depart from', 'comply with', 'refrain to', 'break off'],
    correctIndex: 1,
    explanation:
      'The phrasal verb "comply with" means to obey or act in accordance with rules or guidelines. "Refrain" pairs with "from" (not "to"), and "depart from" means deviate.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'EASY',
    statement:
      'Choose the exact word: Because the witness gave a ______ account that matched the CCTV timestamps, the investigator closed the inquiry.',
    options: ['creditable', 'credulous', 'credible', 'curable'],
    correctIndex: 2,
    explanation:
      '"Credible" means believable or trustworthy, fitting testimony corroborated by CCTV timestamps. "Credulous" means gullible/overly trusting, and "creditable" means deserving praise rather than factually believable.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'EASY',
    statement:
      'Select the correct word: Even though the train remained ______ at the platform for twenty minutes, passengers stayed calm.',
    options: ['stationary', 'stationery', 'stagnant', 'statuary'],
    correctIndex: 0,
    explanation:
      '"Stationary" (with "-ary") is an adjective meaning motionless or not moving. "Stationery" (with "-ery") refers to writing materials such as paper and pens.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'EASY',
    statement:
      'Choose the best contextual fit: To reduce customer churn, the support lead introduced a ______ feedback survey right after ticket resolution.',
    options: ['reluctant', 'dormant', 'hostile', 'prompt'],
    correctIndex: 3,
    explanation:
      '"Prompt" means immediate or done without delay, matching "right after ticket resolution". "Reluctant", "dormant" (inactive), and "hostile" do not fit.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'EASY',
    statement:
      'Fill in the blank: Several legacy modules were gradually ______ after the organization migrated to cloud-native services.',
    options: ['turned up', 'phased out', 'put off', 'drawn in'],
    correctIndex: 1,
    explanation:
      '"Phased out" means discontinued gradually in stages, which accurately describes retiring legacy modules after a cloud migration.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'EASY',
    statement:
      'Select the best fit: Strong passwords combined with hardware tokens ______ a reliable barrier against credential stuffing.',
    options: ['disrupt', 'evade', 'constitute', 'diminish'],
    correctIndex: 2,
    explanation:
      '"Constitute" means to form or make up a whole ("form a reliable barrier"). "Disrupt", "evade", and "diminish" weaken or oppose the barrier.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'EASY',
    statement:
      'Choose the right word: The moderator asked open-ended questions to ______ honest opinions from shy participants.',
    options: ['elicit', 'illicit', 'evict', 'emulate'],
    correctIndex: 0,
    explanation:
      '"Elicit" is a verb meaning to draw out a response or reaction. "Illicit" is an adjective meaning unlawful, "evict" means expel, and "emulate" means imitate.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Select the word pair that best completes the sentence: Although the marketing campaign was ______ in urban metros, it failed to ______ traction in rural districts.',
    options: [
      'futile ... retain',
      'hostile ... derive',
      'lavish ... forfeit',
      'effective ... gain',
    ],
    correctIndex: 3,
    explanation:
      '"Although" signals contrast between urban success and rural failure: "effective" in metros contrasts cleanly with "failed to gain traction" in rural districts.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Choose the precise word: Each microservice should remain ______ so that updating one module does not break unrelated workflows.',
    options: ['discreet', 'discrete', 'disparate', 'dissident'],
    correctIndex: 1,
    explanation:
      '"Discrete" means individually separate and distinct. "Discreet" means tactful or careful about privacy, "disparate" means essentially different/incompatible, and "dissident" means dissenting.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Fill in the blanks: Rather than ______ the team with harsh criticism, the manager offered ______ suggestions to improve code quality.',
    options: [
      'uplifting ... punitive',
      'ignoring ... ambiguous',
      'demoralizing ... constructive',
      'flattering ... trivial',
    ],
    correctIndex: 2,
    explanation:
      '"Rather than" contrasts negative "demoralizing ... with harsh criticism" against helpful "constructive suggestions". The other pairs mismatch the contrast.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Select the best phrasal verb: The sudden spike in cart abandonment seems to ______ an unannounced shipping fee added at checkout.',
    options: ['stem from', 'ward off', 'rule out', 'gloss over'],
    correctIndex: 0,
    explanation:
      '"Stem from" means to originate or result from a cause. "Ward off" means prevent, "rule out" means exclude, and "gloss over" means downplay.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Choose the most suitable word: The founder\'s ______ leadership during the market downturn kept employees focused and prevented panic.',
    options: ['erratic', 'frivolous', 'complacent', 'steadfast'],
    correctIndex: 3,
    explanation:
      '"Steadfast" means resolutely firm and unwavering, explaining how the leader kept staff calm and focused. "Erratic" (unpredictable), "frivolous" (unserious), and "complacent" (smugly unconcerned) do not fit.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Select the word pair that fits both blanks: While early adopters ______ the app\'s sleek design, enterprise clients remained ______ about its offline reliability.',
    options: [
      'condemned ... optimistic',
      'applauded ... skeptical',
      'overlooked ... ecstatic',
      'replicated ... indifferent',
    ],
    correctIndex: 1,
    explanation:
      '"While" introduces a contrast between praise ("applauded the app\'s sleek design") and doubt ("skeptical about its offline reliability").',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Choose the exact word: During the keynote, the CEO chose to ______ to upcoming AI features without revealing exact release dates.',
    options: ['elude', 'delude', 'allude', 'collude'],
    correctIndex: 2,
    explanation:
      '"Allude to" means to refer indirectly or hint at something. "Elude" means evade/escape, "delude" means deceive, and "collude" means conspire secretly.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Fill in the blank: Because the raw survey contained contradictory entries, the researcher had to ______ the responses before publishing the chart.',
    options: ['reconcile', 'exacerbate', 'proliferate', 'fabricate'],
    correctIndex: 0,
    explanation:
      '"Reconcile" means to resolve inconsistencies and make differing records compatible. "Exacerbate" (worsen), "proliferate" (multiply rapidly), and "fabricate" (invent) are incorrect.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Select the right phrasal verb: Strict code reviews and automated linting help ______ subtle memory leaks before production release.',
    options: ['give in to', 'catch up on', 'fall back on', 'ward off'],
    correctIndex: 3,
    explanation:
      '"Ward off" means to avert or prevent an undesirable outcome such as memory leaks reaching production.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Choose the best word pair: The candidate\'s resume appeared ______ at first glance, yet a brief technical screen exposed ______ gaps in fundamentals.',
    options: [
      'mediocre ... negligible',
      'impressive ... glaring',
      'authentic ... enviable',
      'redundant ... reassuring',
    ],
    correctIndex: 1,
    explanation:
      '"Yet" signals a sharp reversal between strong surface appearance ("impressive") and obvious weaknesses ("glaring gaps").',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Select the precise verb: Company policy strictly ______ sharing internal client spreadsheets on personal cloud drives.',
    options: ['prescribes', 'subscribes', 'proscribes', 'transcribes'],
    correctIndex: 2,
    explanation:
      '"Proscribes" means formally forbids or prohibits. "Prescribes" means recommends or mandates as a rule, which reverses the intended security policy.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Choose the best word: Despite repeated warnings from economists, speculative borrowing continued ______ throughout the quarter.',
    options: ['unabated', 'obsolete', 'tentative', 'clandestine'],
    correctIndex: 0,
    explanation:
      '"Unabated" means without any reduction in intensity or strength, matching "Despite repeated warnings". "Tentative" (hesitant) and "obsolete" (outdated) do not fit.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Select the word pair that completes the sentence: To ______ operational bottlenecks, the logistics firm decided to ______ regional warehouses near major highways.',
    options: [
      'aggravate ... dismantle',
      'conceal ... abandon',
      'replicate ... restrict',
      'alleviate ... establish',
    ],
    correctIndex: 3,
    explanation:
      'A logistics firm reduces delays ("alleviate operational bottlenecks") by setting up ("establish") strategically located warehouses.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Choose the right collocation: The audit committee demanded ______ documentation proving that every expense complied with travel norms.',
    options: ['conflicting', 'corroborating', 'ambiguous', 'arbitrary'],
    correctIndex: 1,
    explanation:
      '"Corroborating" means confirming or supporting a claim with evidence. "Conflicting", "ambiguous", and "arbitrary" undermine audit verification.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Fill in the blank with the best phrasal verb: Careful profiling allowed the systems engineer to ______ the exact function causing high CPU usage.',
    options: ['brush aside', 'veer away from', 'zero in on', 'gloss over'],
    correctIndex: 2,
    explanation:
      '"Zero in on" means to focus precisely on a target or root cause ("the exact function causing high CPU usage").',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Select the best word pair: When deadlines tighten, engineers must distinguish between ______ tasks that move the release forward and ______ meetings that waste hours.',
    options: [
      'pivotal ... superfluous',
      'trivial ... indispensable',
      'dormant ... urgent',
      'peripheral ... mandatory',
    ],
    correctIndex: 0,
    explanation:
      '"Pivotal" (crucial) tasks advance the release, whereas "superfluous" (unnecessary/excess) meetings waste time. All other pairs invert the contrast.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'MEDIUM',
    statement:
      'Choose the exact verb: Thousands of skilled software professionals ______ from their home countries each year in search of research fellowships abroad.',
    options: ['immigrate', 'imitate', 'evacuate', 'emigrate'],
    correctIndex: 3,
    explanation:
      '"Emigrate" pairs with "from" and means to leave one\'s native country to settle elsewhere. "Immigrate" pairs with "to/into" (entering a destination country).',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'HARD',
    statement:
      'Select the word pair that best completes the sentence: Far from being ______, the historian\'s latest monograph is a ______ reassessment that challenges decades of accepted scholarship.',
    options: [
      'innovative ... pedestrian',
      'derivative ... groundbreaking',
      'polemical ... monotonous',
      'concise ... redundant',
    ],
    correctIndex: 1,
    explanation:
      '"Far from being X, it is Y" requires opposites: "derivative" (unoriginal, copied from prior work) contrasts with "groundbreaking" (pioneering, challenging orthodoxy).',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'HARD',
    statement:
      'Choose the most accurate adjective: The diplomat\'s ______ remarks were deliberately phrased so that neither faction could accuse her of taking sides.',
    options: ['trenchant', 'candid', 'equivocal', 'vociferous'],
    correctIndex: 2,
    explanation:
      '"Equivocal" means intentionally vague or ambiguous, allowing multiple interpretations so neither side can claim bias. "Trenchant" (incisive), "candid" (frank), and "vociferous" (loudly outspoken) are direct.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'HARD',
    statement:
      'Fill in the blanks: While the committee\'s initial proposal was ______ by partisan disputes, a ______ compromise eventually secured unanimous approval.',
    options: [
      'stymied ... pragmatic',
      'bolstered ... divisive',
      'expedited ... capricious',
      'vindicated ... rigid',
    ],
    correctIndex: 0,
    explanation:
      '"Stymied" (blocked or hindered) fits partisan disputes halting the first proposal, while "pragmatic" (practical, realistic) explains why the compromise achieved unanimous support.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'HARD',
    statement:
      'Select the precise adjective: The journalist\'s ______ investigation uncovered shell companies hidden across three jurisdictions.',
    options: ['desultory', 'perfunctory', 'cursory', 'assiduous'],
    correctIndex: 3,
    explanation:
      '"Assiduous" means showing great care, perseverance, and thoroughness. "Desultory" (aimless), "perfunctory" (superficial/routine), and "cursory" (hasty) all mean lacking thoroughness.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'HARD',
    statement:
      'Choose the best word pair: His ______ demeanor during negotiations concealed a ______ grasp of contract law that caught opponents off guard.',
    options: [
      'ostentatious ... superficial',
      'unassuming ... formidable',
      'belligerent ... fragile',
      'deferential ... negligible',
    ],
    correctIndex: 1,
    explanation:
      '"Concealed" and "caught opponents off guard" require a modest exterior hiding real strength: "unassuming" (modest/unpretentious) masking a "formidable" (impressively strong) mastery.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'HARD',
    statement:
      'Select the best contextual word: Because the evidence was purely ______, the appeals court overturned the lower bench\'s conviction.',
    options: ['irrefutable', 'verifiable', 'circumstantial', 'tangible'],
    correctIndex: 2,
    explanation:
      '"Circumstantial" evidence relies on inference rather than direct proof, explaining why an appeals court might overturn a conviction. The other options describe strong, direct proof.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'HARD',
    statement:
      'Fill in the blanks: The reviewer found the speaker\'s style overly ______, arguing that hollow grandstanding ______ from an otherwise compelling thesis.',
    options: [
      'bombastic ... detracted',
      'modest ... stemmed',
      'laconic ... profited',
      'reticent ... borrowed',
    ],
    correctIndex: 0,
    explanation:
      '"Bombastic" (pompous, inflated language) matches "hollow grandstanding", and "detracted from" means diminished the value of the thesis.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'HARD',
    statement:
      'Choose the exact word: Rather than issuing an outright ban, regulators opted for a ______ approach that tightened standards gradually over five years.',
    options: ['draconian', 'haphazard', 'precipitate', 'calibrated'],
    correctIndex: 3,
    explanation:
      '"Calibrated" means carefully measured and adjusted in stages, contrasting with an abrupt outright ban. "Draconian" (harshly severe), "haphazard" (random), and "precipitate" (rashly hasty) do not fit.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'HARD',
    statement:
      'Select the word pair that fits best: Attempts to ______ the whistleblower only ______ public scrutiny, turning a minor compliance lapse into a national scandal.',
    options: [
      'exonerate ... diminished',
      'silence ... amplified',
      'emulate ... curtailed',
      'placate ... suppressed',
    ],
    correctIndex: 1,
    explanation:
      'Trying to suppress someone ("silence") backfiring by increasing attention ("amplified public scrutiny") explains why a minor lapse escalated into a national scandal.',
  },
  {
    topic_id: 'selecting-words',
    difficulty: 'HARD',
    statement:
      'Choose the precise adjective: The philosopher warned that treating correlation as causation is a ______ fallacy common in superficial data journalism.',
    options: ['benign', 'laudable', 'pernicious', 'ephemeral'],
    correctIndex: 2,
    explanation:
      '"Pernicious" means having a harmful, misleading effect, especially in a subtle or gradual way. "Benign" (harmless), "laudable" (praiseworthy), and "ephemeral" (short-lived) do not match a serious warning.',
  },

  // ══════════════════════════════════════════════════════════════════
  // spellings (35 Qs: 10 EASY, 16 MEDIUM, 9 HARD) — Q16..Q50
  // ══════════════════════════════════════════════════════════════════
  {
    topic_id: 'spellings',
    difficulty: 'EASY',
    statement: 'Identify the correctly spelled adjective meaning "required or essential":',
    options: ['Necessary', 'Neccessary', 'Necesary', 'Necessery'],
    correctIndex: 0,
    explanation:
      '"Necessary" is spelled with one "c" and double "s" (n-e-c-e-s-s-a-r-y), ending in "-ary".',
  },
  {
    topic_id: 'spellings',
    difficulty: 'EASY',
    statement: 'Choose the correctly spelled noun referring to the second month of the year:',
    options: ['Febuary', 'February', 'Febrary', 'Feburary'],
    correctIndex: 1,
    explanation:
      '"February" retains the silent first "r" after "Feb-" (F-e-b-r-u-a-r-y).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'EASY',
    statement: 'Select the correctly spelled noun referring to a chart showing days, weeks, and months:',
    options: ['Calender', 'Calandar', 'Calendar', 'Callendar'],
    correctIndex: 2,
    explanation:
      '"Calendar" has single "l" and ends with "-ar" (c-a-l-e-n-d-a-r), unlike "calender" (a paper-pressing machine).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'EASY',
    statement: 'Identify the correctly spelled noun meaning "the structural rules of a language":',
    options: ['Grammer', 'Gramar', 'Gramer', 'Grammar'],
    correctIndex: 3,
    explanation:
      '"Grammar" has double "m" and ends in "-ar" (g-r-a-m-m-a-r).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'EASY',
    statement: 'Select the correctly spelled adverb referring to the day after today:',
    options: ['Tomorrow', 'Tommorrow', 'Tomorow', 'Tommorow'],
    correctIndex: 0,
    explanation:
      '"Tomorrow" has one "m" and double "r" (t-o-m-o-r-r-o-w).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'EASY',
    statement: 'Identify the misspelled word among these common nouns and gerunds:',
    options: ['Success', 'Begining', 'Address', 'Professor'],
    correctIndex: 1,
    explanation:
      'The correct spelling is "Beginning" (with double "n" before "-ing"). Success, Address, and Professor are all spelled accurately.',
  },
  {
    topic_id: 'spellings',
    difficulty: 'EASY',
    statement: 'Identify the correctly spelled verb meaning "to vanish from sight":',
    options: ['Dissapear', 'Disappear', 'Disapear', 'Dissappear'],
    correctIndex: 1,
    explanation:
      'Combine prefix "dis-" + "appear" -> "Disappear" (one "s", double "p").',
  },
  {
    topic_id: 'spellings',
    difficulty: 'EASY',
    statement: 'Choose the correctly spelled noun meaning "a formal promise or assurance":',
    options: ['Garantee', 'Guarante', 'Guarentee', 'Guarantee'],
    correctIndex: 3,
    explanation:
      '"Guarantee" begins with "Gua-" and has "a" before "-ntee" (g-u-a-r-a-n-t-e-e).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'EASY',
    statement: 'Choose the word with an incorrect spelling among these everyday terms:',
    options: ['Untill', 'Writer', 'Library', 'Surprise'],
    correctIndex: 0,
    explanation:
      'The correct spelling is "Until" (single "l" at the end). Writer, Library, and Surprise are all spelled properly.',
  },
  {
    topic_id: 'spellings',
    difficulty: 'EASY',
    statement: 'Identify the correctly spelled adverb meaning "genuinely or honestly":',
    options: ['Truely', 'Truly', 'Trully', 'Trulely'],
    correctIndex: 1,
    explanation:
      'Adding "-ly" to "true" drops the silent "e" to form "Truly".',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Choose the correctly spelled noun meaning "a place where meals are served to paying guests":',
    options: ['Resturant', 'Restaraunt', 'Restaurant', 'Resstaurant'],
    correctIndex: 2,
    explanation:
      '"Restaurant" contains "-au-" in the second syllable (r-e-s-t-a-u-r-a-n-t).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Select the correctly spelled noun meaning "a set of written survey questions":',
    options: ['Questionaire', 'Questionnare', 'Questonnaire', 'Questionnaire'],
    correctIndex: 3,
    explanation:
      '"Questionnaire" retains the double "n" from the French root (q-u-e-s-t-i-o-n-n-a-i-r-e).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Identify the correctly spelled adjective meaning "capable of being easily seen or detected":',
    options: ['Noticeable', 'Noticable', 'Noticeble', 'Notiseable'],
    correctIndex: 0,
    explanation:
      'Words ending in "-ce" keep the silent "e" before "-able" so the "c" stays soft: "Noticeable".',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Find the misspelled word in this set of double-consonant nouns:',
    options: ['Parallel', 'Occassion', 'Committee', 'Possession'],
    correctIndex: 1,
    explanation:
      'The correct spelling is "Occasion" (double "c", single "s"). Parallel, Committee, and Possession are spelled accurately.',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Select the correctly spelled noun meaning "employees working in an organization":',
    options: ['Personel', 'Personnell', 'Personnel', 'Perssonel'],
    correctIndex: 2,
    explanation:
      '"Personnel" has single "s" and double "n" (p-e-r-s-o-n-n-e-l), contrasting with "personal".',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Identify the correctly spelled noun meaning "a space completely devoid of matter":',
    options: ['Vaccum', 'Vacum', 'Vacume', 'Vacuum'],
    correctIndex: 3,
    explanation:
      '"Vacuum" is spelled with one "c" and double "u" (v-a-c-u-u-m).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Choose the correctly spelled adjective meaning "playfully troublesome":',
    options: ['Mischievous', 'Mischievious', 'Mischevous', 'Mischevious'],
    correctIndex: 0,
    explanation:
      '"Mischievous" has three syllables (mis-chie-vous) with no "i" after the "v".',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Spot the misspelled word in this group testing "i" and "e" order:',
    options: ['Relevant', 'Seize', 'Reciept', 'Ceiling'],
    correctIndex: 2,
    explanation:
      'Following "i before e except after c", the correct spelling is "Receipt" (c-e-i). Relevant, Seize, and Ceiling are spelled correctly.',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Identify the correctly spelled noun meaning "the way a word is spoken":',
    options: ['Pronounciation', 'Pronunciation', 'Pronunciaton', 'Pronuncation'],
    correctIndex: 1,
    explanation:
      'Although the verb is "pronounce", the noun drops the "o" in the second syllable to become "Pronunciation".',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Choose the correctly spelled adjective meaning "well-informed or educated":',
    options: ['Knowledgable', 'Knowlegeable', 'Knowladgeable', 'Knowledgeable'],
    correctIndex: 3,
    explanation:
      '"Knowledge" retains its silent "e" before "-able" to preserve the soft "g" sound: "Knowledgeable".',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Select the correctly spelled adverb meaning "from time to time; now and then":',
    options: ['Occasionally', 'Occassionally', 'Ocasionally', 'Occasionaly'],
    correctIndex: 0,
    explanation:
      '"Occasionally" is formed from "occasion" (double "c", single "s") + "-ally" (double "l").',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Detect the misspelled word among these four workplace and campaign terms:',
    options: ['Schedule', 'Colleague', 'Foriegn', 'Campaign'],
    correctIndex: 2,
    explanation:
      'The correct spelling is "Foreign" (e before i: f-o-r-e-i-g-n). Schedule, Colleague, and Campaign are spelled correctly.',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Choose the correctly spelled noun meaning "a regular repeated pattern of sound or movement":',
    options: ['Rhythem', 'Rythm', 'Rhythm', 'Rhythym'],
    correctIndex: 2,
    explanation:
      '"Rhythm" has two "h"s and no standard vowel letters besides "y" (r-h-y-t-h-m).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Select the correctly spelled adjective meaning "standing alone or free from external control":',
    options: ['Independant', 'Indipendent', 'Independnt', 'Independent'],
    correctIndex: 3,
    explanation:
      '"Independent" uses "e" in every vowel position after "Ind-" and ends in "-ent" (not "-ant").',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Identify the one misspelled word in this set of formal nouns and adjectives:',
    options: ['Existance', 'Threshold', 'Symptom', 'Temporary'],
    correctIndex: 0,
    explanation:
      'The correct spelling is "Existence" (ending in "-ence", not "-ance"). Threshold, Symptom, and Temporary are all spelled accurately.',
  },
  {
    topic_id: 'spellings',
    difficulty: 'MEDIUM',
    statement: 'Choose the correctly spelled noun meaning "a person one knows slightly":',
    options: ['Acquaintence', 'Acquaintance', 'Aquaintance', 'Acquiantance'],
    correctIndex: 1,
    explanation:
      '"Acquaintance" begins with "Acq-" and ends with "-ance" (a-c-q-u-a-i-n-t-a-n-c-e).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'HARD',
    statement: 'Select the correctly spelled adjective meaning "consisting of many varied elements":',
    options: ['Miscellanous', 'Miscelaneous', 'Miscellaneous', 'Miscellaneus'],
    correctIndex: 2,
    explanation:
      '"Miscellaneous" has double "l" and ends with "-eous" (m-i-s-c-e-l-l-a-n-e-o-u-s).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'HARD',
    statement: 'Identify the correctly spelled noun meaning "communication or cooperation between two groups":',
    options: ['Liason', 'Liaisson', 'Liasson', 'Liaison'],
    correctIndex: 3,
    explanation:
      '"Liaison" contains "-iai-" in the middle and single "s" (l-i-a-i-s-o-n).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'HARD',
    statement: 'Choose the single misspelled word among these four English loanwords and adjectives:',
    options: ['Flourescent', 'Camouflage', 'Souvenir', 'Parliament'],
    correctIndex: 0,
    explanation:
      'The correct spelling is "Fluorescent" ("u" before "o": f-l-u-o-r-e-s-c-e-n-t). Camouflage, Souvenir, and Parliament are spelled accurately.',
  },
  {
    topic_id: 'spellings',
    difficulty: 'HARD',
    statement: 'Select the correctly spelled verb meaning "to overstate or make larger than reality":',
    options: ['Exagerate', 'Exaggerate', 'Exagerrate', 'Exajerate'],
    correctIndex: 1,
    explanation:
      '"Exaggerate" has double "g" and single "r" (e-x-a-g-g-e-r-a-t-e).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'HARD',
    statement: 'Identify the correctly spelled noun meaning "a deceptive or insincere display of virtue":',
    options: ['Hypocricy', 'Hipocrisy', 'Hypocrisy', 'Hypocrasy'],
    correctIndex: 2,
    explanation:
      '"Hypocrisy" uses "y" after "H" and ends in "-isy" (h-y-p-o-c-r-i-s-y).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'HARD',
    statement: 'Find the one word spelled inaccurately in this set of tricky nouns:',
    options: ['Minuscule', 'Sacrilege', 'Cemetery', 'Pharoah'],
    correctIndex: 3,
    explanation:
      'The correct spelling is "Pharaoh" (p-h-a-r-a-o-h). Minuscule, Sacrilege, and Cemetery are all spelled accurately.',
  },
  {
    topic_id: 'spellings',
    difficulty: 'HARD',
    statement: 'Select the correctly spelled noun meaning "a severe lung infection causing inflammation":',
    options: ['Pneumonia', 'Pnuemonia', 'Newmonia', 'Pneumonea'],
    correctIndex: 0,
    explanation:
      '"Pneumonia" starts with silent "P" followed by "neu-" (p-n-e-u-m-o-n-i-a).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'HARD',
    statement: 'Identify the correctly spelled noun denoting a junior commissioned officer rank:',
    options: ['Leutenant', 'Lieutenant', 'Lieutenent', 'Liutenant'],
    correctIndex: 1,
    explanation:
      '"Lieutenant" uses "-ieu-" in the first syllable and ends in "-ant" (l-i-e-u-t-e-n-a-n-t).',
  },
  {
    topic_id: 'spellings',
    difficulty: 'HARD',
    statement: 'Spot the single misspelled noun among these four advanced spelling words:',
    options: ['Chauffeur', 'Connoisseur', 'Sargeant', 'Idiosyncrasy'],
    correctIndex: 2,
    explanation:
      'The correct spelling is "Sergeant" (s-e-r-g-e-a-n-t, not "Sar-"). Chauffeur, Connoisseur, and Idiosyncrasy are spelled accurately.',
  },

  // ══════════════════════════════════════════════════════════════════
  // sentence-correction (35 Qs: 10 EASY, 16 MEDIUM, 9 HARD) — Q16..Q50
  // ══════════════════════════════════════════════════════════════════
  {
    topic_id: 'sentence-correction',
    difficulty: 'EASY',
    statement: 'Choose the grammatically correct sentence distinguishing "fewer" and "less":',
    options: [
      'Fewer candidates applied for the evening shift this quarter than last quarter.',
      'Less candidates applied for the evening shift this quarter than last quarter.',
      'Fewer candidate applied for the evening shift this quarter than last quarter.',
      'Lesser candidates applied for the evening shift this quarter than last quarter.',
    ],
    correctIndex: 0,
    explanation:
      'Countable plural nouns such as "candidates" require "fewer", whereas "less" modifies uncountable nouns and "lesser" denotes lower rank or importance.',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'EASY',
    statement: 'Identify the grammatically correct sentence using "between" vs. "among":',
    options: [
      'The partnership among the two startups boosted regional logistics.',
      'The partnership between the two startups boosted regional logistics.',
      'The partnership between the two startup boosted regional logistics.',
      'The partnership amongst the two startups boosted regional logistics.',
    ],
    correctIndex: 1,
    explanation:
      'Relationships involving strictly two entities ("the two startups") require "between" (and the plural noun "startups"), not "among" or "amongst".',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'EASY',
    statement: 'Select the sentence with correct indefinite article usage ("a" vs. "an"):',
    options: [
      'She earned a MBA degree before joining an European fintech firm.',
      'She earned an MBA degree before joining an European fintech firm.',
      'She earned an MBA degree before joining a European fintech firm.',
      'She earned a MBA degree before joining a European fintech firm.',
    ],
    correctIndex: 2,
    explanation:
      'Article choice depends on initial sound: "MBA" starts with a vowel sound (/ɛm/), taking "an", while "European" starts with a consonant /j/ sound, taking "a".',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'EASY',
    statement: 'Choose the sentence with the correct pronoun case after a preposition:',
    options: [
      'Just between you and I, the migration deadline looks overly optimistic.',
      'Just between yourself and I, the migration deadline looks overly optimistic.',
      'Just between we and them, the migration deadline looks overly optimistic.',
      'Just between you and me, the migration deadline looks overly optimistic.',
    ],
    correctIndex: 3,
    explanation:
      'Objects of the preposition "between" must be in the objective case ("you and me"), never nominative ("I" or "we").',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'EASY',
    statement: 'Identify the grammatically correct sentence starting with "Every":',
    options: [
      'Every laptop and every tablet in the lab undergoes a security scan.',
      'Every laptop and every tablet in the lab undergo a security scan.',
      'Every laptops and every tablets in the lab undergoes a security scan.',
      'Every laptop and every tablet in the lab are undergoing a security scan.',
    ],
    correctIndex: 0,
    explanation:
      'Compound subjects preceded by "Every" remain grammatically singular and require singular nouns paired with a singular verb ("undergoes").',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'EASY',
    statement: 'Select the sentence free from double-negative errors:',
    options: [
      'The QA engineer couldn\'t find no trace of the bug in staging.',
      'The QA engineer couldn\'t find any trace of the bug in staging.',
      'The QA engineer could not hardly find any trace of the bug in staging.',
      'The QA engineer didn\'t find nothing wrong with the staging logs.',
    ],
    correctIndex: 1,
    explanation:
      'Standard English avoids pairing two negatives ("couldn\'t ... no", "not hardly", "didn\'t ... nothing"); use "couldn\'t find any".',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'EASY',
    statement: 'Choose the sentence with accurate verb-preposition usage:',
    options: [
      'The new firewall prevents external bots to access internal endpoints.',
      'The new firewall prevents external bots for accessing internal endpoints.',
      'The new firewall prevents external bots from accessing internal endpoints.',
      'The new firewall prevents external bots of accessing internal endpoints.',
    ],
    correctIndex: 2,
    explanation:
      'The verb "prevent" takes the pattern "prevent [object] from + gerund (-ing)", so "from accessing" is correct.',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'EASY',
    statement: 'Identify the grammatically accurate first-conditional sentence:',
    options: [
      'If the build will pass all checks, we will deploy tonight.',
      'If the build passed all checks, we will deploy tonight.',
      'If the build passes all checks, we would deployed tonight.',
      'If the build passes all checks, we will deploy tonight.',
    ],
    correctIndex: 3,
    explanation:
      'A real future conditional uses simple present in the "if"-clause ("passes") and "will + base verb" in the main clause ("will deploy").',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'EASY',
    statement: 'Select the sentence with correct subject-verb agreement after "There":',
    options: [
      'There are three critical tickets remaining in the current sprint.',
      'There is three critical tickets remaining in the current sprint.',
      'There remains three critical tickets in the current sprint.',
      'There has been three critical tickets remaining in the current sprint.',
    ],
    correctIndex: 0,
    explanation:
      'In "There + verb + subject", the verb agrees with the post-verbal subject ("three critical tickets", plural), requiring "are".',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'EASY',
    statement: 'Select the sentence displaying accurate adjectival parallelism:',
    options: [
      'Good technical documentation should be accurate, concise, and easy to updating.',
      'Good technical documentation should be accurate, concise, and easy to update.',
      'Good technical documentation should be accurate, concisely, and easily updated.',
      'Good technical documentation should be accuracy, concise, and easy to update.',
    ],
    correctIndex: 1,
    explanation:
      'Items linked by "and" must share the same grammatical form: three parallel adjectives ("accurate", "concise", and "easy to update").',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Identify the sentence with consistent collective-noun agreement:',
    options: [
      'The steering committee have reached its final decision after hours of debate.',
      'The steering committee has reached their final decision after hours of debate.',
      'The steering committee has reached its final decision after hours of debate.',
      'The steering committee are unanimous in its final decision after hours of debate.',
    ],
    correctIndex: 2,
    explanation:
      'When a collective noun ("committee") acts as a single unit, both the verb ("has") and possessive pronoun ("its") must remain consistently singular.',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Select the sentence using the correct past tense of "lie" vs. "lay":',
    options: [
      'After the marathon coding session, the exhausted developer laid down for an hour.',
      'After the marathon coding session, the exhausted developer lied down for an hour.',
      'After the marathon coding session, the exhausted developer was laying down for an hour.',
      'After the marathon coding session, the exhausted developer lay down for an hour.',
    ],
    correctIndex: 3,
    explanation:
      'Intransitive "lie" (to recline, taking no direct object) has simple past "lay". "Laid" and "laying" belong to transitive "lay" (to place something).',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Choose the sentence free from illogical comparison errors:',
    options: [
      'The latency of the new Redis cluster is significantly lower than that of the legacy cache.',
      'The latency of the new Redis cluster is significantly lower than the legacy cache.',
      'The latency of the new Redis cluster is significantly lower than those of the legacy cache.',
      'The latency of the new Redis cluster is significantly lower as that of the legacy cache.',
    ],
    correctIndex: 0,
    explanation:
      'You must compare like with like: singular "the latency" compares to "that of the legacy cache" (not to the cache itself, nor plural "those").',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Identify the grammatically correct sentence involving fractions:',
    options: [
      'Two-thirds of the cloud budget were spent on GPU training instances.',
      'Two-thirds of the cloud budget was spent on GPU training instances.',
      'Two-thirds of the cloud budgets was spent on GPU training instances.',
      'Two-third of the cloud budget were spent on GPU training instances.',
    ],
    correctIndex: 1,
    explanation:
      'With fractional expressions ("Two-thirds of..."), the verb agrees with the noun inside the "of"-phrase: uncountable singular "budget" takes "was spent".',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Select the grammatically accurate third-conditional sentence:',
    options: [
      'If the intern would have backed up the table, the team would not have lost the records.',
      'If the intern backed up the table, the team would not have lost the records.',
      'If the intern had backed up the table, the team would not have lost the records.',
      'If the intern had backed up the table, the team will not have lost the records.',
    ],
    correctIndex: 2,
    explanation:
      'A past unreal (third) conditional requires past perfect in the "if"-clause ("had backed up") and "would have + past participle" in the result clause.',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Choose the sentence free from misplaced or dangling modifier errors:',
    options: [
      'Covered in coffee stains, the recruiter struggled to read the applicant\'s resume.',
      'The recruiter struggled to read the applicant\'s resume covering in coffee stains.',
      'Covered in coffee stains, the applicant\'s resume was struggled to read by the recruiter.',
      'The recruiter struggled to read the applicant\'s resume, which was covered in coffee stains.',
    ],
    correctIndex: 3,
    explanation:
      'Option A falsely implies the recruiter was covered in coffee stains; placing "which was covered in coffee stains" directly after "resume" resolves the modifier cleanly.',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Identify the sentence displaying proper parallelism with "both... and...":',
    options: [
      'The training bootcamp aims both to sharpen algorithmic thinking and to strengthen system design skills.',
      'The training bootcamp aims both to sharpen algorithmic thinking and strengthening system design skills.',
      'The training bootcamp both aims to sharpen algorithmic thinking and to strengthen system design skills.',
      'The training bootcamp aims both at sharpening algorithmic thinking and to strengthen system design skills.',
    ],
    correctIndex: 0,
    explanation:
      'Correlative "both... and..." must enclose grammatically identical structures placed directly after "aims": "both [to sharpen...] and [to strengthen...]".',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Select the sentence with correct verb-preposition pairing for "prohibit":',
    options: [
      'The revised compliance rules prohibit contractors to share client credentials.',
      'The revised compliance rules prohibit contractors from sharing client credentials.',
      'The revised compliance rules prohibit contractors of sharing client credentials.',
      'The revised compliance rules prohibit contractors against sharing client credentials.',
    ],
    correctIndex: 1,
    explanation:
      '"Prohibit" takes the preposition "from" followed by a gerund ("prohibit [someone] from sharing"), never an infinitive "to share".',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Choose the grammatically correct sentence using "Many a":',
    options: [
      'Many a promising startup have collapsed due to premature scaling.',
      'Many a promising startups has collapsed due to premature scaling.',
      'Many a promising startup has collapsed due to premature scaling.',
      'Many a promising startup were collapsing due to premature scaling.',
    ],
    correctIndex: 2,
    explanation:
      'The idiom "Many a + singular countable noun" ("startup") is grammatically singular and requires a singular verb ("has collapsed").',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Identify the sentence using the mandative subjunctive mood correctly:',
    options: [
      'It is imperative that every outgoing API response includes a valid request ID.',
      'It is imperative that every outgoing API response will include a valid request ID.',
      'It is imperative that every outgoing API response including a valid request ID.',
      'It is imperative that every outgoing API response include a valid request ID.',
    ],
    correctIndex: 3,
    explanation:
      'Adjectives of urgency such as "It is imperative that..." require the subjunctive bare infinitive ("include"), even with a singular third-person subject.',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Select the sentence using "less" accurately with uncountable nouns:',
    options: [
      'The lightweight client consumes less memory than the legacy desktop application.',
      'The lightweight client consumes fewer memory than the legacy desktop application.',
      'The lightweight client consumes lesser memory than the legacy desktop application.',
      'The lightweight client consumes less memories than the legacy desktop application.',
    ],
    correctIndex: 0,
    explanation:
      '"Memory" (in the computing capacity sense) is an uncountable singular noun, so it takes "less", not "fewer" or "lesser".',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Choose the grammatically correct sentence with "Neither of":',
    options: [
      'Neither of the two proposals address the root cause of packet loss.',
      'Neither of the two proposals addresses the root cause of packet loss.',
      'Neither of the two proposal addresses the root cause of packet loss.',
      'Neither of the two proposals are addressing the root cause of packet loss.',
    ],
    correctIndex: 1,
    explanation:
      'In formal grammar, "Neither of + plural noun" takes a singular verb ("addresses"), because "neither" means "not one or the other".',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Identify the correctly formed proportional comparison sentence:',
    options: [
      'The faster a compiler optimizes loops, the shortest the execution time becomes.',
      'The more fast a compiler optimizes loops, the shorter the execution time becomes.',
      'The faster a compiler optimizes loops, the shorter the execution time becomes.',
      'Faster a compiler optimizes loops, shorter the execution time becomes.',
    ],
    correctIndex: 2,
    explanation:
      'Proportional comparatives follow the pattern "The + comparative adjective/adverb..., the + comparative adjective/adverb..." ("The faster..., the shorter...").',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Select the sentence using the transitive verb "comprise" accurately:',
    options: [
      'The final assessment comprises of three coding problems and twenty aptitude questions.',
      'The final assessment is comprised with three coding problems and twenty aptitude questions.',
      'The final assessment comprises about three coding problems and twenty aptitude questions.',
      'The final assessment comprises three coding problems and twenty aptitude questions.',
    ],
    correctIndex: 3,
    explanation:
      'In standard formal usage, active "comprise" means "consist of" and takes a direct object without "of" ("comprises three coding problems...").',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Choose the sentence distinguishing "whose" and "who\'s" correctly:',
    options: [
      'We hired an engineer whose portfolio demonstrated deep expertise in distributed caching.',
      'We hired an engineer who\'s portfolio demonstrated deep expertise in distributed caching.',
      'We hired an engineer whom portfolio demonstrated deep expertise in distributed caching.',
      'We hired an engineer which portfolio demonstrated deep expertise in distributed caching.',
    ],
    correctIndex: 0,
    explanation:
      '"Whose" is the possessive relative pronoun modifying "portfolio"; "who\'s" is a contraction of "who is" or "who has".',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'MEDIUM',
    statement: 'Identify the sentence with proper tense sequence for a universal scientific fact:',
    options: [
      'In yesterday\'s lecture, the professor reminded us that light traveled faster than sound.',
      'In yesterday\'s lecture, the professor reminded us that light travels faster than sound.',
      'In yesterday\'s lecture, the professor reminded us that light is traveling faster than sound.',
      'In yesterday\'s lecture, the professor reminds us that light will travel faster than sound.',
    ],
    correctIndex: 1,
    explanation:
      'Even when the reporting verb is in the past ("reminded"), universal truths and physical laws remain in the simple present tense ("travels").',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'HARD',
    statement: 'Select the grammatically correct inverted third-conditional sentence:',
    options: [
      'Had the SRE team enabled rate limiting earlier, the outage would be avoided.',
      'Had the SRE team enabled rate limiting earlier, the outage would not happen.',
      'Had the SRE team enabled rate limiting earlier, the outage would have been avoided.',
      'If had the SRE team enabled rate limiting earlier, the outage would have been avoided.',
    ],
    correctIndex: 2,
    explanation:
      'Omitting "If" triggers subject-auxiliary inversion ("Had the SRE team enabled...") and pairs with passive past modal "would have been avoided". Never combine "If" with "had" inversion.',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'HARD',
    statement: 'Choose the sentence free from dangling participial modifiers:',
    options: [
      'Having analyzed thousands of crash dumps, the memory leak was finally isolated by Priya.',
      'After analyzing thousands of crash dumps, the memory leak was finally isolated by Priya.',
      'Analyzed thousands of crash dumps, Priya finally isolated the memory leak.',
      'Having analyzed thousands of crash dumps, Priya finally isolated the memory leak.',
    ],
    correctIndex: 3,
    explanation:
      'The introductory participle "Having analyzed..." must be followed immediately by the doer of that action ("Priya"), not by the passive object ("the memory leak").',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'HARD',
    statement: 'Identify the formal sentence using a possessive noun before a gerund:',
    options: [
      'The director appreciated Arjun\'s volunteering to mentor the incoming graduate cohort.',
      'The director appreciated Arjun to volunteer to mentor the incoming graduate cohort.',
      'The director appreciated Arjun volunteered to mentor the incoming graduate cohort.',
      'The director appreciated Arjuns\' volunteering to mentor the incoming graduate cohort.',
    ],
    correctIndex: 0,
    explanation:
      'In formal grammar, a noun or pronoun modifying a gerund ("volunteering") takes the possessive form ("Arjun\'s"), and "appreciate" does not take an infinitive object.',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'HARD',
    statement: 'Select the sentence with accurate subject-verb agreement:',
    options: [
      'Neither the team lead nor the QA analysts was willing to sign off on the release.',
      'The lead architect, along with two senior engineers, is presenting the roadmap today.',
      'The lead architect, along with two senior engineers, are presenting the roadmap today.',
      'The lead architect as well as two senior engineers have presented the roadmap today.',
    ],
    correctIndex: 1,
    explanation:
      'Parenthetical additives ("along with two senior engineers") do not alter the number of the main subject ("The lead architect", singular), so "is presenting" is required.',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'HARD',
    statement: 'Choose the sentence using the counterfactual subjunctive after "as though":',
    options: [
      'The intern spoke about quantum compilers as though he was an authority in the field.',
      'The intern spoke about quantum compilers as though he is an authority in the field.',
      'The intern spoke about quantum compilers as though he were an authority in the field.',
      'The intern spoke about quantum compilers as though he will be an authority in the field.',
    ],
    correctIndex: 2,
    explanation:
      'Contrary-to-fact comparisons introduced by "as though" or "as if" formally require the past subjunctive "were" regardless of singular subject "he".',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'HARD',
    statement: 'Identify the sentence displaying strict clausal parallelism:',
    options: [
      'The outage occurred not because the server crashed, rather due to an expired TLS certificate.',
      'The outage occurred not because of the server crashed, but because an expired TLS certificate.',
      'The outage occurred not because the server crashed, but due to an expired TLS certificate.',
      'The outage occurred not because the server crashed, but because the TLS certificate had expired.',
    ],
    correctIndex: 3,
    explanation:
      'Correlative "not because..., but because..." must link two grammatically parallel subordinate clauses ("because the server crashed" and "because the TLS certificate had expired").',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'HARD',
    statement: 'Select the grammatically correct sentence using "the only one of the... who":',
    options: [
      'Rohan is the only one of the finalists who has solved all four dynamic programming tasks.',
      'Rohan is the only one of the finalists who have solved all four dynamic programming tasks.',
      'Rohan is the only one of the finalist who has solved all four dynamic programming tasks.',
      'Rohan is the only one among the finalists whom has solved all four dynamic programming tasks.',
    ],
    correctIndex: 0,
    explanation:
      'Unlike "one of the + plural noun", the phrase "the only one of the finalists" narrows the antecedent of "who" to singular "the only one", requiring "has solved".',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'HARD',
    statement: 'Choose the sentence with complete compound comparison structure:',
    options: [
      'Our new parser is as fast, if not faster than, the industry benchmark.',
      'Our new parser is as fast as, if not faster than, the industry benchmark.',
      'Our new parser is so fast as, if not faster than, the industry benchmark.',
      'Our new parser is as fast as, if not fastest than, the industry benchmark.',
    ],
    correctIndex: 1,
    explanation:
      'Both halves of a split comparison must be complete on their own: "as fast as" (positive comparison) and "faster than" (comparative).',
  },
  {
    topic_id: 'sentence-correction',
    difficulty: 'HARD',
    statement: 'Identify the sentence applying negative-adverbial inversion accurately:',
    options: [
      'Seldom the board has approved such an ambitious R&D budget in a single meeting.',
      'Seldom did the board approved such an ambitious R&D budget in a single meeting.',
      'Seldom has the board approved such an ambitious R&D budget in a single meeting.',
      'Seldom had the board approving such an ambitious R&D budget in a single meeting.',
    ],
    correctIndex: 2,
    explanation:
      'Placing a negative/restrictive adverb ("Seldom") at the start of a clause triggers subject-auxiliary inversion ("has the board approved...").',
  },

  // ══════════════════════════════════════════════════════════════════
  // sentence-improvement (35 Qs: 10 EASY, 16 MEDIUM, 9 HARD) — Q16..Q50
  // ══════════════════════════════════════════════════════════════════
  {
    topic_id: 'sentence-improvement',
    difficulty: 'EASY',
    statement:
      'Improve the bracketed segment: The new interns are [eager for learning] distributed systems.',
    options: [
      'eager to learn',
      'eager in learning',
      'eager at learn',
      'No improvement needed',
    ],
    correctIndex: 0,
    explanation:
      'The adjective "eager" idiomatically takes a "to"-infinitive ("eager to learn"), not "for + gerund".',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'EASY',
    statement:
      'Improve the bracketed segment: Neither of the two routers [were responding] to the ping test.',
    options: [
      'are responding',
      'was responding',
      'have responded',
      'No improvement needed',
    ],
    correctIndex: 1,
    explanation:
      '"Neither of + plural noun" is singular in formal grammar and requires the singular verb "was responding".',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'EASY',
    statement:
      'Improve the bracketed segment: The client [insisted to review] the source code before signing off.',
    options: [
      'insisted in reviewing',
      'insisted for reviewing',
      'insisted on reviewing',
      'No improvement needed',
    ],
    correctIndex: 2,
    explanation:
      'The verb "insist" does not take an infinitive; it takes the preposition "on" followed by a gerund ("insisted on reviewing").',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'EASY',
    statement:
      'Improve the bracketed segment: Despite the tight schedule, [each of the deliverables was] approved on time.',
    options: [
      'each of the deliverables were',
      'every of the deliverables was',
      'each of the deliverable was',
      'No improvement needed',
    ],
    correctIndex: 3,
    explanation:
      '"Each of + plural noun (deliverables) + singular verb (was)" is already grammatically exact. No improvement needed.',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'EASY',
    statement:
      'Improve the bracketed segment: She is [the most smartest] problem solver on the backend squad.',
    options: [
      'the smartest',
      'more smartest',
      'smartest than all',
      'No improvement needed',
    ],
    correctIndex: 0,
    explanation:
      'Using "most" before an "-est" superlative ("smartest") is a double superlative error; "the smartest" is correct.',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'EASY',
    statement:
      'Improve the bracketed segment: We [are living] in Bengaluru since 2021.',
    options: [
      'live',
      'have been living',
      'were living',
      'No improvement needed',
    ],
    correctIndex: 1,
    explanation:
      'An action that began at a past point ("since 2021") and continues into the present requires the present perfect continuous ("have been living").',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'EASY',
    statement:
      'Improve the bracketed segment: The manager asked me [that why] the deployment had been delayed.',
    options: [
      'that what',
      'as why',
      'why',
      'No improvement needed',
    ],
    correctIndex: 2,
    explanation:
      'Indirect wh-questions should not be preceded by "that"; simply use "why" ("asked me why the deployment...").',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'EASY',
    statement:
      'Improve the bracketed segment: Please [return back] the signed NDA to human resources by Friday.',
    options: [
      'return',
      'return again',
      'returning back',
      'No improvement needed',
    ],
    correctIndex: 0,
    explanation:
      '"Return" already means "give or send back", so "back" or "again" is redundant.',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'EASY',
    statement:
      'Improve the bracketed segment: My laptop is [more heavier] than the ultra-thin model you carry.',
    options: [
      'heavy than',
      'much heavier',
      'most heavier',
      'No improvement needed',
    ],
    correctIndex: 1,
    explanation:
      '"More heavier" is a double comparative; use an intensifier like "much" before the "-er" comparative ("much heavier").',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'EASY',
    statement:
      'Improve the bracketed segment: The workshop starts at 9 AM, [isn\'t it]?',
    options: [
      'don\'t it',
      'wasn\'t it',
      'doesn\'t it',
      'No improvement needed',
    ],
    correctIndex: 2,
    explanation:
      'The main clause uses simple present verb "starts" with singular subject "The workshop", so the negative question tag requires "doesn\'t it?".',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: She prefers debugging kernel code [to designing] marketing landing pages.',
    options: [
      'than designing',
      'over to design',
      'rather than design',
      'No improvement needed',
    ],
    correctIndex: 3,
    explanation:
      'The verb "prefer" pairs with the preposition "to" between parallel gerunds ("debugging ... to designing"). No improvement needed.',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: The manager congratulated Meera [for] winning the company hackathon.',
    options: [
      'on',
      'at',
      'with',
      'No improvement needed',
    ],
    correctIndex: 0,
    explanation:
      'Standard idiomatic English uses "congratulate [someone] on [achievement/gerund]", not "for".',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: By the time the auditor arrives tomorrow, we [will finish] the quarterly reconciliation.',
    options: [
      'have finished',
      'will have finished',
      'had finished',
      'No improvement needed',
    ],
    correctIndex: 1,
    explanation:
      '"By the time + future time point" signals completion prior to that moment, requiring the future perfect ("will have finished").',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: The candidate was [accused for] copying test cases from an online forum.',
    options: [
      'accused with',
      'accused by',
      'accused of',
      'No improvement needed',
    ],
    correctIndex: 2,
    explanation:
      'The fixed prepositional pairing is "accused of" (an offense or action), never "accused for".',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: Unless the team [resolves the race condition], the mobile build cannot ship.',
    options: [
      'will resolve the race condition',
      'does not resolve the race condition',
      'resolved the race condition',
      'No improvement needed',
    ],
    correctIndex: 3,
    explanation:
      '"Unless" already means "if not" and takes simple present affirmative ("resolves") in a real conditional. No improvement needed.',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: The CEO, [along with the vice presidents, are] attending the investor summit.',
    options: [
      'along with the vice presidents, is',
      'along with the vice presidents, were',
      'together with the vice presidents, have been',
      'No improvement needed',
    ],
    correctIndex: 0,
    explanation:
      'Parenthetical "along with the vice presidents" does not make the singular subject "The CEO" plural, so the verb must be "is".',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: You had better [to back up] your local branch before rebasing.',
    options: [
      'backing up',
      'back up',
      'backed up',
      'No improvement needed',
    ],
    correctIndex: 1,
    explanation:
      'The modal expression "had better" is always followed by the bare infinitive without "to" ("back up").',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: [Being a rainy afternoon], we canceled the outdoor alumni meetup.',
    options: [
      'Since being a rainy afternoon',
      'Because a rainy afternoon',
      'It being a rainy afternoon',
      'No improvement needed',
    ],
    correctIndex: 2,
    explanation:
      'Without dummy subject "It", "Being a rainy afternoon" dangles onto "we". Supplying "It being a rainy afternoon" makes the absolute clause grammatical.',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: The recruiter asked the applicant [where did he live] during his internship.',
    options: [
      'where he lived',
      'where had he lived',
      'that where he lived',
      'No improvement needed',
    ],
    correctIndex: 0,
    explanation:
      'Reported (indirect) questions use normal declarative subject-verb order ("where he lived") rather than interrogative inversion ("where did he live").',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: This year\'s campus hiring drive is [much more better] organized than last year\'s.',
    options: [
      'very better',
      'much better',
      'more good',
      'No improvement needed',
    ],
    correctIndex: 1,
    explanation:
      '"Better" is already comparative, so adding "more" is redundant; "much" properly intensifies the comparative ("much better").',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: Walk carefully along the wet corridor [lest you may] slip and injure yourself.',
    options: [
      'lest you will',
      'lest you might not',
      'lest you should',
      'No improvement needed',
    ],
    correctIndex: 2,
    explanation:
      'The conjunction "lest" (meaning "for fear that") pairs idiomatically with "should" (or bare subjunctive) and never with a negative or "will/may".',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: The jury [were divided in their opinions] on whether to disqualify the entry.',
    options: [
      'was divided in their opinions',
      'were divided in its opinion',
      'was divided among its opinions',
      'No improvement needed',
    ],
    correctIndex: 3,
    explanation:
      'Because "divided in their opinions" shows the jury members acting as individuals rather than a single unit, plural "were" + "their" is consistent and correct.',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: Ten kilometers [are] a long distance to commute on a bicycle every morning.',
    options: [
      'is',
      'were',
      'have been',
      'No improvement needed',
    ],
    correctIndex: 0,
    explanation:
      'Measurements of distance, time, or money treated as a single total quantity ("Ten kilometers") take a singular verb ("is").',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: The new encryption module is [inferior than] the open-source library we tested.',
    options: [
      'inferior from',
      'inferior to',
      'more inferior than',
      'No improvement needed',
    ],
    correctIndex: 1,
    explanation:
      'Latinate "-ior" comparatives such as "inferior", "superior", "prior", "senior", and "junior" take "to", never "than".',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: Rarely [have we seen] such thorough documentation from a first-year intern.',
    options: [
      'we have seen',
      'did we saw',
      'we saw',
      'No improvement needed',
    ],
    correctIndex: 3,
    explanation:
      'Fronting restrictive adverb "Rarely" correctly triggers subject-auxiliary inversion ("have we seen"). No improvement needed.',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'MEDIUM',
    statement:
      'Improve the bracketed segment: My colleague is used [to work] late during product launch weeks.',
    options: [
      'to working',
      'for working',
      'with work',
      'No improvement needed',
    ],
    correctIndex: 0,
    explanation:
      'In "be used to" (meaning accustomed to), "to" is a preposition requiring a gerund ("to working"), unlike modal "used to + verb" for past habits.',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'HARD',
    statement:
      'Improve the bracketed segment: Had the gateway [cached the token], the upstream service would have survived the spike.',
    options: [
      'would cache the token',
      'has cached the token',
      'caches the token',
      'No improvement needed',
    ],
    correctIndex: 3,
    explanation:
      'Inverted third conditional "Had + subject + past participle (cached)..." paired with "would have survived" is already grammatically exact.',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'HARD',
    statement:
      'Improve the bracketed segment: [Despite of having] minimal funding, the student founders built a profitable SaaS tool.',
    options: [
      'In spite having',
      'Despite having',
      'Although having',
      'No improvement needed',
    ],
    correctIndex: 1,
    explanation:
      '"Despite" never takes "of" (unlike "In spite of"). Replacing "Despite of having" with "Despite having" corrects the prepositional error.',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'HARD',
    statement:
      'Improve the bracketed segment: The finance team [is comprised of] four chartered accountants and two analysts.',
    options: [
      'comprises of',
      'is composed with',
      'comprises',
      'No improvement needed',
    ],
    correctIndex: 2,
    explanation:
      'Traditional placement grammar prefers active "comprises" (meaning "consists of" / "includes") without "is ... of"; the whole comprises its parts.',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'HARD',
    statement:
      'Improve the bracketed segment: I wish I [know] how to configure Kubernetes ingress rules without looking up docs.',
    options: [
      'knew',
      'have known',
      'am knowing',
      'No improvement needed',
    ],
    correctIndex: 0,
    explanation:
      'Present counterfactual wishes after "I wish" require the past subjunctive ("knew"), not present indicative "know".',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'HARD',
    statement:
      'Improve the bracketed segment: More than one engineer [was] credited with resolving the memory corruption issue.',
    options: [
      'were',
      'have been',
      'are',
      'No improvement needed',
    ],
    correctIndex: 3,
    explanation:
      'Although plural in sense, the phrase "More than one + singular noun (engineer)" grammatically governs a singular verb ("was"). No improvement needed.',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'HARD',
    statement:
      'Improve the bracketed segment: Not only [he missed] the sprint review, but he also forgot to push his hotfix.',
    options: [
      'he did miss',
      'did he miss',
      'missed he',
      'No improvement needed',
    ],
    correctIndex: 1,
    explanation:
      'Fronting "Not only" at the start of an independent clause requires auxiliary-subject inversion ("did he miss").',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'HARD',
    statement:
      'Improve the bracketed segment: The architect suggested [me to refactor] the monolithic payment handler into three services.',
    options: [
      'me refactoring',
      'that I to refactor',
      'that I refactor',
      'No improvement needed',
    ],
    correctIndex: 2,
    explanation:
      'The verb "suggest" cannot take an object + infinitive ("suggested me to..."); it requires a subjunctive "that"-clause ("suggested that I refactor").',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'HARD',
    statement:
      'Improve the bracketed segment: She writes cleaner SQL queries [than I].',
    options: [
      'than me am',
      'to me',
      'as I',
      'No improvement needed',
    ],
    correctIndex: 3,
    explanation:
      'In formal elliptical comparisons, the pronoun represents the subject of an implied verb ("than I [write]"), so nominative "I" is strictly correct.',
  },
  {
    topic_id: 'sentence-improvement',
    difficulty: 'HARD',
    statement:
      'Improve the bracketed segment: [Between the three cloud providers], our CTO selected the one offering the lowest egress fees.',
    options: [
      'Amongst the two cloud providers',
      'Between all three cloud providers',
      'Among the three cloud providers',
      'No improvement needed',
    ],
    correctIndex: 2,
    explanation:
      'Selection out of three or more items as a group requires "Among" ("Among the three cloud providers") rather than "Between".',
  },
];
