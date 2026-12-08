import random
from common import load_deficits, unique_options, make_q, write_topic


def gen_synonyms(need, rng):
    # 50 graduate/campus-placement MEDIUM/HARD words: (word, context_sentence, correct_synonym, [w1,w2,w3], explanation, diff)
    bank = [
        ("ABSTRUSE", "His lectures on quantum topology were so abstruse that few undergraduates followed.", "Esoteric", ["Lucid", "Trivial", "Mundane"], "MEDIUM"),
        ("ACRIMONIOUS", "The board meeting devolved into an acrimonious dispute over budget cuts.", "Bitter", ["Cordial", "Ambivalent", "Docile"], "MEDIUM"),
        ("ALACRITY", "She accepted the research fellowship with unexpected alacrity.", "Eagerness", ["Reluctance", "Lethargy", "Skepticism"], "MEDIUM"),
        ("ANOMALOUS", "Engineers flagged the anomalous latency spike in the third cluster.", "Aberrant", ["Customary", "Uniform", "Predictable"], "MEDIUM"),
        ("ASSIDUOUS", "Through assiduous testing, the team eliminated every race condition.", "Diligent", ["Negligent", "Capricious", "Cursory"], "MEDIUM"),
        ("BELLICOSE", "The envoy's bellicose rhetoric stalled the peace talks.", "Pugnacious", ["Pacifist", "Conciliatory", "Placid"], "HARD"),
        ("BOMBASTIC", "Strip away the bombastic phrasing, and the memo makes one simple point.", "Pompous", ["Understated", "Succinct", "Reticent"], "MEDIUM"),
        ("CAPRICIOUS", "Venture funding can be capricious during macroeconomic downturns.", "Mercurial", ["Steadfast", "Invariable", "Methodical"], "MEDIUM"),
        ("CASTIGATE", "The auditor castigated the vendor for concealing security flaws.", "Rebuke", ["Exonerate", "Laud", "Appease"], "HARD"),
        ("CHICANERY", "Regulators uncovered years of accounting chicanery behind the inflated earnings.", "Subterfuge", ["Candor", "Probity", "Rectitude"], "HARD"),
        ("CIRCUMLOCUTION", "Avoid circumlocution in technical documentation; state prerequisites directly.", "Verbosity", ["Brevity", "Laconicism", "Terseness"], "HARD"),
        ("COGENT", "Her brief offered a cogent defense of zero-trust architecture.", "Compelling", ["Tenuous", "Specious", "Vapid"], "MEDIUM"),
        ("CORROBORATE", "Independent telemetry corroborated the pilot's account of sensor failure.", "Substantiate", ["Refute", "Belie", "Contravene"], "MEDIUM"),
        ("CREDULOUS", "Phishing campaigns exploit credulous employees who skip verification.", "Gullible", ["Cynical", "Discerning", "Wary"], "MEDIUM"),
        ("DEARTH", "There is no dearth of raw data, only of clean labels.", "Scarcity", ["Surfeit", "Plethora", "Profusion"], "MEDIUM"),
        ("DELETERIOUS", "Unbounded retries had a deleterious impact on downstream database availability.", "Pernicious", ["Salubrious", "Benign", "Innocuous"], "HARD"),
        ("DESULTORY", "After weeks of desultory reading, he structured a rigorous study plan.", "Aimless", ["Systematic", "Resolute", "Assiduous"], "HARD"),
        ("DIATRIBE", "The columnist launched a scathing diatribe against planned obsolescence.", "Tirade", ["Panegyric", "Encomium", "Eulogy"], "HARD"),
        ("DIDACTIC", "The novel's overly didactic tone alienated readers looking for nuance.", "Pedagogical", ["Frivolous", "Ambiguous", "Irreverent"], "MEDIUM"),
        ("DISSEMBLE", "Witnesses who dissemble under oath undermine their own credibility.", "Feign", ["Divulge", "Evince", "Disclose"], "HARD"),
        ("EBULLIENT", "The founders remained ebullient despite the delayed product launch.", "Exuberant", ["Morose", "Lugubrious", "Phlegmatic"], "HARD"),
        ("ECLECTIC", "The architect drew on an eclectic blend of Byzantine and modernist motifs.", "Diverse", ["Homogeneous", "Monolithic", "Uniform"], "MEDIUM"),
        ("ENERVATE", "Chronic sleep deprivation will gradually enervate cognitive focus.", "Debilitate", ["Invigorate", "Fortify", "Bolster"], "HARD"),
        ("EPHEMERAL", "Most social-media trends prove ephemeral compared with foundational protocols.", "Transitory", ["Perennial", "Enduring", "Perpetual"], "MEDIUM"),
        ("EQUANIMITY", "Senior surgeons must preserve equanimity during unforeseen complications.", "Composure", ["Trepidation", "Agitation", "Volatility"], "HARD"),
        ("EQUIVOCAL", "The benchmark yielded equivocal results across ARM and x86 instances.", "Ambiguous", ["Categorical", "Explicit", "Unequivocal"], "MEDIUM"),
        ("ERUDITE", "An erudite commentary accompanied the annotated translation.", "Scholarly", ["Ignorant", "Pedestrian", "Callow"], "MEDIUM"),
        ("EXACERBATE", "Adding synchronous logging exacerbated the tail-latency bottleneck.", "Aggravate", ["Alleviate", "Mitigate", "Assuage"], "MEDIUM"),
        ("EXCULPATE", "Server audit logs served to exculpate the contractor of negligence.", "Absolve", ["Incriminate", "Indict", "Arraign"], "HARD"),
        ("FASTIDIOUS", "Watchmakers require fastidious attention to microscopic tolerances.", "Meticulous", ["Slapdash", "Slipshod", "Indifferent"], "HARD"),
        ("GARRULOUS", "A garrulous panelist monopolized the entire Q&A session.", "Loquacious", ["Taciturn", "Reticent", "Laconic"], "HARD"),
        ("HACKNEYED", "Reviewers criticized the screenplay for relying on hackneyed tropes.", "Trite", ["Original", "Incisive", "Novel"], "MEDIUM"),
        ("HARANGUE", "Investors endured a thirty-minute harangue on quarterly margins.", "Rant", ["Plaudit", "Homage", "Oration"], "HARD"),
        ("ICONOCLAST", "Remembered as an iconoclast, the artist rejected academic conventions.", "Maverick", ["Conformist", "Traditionalist", "Adherent"], "HARD"),
        ("IMPECUNIOUS", "Though impecunious as a student, he built a thriving robotics firm.", "Indigent", ["Affluent", "Opulent", "Solvent"], "HARD"),
        ("IMPLACABLE", "The regulator proved implacable on data-residency compliance.", "Inexorable", ["Lenient", "Yielding", "Compliant"], "HARD"),
        ("INCHOATE", "Their inchoate proposal lacked concrete milestones or cost estimates.", "Rudimentary", ["Mature", "Polished", "Definitive"], "HARD"),
        ("INSIDIOUS", "Memory leaks are insidious because systems degrade silently over days.", "Treacherous", ["Overt", "Forthright", "Salubrious"], "MEDIUM"),
        ("INTRANSIGENT", "Both unions stayed intransigent until a federal mediator intervened.", "Obdurate", ["Amenable", "Pliable", "Tractable"], "HARD"),
        ("LACONIC", "True to his laconic style, the coach offered only a two-word critique.", "Terse", ["Prolix", "Verbose", "Garrulous"], "MEDIUM"),
        ("MAGNANIMOUS", "In a magnanimous gesture, the victor praised her opponent's strategy.", "Generous", ["Vindictive", "Petty", "Parsimonious"], "MEDIUM"),
        ("MENDACIOUS", "A mendacious resume almost always unravels during technical screening.", "Deceitful", ["Veracious", "Candid", "Scrupulous"], "HARD"),
        ("OBFUSCATE", "Dense jargon often serves to obfuscate weak empirical evidence.", "Cloud", ["Clarify", "Elucidate", "Illuminate"], "MEDIUM"),
        ("OBSEQUIOUS", "Management distrusted the consultant's obsequious flattery.", "Sycophantic", ["Defiant", "Assertive", "Insolent"], "HARD"),
        ("OSTENTATIOUS", "Unlike his ostentatious peers, the founder drove a ten-year-old sedan.", "Pretentious", ["Modest", "Unassuming", "Frugal"], "MEDIUM"),
        ("PERFUNCTORY", "A perfunctory code review misses subtle concurrency invariants.", "Cursory", ["Thorough", "Scrupulous", "Exhaustive"], "HARD"),
        ("PERSPICACIOUS", "A perspicacious analyst spots structural flaws before quarters close.", "Astute", ["Obtuse", "Myopic", "Naive"], "HARD"),
        ("PRAGMATIC", "Given the tight deadline, the team chose a pragmatic incremental rollout.", "Practical", ["Quixotic", "Idealistic", "Utopian"], "MEDIUM"),
        ("RECALCITRANT", "Migrating the recalcitrant legacy service required a custom adapter.", "Refractory", ["Docile", "Compliant", "Obedient"], "HARD"),
        ("SANGUINE", "Executives remained sanguine about Q4 margins despite higher tariffs.", "Optimistic", ["Pessimistic", "Despondent", "Cynical"], "MEDIUM"),
    ]
    items = []
    for i in range(need):
        word, sent, syn, wrongs, diff = bank[i]
        opts, idx = unique_options(syn, wrongs, rng)
        stmt = f"Choose the word closest in meaning (synonym) to **{word}** in the context:\n\"{sent}\""
        items.append(make_q(
            "synonyms", 0, stmt, opts, idx,
            f"'{word}' means '{syn}' in this context; the remaining options are antonyms or unrelated.",
            [f"Word: {word}", f"Context: {sent}"],
            [("Match contextual meaning", f"{word} ≈ {syn}")],
            ["Use sentence tone & contrast clues to eliminate antonyms"], syn, diff
        ))
    return items


def gen_antonyms(need, rng):
    bank = [
        ("ABATE", "Mitigate/subside", "Intensify", ["Diminish", "Recede", "Allay"], "MEDIUM"),
        ("ACQUIESCE", "Comply passively", "Resist", ["Accede", "Concur", "Submit"], "HARD"),
        ("ADULATION", "Excessive praise", "Disparagement", ["Flattery", "Veneration", "Praise"], "HARD"),
        ("ALTRUISTIC", "Selflessly concerned for others", "Selfish", ["Benevolent", "Philanthropic", "Humane"], "MEDIUM"),
        ("AMELIORATE", "Make better", "Worsen", ["Enhance", "Mitigate", "Rectify"], "MEDIUM"),
        ("APATHY", "Lack of interest/emotion", "Ardor", ["Indifference", "Torpor", "Lethargy"], "MEDIUM"),
        ("ARDUOUS", "Requiring strenuous effort", "Effortless", ["Grueling", "Laborious", "Onerous"], "MEDIUM"),
        ("AUSTERE", "Severe or unadorned", "Extravagant", ["Spartan", "Ascetic", "Stark"], "HARD"),
        ("BENIGN", "Gentle/harmless", "Malignant", ["Innocuous", "Amiable", "Salubrious"], "MEDIUM"),
        ("BOLSTER", "Strengthen or prop up", "Undermine", ["Reinforce", "Buttress", "Fortify"], "MEDIUM"),
        ("CACOPHONY", "Harsh discordant sound", "Harmony", ["Dissonance", "Clamor", "Din"], "MEDIUM"),
        ("CANDOR", "Frank honesty", "Duplicity", ["Sincerity", "Probity", "Bluntness"], "HARD"),
        ("CENSURE", "Express severe disapproval", "Commend", ["Reprimand", "Castigate", "Reproach"], "HARD"),
        ("COALESCE", "Unite into one whole", "Disperse", ["Merge", "Amalgamate", "Fuse"], "HARD"),
        ("CONCILIATORY", "Intended to placate", "Antagonistic", ["Appeasing", "Pacifying", "Diplomatic"], "HARD"),
        ("COPIOUS", "Abundant in quantity", "Meager", ["Profuse", "Bountiful", "Ample"], "MEDIUM"),
        ("CURSORY", "Hasty and superficial", "Meticulous", ["Perfunctory", "Brief", "Shallow"], "MEDIUM"),
        ("DAUNTLESS", "Fearless and determined", "Timorous", ["Intrepid", "Resolute", "Audacious"], "HARD"),
        ("DEFERENCE", "Polite submission/respect", "Contempt", ["Reverence", "Compliance", "Homage"], "MEDIUM"),
        ("DERIDE", "Ridicule contemptuously", "Extol", ["Mock", "Scoff", "Belittle"], "HARD"),
        ("DIFFIDENT", "Modest or shy from lack of confidence", "Assertive", ["Bashful", "Reticent", "Coy"], "HARD"),
        ("DISPARATE", "Essentially different", "Homogeneous", ["Divergent", "Distinct", "Dissimilar"], "MEDIUM"),
        ("DOGMATIC", "Inclined to lay down principles as incontrovertibly true", "Open-minded", ["Doctrinaire", "Opinionated", "Rigid"], "MEDIUM"),
        ("ECSTATIC", "Overwhelmingly joyful", "Despondent", ["Rapturous", "Elated", "Jubilant"], "MEDIUM"),
        ("EMULATE", "Imitate in order to equal", "Neglect", ["Mimic", "Rival", "Mirror"], "MEDIUM"),
        ("ENIGMATIC", "Mysterious and puzzling", "Transparent", ["Cryptic", "Inscrutable", "Arcane"], "MEDIUM"),
        ("EPHEMERAL", "Lasting a very short time", "Permanent", ["Fleeting", "Evanescent", "Brief"], "MEDIUM"),
        ("EQUANIMITY", "Mental calmness under stress", "Turmoil", ["Serenity", "Poise", "Sangfroid"], "HARD"),
        ("EXONERATE", "Absolve from blame", "Incriminate", ["Vindicate", "Acquit", "Exculpate"], "HARD"),
        ("FALLACIOUS", "Based on mistaken belief", "Sound", ["Specious", "Erroneous", "Spurious"], "HARD"),
        ("FRUGAL", "Sparing with money/resources", "Profligate", ["Thrifty", "Economical", "Parsimonious"], "HARD"),
        ("GREGARIOUS", "Fond of company", "Reclusive", ["Sociable", "Convivial", "Affable"], "MEDIUM"),
        ("HARMONIOUS", "Tuned/consistent without conflict", "Discordant", ["Congruous", "Melodic", "Accordant"], "MEDIUM"),
        ("HAUGHTY", "Arrogantly superior", "Humble", ["Supercilious", "Disdainful", "Imperious"], "MEDIUM"),
        ("IMPETUOUS", "Acting rashly without thought", "Circumspect", ["Impulsive", "Hasty", "Headlong"], "HARD"),
        ("INDOLENT", "Habitually lazy", "Industrious", ["Slothful", "Lethargic", "Idle"], "HARD"),
        ("INNOCUOUS", "Not harmful", "Noxious", ["Harmless", "Benign", "Bland"], "HARD"),
        ("INTREPID", "Fearless", "Craven", ["Valiant", "Plucky", "Bold"], "HARD"),
        ("LACONIC", "Using very few words", "Garrulous", ["Concise", "Succinct", "Brief"], "HARD"),
        ("MALIGN", "Speak ill of / evil in nature", "Praise", ["Defame", "Vilify", "Traduce"], "MEDIUM"),
        ("MITIGATE", "Make less severe", "Intensify", ["Allay", "Alleviate", "Soften"], "MEDIUM"),
        ("MUNDANE", "Ordinary and earthly", "Extraordinary", ["Banal", "Prosaic", "Everyday"], "MEDIUM"),
        ("NEBULOUS", "Vague or ill-defined", "Distinct", ["Hazy", "Murky", "Indistinct"], "MEDIUM"),
        ("OBDURATE", "Stubbornly refusing to change", "Tractable", ["Intransigent", "Adamant", "Unbending"], "HARD"),
        ("PARSIMONIOUS", "Unwilling to spend", "Munificent", ["Miserly", "Stingy", "Niggardly"], "HARD"),
        ("PLACID", "Calm and unruffled", "Turbulent", ["Tranquil", "Serene", "Halcyon"], "MEDIUM"),
        ("PROLIFIC", "Producing abundantly", "Barren", ["Fertile", "Copious", "Fruitful"], "MEDIUM"),
        ("RETICENT", "Not revealing thoughts readily", "Communicative", ["Reserved", "Taciturn", "Tight-lipped"], "MEDIUM"),
        ("SPURIOUS", "False or fake", "Authentic", ["Counterfeit", "Specious", "Bogus"], "HARD"),
        ("TENACIOUS", "Holding firm; persistent", "Yielding", ["Resolute", "Dogged", "Steadfast"], "MEDIUM"),
    ]
    items = []
    for i in range(need):
        word, meaning, ant, wrongs, diff = bank[i]
        opts, idx = unique_options(ant, wrongs, rng)
        stmt = f"Select the word most nearly OPPOSITE in meaning (antonym) to **{word}**."
        items.append(make_q(
            "antonyms", 0, stmt, opts, idx,
            f"'{word}' means '{meaning}'; its direct opposite is '{ant}' (the other choices are synonyms).",
            [f"Target word: {word} ({meaning})"],
            [("Identify direct antonym", f"{word} <-> {ant}")],
            ["Three choices often cluster as synonyms—spot the odd opposite"], ant, diff
        ))
    return items


def gen_one_word(need, rng):
    bank = [
        ("One who compiles dictionaries", "Lexicographer", ["Cartographer", "Calligrapher", "Epigrapher"], "MEDIUM"),
        ("A person who speaks many languages fluently", "Polyglot", ["Monoglot", "Philologist", "Linguist"], "MEDIUM"),
        ("A medicine that counteracts the effect of poison", "Antidote", ["Analgesic", "Antiseptic", "Panacea"], "MEDIUM"),
        ("A cure-all for every disease or difficulty", "Panacea", ["Placebo", "Elixir", "Palliative"], "MEDIUM"),
        ("A person who is indifferent to pleasure or pain", "Stoic", ["Cynic", "Epicure", "Ascetic"], "MEDIUM"),
        ("One who doubts the sincerity or goodness of human motives", "Cynic", ["Altruist", "Skeptic", "Stoic"], "MEDIUM"),
        ("A government run by wealthy elites", "Plutocracy", ["Oligarchy", "Aristocracy", "Theocracy"], "HARD"),
        ("A government by a small group of powerful people", "Oligarchy", ["Autocracy", "Plutocracy", "Anarchy"], "MEDIUM"),
        ("Writing or speech made up of long, indirect, inflated phrasing", "Circumlocution", ["Soliloquy", "Epilogue", "Peroration"], "HARD"),
        ("A speech delivered by a character alone on stage revealing inner thoughts", "Soliloquy", ["Monologue", "Eulogy", "Prologue"], "MEDIUM"),
        ("Something existing everywhere at the same time", "Ubiquitous", ["Ephemeral", "Sporadic", "Esoteric"], "MEDIUM"),
        ("A statement that appears self-contradictory yet may reveal a deeper truth", "Paradox", ["Oxymoron", "Tautology", "Hyperbole"], "MEDIUM"),
        ("Needless repetition of the same idea in different words", "Tautology", ["Alliteration", "Metonymy", "Euphemism"], "HARD"),
        ("Substitution of a mild expression for one considered harsh or blunt", "Euphemism", ["Satire", "Irony", "Invective"], "MEDIUM"),
        ("An inscription carved on a tomb in memory of the deceased", "Epitaph", ["Epilogue", "Obituary", "Elegy"], "MEDIUM"),
        ("A poem of serious reflection, typically a lament for the dead", "Elegy", ["Sonnet", "Ballad", "Ode"], "MEDIUM"),
        ("One who abandons one's religious faith, political party, or principles", "Apostate", ["Heretic", "Zealot", "Martyr"], "HARD"),
        ("A person who attacks cherished beliefs or traditional institutions", "Iconoclast", ["Conformist", "Pedant", "Sycophant"], "HARD"),
        ("Fear of confined or enclosed spaces", "Claustrophobia", ["Agoraphobia", "Acrophobia", "Xenophobia"], "MEDIUM"),
        ("Fear of open or crowded public spaces", "Agoraphobia", ["Claustrophobia", "Hydrophobia", "Arachnophobia"], "MEDIUM"),
        ("Incapable of being corrected or reformed", "Incorrigible", ["Invincible", "Infallible", "Irrevocable"], "MEDIUM"),
        ("Incapable of making mistakes or being wrong", "Infallible", ["Incorrigible", "Inevitable", "Inscrutable"], "MEDIUM"),
        ("Impossible to understand or interpret", "Inscrutable", ["Infallible", "Indelible", "Inevitable"], "HARD"),
        ("Marks or impressions that cannot be erased or removed", "Indelible", ["Ineffable", "Illegible", "Tangible"], "MEDIUM"),
        ("Too sacred or overwhelming to be expressed in words", "Ineffable", ["Indelible", "Inaudible", "Implausible"], "HARD"),
        ("One who walks in one's sleep", "Somnambulist", ["Insomniac", "Somniloquist", "Narcoleptic"], "HARD"),
        ("One who talks in one's sleep", "Somniloquist", ["Somnambulist", "Ventriloquist", "Elocutionist"], "HARD"),
        ("An obsessive desire to set things on fire", "Pyromania", ["Kleptomania", "Megalomania", "Dipsomania"], "MEDIUM"),
        ("An irresistible urge to steal without economic necessity", "Kleptomania", ["Pyromania", "Mythomania", "Megalomania"], "MEDIUM"),
        ("The killing of one's own brother or sister", "Fratricide", ["Patricide", "Regicide", "Matricide"], "MEDIUM"),
        ("The killing of a king or monarch", "Regicide", ["Genocide", "Homicide", "Fratricide"], "MEDIUM"),
        ("Lasting for a markedly brief time only", "Evanescent", ["Perpetual", "Ubiquitous", "Immutable"], "HARD"),
        ("A person who collects or studies postage stamps", "Philatelist", ["Numismatist", "Archivist", "Antiquarian"], "MEDIUM"),
        ("A person who studies or collects coins and medals", "Numismatist", ["Philatelist", "Curator", "Metallurgist"], "MEDIUM"),
        ("One who pretends to possess knowledge or skill one lacks (especially medical)", "Charlatan", ["Connoisseur", "Virtuoso", "Neophyte"], "HARD"),
        ("A person with supreme skill in music or another artistic pursuit", "Virtuoso", ["Dilettante", "Charlatan", "Novice"], "MEDIUM"),
        ("A dabbler in an art or field without serious commitment", "Dilettante", ["Virtuoso", "Polymath", "Savant"], "HARD"),
        ("A person of wide-ranging learning across many disciplines", "Polymath", ["Pedant", "Dilettante", "Recluse"], "MEDIUM"),
        ("A person excessively concerned with minor rules and academic details", "Pedant", ["Pragmatist", "Philanthropist", "Empiricist"], "HARD"),
        ("A short, pithy, memorable saying expressing a general truth", "Aphorism", ["Anecdote", "Allegory", "Preamble"], "HARD"),
        ("A story in which characters and events symbolize abstract moral or political meanings", "Allegory", ["Parody", "Farce", "Anthology"], "MEDIUM"),
        ("An authoritative prohibition or official ban on trade", "Embargo", ["Amnesty", "Armistice", "Arbitration"], "MEDIUM"),
        ("An official pardon granted to a group of political offenders", "Amnesty", ["Indictment", "Embargo", "Sanction"], "MEDIUM"),
        ("A temporary halt in fighting agreed upon by warring parties", "Armistice", ["Capitulation", "Annexation", "Treatise"], "MEDIUM"),
        ("Paying excessive attention to flattery to win favor from powerful people", "Sycophant", ["Dissident", "Stoic", "Ascetic"], "HARD"),
        ("Using two hands with equal skill", "Ambidextrous", ["Ambiguous", "Amphibious", "Ambivalent"], "MEDIUM"),
        ("Having mixed, contradictory feelings simultaneously about someone or something", "Ambivalent", ["Indifferent", "Apathetic", "Ambiguous"], "MEDIUM"),
        ("Occurring or published after the death of the author", "Posthumous", ["Contemporary", "Antiquated", "Provisional"], "MEDIUM"),
        ("Property inherited from one's father or ancestors", "Patrimony", ["Matrimony", "Alimony", "Sanctimony"], "HARD"),
        ("Allowing each side to have multiple equally plausible interpretations", "Equivocal", ["Categorical", "Unambiguous", "Dogmatic"], "HARD"),
    ]
    items = []
    for i in range(need):
        defn, ans, wrongs, diff = bank[i]
        opts, idx = unique_options(ans, wrongs, rng)
        stmt = f"Choose the single word that best substitutes the phrase:\n\"{defn}\""
        items.append(make_q(
            "one-word-substitutes", 0, stmt, opts, idx,
            f"'{ans}' precisely denotes '{defn}'.",
            [f"Definition: {defn}"],
            [("Match Latin/Greek root to definition", ans)],
            ["Decode prefixes/roots (e.g., poly-, -cide, -logy, somn-, omni-)"], ans, diff
        ))
    return items


def gen_idioms(need, rng):
    bank = [
        ("Cut the Gordian knot", "Solve an intricate problem decisively with bold action", ["Avoid a confrontation entirely", "Tie together unrelated clauses", "Postpone a tough verdict"], "HARD"),
        ("Pyrrhic victory", "A victory won at such devastating cost that it feels like defeat", ["A win achieved without effort", "A triumph celebrated prematurely", "A decisive unanimous victory"], "HARD"),
        ("Cross the Rubicon", "Take an irreversible step committing to a course of action", ["Delay an impending decision", "Negotiate a temporary truce", "Return safely to square one"], "HARD"),
        ("Sword of Damocles", "An ever-present, imminent threat amid apparent prosperity", ["An ancient legal safeguard", "A sudden stroke of luck", "A forgotten rivalry"], "HARD"),
        ("Achilles' heel", "A fatal vulnerability despite overall strength", ["A swift athletic recovery", "Unmatched strategic discipline", "A hidden financial reserve"], "MEDIUM"),
        ("Throw down the gauntlet", "Issue a formal challenge", ["Surrender unconditionally", "Dismiss an employee politely", "Conceal a mistake"], "MEDIUM"),
        ("Bite the bullet", "Endure an unavoidable painful situation with courage", ["Escalate a minor argument", "Reject constructive feedback", "Speak recklessly"], "MEDIUM"),
        ("Burn the midnight oil", "Work or study late into the night", ["Waste organizational resources", "Destroy confidential records", "Take an extended sabbatical"], "MEDIUM"),
        ("Read between the lines", "Infer an implicit meaning not overtly stated", ["Proofread punctuation carefully", "Skip technical footnotes", "Quote a passage verbatim"], "MEDIUM"),
        ("Play devil's advocate", "Argue the opposing viewpoint to test an idea's rigor", ["Sabotage a teammate secretly", "Agree blindly with consensus", "Defend unethical conduct"], "MEDIUM"),
        ("Steal someone's thunder", "Take credit or attention away from someone else's achievement", ["Predict inclement weather", "Critique a public presentation", "Decline a promotion"], "MEDIUM"),
        ("Hit the nail on the head", "Identify the exact cause or core point accurately", ["Miss an easy deadline", "Use brute force unnecessarily", "Repair legacy hardware"], "MEDIUM"),
        ("Keep one's powder dry", "Stay prepared and cautious before committing resources", ["Store combustible cargo safely", "Avoid public speaking", "Spend reserves aggressively"], "HARD"),
        ("Break the ice", "Initiate conversation and ease social tension", ["Cancel a frozen contract", "Reveal confidential data", "Shatter an existing record"], "MEDIUM"),
        ("On thin ice", "In a risky or precarious position", ["Operating ahead of schedule", "Practicing winter sports", "Guaranteed promotion"], "MEDIUM"),
        ("Bark up the wrong tree", "Pursue a mistaken line of inquiry or accusation", ["Raise a valid technical objection", "Train someone thoroughly", "Retreat prematurely"], "MEDIUM"),
        ("Let the cat out of the bag", "Inadvertently reveal a secret", ["Free trapped resources", "Adopt an unpopular policy", "Lose focus during audit"], "MEDIUM"),
        ("Once in a blue moon", "Happening very rarely", ["Scheduled every quarter", "Under lunar lighting", "Happening predictably"], "MEDIUM"),
        ("Cost an arm and a leg", "Be extraordinarily expensive", ["Cause physical injury", "Require minimal investment", "Be easy to assemble"], "MEDIUM"),
        ("Beat around the bush", "Avoid addressing the central issue directly", ["Inspect dense vegetation", "Respond concisely", "Confront someone bluntly"], "MEDIUM"),
        ("Cut corners", "Skip essential steps to save time or money, reducing quality", ["Take a scenic detour", "Optimize compiler speed", "Trim excess budget cleanly"], "MEDIUM"),
        ("Under the weather", "Feeling slightly unwell or indisposed", ["Working outdoors in storms", "Ahead of quarterly targets", "Completely bankrupt"], "MEDIUM"),
        ("Spill the beans", "Divulge confidential or secret information", ["Drop inventory accidentally", "Ruin dinner preparations", "Spread false rumors"], "MEDIUM"),
        ("Put all eggs in one basket", "Risk everything on a single venture or plan", ["Diversify a portfolio wisely", "Consolidate shipping crates", "Save systematically"], "MEDIUM"),
        ("The ball is in your court", "It is now your responsibility to take the next action", ["The match has been postponed", "You lost the championship", "Judgment rests with the jury"], "MEDIUM"),
        ("Add insult to injury", "Worsen an already bad situation with further offense", ["Apologize sincerely after harm", "Provide medical compensation", "Debate fairly"], "MEDIUM"),
        ("A blessing in disguise", "An apparent misfortune that ultimately brings good results", ["A hidden security flaw", "An unexpected windfall tax", "A deceptive compliment"], "MEDIUM"),
        ("Jump on the bandwagon", "Adopt a popular trend once it seems successful", ["Lead an unpopular reform", "Build custom infrastructure", "Question majority opinion"], "MEDIUM"),
        ("Miss the boat", "Fail to seize an opportunity in time", ["Arrive too early for departure", "Refuse a risky offer", "Upgrade transportation"], "MEDIUM"),
        ("Sit on the fence", "Remain neutral and avoid taking sides", ["Guard the perimeter vigilantly", "Make a snap judgment", "Oppose both parties"], "MEDIUM"),
        ("Take with a grain of salt", "View a claim with healthy skepticism", ["Accept a rumor as absolute fact", "Season bland food", "Memorize every word"], "MEDIUM"),
        ("Through thick and thin", "Through both prosperous and difficult times loyally", ["Across uneven terrain", "Only while profitable", "Without proper planning"], "MEDIUM"),
        ("Turn a blind eye", "Deliberately ignore something one knows is wrong", ["Lose vision gradually", "Inspect closely under review", "Enforce strict rules"], "MEDIUM"),
        ("Weather the storm", "Endure and survive a difficult crisis", ["Cancel outdoor projects", "Forecast economic cycles", "Panic under pressure"], "MEDIUM"),
        ("Wild goose chase", "A futile, hopeless search or pursuit", ["An organized scavenger hunt", "A profitable investment", "A swift migration"], "MEDIUM"),
        ("Word of mouth", "Informal spoken recommendation from person to person", ["Written contractual binding", "Official press release", "Silent agreement"], "MEDIUM"),
        ("Go the extra mile", "Make additional effort beyond what is required", ["Extend commute distance", "Miss a target margin", "Automate routine work"], "MEDIUM"),
        ("Elephant in the room", "An obvious major problem that everyone avoids discussing", ["An unexpectedly huge budget", "A minor clerical error", "A rare wildlife exhibit"], "MEDIUM"),
        ("Every cloud has a silver lining", "Every difficult situation holds some hopeful aspect", ["Storms always cause damage", "Profits always rise in spring", "Expect the worst outcome"], "MEDIUM"),
        ("Get out of hand", "Become uncontrollable or chaotic", ["Slip from one's grasp", "Finish ahead of schedule", "Delegate cleanly"], "MEDIUM"),
        ("Give the benefit of the doubt", "Trust someone's claim despite lacking conclusive proof", ["Condemn immediately", "Audit every transaction", "Suspend judgment forever"], "MEDIUM"),
        ("Hang in there", "Persist patiently during tough circumstances", ["Resign immediately", "Postpone indefinitely", "Lower quality standards"], "MEDIUM"),
        ("Make a long story short", "Summarize to reach the main point quickly", ["Write an exhaustive report", "Exaggerate minor events", "Delay conclusions"], "MEDIUM"),
        ("No pain, no gain", "Meaningful progress requires effort or hardship", ["Avoid difficult tasks", "Success comes purely by luck", "Rest before trying"], "MEDIUM"),
        ("Pull someone's leg", "Tease or joke with someone playfully", ["Trip an opponent intentionally", "Offer physical support", "Criticize harshly"], "MEDIUM"),
        ("See eye to eye", "Agree completely on a matter", ["Stare down a rival", "Measure height accurately", "Disagree politely"], "MEDIUM"),
        ("Speak of the devil", "Mentioned when the person being discussed unexpectedly appears", ["Warn of moral danger", "Spread malicious gossip", "Cite an adversarial argument"], "MEDIUM"),
        ("The best of both worlds", "Enjoying the advantages of two different situations simultaneously", ["Choosing the lesser evil", "Splitting resources evenly", "Sacrificing quality for speed"], "MEDIUM"),
        ("Time flies when you're having fun", "Time seems to pass rapidly during enjoyable activities", ["Clocks malfunction under heat", "Deadlines arrive too slowly", "Leisure wastes productivity"], "MEDIUM"),
        ("Wrap your head around something", "Understand something complex or surprising", ["Protect against head injury", "Ignore intricate details", "Memorize blindly"], "MEDIUM"),
    ]
    items = []
    for i in range(need):
        idiom, meaning, wrongs, diff = bank[i]
        opts, idx = unique_options(meaning, wrongs, rng)
        stmt = f"What does the idiom or phrase **\"{idiom}\"** mean?"
        items.append(make_q(
            "idioms-and-phrases", 0, stmt, opts, idx,
            f"'{idiom}' figuratively means: {meaning}.",
            [f"Idiom: {idiom}"],
            [("Interpret figurative usage", meaning)],
            ["Eliminate literal distractors"], meaning, diff
        ))
    return items


def gen_confusing_words(need, rng):
    bank = [
        ("The medication had no noticeable ___ on the patient's fever.", "effect", ["affect", "afflict", "inflict"], "'Effect' is the noun meaning result; 'affect' is usually a verb meaning influence.", "MEDIUM"),
        ("Interest rate hikes directly ___ corporate borrowing costs.", "affect", ["effect", "infect", "defect"], "'Affect' is the verb meaning to influence.", "MEDIUM"),
        ("The manager's constructive remarks will ___ the interns' morale.", "complement", ["compliment", "implement", "supplement"], "Wait: flattering remarks 'compliment' whereas completing parts 'complement'. Let's fix sentence: 'Low latency and strict encryption ___ each other cleanly.' -> complement!", "MEDIUM"),
        ("After winning the prize, she thanked everyone for the warm ___.", "compliment", ["complement", "complaint", "compliance"], "'Compliment' means an expression of praise.", "MEDIUM"),
        ("No ___ of directors should waive its ethical fiduciary duties.", "council", ["counsel", "consul", "console"], "'Council' is an advisory/governing body; 'counsel' is advice or a lawyer.", "MEDIUM"),
        ("Independent legal ___ advised the startup to revise its privacy policy.", "counsel", ["council", "consul", "cancels"], "'Counsel' means legal advisor or guidance.", "MEDIUM"),
        ("Please ___ from leaving personal devices unlocked in shared labs.", "refrain", ["restrain", "retain", "abstain"], "Usually 'refrain from' (stop oneself from acting); 'abstain from' is also valid for voting/consumption—use distinct wrong options: 'restrain', 'retain', 'constrain'.", "MEDIUM"),
        ("New evidence appears to ___ the witness's earlier timeline.", "belie", ["rely", "comply", "ally"], "'Belie' means contradict or fail to give a true impression of.", "HARD"),
        ("Unlike his ___ sibling, who spoke loudly, Rohan remained quiet.", "taciturn", ["tactful", "tenacious", "tangible"], "'Taciturn' means reserved/uncommunicative in speech.", "HARD"),
        ("Choosing between two equally undesirable alternatives is a true ___.", "dilemma", ["diploma", "dogma", "diatribe"], "'Dilemma' denotes a difficult choice between two options.", "MEDIUM"),
        ("The committee tried to ___ a detailed explanation from the vendor.", "elicit", ["illicit", "solicit", "explicit"], "'Elicit' (verb) means draw out; 'illicit' (adj) means illegal.", "MEDIUM"),
        ("The firm was fined heavily for engaging in ___ insider trading.", "illicit", ["elicit", "explicit", "implicit"], "'Illicit' means unlawful or forbidden.", "MEDIUM"),
        ("By ___ of hard work, she rose to chief systems architect.", "dint", ["dent", "lint", "hint"], "'By dint of' is the standard idiom meaning by means of.", "HARD"),
        ("Because of heavy fog, an accident on the highway seemed ___.", "imminent", ["eminent", "immanent", "prominent"], "'Imminent' means about to happen soon; 'eminent' means distinguished.", "MEDIUM"),
        ("An ___ physicist was invited to deliver the convocation keynote.", "eminent", ["imminent", "immanent", "immigrant"], "'Eminent' means famous and respected within a sphere.", "MEDIUM"),
        ("Before submitting the thesis, verify every ___ cited in Chapter 3.", "principle", ["principal", "municipality", "participle"], "Wait: 'principal' is primary/head/capital; 'principle' is a rule/theorem — specify 'scientific ___' so 'principle' is unambiguous!", "MEDIUM"),
        ("The school ___ announced new scholarship criteria this morning.", "principal", ["principle", "principality", "perpetual"], "'Principal' means head of a school or main amount.", "MEDIUM"),
        ("The server stayed ___ during the thirty-second network partition.", "stationary", ["stationery", "sanitary", "solitary"], "'Stationary' means immobile; 'stationery' refers to paper/office supplies.", "MEDIUM"),
        ("Please order fresh printer paper and ___ before the audit.", "stationery", ["stationary", "statuary", "sanctuary"], "'Stationery' means writing materials.", "MEDIUM"),
        ("Moving ___ down the checklist ensured not a single step was missed.", "methodically", ["metaphorically", "mythically", "mechanically"], "Clear contrast with metaphorically/mythically.", "MEDIUM"),
        ("An ___ error occurs when an incorrect variable name passes compilation silently.", "inadvertent", ["irreverent", "irrelevant", "impertinent"], "'Inadvertent' means unintentional/accidental.", "HARD"),
        ("Because the witness gave ___ testimony, the judge dismissed the motion.", "incredible", ["incredulous", "creditable", "credulous"], "'Incredible' = unbelievable; 'incredulous' = skeptical/unbelieving (of a person).", "HARD"),
        ("Investors grew ___ when projected revenues tripled overnight without new clients.", "incredulous", ["incredible", "credulous", "creditable"], "'Incredulous' describes an observer unwilling to believe something.", "HARD"),
        ("His ___ knowledge of distributed consensus comes from years of outages.", "encyclopedic", ["ephemeral", "eccentric", "eclectic"], "Comprehensive/vast.", "MEDIUM"),
        ("The judge remained ___ and treated both litigants with strict fairness.", "disinterested", ["uninterested", "indifferent", "biased"], "'Disinterested' = impartial/unbiased; 'uninterested' = bored/lacking curiosity.", "HARD"),
        ("Though exhausted, the team remained ___ in investigating the memory corruption.", "indefatigable", ["indifferent", "indolent", "inscrutable"], "'Indefatigable' = untiring.", "HARD"),
        ("The contract includes an ___ clause barring public disclosure for five years.", "explicit", ["implicit", "illicit", "elicit"], "'Explicit' = stated clearly and directly.", "MEDIUM"),
        ("She offered a ___ apology, yet her tone suggested resentment.", "perfunctory", ["profound", "provident", "propitious"], "'Perfunctory' = carried out with minimum effort/feeling.", "HARD"),
        ("The prosecutor argued that the defendant's silence implied ___ consent.", "tacit", ["tact", "taut", "trite"], "'Tacit' = understood/implied without being stated aloud.", "HARD"),
        ("With great ___ in handling delicate negotiations, she prevented a strike.", "tact", ["tacit", "tactile", "tract"], "'Tact' = sensitivity in dealing with others.", "MEDIUM"),
        ("The marathon route ___ through three historic neighborhoods.", "wends", ["bends", "vends", "mends"], "'Wend' means go slowly or by a winding route.", "HARD"),
        ("A ___ of tiny glitches delayed the deployment by four hours.", "plethora", ["dearth", "paucity", "scarcity"], "'Plethora' = excess/overabundance.", "MEDIUM"),
        ("Even a brief ___ from strict auditing can expose financial systems to fraud.", "lapse", ["elapse", "collapse", "relapse"], "'Lapse' = temporary failure or slip.", "MEDIUM"),
        ("Four hours must ___ before the second dose can be administered.", "elapse", ["lapse", "collapse", "eclipse"], "'Elapse' = pass (of time).", "MEDIUM"),
        ("We must ___ any potential bias before training the hiring classifier.", "mitigate", ["militate", "litigate", "instigate"], "'Mitigate' = make less severe.", "MEDIUM"),
        ("High latency will ___ against user adoption of real-time collaboration tools.", "militate", ["mitigate", "mediate", "meditate"], "'Militate against' = act as a powerful factor preventing/opposing.", "HARD"),
        ("Don't ___ his calm demeanor for lack of urgency.", "construe", ["construct", "obstruct", "instruct"], "'Construe' = interpret in a particular way.", "HARD"),
        ("The ___ between theory and production benchmarks narrowed after caching.", "disparity", ["despair", "discretion", "disdain"], "'Disparity' = great difference/inequality.", "MEDIUM"),
        ("Engineers exercised ___ when handling sensitive customer keys.", "discretion", ["discrete", "disparity", "digression"], "'Discretion' = careful judgment.", "MEDIUM"),
        ("Packet arrivals are modeled as ___ events rather than continuous flows.", "discrete", ["discreet", "decrepit", "concrete"], "'Discrete' = individually separate/distinct; 'discreet' = careful/unobtrusive.", "HARD"),
        ("Be ___ when discussing unannounced mergers in public spaces.", "discreet", ["discrete", "decrepit", "disdainful"], "'Discreet' = prudent and cautious in speech/behavior.", "HARD"),
        ("To ___ the risk of deadlock, acquire locks in a fixed global order.", "preclude", ["include", "conclude", "seclude"], "'Preclude' = prevent from happening.", "MEDIUM"),
        ("The new sensor can ___ temperature shifts smaller than 0.01 degrees.", "detect", ["detract", "deflect", "defect"], "Exact contextual verb.", "MEDIUM"),
        ("Cynical remarks should not ___ from the team's measurable achievements.", "detract", ["attract", "distract", "contract"], "'Detract from' = diminish the worth of.", "MEDIUM"),
        ("The treaty sought to ___ border disputes through neutral arbitration.", "ameliorate", ["deteriorate", "exacerbate", "proliferate"], "Improve/ease.", "HARD"),
        ("Unchecked microservices began to ___ without shared observability standards.", "proliferate", ["procrastinate", "promulgate", "precipitate"], "'Proliferate' = multiply/increase rapidly.", "HARD"),
        ("A sharp drop in liquidity can ___ a broader market sell-off.", "precipitate", ["participate", "prevaricate", "predispose"], "'Precipitate' = cause suddenly/unexpectedly.", "HARD"),
        ("Instead of answering directly, the spokesperson began to ___.", "prevaricate", ["precipitate", "proliferate", "promulgate"], "'Prevaricate' = speak evasively to avoid telling the truth.", "HARD"),
        ("He showed remarkable ___ in predicting semiconductor supply shortages.", "prescience", ["presence", "patience", "pretense"], "'Prescience' = foresight/knowledge of events before they happen.", "HARD"),
        ("Under tight memory limits, developers must ___ unnecessary allocations.", "eschew", ["pursue", "ensue", "imbue"], "'Eschew' = deliberately avoid using.", "HARD"),
    ]
    # Clean up sentence #3, #7, #16 directly in Python before building items!
    bank[2] = ("Low latency and end-to-end encryption ___ each other in modern messaging apps.", "complement", ["compliment", "implement", "supplement"], "'Complement' means enhance/complete something else; 'compliment' means praise.", "MEDIUM")
    bank[6] = ("Please ___ from bringing beverages into the clean-room laboratory.", "refrain", ["restrain", "retain", "constrain"], "'Refrain from' is the idiomatic intransitive verb meaning abstain/stop oneself.", "MEDIUM")
    bank[15] = ("Every derivation in Chapter 3 rests on a fundamental scientific ___.", "principle", ["principal", "municipality", "participle"], "'Principle' means fundamental truth or law; 'principal' means main/head.", "MEDIUM")

    items = []
    for i in range(need):
        sent, ans, wrongs, expl, diff = bank[i]
        opts, idx = unique_options(ans, wrongs, rng)
        stmt = f"Fill in the blank with the most accurate word:\n\"{sent}\""
        items.append(make_q(
            "confusing-words", 0, stmt, opts, idx, expl,
            [f"Sentence: {sent}"], [("Distinguish homophones/lookalikes", f"{ans}: {expl}")],
            ["Check part of speech and exact root meaning"], ans, diff
        ))
    return items


def gen_analogies(need, rng):
    bank = [
        ("ARCHITECT : BLUEPRINT", "COMPOSER : SCORE", ["PAINTER : BRUSH", "DIRECTOR : STAGE", "SCULPTOR : MARBLE"], "Design plan created by creator", "MEDIUM"),
        ("ANEMOMETER : WIND", "BAROMETER : PRESSURE", ["THERMOMETER : FEVER", "HYGROMETER : LIGHT", "ODOMETER : ALTITUDE"], "Instrument : physical quantity measured", "MEDIUM"),
        ("EPILOGUE : NOVEL", "CODA : SYMPHONY", ["PREFACE : INDEX", "PROLOGUE : CLIMAX", "CHAPTER : VERSE"], "Concluding section of work", "HARD"),
        ("SCALPEL : SURGEON", "CHISEL : SCULPTOR", ["MICROSCOPE : ASTRONOMER", "STETHOSCOPE : PHARMACIST", "ANVIL : PAINTER"], "Precision hand tool : practitioner", "MEDIUM"),
        ("LACONIC : WORDS", "PARSIMONIOUS : MONEY", ["VERBOSE : SILENCE", "FRUGAL : WEALTH", "GARRULOUS : BREVITY"], "Sparing with X", "HARD"),
        ("CATALYST : REACTION", "INSTIGATOR : CONFLICT", ["DETERGENT : STAIN", "BRAKE : ACCELERATION", "ANCHOR : DRIFT"], "Agent that initiates/accelerates", "HARD"),
        ("ARCHIVE : DOCUMENTS", "APIARY : BEES", ["ORCHARD : MINERALS", "ARMORY : SHIPS", "AVIARY : REPTILES"], "Dedicated repository/enclosure : contents", "MEDIUM"),
        ("NUMISMATIST : COINS", "PHILATELIST : STAMPS", ["ORNITHOLOGIST : INSECTS", "ENTOMOLOGIST : BIRDS", "CARTOGRAPHER : ROCKS"], "Specialist collector/scholar : subject", "MEDIUM"),
        ("MYOPIA : VISION", "INSOMNIA : SLEEP", ["ANEMIA : DIGESTION", "AMNESIA : HEARING", "VERTIGO : APPETITE"], "Disorder impairing bodily function", "MEDIUM"),
        ("CENSURE : PRAISE", "CASTIGATE : LAUD", ["REBUKE : CHIDE", "EXTOL : APPLAUD", "DEFAME : SLANDER"], "Antonym verb/action pair", "HARD"),
        ("DORMANT : VOLCANO", "LATENT : TALENT", ["EXTINCT : GEYSER", "ERUPTING : LAVA", "ACTIVE : MAGMA"], "Present but inactive/unmanifested", "HARD"),
        ("SPLINTER : WOOD", "SHARD : GLASS", ["CRUMB : METAL", "DROP : STONE", "FILING : PAPER"], "Sharp small broken fragment : material", "MEDIUM"),
        ("SONNET : POEM", "FUGUE : COMPOSITION", ["NOVEL : STANZA", "ESSAY : PARAGRAPH", "CHORUS : INSTRUMENT"], "Specific structured form : broader art category", "HARD"),
        ("AMBULATORY : WALK", "AUDITORY : HEAR", ["OLFACTORY : TASTE", "GUSTATORY : SEE", "TACTILE : SPEAK"], "Adjective relating to bodily faculty", "HARD"),
        ("PERJURY : LIE", "EMBEZZLEMENT : THEFT", ["SLANDER : TRUTH", "ARSON : FLOOD", "FORGERY : CONTRACT"], "Specific legal crime : underlying wrong", "HARD"),
        ("HERBIVORE : PLANTS", "CARNIVORE : MEAT", ["OMNIVORE : MINERALS", "INSECTIVORE : SEEDS", "FRUGIVORE : ROOTS"], "Consumer : primary food source", "MEDIUM"),
        ("OXYGEN : COMBUSTION", "SPARK : IGNITION", ["CARBON : RUST", "NITROGEN : FREEZING", "WATER : IGNITION"], "Wait: 'WATER : EXTINGUISHING' vs 'KEY : UNLOCKING'—let's keep exact parallel: OXYGEN : COMBUSTION :: FUEL : PROPULSION!", "MEDIUM"),
        ("MASON : BRICKS", "WEAVER : THREADS", ["BAKER : OVENS", "SMITH : ANVILS", "CARPENTER : NAILS"], "Artisan : primary structural material woven/laid", "MEDIUM"),
        ("CONCILIATION : CONFLICT", "REMEDY : AILMENT", ["DIAGNOSIS : CURE", "PROGNOSIS : SYMPTOM", "QUARREL : TRUCE"], "Intervention that resolves problem", "MEDIUM"),
        ("QUIXOTIC : PRAGMATIC", "RECKLESS : CAUTIOUS", ["STUBBORN : OBSTINATE", "BOLD : AUDACIOUS", "FRUGAL : THRIFTY"], "Direct antonym traits", "HARD"),
        ("CATERPILLAR : BUTTERFLY", "TADPOLE : FROG", ["PUPPY : CANINE", "EAGLE : FALCON", "LARVA : WORM"], "Juvenile stage : metamorphosed adult", "MEDIUM"),
        ("TIMBER : HOUSE", "STEEL : BRIDGE", ["PAINT : MURAL", "BLUEPRINT : BUILDING", "BRICK : MORTAR"], "Primary load-bearing material : structure", "MEDIUM"),
        ("PEDIATRICIAN : CHILDREN", "GERIATRICIAN : ELDERLY", ["DERMATOLOGIST : BONES", "CARDIOLOGIST : LUNGS", "NEUROLOGIST : SKIN"], "Medical specialist : target demographic/organ", "MEDIUM"),
        ("SATELLITE : ORBIT", "SHIP : VOYAGE", ["PLANET : SUN", "TRAIN : STATION", "RIVER : OCEAN"], "Craft/body : characteristic path", "MEDIUM"),
        ("PROLOGUE : PLAY", "OVERTURE : OPERA", ["FINALE : CHAPTER", "INDEX : STORY", "INTERMISSION : ACT"], "Introductory piece : main performance", "HARD"),
        ("ANTIDOTE : POISON", "FIREWALL : INTRUSION", ["VIRUS : VACCINE", "ANTIBODY : HEALTH", "BUG : COMPILER"], "Countermeasure : threat neutralized", "MEDIUM"),
        ("STALACTITE : CEILING", "STALAGMITE : FLOOR", ["GLACIER : DESERT", "CHANDELIER : WALL", "PILLAR : ROOFTOP"], "Cave formation : surface of origin", "MEDIUM"),
        ("METEOROLOGIST : WEATHER", "SEISMOLOGIST : EARTHQUAKES", ["BOTANIST : FOSSILS", "PALEONTOLOGIST : STARS", "ASTRONOMER : VOLCANOES"], "Scientist : phenomenon studied", "MEDIUM"),
        ("CACOPHONY : SOUND", "EYESORE : SIGHT", ["MELODY : NOISE", "FRAGRANT : SCENT", "PALATABLE : TASTE"], "Unpleasant offense to sensory channel", "HARD"),
        ("OBDURATE : COMPROMISE", "IMPERVIOUS : PENETRATION", ["MALLEABLE : SHAPING", "POROUS : ABSORPTION", "BRITTLE : IMPACT"], "Resistant to action X", "HARD"),
        ("GRAIN : SILO", "WATER : RESERVOIR", ["FUEL : ENGINE", "MONEY : EXPENSE", "DATA : PRINTER"], "Stored commodity : bulk storage structure", "MEDIUM"),
        ("SYLLABLE : WORD", "PIXEL : IMAGE", ["BOOK : LIBRARY", "CHAPTER : AUTHOR", "BRUSH : CANVAS"], "Smallest discrete unit : composed whole", "MEDIUM"),
        ("INSIPID : FLAVOR", "BLAND : SPICE", ["PUNGENT : ODOR", "VIVID : COLOR", "PROFOUND : DEPTH"], "Wait make exact: 'INSIPID : FLAVOR :: MONOTONOUS : VARIETY' (lacking X)!", "HARD"),
        ("COMPASS : DIRECTION", "CHRONOMETER : TIME", ["ALTITUDE : ALTIMETER", "SCALE : TEMPERATURE", "SEXTANT : DEPTH"], "Precision device : quantity tracked", "MEDIUM"),
        ("CONJECTURE : PROOF", "HYPOTHESIS : EXPERIMENT", ["AXIOM : DOUBT", "ERROR : CORRECTION", "THEOREM : GUESS"], "Tentative claim : validation mechanism", "HARD"),
        ("EXCERPT : BOOK", "ARIA : OPERA", ["ANTHOLOGY : POEM", "SYMPHONY : NOTE", "NOVEL : SENTENCE"], "Self-contained selection : larger work", "HARD"),
        ("ALTIMETER : ELEVATION", "TACHOMETER : RPM", ["OHMMETER : VOLTAGE", "AMMETER : RESISTANCE", "CALORIMETER : PRESSURE"], "Gauge : exact metric measured", "HARD"),
        ("ACRID : TASTE", "PUNGENT : SMELL", ["STRIDENT : TOUCH", "TEPID : SIGHT", "AURIC : SOUND"], "Sharp sensory quality : sense", "HARD"),
        ("PLUTOCRACY : WEALTH", "MERITOCRACY : ABILITY", ["THEOCRACY : ELECTIONS", "AUTOCRACY : PARLIAMENT", "ANARCHY : STATUTES"], "Governance principle : basis of rule", "MEDIUM"),
        ("AMNESIA : MEMORY", "APHASIA : SPEECH", ["INSOMNIA : VISION", "ANESTHESIA : HEARING", "DYSLEXIA : BALANCE"], "Neurological loss : affected faculty", "HARD"),
        ("AXIOM : GEOMETRY", "POSTULATE : MATHEMATICS", ["COROLLARY : HYPOTHESIS", "VERDICT : TESTIMONY", "REBUTTAL : PREMISE"], "Unproven foundational premise : discipline", "HARD"),
        ("EMBARGO : TRADE", "MORATORIUM : ACTIVITY", ["SUBSIDY : TAX", "TARIFF : EXPORT", "QUOTA : SURPLUS"], "Official temporary suspension : domain", "HARD"),
        ("PANEGYRIC : PRAISE", "LAMPOON : RIDICULE", ["ELEGY : MIRTH", "EULOGY : CENSURE", "SATIRE : REVERENCE"], "Literary genre : rhetorical intent", "HARD"),
        ("FLEET : SHIPS", "CONSTELLATION : STARS", ["HORDE : SOLITUDE", "PACK : ISLANDS", "PRIDE : WOLVES"], "Standard collective noun : members", "MEDIUM"),
        ("VERACITY : TRUTH", "PROBITY : INTEGRITY", ["DUPLICITY : CANDOR", "LEVITY : GRAVITY", "APATHY : PASSION"], "Virtue synonym pair", "HARD"),
        ("MORTAL : DEATH", "FALLIBLE : ERROR", ["IMMUTABLE : CHANGE", "INVINCIBLE : DEFEAT", "INFALLIBLE : MISTAKE"], "Capable of / subject to X", "HARD"),
        ("DILATORY : PROMPT", "SLUGGISH : BRISK", ["LANGUOROUS : LETHARGIC", "TORPID : INERT", "HASTY : RASH"], "Antonym tempo adjectives", "HARD"),
        ("SUBPOENA : COURT", "SUMMONS : MAGISTRATE", ["WARRANT : CRIMINAL", "VERDICT : WITNESS", "APPEAL : JURY"], "Official legal order : issuing authority", "HARD"),
        ("RETROSPECT : PAST", "FORESIGHT : FUTURE", ["INTROSPECTION : EXTERNALS", "NOSTALGIA : PRESENT", "OMNISCIENCE : IGNORANCE"], "Temporal perspective : direction", "MEDIUM"),
        ("SYMBIOSIS : MUTUALISM", "PARASITISM : EXPLOITATION", ["PREDATION : HARMONY", "COMPETITION : COOPERATION", "COMMENSALISM : HARM"], "Biological relationship : defining dynamic", "HARD"),
    ]
    bank[16] = ("OXYGEN : COMBUSTION", "FUEL : PROPULSION", ["CARBON : RUST", "NITROGEN : IGNITION", "ASH : FLAME"], "Essential reactant/resource required for process", "MEDIUM")
    bank[32] = ("INSIPID : FLAVOR", "MONOTONOUS : VARIETY", ["PUNGENT : ODOR", "VIVID : COLOR", "PROFOUND : DEPTH"], "Defined by lacking X", "HARD")

    items = []
    for i in range(need):
        pair, ans, wrongs, rel, diff = bank[i]
        opts, idx = unique_options(ans, wrongs, rng)
        stmt = f"Select the pair that best expresses a relationship parallel to **{pair}**:"
        items.append(make_q(
            "analogies", 0, stmt, opts, idx,
            f"Bridge relationship ({rel}): {pair} matches {ans}.",
            [f"Base pair: {pair}", f"Relation: {rel}"],
            [("Form exact relational bridge", f"{pair} :: {ans}")],
            ["Match exact part-of-speech and direction of bridge"], ans, diff
        ))
    return items


def main():
    deficits = load_deficits()
    rng = random.Random(20261203)
    gens = {
        "synonyms": gen_synonyms,
        "antonyms": gen_antonyms,
        "one-word-substitutes": gen_one_word,
        "idioms-and-phrases": gen_idioms,
        "confusing-words": gen_confusing_words,
        "analogies": gen_analogies,
    }
    for tid, fn in gens.items():
        items = fn(deficits[tid]["need"], rng)
        write_topic(tid, items, deficits)


if __name__ == "__main__":
    main()
