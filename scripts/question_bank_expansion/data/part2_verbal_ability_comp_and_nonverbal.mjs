export const SLOT_START_BY_TOPIC = {
  "sentence-formation": 13,
  "paragraph-formation": 13,
  "verbal-analogies": 13,
  "paper-folding": 13
};

export const QUESTIONS = [
  {
    "topic_id": "sentence-formation",
    "difficulty": "EASY",
    "statement": "Arrange phrases P, Q, R, S to complete the sentence:\nOpening: \"Peer code reviews help...\"\nP: before software reaches\nQ: catch subtle logic flaws\nR: engineering teams\nS: production servers",
    "options": [
      "R Q P S",
      "Q R P S",
      "R P Q S",
      "Q P R S"
    ],
    "correctIndex": 0,
    "explanation": "\"Peer code reviews help engineering teams (R) catch subtle logic flaws (Q) before software reaches (P) production servers (S).\" \"Help\" takes object \"engineering teams\" followed by bare infinitive \"catch\"."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "EASY",
    "statement": "Arrange segments P, Q, R, S to complete the sentence:\nOpening: \"Grid-scale batteries store...\"\nP: during peak evening demand\nQ: surplus daytime solar power\nR: and discharge it reliably\nS: across municipal neighborhoods",
    "options": [
      "Q P R S",
      "Q R P S",
      "R Q P S",
      "P Q R S"
    ],
    "correctIndex": 1,
    "explanation": "\"Grid-scale batteries store surplus daytime solar power (Q) and discharge it reliably (R) during peak evening demand (P) across municipal neighborhoods (S).\" \"Store Q and discharge it R\" forms a direct parallel verb phrase."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "EASY",
    "statement": "Order segments P, Q, R, S to complete the sentence:\nOpening: \"Consistent sleep schedules allow...\"\nP: retain complex concepts\nQ: university students\nR: during intense exam weeks\nS: to concentrate longer and",
    "options": [
      "Q S P R",
      "S Q P R",
      "Q P S R",
      "P S Q R"
    ],
    "correctIndex": 0,
    "explanation": "\"Consistent sleep schedules allow university students (Q) to concentrate longer and (S) retain complex concepts (P) during intense exam weeks (R).\" \"Allow + object (Q) + to-infinitive (S + P)\" is the only grammatical structure."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "EASY",
    "statement": "Arrange phrases P, Q, R, S coherently:\nOpening: \"Public libraries increasingly offer...\"\nP: for elderly residents\nQ: free digital literacy workshops\nR: seeking safe online banking\nS: and telehealth skills",
    "options": [
      "Q R P S",
      "P Q R S",
      "Q P R S",
      "R P Q S"
    ],
    "correctIndex": 2,
    "explanation": "\"Public libraries increasingly offer free digital literacy workshops (Q) for elderly residents (P) seeking safe online banking (R) and telehealth skills (S).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "EASY",
    "statement": "Order segments P, Q, R, S to complete the sentence:\nOpening: \"Reading quarterly balance sheets...\"\nP: before investing capital\nQ: enables cautious analysts\nR: to spot rising debt levels\nS: in cyclical industries",
    "options": [
      "Q P R S",
      "R Q P S",
      "P Q R S",
      "Q R P S"
    ],
    "correctIndex": 3,
    "explanation": "\"Reading quarterly balance sheets enables cautious analysts (Q) to spot rising debt levels (R) before investing capital (P) in cyclical industries (S).\" \"Enables + object (Q) + to-infinitive (R)\" locks Q-R, followed by time/context P-S."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "EASY",
    "statement": "Arrange segments P, Q, R, S cleanly:\nOpening: \"Automated offsite backups protect...\"\nP: from losing patient records\nQ: small medical clinics\nR: during sudden ransomware attacks\nS: or hardware failures",
    "options": [
      "Q P R S",
      "P Q R S",
      "Q R P S",
      "R S Q P"
    ],
    "correctIndex": 0,
    "explanation": "\"Automated offsite backups protect small medical clinics (Q) from losing patient records (P) during sudden ransomware attacks (R) or hardware failures (S).\" \"Protect X from Y\" requires Q then P."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "EASY",
    "statement": "Order segments P, Q, R, S to complete:\nOpening: \"Focused meeting agendas prevent...\"\nP: from drifting into\nQ: daily engineering standups\nR: and off-topic debates\nS: lengthy status monologues",
    "options": [
      "Q S P R",
      "Q P S R",
      "P Q S R",
      "S R P Q"
    ],
    "correctIndex": 1,
    "explanation": "\"Focused meeting agendas prevent daily engineering standups (Q) from drifting into (P) lengthy status monologues (S) and off-topic debates (R).\" \"Prevent X from Y\" fixes Q followed by P, and S + R completes \"into...\"."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "EASY",
    "statement": "Arrange P, Q, R, S between Opening and Closing:\nOpening: \"Mastering spreadsheet keyboard shortcuts...\"\nP: dozens of repetitive hours\nQ: saves financial analysts\nR: every fiscal quarter\nS: when reconciling vendor invoices\nClosing: \"across regional branches.\"",
    "options": [
      "Q R P S",
      "P Q S R",
      "Q P S R",
      "S Q P R"
    ],
    "correctIndex": 2,
    "explanation": "\"Mastering spreadsheet keyboard shortcuts saves financial analysts (Q) dozens of repetitive hours (P) when reconciling vendor invoices (S) every fiscal quarter (R) across regional branches.\" Placing R (\"every fiscal quarter\") right before \"across regional branches\" links time and place naturally."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "EASY",
    "statement": "Arrange phrases P, Q, R, S to complete the sentence:\nOpening: \"Brisk morning walks improve...\"\nP: while gently lowering\nQ: resting blood pressure\nR: cardiovascular endurance\nS: among sedentary office workers",
    "options": [
      "R Q P S",
      "P R Q S",
      "Q P R S",
      "R P Q S"
    ],
    "correctIndex": 3,
    "explanation": "\"Brisk morning walks improve cardiovascular endurance (R) while gently lowering (P) resting blood pressure (Q) among sedentary office workers (S).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "EASY",
    "statement": "Order segments P, Q, R, S coherently:\nOpening: \"Modular software architecture allows...\"\nP: independent feature teams\nQ: without blocking\nR: to deploy updates faster\nS: unrelated platform services",
    "options": [
      "P R Q S",
      "R P Q S",
      "P Q R S",
      "Q S P R"
    ],
    "correctIndex": 0,
    "explanation": "\"Modular software architecture allows independent feature teams (P) to deploy updates faster (R) without blocking (Q) unrelated platform services (S).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "EASY",
    "statement": "Arrange segments P, Q, R, S to complete:\nOpening: \"Transparent compensation bands foster...\"\nP: and reduce negotiation anxiety\nQ: mutual trust during hiring\nR: for first-time graduates\nS: entering the tech workforce",
    "options": [
      "Q P S R",
      "Q P R S",
      "P Q R S",
      "R S Q P"
    ],
    "correctIndex": 1,
    "explanation": "\"Transparent compensation bands foster mutual trust during hiring (Q) and reduce negotiation anxiety (P) for first-time graduates (R) entering the tech workforce (S).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Order segments P, Q, R, S between fixed Opening and Closing:\nOpening: \"Despite facing tight quarterly deadlines...\"\nP: refused to bypass\nQ: the senior security lead\nR: mandatory penetration checks\nS: on the customer portal\nClosing: \"before Friday's public launch.\"",
    "options": [
      "P Q R S",
      "Q P S R",
      "Q P R S",
      "R S Q P"
    ],
    "correctIndex": 2,
    "explanation": "\"Despite facing tight quarterly deadlines, the senior security lead (Q) refused to bypass (P) mandatory penetration checks (R) on the customer portal (S) before Friday's public launch.\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange P, Q, R, S between Opening and Closing:\nOpening: \"Whenever an upstream payment gateway...\"\nP: circuit breakers isolate\nQ: experiences sudden timeouts,\nR: so checkout pages degrade\nS: failing network calls immediately\nClosing: \"without crashing the storefront.\"",
    "options": [
      "Q S P R",
      "P Q S R",
      "S Q P R",
      "Q P S R"
    ],
    "correctIndex": 3,
    "explanation": "\"Whenever an upstream payment gateway experiences sudden timeouts, (Q) circuit breakers isolate (P) failing network calls immediately (S) so checkout pages degrade (R) without crashing the storefront.\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange segments P, Q, R, S cleanly:\nOpening: \"Unless supply-chain planners diversify...\"\nP: semiconductor deliveries will stall\nQ: across global assembly lines\nR: raw wafer suppliers early,\nS: whenever regional ports close",
    "options": [
      "R P Q S",
      "P R Q S",
      "R Q P S",
      "S R P Q"
    ],
    "correctIndex": 0,
    "explanation": "\"Unless supply-chain planners diversify raw wafer suppliers early, (R) semiconductor deliveries will stall (P) across global assembly lines (Q) whenever regional ports close (S).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Order segments P, Q, R, S to complete the sentence:\nOpening: \"Far from replacing experienced radiologists...\"\nP: flag subtle lung nodules\nQ: diagnostic vision models\nR: during high-volume screening shifts\nS: help overworked clinicians",
    "options": [
      "Q P S R",
      "Q S P R",
      "S Q P R",
      "P Q S R"
    ],
    "correctIndex": 1,
    "explanation": "\"Far from replacing experienced radiologists, diagnostic vision models (Q) help overworked clinicians (S) flag subtle lung nodules (P) during high-volume screening shifts (R).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange P, Q, R, S between Opening and Closing:\nOpening: \"Once the municipal council approved...\"\nP: dedicated cycling lanes\nQ: along the riverfront corridor,\nR: expanded rapidly\nS: daily commuter ridership\nClosing: \"throughout the summer months.\"",
    "options": [
      "Q P S R",
      "P S Q R",
      "P Q S R",
      "S R P Q"
    ],
    "correctIndex": 2,
    "explanation": "\"Once the municipal council approved dedicated cycling lanes (P) along the riverfront corridor, (Q) daily commuter ridership (S) expanded rapidly (R) throughout the summer months.\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange segments P, Q, R, S coherently:\nOpening: \"By compressing static images before...\"\nP: mobile browsers render\nQ: pages noticeably faster\nR: serving them over cellular links,\nS: even on budget smartphones",
    "options": [
      "R Q P S",
      "P R Q S",
      "R P S Q",
      "R P Q S"
    ],
    "correctIndex": 3,
    "explanation": "\"By compressing static images before serving them over cellular links, (R) mobile browsers render (P) pages noticeably faster (Q) even on budget smartphones (S).\" \"Before\" takes gerund \"serving\" (R)."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Order segments P, Q, R, S cleanly:\nOpening: \"Whether a graduate joins a startup...\"\nP: clear written communication\nQ: remains the fastest multiplier\nR: or an established multinational,\nS: for career advancement",
    "options": [
      "R P Q S",
      "P R Q S",
      "R Q P S",
      "Q S R P"
    ],
    "correctIndex": 0,
    "explanation": "\"Whether a graduate joins a startup or an established multinational, (R) clear written communication (P) remains the fastest multiplier (Q) for career advancement (S).\" \"Whether A or B\" dictates opening with R."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange P, Q, R, S between Opening and Closing:\nOpening: \"Even though remote collaboration tools...\"\nP: across distant time zones,\nQ: connect distributed engineers\nR: deep architectural disagreements\nS: often resolve far quicker\nClosing: \"during brief in-person workshops.\"",
    "options": [
      "Q R P S",
      "Q P R S",
      "P Q R S",
      "R S Q P"
    ],
    "correctIndex": 1,
    "explanation": "\"Even though remote collaboration tools connect distributed engineers (Q) across distant time zones, (P) deep architectural disagreements (R) often resolve far quicker (S) during brief in-person workshops.\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange phrases P, Q, R, S to complete the sentence:\nOpening: \"Because microbial communities regenerate slowly...\"\nP: takes decades of careful rotation\nQ: after intensive chemical tilling,\nR: restoring depleted topsoil fertility\nS: rather than a single harvest season",
    "options": [
      "Q P R S",
      "R Q P S",
      "Q R P S",
      "P S Q R"
    ],
    "correctIndex": 2,
    "explanation": "\"Because microbial communities regenerate slowly after intensive chemical tilling, (Q) restoring depleted topsoil fertility (R) takes decades of careful rotation (P) rather than a single harvest season (S).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Order segments P, Q, R, S coherently:\nOpening: \"Instead of memorizing isolated syntax...\"\nP: should grasp underlying memory models\nQ: aspiring systems programmers\nR: so they can debug\nS: unfamiliar languages confidently",
    "options": [
      "Q R P S",
      "P Q R S",
      "Q P S R",
      "Q P R S"
    ],
    "correctIndex": 3,
    "explanation": "\"Instead of memorizing isolated syntax, aspiring systems programmers (Q) should grasp underlying memory models (P) so they can debug (R) unfamiliar languages confidently (S).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange P, Q, R, S between Opening and Closing:\nOpening: \"Before signing any employment contract...\"\nP: non-compete restrictions\nQ: carefully verify notice periods,\nR: and variable bonus clauses\nS: rather than focusing solely\nClosing: \"on the headline base salary.\"",
    "options": [
      "Q P R S",
      "P Q R S",
      "Q R P S",
      "S Q P R"
    ],
    "correctIndex": 0,
    "explanation": "\"Before signing any employment contract, carefully verify notice periods, (Q) non-compete restrictions (P) and variable bonus clauses (R) rather than focusing solely (S) on the headline base salary.\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange segments P, Q, R, S cleanly:\nOpening: \"While electric buses eliminate tailpipe...\"\nP: still hinges on\nQ: their lifetime carbon footprint\nR: emissions along urban streets,\nS: how cleanly regional grids generate electricity",
    "options": [
      "R P Q S",
      "R Q P S",
      "Q R P S",
      "P S R Q"
    ],
    "correctIndex": 1,
    "explanation": "\"While electric buses eliminate tailpipe emissions along urban streets, (R) their lifetime carbon footprint (Q) still hinges on (P) how cleanly regional grids generate electricity (S).\" \"Tailpipe emissions\" completes R immediately after Opening."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Order segments P, Q, R, S to complete:\nOpening: \"Given how rapidly phishing lures...\"\nP: quarterly security drills\nQ: imitate legitimate payroll portals,\nR: must train employees\nS: to verify sender domains independently",
    "options": [
      "Q R P S",
      "P Q R S",
      "Q P R S",
      "R S Q P"
    ],
    "correctIndex": 2,
    "explanation": "\"Given how rapidly phishing lures imitate legitimate payroll portals, (Q) quarterly security drills (P) must train employees (R) to verify sender domains independently (S).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange P, Q, R, S between Opening and Closing:\nOpening: \"As soon as the independent audit...\"\nP: flagged accounting discrepancies\nQ: in overseas subsidiary ledgers,\nR: convened an emergency meeting\nS: the board's risk committee\nClosing: \"with external forensic advisors.\"",
    "options": [
      "P Q R S",
      "Q P S R",
      "S R P Q",
      "P Q S R"
    ],
    "correctIndex": 3,
    "explanation": "\"As soon as the independent audit flagged accounting discrepancies (P) in overseas subsidiary ledgers, (Q) the board's risk committee (S) convened an emergency meeting (R) with external forensic advisors.\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange segments P, Q, R, S coherently:\nOpening: \"Without explicit ownership boundaries...\"\nP: shared microservices gradually accumulate\nQ: that nobody volunteers\nR: undocumented legacy patches\nS: to refactor or retire",
    "options": [
      "P R Q S",
      "P Q R S",
      "R P Q S",
      "Q S P R"
    ],
    "correctIndex": 0,
    "explanation": "\"Without explicit ownership boundaries, shared microservices gradually accumulate (P) undocumented legacy patches (R) that nobody volunteers (Q) to refactor or retire (S).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Order segments P, Q, R, S cleanly:\nOpening: \"Rather than reacting impulsively to...\"\nP: veteran product managers\nQ: isolate recurring customer pain\nR: isolated social media complaints,\nS: using structured retention cohorts",
    "options": [
      "R Q P S",
      "R P Q S",
      "P R Q S",
      "Q S R P"
    ],
    "correctIndex": 1,
    "explanation": "\"Rather than reacting impulsively to isolated social media complaints, (R) veteran product managers (P) isolate recurring customer pain (Q) using structured retention cohorts (S).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange P, Q, R, S between Opening and Closing:\nOpening: \"Although early lab prototypes demonstrated...\"\nP: manufacturing tolerances at scale\nQ: promising battery energy density,\nR: stalled commercial rollout\nS: and high electrolyte costs\nClosing: \"for nearly four years.\"",
    "options": [
      "Q P R S",
      "P S Q R",
      "Q P S R",
      "R Q P S"
    ],
    "correctIndex": 2,
    "explanation": "\"Although early lab prototypes demonstrated promising battery energy density, (Q) manufacturing tolerances at scale (P) and high electrolyte costs (S) stalled commercial rollout (R) for nearly four years.\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "HARD",
    "statement": "Arrange segments P, Q, R, S coherently:\nOpening: \"Seldom have central bank governors...\"\nP: while simultaneously managing\nQ: faced such persistent inflation\nR: fragile sovereign bond markets\nS: across emerging economies",
    "options": [
      "Q R P S",
      "P Q R S",
      "R Q P S",
      "Q P R S"
    ],
    "correctIndex": 3,
    "explanation": "\"Seldom have central bank governors faced such persistent inflation (Q) while simultaneously managing (P) fragile sovereign bond markets (R) across emerging economies (S).\" Negative inversion \"Seldom have...\" requires past participle \"faced\" (Q) next."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "HARD",
    "statement": "Order segments P, Q, R, S cleanly:\nOpening: \"Only after independent telemetry confirmed...\"\nP: did mission controllers authorize\nQ: nominal thruster pressure\nR: the final orbital burn\nS: around the lunar far side",
    "options": [
      "Q P R S",
      "P Q R S",
      "Q R P S",
      "R S Q P"
    ],
    "correctIndex": 0,
    "explanation": "\"Only after independent telemetry confirmed nominal thruster pressure (Q) did mission controllers authorize (P) the final orbital burn (R) around the lunar far side (S).\" Inversion \"did mission controllers...\" follows the completed \"Only after...\" clause."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "HARD",
    "statement": "Arrange P, Q, R, S between Opening and Closing:\nOpening: \"Were the regulatory authority to enforce...\"\nP: smaller fintech startups\nQ: strict real-time capital audits,\nR: would need automated compliance pipelines\nS: within ninety days\nClosing: \"to retain operating licenses.\"",
    "options": [
      "Q R P S",
      "Q P R S",
      "P Q R S",
      "Q P S R"
    ],
    "correctIndex": 1,
    "explanation": "\"Were the regulatory authority to enforce strict real-time capital audits, (Q) smaller fintech startups (P) would need automated compliance pipelines (R) within ninety days (S) to retain operating licenses.\" Inverted conditional \"Were X to enforce...\" pairs with \"would need...\"."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "HARD",
    "statement": "Arrange segments P, Q, R, S coherently:\nOpening: \"Little did the founding engineers...\"\nP: would serve forty million commuters\nQ: suspect that their weekend script\nR: across three continents\nS: within half a decade",
    "options": [
      "Q R P S",
      "P Q R S",
      "Q P R S",
      "S Q P R"
    ],
    "correctIndex": 2,
    "explanation": "\"Little did the founding engineers suspect that their weekend script (Q) would serve forty million commuters (P) across three continents (R) within half a decade (S).\" \"Little did... suspect\" requires base verb Q."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "HARD",
    "statement": "Order segments P, Q, R, S cleanly:\nOpening: \"Having exhausted every conventional...\"\nP: the acoustic researchers redesigned\nQ: noise-cancellation filter,\nR: using directional waveguide arrays\nS: the entire microphone housing",
    "options": [
      "Q P R S",
      "P Q S R",
      "Q S P R",
      "Q P S R"
    ],
    "correctIndex": 3,
    "explanation": "\"Having exhausted every conventional noise-cancellation filter, (Q) the acoustic researchers redesigned (P) the entire microphone housing (S) using directional waveguide arrays (R).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "HARD",
    "statement": "Arrange P, Q, R, S coherently:\nOpening: \"Neither the legacy billing engine...\"\nP: could reconcile multi-currency refunds\nQ: nor the newly acquired gateway\nR: without triggering manual exceptions\nS: during peak holiday volume",
    "options": [
      "Q P R S",
      "P Q R S",
      "Q R P S",
      "R Q P S"
    ],
    "correctIndex": 0,
    "explanation": "\"Neither the legacy billing engine nor the newly acquired gateway (Q) could reconcile multi-currency refunds (P) without triggering manual exceptions (R) during peak holiday volume (S).\" \"Neither A nor B\" locks Q immediately after Opening."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "HARD",
    "statement": "Arrange segments P, Q, R, S cleanly:\nOpening: \"Hardly had the cargo vessel...\"\nP: when dense coastal fog\nQ: cleared the outer breakwater\nR: across the shipping channel\nS: reduced forward visibility sharply",
    "options": [
      "Q S P R",
      "Q P S R",
      "P Q S R",
      "S Q P R"
    ],
    "correctIndex": 1,
    "explanation": "\"Hardly had the cargo vessel cleared the outer breakwater (Q) when dense coastal fog (P) reduced forward visibility sharply (S) across the shipping channel (R).\" \"Hardly had... when...\" requires Q then P."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "HARD",
    "statement": "Order P, Q, R, S between Opening and Closing:\nOpening: \"So pervasive has dynamic pricing...\"\nP: that identical airline seats\nQ: become across digital storefronts\nR: within minutes of each other\nS: often quote wildly different fares\nClosing: \"to travelers on separate devices.\"",
    "options": [
      "Q R P S",
      "P Q S R",
      "Q P S R",
      "S Q P R"
    ],
    "correctIndex": 2,
    "explanation": "\"So pervasive has dynamic pricing become across digital storefronts (Q) that identical airline seats (P) often quote wildly different fares (S) within minutes of each other (R) to travelers on separate devices.\" \"So pervasive has X become... that...\" fixes Q-P-S-R."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "HARD",
    "statement": "Arrange P, Q, R, S between Opening and Closing:\nOpening: \"Much as longitudinal studies confirm...\"\nP: isolating causal dietary factors\nQ: the benefits of Mediterranean diets,\nR: remains notoriously difficult\nS: because lifestyle habits cluster together\nClosing: \"within observational cohorts.\"",
    "options": [
      "Q R P S",
      "P Q R S",
      "S Q P R",
      "Q P R S"
    ],
    "correctIndex": 3,
    "explanation": "\"Much as longitudinal studies confirm the benefits of Mediterranean diets, (Q) isolating causal dietary factors (P) remains notoriously difficult (R) because lifestyle habits cluster together (S) within observational cohorts.\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "HARD",
    "statement": "Arrange phrases P, Q, R, S to form a grammatically complete sentence:\nOpening: \"Not only did the compiler upgrade...\"\nP: but it also eliminated\nQ: shrink binary sizes by thirty percent,\nR: across legacy embedded targets\nS: several subtle undefined-behavior bugs",
    "options": [
      "Q P S R",
      "P Q S R",
      "Q S P R",
      "S P Q R"
    ],
    "correctIndex": 0,
    "explanation": "\"Not only did the compiler upgrade shrink binary sizes by thirty percent, (Q) but it also eliminated (P) several subtle undefined-behavior bugs (S) across legacy embedded targets (R).\" \"Not only did X [verb]..., but it also...\" locks Q-P-S-R."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "EASY",
    "statement": "Rearrange sentences P, Q, R, S to form a coherent paragraph:\nP: Consequently, commuters abandoned crowded buses in favor of the reliable trains.\nQ: Traffic gridlock along the city's eastern highway once delayed office workers for hours.\nR: In response, municipal planners built a dedicated elevated metro corridor.\nS: Within six months of launch, peak-hour road congestion dropped by nearly a third.",
    "options": [
      "Q R S P",
      "Q R P S",
      "R Q P S",
      "Q P R S"
    ],
    "correctIndex": 1,
    "explanation": "Problem (Q: gridlock) -> Intervention (\"In response\", R: built metro corridor) -> Behavioral shift (\"Consequently\", P: commuters abandoned buses for trains) -> Measured outcome within six months of launch (S: peak-hour road congestion dropped): Q R P S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "EASY",
    "statement": "Arrange sentences P, Q, R, S logically:\nP: Each member therefore left the room with a clear owner and deadline for every task.\nQ: Previously, our weekly project meetings ended without any written summary.\nR: Introducing a shared five-line action log immediately fixed this confusion.\nS: As a result, teammates often duplicated work or forgot critical handoffs.",
    "options": [
      "Q R S P",
      "R Q S P",
      "Q S R P",
      "Q S P R"
    ],
    "correctIndex": 2,
    "explanation": "Past flaw (Q: no written summary) -> Consequence (\"As a result\", S: duplicated work) -> Solution referring to S (\"fixed this confusion\", R) -> Positive outcome (\"therefore\", P): Q S R P."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "EASY",
    "statement": "Rearrange P, Q, R, S into a coherent paragraph:\nP: Lab tests later showed that decades of salt spray had corroded those hidden steel strands.\nQ: Engineers inspected the coastal suspension bridge every spring for structural wear.\nR: Fortunately, replacing the weakened cables restored full load capacity before monsoon winds arrived.\nS: During one April checkup, ultrasonic sensors flagged severe internal rust near the main tower.",
    "options": [
      "Q S P R",
      "Q P S R",
      "P Q S R",
      "Q S R P"
    ],
    "correctIndex": 0,
    "explanation": "Routine context (Q: inspected every spring) -> Specific discovery (\"During one April checkup\", S: flagged severe internal rust) -> Follow-up cause (\"Lab tests later showed... those hidden steel strands\", P) -> Resolution (\"the weakened cables\", R): Q S P R."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "EASY",
    "statement": "Arrange sentences P, Q, R, S coherently:\nP: To prevent such contamination, technicians wash every glass vial with deionized water.\nQ: Even microscopic dust particles can ruin the optical coating on smartphone camera lenses.\nR: Cleanrooms therefore maintain positive air pressure so unfiltered outside air cannot enter.\nS: Alongside pressurized air, strict surface-cleaning protocols protect each batch.",
    "options": [
      "Q R S P",
      "Q S R P",
      "R Q S P",
      "Q P R S"
    ],
    "correctIndex": 0,
    "explanation": "General risk (Q: dust ruins lenses) -> Primary defense (\"therefore\", R: positive air pressure) -> Transition (\"Alongside pressurized air\", S: surface-cleaning protocols) -> Specific cleaning detail (\"such contamination\", P): Q R S P."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "EASY",
    "statement": "Rearrange P, Q, R, S to form a logical paragraph:\nP: However, reading summaries alone rarely builds the speed needed for timed aptitude tests.\nQ: Many candidates begin exam preparation by skimming solved formula sheets.\nR: Reviewing those core formulas is certainly helpful during the very first week.\nS: Solving thirty timed practice problems daily is what truly converts theory into accuracy.",
    "options": [
      "Q P R S",
      "Q R P S",
      "R Q P S",
      "Q R S P"
    ],
    "correctIndex": 1,
    "explanation": "Opening habit (Q: skimming formula sheets) -> Concession referring to Q (\"those core formulas\", R) -> Contrast (\"However\", P) -> Real solution (S): Q R P S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "EASY",
    "statement": "Arrange sentences P, Q, R, S coherently:\nP: Within three weeks, the newly planted saplings began anchoring the loose riverbank soil.\nQ: Heavy seasonal rains had washed away large sections of the village embankment.\nR: Villagers responded by planting native vetiver grass and deep-rooted willows along the slope.\nS: When the next flood arrived, those reinforced banks held firm without collapsing.",
    "options": [
      "Q P R S",
      "R Q P S",
      "Q R P S",
      "Q R S P"
    ],
    "correctIndex": 2,
    "explanation": "Problem (Q: rains washed away embankment) -> Action (\"responded by planting\", R) -> Short-term growth (\"Within three weeks\", P) -> Long-term test (\"When the next flood arrived\", S): Q R P S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "EASY",
    "statement": "Rearrange P, Q, R, S logically:\nP: Once the data is clean, analysts build visual dashboards to highlight regional sales trends.\nQ: Raw retail logs frequently contain duplicate transactions and missing postal codes.\nR: Skipping that cleaning step would skew every downstream revenue chart.\nS: Data teams therefore spend significant effort deduplicating and validating records first.",
    "options": [
      "Q S P R",
      "Q P R S",
      "S Q R P",
      "Q S R P"
    ],
    "correctIndex": 3,
    "explanation": "Problem with raw data (Q) -> Cleaning action (\"therefore\", S) -> Why cleaning matters (\"that cleaning step\", R) -> Next stage (\"Once the data is clean\", P): Q S R P."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "EASY",
    "statement": "Arrange sentences P, Q, R, S coherently:\nP: They also include a brief live coding exercise to see how applicants debug under pressure.\nQ: Modern campus interviews evaluate far more than memorized textbook definitions.\nR: Afterward, panelists discuss system trade-offs to gauge architectural reasoning.\nS: First, recruiters review a candidate's past projects for real ownership and impact.",
    "options": [
      "Q S P R",
      "Q P S R",
      "S Q P R",
      "Q S R P"
    ],
    "correctIndex": 0,
    "explanation": "Topic opener (Q) -> First stage (\"First\", S) -> Second stage (\"They also include\", P) -> Final stage (\"Afterward\", R): Q S P R."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "EASY",
    "statement": "Rearrange P, Q, R, S into a coherent paragraph:\nP: Later, commercial printers adapted similar movable metal blocks for mass newspaper publishing.\nQ: Early scribes copied manuscripts entirely by hand, making books rare and expensive.\nR: Gutenberg's fifteenth-century printing press transformed this slow craft by automating page impression.\nS: As printed pamphlets grew affordable, literacy rates rose steadily across European towns.",
    "options": [
      "Q P R S",
      "Q R P S",
      "R Q P S",
      "Q R S P"
    ],
    "correctIndex": 1,
    "explanation": "Before printing (Q) -> Breakthrough (\"transformed this slow craft\", R) -> Further adaptation (\"Later\", P) -> Social impact (S): Q R P S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "EASY",
    "statement": "Order sentences P, Q, R, S logically:\nP: Yet customers frequently ignore generic pop-ups and delete the app within days.\nQ: Mobile startups spend heavily on targeted ads to attract first-time downloads.\nR: Onboarding flows that deliver immediate value in sixty seconds retain far more users.\nS: Simply acquiring installs without early engagement therefore wastes marketing budgets.",
    "options": [
      "Q R P S",
      "P Q S R",
      "Q P S R",
      "Q P R S"
    ],
    "correctIndex": 2,
    "explanation": "Opening fact (Q: spend on ads) -> Contrast (\"Yet\", P: users delete app) -> Conclusion (\"therefore wastes budgets\", S) -> Better alternative (R: 60-second value): Q P S R."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "EASY",
    "statement": "Rearrange P, Q, R, S coherently:\nP: This sharp contrast in daylight forces desert plants to evolve thick, waxy leaves.\nQ: Arid deserts experience scorching afternoon heat followed by freezing midnight temperatures.\nR: Their deep taproots likewise reach hidden underground moisture far below dry sand.\nS: Without these two adaptations, vegetation would quickly desiccate and perish.",
    "options": [
      "Q P S R",
      "P Q R S",
      "Q R P S",
      "Q P R S"
    ],
    "correctIndex": 3,
    "explanation": "Climate condition (Q) -> First adaptation (\"This sharp contrast\", P: waxy leaves) -> Second adaptation (\"likewise\", R: deep taproots) -> Summary (\"these two adaptations\", S): Q P R S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange P, Q, R, S between fixed sentences S1 and S6:\nS1: Urban heat islands raise summer night temperatures by several degrees in dense cities.\nP: Darker asphalt roads absorb solar radiation throughout the afternoon and release it slowly.\nQ: Planting shaded tree canopies along wide avenues breaks this heat-trapping cycle.\nR: Concrete skyscrapers similarly block cooling coastal breezes from reaching narrow streets.\nS: Combined with reflective rooftop coatings, urban greenery lowers neighborhood temperatures measurably.\nS6: Consequently, city planners now treat urban forestry as critical cooling infrastructure.",
    "options": [
      "P R Q S",
      "P Q R S",
      "R P Q S",
      "Q P R S"
    ],
    "correctIndex": 0,
    "explanation": "S1 introduces urban heat islands -> P explains asphalt absorption -> R (\"similarly\") adds concrete skyscrapers -> Q introduces tree canopies breaking \"this heat-trapping cycle\" -> S (\"Combined with reflective rooftop coatings\") leads directly into S6 (\"urban forestry\"). Sequence: P R Q S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Rearrange P, Q, R, S to form a coherent paragraph:\nP: Such narrow benchmarks reward models that memorize phrasing rather than reason logically.\nQ: Evaluating large language models requires test suites that probe genuine generalization.\nR: Introducing fresh, unseen logic puzzles immediately exposes brittle pattern matching.\nS: Unfortunately, many public leaderboards recycle questions already present in training corpora.",
    "options": [
      "Q P S R",
      "Q S P R",
      "S Q P R",
      "Q S R P"
    ],
    "correctIndex": 1,
    "explanation": "Thesis (Q: need tests for generalization) -> Flaw (\"Unfortunately\", S: recycled questions) -> Effect (\"Such narrow benchmarks\", P) -> Remedy (R: fresh unseen puzzles): Q S P R."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange sentences P, Q, R, S logically:\nP: By shifting from reactive repairs to scheduled part swaps, factories cut unplanned downtime in half.\nQ: Vibration sensors mounted on industrial turbines detect microscopic bearing wear weeks early.\nR: Historically, plant engineers replaced expensive motors only after sudden mechanical breakdowns.\nS: Today, streaming sensor telemetry allows maintenance teams to intervene during planned weekend pauses.",
    "options": [
      "R Q P S",
      "Q R S P",
      "R Q S P",
      "Q S R P"
    ],
    "correctIndex": 2,
    "explanation": "Past practice (\"Historically\", R) -> Modern technology (Q: vibration sensors) -> Current workflow (\"Today, streaming sensor telemetry\", S) -> Quantified impact (P): R Q S P."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Rearrange P, Q, R, S coherently:\nP: Because the ocean absorbs over ninety percent of excess trapped heat, deep currents warm steadily.\nQ: Melting land glaciers simultaneously pour fresh water into polar seas.\nR: Scientists monitor floating robotic buoys across every basin to track these dual shifts.\nS: Together, thermal expansion and glacial meltwater drive measurable global sea-level rise.",
    "options": [
      "R P Q S",
      "Q P S R",
      "P R Q S",
      "P Q S R"
    ],
    "correctIndex": 3,
    "explanation": "First factor (P: ocean warming / thermal expansion) -> Second factor (\"simultaneously\", Q: glacial meltwater) -> Combined effect (\"Together, thermal expansion and glacial meltwater\", S) -> Measurement (\"these dual shifts\", R): P Q S R."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange P, Q, R, S between fixed sentences S1 and S6:\nS1: Behavioral economists have long noticed that people value avoiding losses more than winning equal gains.\nP: Explaining a new policy as preventing a five-percent fee therefore motivates action faster than promising a five-percent discount.\nQ: This psychological asymmetry is formally known as loss aversion.\nR: Product designers apply it ethically when nudging users toward regular retirement savings.\nS: However, manipulative websites exploit the same bias through fake countdown timers and guilt-tripping pop-ups.\nS6: Regulators are increasingly banning such deceptive interface patterns under consumer protection laws.",
    "options": [
      "Q P R S",
      "P Q R S",
      "Q R P S",
      "Q P S R"
    ],
    "correctIndex": 0,
    "explanation": "S1 describes the asymmetry -> Q names it (\"This psychological asymmetry\") -> P illustrates it (\"therefore\") -> R shows ethical design (\"apply it\") -> S contrasts dark patterns (\"exploit the same bias\"), feeding directly into S6 (\"such deceptive interface patterns\"). Sequence: Q P R S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Rearrange P, Q, R, S into a coherent paragraph:\nP: When demand suddenly spikes, dynamic routing shifts parcels toward regional hubs with spare capacity.\nQ: Traditional fixed shipping routes leave trucks half-empty on quiet days and overwhelmed during festivals.\nR: Machine-learning forecasts now estimate parcel volume across every postal code seventy-two hours ahead.\nS: This real-time flexibility cuts fuel waste while keeping next-day delivery promises intact.",
    "options": [
      "Q P R S",
      "Q R P S",
      "R Q P S",
      "Q R S P"
    ],
    "correctIndex": 1,
    "explanation": "Old limitation (Q: fixed routes) -> Predictive input (R: ML forecasts) -> Operational response (P: dynamic routing) -> Outcome (\"This real-time flexibility\", S): Q R P S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange sentences P, Q, R, S logically:\nP: Before releasing an antibiotic, regulators require multi-phase clinical trials across thousands of volunteers.\nQ: These trials verify both therapeutic efficacy and rare side-effect profiles.\nR: Developing a single safe medication often demands over a decade of laboratory and clinical work.\nS: Even after approval, pharmacovigilance teams continue tracking long-term outcomes in general hospitals.",
    "options": [
      "R Q P S",
      "P Q R S",
      "R P Q S",
      "R P S Q"
    ],
    "correctIndex": 2,
    "explanation": "Broad thesis (R: over a decade) -> Pre-approval step (P: multi-phase clinical trials) -> Referent (\"These trials\", Q) -> Post-approval step (\"Even after approval\", S): R P Q S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Rearrange P, Q, R, S coherently:\nP: Rather than blocking every unknown file indiscriminately, modern endpoints analyze live process behavior.\nQ: Traditional antivirus scanners relied purely on static signature lists of known malware hashes.\nR: If an unfamiliar script suddenly begins encrypting user documents, behavioral rules terminate it instantly.\nS: Attackers easily bypassed those lists by slightly modifying a single byte in their payloads.",
    "options": [
      "Q S R P",
      "Q P S R",
      "S Q P R",
      "Q S P R"
    ],
    "correctIndex": 3,
    "explanation": "Old approach (Q: static signature lists) -> Vulnerability (\"bypassed those lists\", S) -> Modern shift (P: analyze live behavior) -> Concrete example of behavioral defense (R): Q S P R."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Order the five sentences A, B, C, D, E into a coherent paragraph:\nA: Consequently, small neighborhood grocers struggled to match the wholesale prices of large chains.\nB: Over the past two decades, automated distribution centers transformed retail logistics.\nC: By ordering entire shipping containers directly from manufacturers, megastores eliminated middlemen.\nD: To survive, many independent shops pivoted toward curated local produce and personalized service.\nE: This strategy allowed them to thrive alongside discount giants without competing solely on price.",
    "options": [
      "B C A D E",
      "B A C D E",
      "C B A D E",
      "B C D A E"
    ],
    "correctIndex": 0,
    "explanation": "Broad shift (B) -> Mechanism (C: ordering directly) -> Consequence for rivals (\"Consequently\", A) -> Adaptation (\"To survive\", D) -> Result (\"This strategy\", E): B C A D E."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange P, Q, R, S logically:\nP: During that era, mathematicians communicated breakthroughs primarily through personal letters and fierce challenges.\nQ: Unlike today's peer-reviewed journals, seventeenth-century Europe lacked formal academic publishing networks.\nR: Rival scholars often kept algebraic shortcuts secret so they could win public problem-solving duels.\nS: Only with the founding of early scientific societies did open, attributed publication become standard.",
    "options": [
      "Q P S R",
      "Q P R S",
      "P Q R S",
      "Q R P S"
    ],
    "correctIndex": 1,
    "explanation": "Opening contrast (Q: seventeenth-century Europe lacked journals) -> Link (\"During that era\", P) -> Consequence of informal duels (R: kept shortcuts secret) -> Historical resolution (S: founding of societies): Q P R S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Rearrange P, Q, R, S into a coherent paragraph:\nP: Overusing antibiotics in livestock accelerates the emergence of drug-resistant bacterial strains.\nQ: Once resistant bacteria spread through water and food chains, routine human infections turn life-threatening.\nR: Strict agricultural stewardship programs therefore restrict routine preventive dosing on farms.\nS: Early results from countries enforcing these bans show sharp drops in resistant microbes without hurting yields.",
    "options": [
      "P R Q S",
      "Q P R S",
      "P Q R S",
      "P Q S R"
    ],
    "correctIndex": 2,
    "explanation": "Root cause (P: overusing antibiotics) -> Escalating danger (\"Once resistant bacteria spread\", Q) -> Policy action (\"therefore restrict\", R) -> Evidence (\"these bans\", S): P Q R S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange P, Q, R, S between fixed sentences S1 and S6:\nS1: Effective technical writing respects the reader's limited attention above all else.\nP: Front-loading the key conclusion in the opening sentence lets busy executives grasp the decision immediately.\nQ: Supporting benchmarks and edge-case caveats can then follow in concise bullet points.\nR: Burying the recommendation at the end of a three-page memo forces readers to hunt for meaning.\nS: This inverted-pyramid structure borrows directly from seasoned newsroom editors.\nS6: Adopting it turns dense engineering updates into crisp, actionable documents.",
    "options": [
      "R P S Q",
      "P Q R S",
      "R S P Q",
      "R P Q S"
    ],
    "correctIndex": 3,
    "explanation": "S1 states the principle -> R illustrates the common mistake (burying the conclusion) -> P gives the right alternative (front-loading) -> Q follows P (\"Supporting benchmarks... can then follow\") -> S names \"This inverted-pyramid structure\", linking directly to \"Adopting it\" in S6. Sequence: R P Q S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Order the five sentences A, B, C, D, E coherently:\nA: Later, linguists discovered that babies lose the ability to distinguish unused foreign contrasts around ten months old.\nB: Human infants are born capable of hearing subtle phonetic distinctions across every spoken language.\nC: This rapid perceptual tuning helps toddlers lock onto the exact grammar and vocabulary of their home environment.\nD: Learning a second language fluently as an adult therefore demands deliberate pronunciation practice.\nE: By age one, the young brain prioritizes familiar native sounds while filtering out rare ones.",
    "options": [
      "B A E C D",
      "B E A C D",
      "A B E C D",
      "B A C E D"
    ],
    "correctIndex": 0,
    "explanation": "Innate capability (B) -> Empirical milestone (\"Later, linguists discovered... around ten months\", A) -> Next milestone (\"By age one\", E) -> Functional purpose (\"This rapid perceptual tuning\", C) -> Adult implication (\"therefore\", D): B A E C D."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Rearrange P, Q, R, S logically:\nP: When cloud teams overlook idle test environments, monthly infrastructure bills balloon silently.\nQ: Scheduling automatic nighttime shutdowns for non-production clusters cuts waste immediately.\nR: Tagging every virtual machine with its owning team makes those hidden costs visible.\nS: Clear cost visibility paired with automated cleanup keeps cloud spending predictable.",
    "options": [
      "P Q R S",
      "P R Q S",
      "R P Q S",
      "P R S Q"
    ],
    "correctIndex": 1,
    "explanation": "Problem (P: bills balloon silently) -> First fix making \"those hidden costs\" visible (R) -> Second operational fix (Q: nighttime shutdowns) -> Synthesis uniting both (\"Clear cost visibility paired with automated cleanup\", S): P R Q S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange sentences P, Q, R, S coherently:\nP: Yet rigid multi-year budgets often prevent product teams from pivoting when customer needs shift.\nQ: Annual financial planning gives executives predictable spending caps across corporate divisions.\nR: Rolling quarterly forecasts preserve fiscal discipline while letting leaders reallocate funds rapidly.\nS: Retaining fixed allocations blindly until December thus rewards adherence to outdated assumptions.",
    "options": [
      "Q P R S",
      "P Q S R",
      "Q P S R",
      "Q S P R"
    ],
    "correctIndex": 2,
    "explanation": "Benefit of annual budgets (Q) -> Drawback (\"Yet\", P) -> Consequence of P (\"thus\", S) -> Superior alternative (R: rolling quarterly forecasts): Q P S R."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Rearrange P, Q, R, S to form a coherent paragraph:\nP: Instead, brief active-recall quizzes force the brain to reconstruct pathways from memory.\nQ: Highlighting entire textbook chapters often creates an illusion of mastery without durable retention.\nR: Pairing that retrieval practice with spaced intervals cements concepts for months rather than days.\nS: Students who switch from passive rereading to self-testing consistently score higher on cumulative exams.",
    "options": [
      "Q P S R",
      "P Q R S",
      "Q R P S",
      "Q P R S"
    ],
    "correctIndex": 3,
    "explanation": "Flawed passive method (Q: highlighting) -> Contrast (\"Instead\", P: active-recall quizzes) -> Enhancement (\"that retrieval practice\", R: spaced intervals) -> Proven exam outcome (S): Q P R S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Order P, Q, R, S logically:\nP: Because lithium-ion cells degrade faster near extreme temperatures, thermal management is vital.\nQ: Liquid cooling plates circulate chilled coolant directly between battery modules during fast charging.\nR: Without that active heat dissipation, battery range shrinks noticeably after just two winters.\nS: Automakers therefore invest heavily in compact pumps and temperature sensors inside every pack.",
    "options": [
      "P S Q R",
      "P Q S R",
      "S P Q R",
      "P S R Q"
    ],
    "correctIndex": 0,
    "explanation": "Physical constraint (P) -> Resulting engineering investment (\"therefore\", S) -> Specific hardware mechanism (Q: liquid cooling plates) -> Consequence without it (\"that active heat dissipation\", R): P S Q R."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "HARD",
    "statement": "Arrange P, Q, R, S between fixed sentences S1 and S6:\nS1: Economists call the rebound effect a hidden paradox of energy efficiency.\nP: Because driving becomes cheaper per kilometer, commuters often choose longer daily trips or larger vehicles.\nQ: Upgrading to fuel-efficient engines clearly lowers the cost of traveling each individual kilometer.\nR: Consequently, total national fuel consumption drops far less than engineers initially predicted.\nS: This behavioral shift erodes a noticeable share of the expected engineering savings.\nS6: Pairing efficiency standards with congestion pricing helps prevent such rebound demand.",
    "options": [
      "Q S P R",
      "Q P S R",
      "P Q S R",
      "Q P R S"
    ],
    "correctIndex": 1,
    "explanation": "S1 introduces the rebound effect -> Q sets up the efficiency upgrade -> P explains the behavioral reaction (\"cheaper per kilometer\" -> longer trips) -> S labels it (\"This behavioral shift\") -> R states the macro outcome (\"Consequently, total fuel drops less\"), leading to S6 (\"such rebound demand\"). Sequence: Q P S R."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "HARD",
    "statement": "Order the five sentences A, B, C, D, E into a coherent paragraph:\nA: Yet publishing only positive outcomes distorts the scientific record by hiding dead ends.\nB: Researchers face intense career pressure to report statistically significant discoveries in top journals.\nC: Pre-registering hypotheses before collecting data prevents teams from cherry-picking favorable trends afterward.\nD: Subsequent labs then waste millions repeating flawed experiments whose failures went unreported.\nE: Reforming academic incentives to value rigorous null results is slowly restoring experimental credibility.",
    "options": [
      "B A C D E",
      "A B D C E",
      "B A D C E",
      "B D A C E"
    ],
    "correctIndex": 2,
    "explanation": "Root incentive (B) -> Resulting bias (\"Yet\", A) -> Downstream waste (\"then waste millions... failures went unreported\", D) -> Procedural safeguard (C: pre-registration) -> Systemic reform (E): B A D C E."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "HARD",
    "statement": "Rearrange P, Q, R, S coherently:\nP: When two concurrent transactions lock resources in opposite circular order, neither can ever proceed.\nQ: Enforcing a strict global lock-acquisition hierarchy eliminates this circular wait by design.\nR: Database engines detect such deadlocks using wait-for graphs and abort the younger transaction.\nS: While aborting resolves an active freeze, preventing cycles altogether avoids costly retry storms.",
    "options": [
      "P R Q S",
      "P Q R S",
      "R P S Q",
      "P R S Q"
    ],
    "correctIndex": 3,
    "explanation": "Definition of deadlock (P: circular order) -> Reactive resolution (\"such deadlocks\", R: wait-for graphs + abort) -> Limitation of aborting (\"While aborting resolves...\", S) -> Proactive design rule (\"eliminates this circular wait\", Q): P R S Q."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "HARD",
    "statement": "Arrange sentences P, Q, R, S logically:\nP: Treating every urgent ping as top priority destroys the deep focus required for hard architectural work.\nQ: High-performing engineering cultures protect uninterrupted multi-hour blocks on team calendars.\nR: Conversely, batching routine questions into scheduled office hours satisfies responsiveness without fragmenting thought.\nS: Once a developer's concentration fractures, regaining full mental context can take over twenty minutes.",
    "options": [
      "P S R Q",
      "P S Q R",
      "Q P S R",
      "P R S Q"
    ],
    "correctIndex": 0,
    "explanation": "Opening claim (P: constant pings destroy deep focus) -> Cognitive cost (S: twenty minutes to regain context) -> Practical alternative (\"Conversely\", R: batching questions) -> Cultural norm embodying R (Q: protecting multi-hour blocks): P S R Q."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "HARD",
    "statement": "Order the five sentences A, B, C, D, E coherently:\nA: That fragility became unmistakable when a single blocked canal halted factories across three continents.\nB: For decades, manufacturers optimized supply chains purely around \"just-in-time\" zero-inventory lean costs.\nC: Building regional buffer warehouses therefore trades modest holding fees for resilience against geopolitical shocks.\nD: While lean buffers maximized quarterly margins during calm trade, they left zero slack for disruptions.\nE: Consequently, executive boards now balance cost efficiency against dual-sourcing and strategic reserves.",
    "options": [
      "B A D C E",
      "B D A C E",
      "D B A C E",
      "B D C A E"
    ],
    "correctIndex": 1,
    "explanation": "Historical paradigm (B: just-in-time) -> Trade-off (\"While lean buffers...\", D: zero slack) -> Triggering proof (\"That fragility\", A: blocked canal) -> Strategic rationale (\"therefore\", C) -> Boardroom shift (\"Consequently\", E): B D A C E."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "HARD",
    "statement": "Arrange P, Q, R, S between fixed sentences S1 and S6:\nS1: Cryptographic hash functions convert arbitrary input files into fixed-length digital fingerprints.\nP: Changing even a single punctuation mark inside a ten-gigabyte archive scrambles the resulting digest completely.\nQ: Because reversing that digest back to the original file is computationally infeasible, hashes verify integrity safely.\nR: Software maintainers publish these SHA-256 digests alongside downloadable installers.\nS: Users can therefore recompute the local hash after downloading to confirm zero tampering occurred in transit.\nS6: Any mismatch immediately alerts the user to discard the corrupted binary.",
    "options": [
      "P R Q S",
      "Q P R S",
      "P Q R S",
      "R S P Q"
    ],
    "correctIndex": 2,
    "explanation": "S1 defines hash fingerprints -> P illustrates avalanche property (\"resulting digest\") -> Q explains one-way verification (\"that digest\") -> R introduces real-world publishing (\"these SHA-256 digests\") -> S shows user verification (\"therefore recompute\"), flowing into S6 (\"Any mismatch\"). Sequence: P Q R S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "HARD",
    "statement": "Rearrange P, Q, R, S into a coherent paragraph:\nP: When analysts average skewed income figures carelessly, a handful of billionaires pull the mean sharply upward.\nQ: Communicating economic reality accurately therefore requires reporting percentiles alongside broad averages.\nR: Summary statistics can either illuminate complex populations or mislead casual readers entirely.\nS: Examining the median household figure instead reveals what a typical family actually earns.",
    "options": [
      "R P Q S",
      "R S P Q",
      "P R S Q",
      "R P S Q"
    ],
    "correctIndex": 3,
    "explanation": "Thesis (R: stats can illuminate or mislead) -> Concrete pitfall (P: skewed mean) -> Corrective measure (\"instead\", S: median) -> General takeaway (\"therefore\", Q): R P S Q."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "HARD",
    "statement": "Order the five sentences A, B, C, D, E logically:\nA: Early astronomers struggled to explain why Mars occasionally appeared to loop backward against distant stars.\nB: Placing the Sun at the center dissolved those convoluted geometric epicycles overnight.\nC: Ptolemy preserved Earth at the center by adding intricate nested circles called epicycles.\nD: Copernicus realized this apparent retrograde motion occurred naturally whenever Earth overtook Mars in orbit.\nE: Subsequent telescopic observations of Venus's phases by Galileo sealed the heliocentric shift.",
    "options": [
      "A C D B E",
      "A D C B E",
      "C A D B E",
      "A C B D E"
    ],
    "correctIndex": 0,
    "explanation": "Puzzle (A: Mars looping backward) -> Old model (C: Ptolemy added epicycles) -> Breakthrough (\"this apparent retrograde motion\", D: Copernicus) -> Result (\"dissolved those convoluted geometric epicycles\", B) -> Empirical confirmation (E: Galileo): A C D B E."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "HARD",
    "statement": "Rearrange P, Q, R, S coherently:\nP: Because legacy monoliths tightly couple billing, search, and profiles, a small UI bug can crash the entire process.\nQ: Yet splitting teams prematurely into thirty microservices before clear domain seams exist creates distributed chaos.\nR: A modular monolith—enforcing strict internal boundaries inside one deployable unit—offers a disciplined middle path.\nS: Teams can then extract specific high-load modules into separate services only when scaling bottlenecks justify the overhead.",
    "options": [
      "P R Q S",
      "P Q R S",
      "Q P R S",
      "P Q S R"
    ],
    "correctIndex": 1,
    "explanation": "Flaw of tangled monoliths (P) -> Pitfall of premature microservices (\"Yet\", Q) -> Middle-ground solution (R: modular monolith) -> Future evolution (\"then extract... only when\", S): P Q R S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "HARD",
    "statement": "Arrange sentences P, Q, R, S logically:\nP: Without calibrated confidence scores, automated medical triage systems risk overwhelming doctors with false alarms.\nQ: High recall ensures critical emergencies are rarely missed during busy emergency-room shifts.\nR: Striking the right clinical threshold therefore demands balancing sensitivity against alert precision.\nS: Conversely, excessive precision thresholds might quietly overlook atypical early symptoms.",
    "options": [
      "S Q P R",
      "P Q S R",
      "Q S P R",
      "Q S R P"
    ],
    "correctIndex": 2,
    "explanation": "Benefit of high recall (Q) -> Opposite trade-off (\"Conversely\", S: excessive precision overlooks symptoms) -> Cost of uncalibrated recall/alarms (P) -> Synthesis (\"therefore demands balancing\", R): Q S P R."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "EASY",
    "statement": "Trowel : Mason :: Awl : ?",
    "options": [
      "Cobbler",
      "Astronomer",
      "Pharmacist",
      "Conductor"
    ],
    "correctIndex": 0,
    "explanation": "Tool–Worker relationship: a mason uses a trowel to spread mortar; a cobbler (shoemaker) uses an awl to pierce leather."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "EASY",
    "statement": "Stanza : Poem :: Act : ?",
    "options": [
      "Novel",
      "Play",
      "Symphony",
      "Sculpture"
    ],
    "correctIndex": 1,
    "explanation": "Part–Whole relationship: a poem is divided into stanzas; a theatrical play is divided into acts."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "EASY",
    "statement": "Drizzle : Downpour :: Breeze : ?",
    "options": [
      "Frost",
      "Mist",
      "Gale",
      "Drought"
    ],
    "correctIndex": 2,
    "explanation": "Degree-of-Intensity relationship: a downpour is an intense form of drizzle (rain); a gale is an intense form of breeze (wind)."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "EASY",
    "statement": "Friction : Heat :: Drought : ?",
    "options": [
      "Monsoon",
      "Tide",
      "Glacier",
      "Famine"
    ],
    "correctIndex": 3,
    "explanation": "Cause–Effect relationship: friction generates heat; prolonged drought causes crop failure and famine."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "EASY",
    "statement": "Whale : Mammal :: Salamander : ?",
    "options": [
      "Amphibian",
      "Reptile",
      "Arachnid",
      "Crustacean"
    ],
    "correctIndex": 0,
    "explanation": "Taxonomy (Member–Class) relationship: a whale belongs to the class Mammal; a salamander belongs to the class Amphibian."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "EASY",
    "statement": "Ohm : Electrical Resistance :: Pascal : ?",
    "options": [
      "Electric Current",
      "Pressure",
      "Luminosity",
      "Magnetic Flux"
    ],
    "correctIndex": 1,
    "explanation": "SI Unit–Physical Quantity relationship: ohm is the SI unit of electrical resistance; pascal (N/m²) is the SI unit of pressure."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "EASY",
    "statement": "Lucid : Obscure :: Frugal : ?",
    "options": [
      "Thrifty",
      "Modest",
      "Extravagant",
      "Prudent"
    ],
    "correctIndex": 2,
    "explanation": "Antonym relationship: lucid (clear) is the opposite of obscure; frugal (economical) is the opposite of extravagant."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "EASY",
    "statement": "Olive Branch : Peace :: Scales : ?",
    "options": [
      "Conquest",
      "Famine",
      "Voyage",
      "Justice"
    ],
    "correctIndex": 3,
    "explanation": "Symbol–Concept relationship: an olive branch symbolizes peace; balanced scales symbolize justice."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "EASY",
    "statement": "Palette : Painter :: Anvil : ?",
    "options": [
      "Blacksmith",
      "Florist",
      "Librarian",
      "Accountant"
    ],
    "correctIndex": 0,
    "explanation": "Equipment–Artisan relationship: a painter works with a palette; a blacksmith shapes metal on an anvil."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "EASY",
    "statement": "Hygrometer : Humidity :: Barometer : ?",
    "options": [
      "Wind Direction",
      "Atmospheric Pressure",
      "Seismic Magnitude",
      "Solar Radiation"
    ],
    "correctIndex": 1,
    "explanation": "Measuring Instrument–Quantity relationship: a hygrometer measures humidity; a barometer measures atmospheric pressure."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "EASY",
    "statement": "Petal : Flower :: Spoke : ?",
    "options": [
      "Engine",
      "Anchor",
      "Wheel",
      "Sail"
    ],
    "correctIndex": 2,
    "explanation": "Part–Whole relationship: a petal is a radial part of a flower; a spoke is a radial part of a wheel."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Entomology : Insects :: Mycology : ?",
    "options": [
      "Mosses",
      "Fossils",
      "Reptiles",
      "Fungi"
    ],
    "correctIndex": 3,
    "explanation": "Scientific Discipline–Subject relationship: entomology is the study of insects; mycology is the study of fungi (paleontology studies fossils, herpetology studies reptiles)."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Simmer : Boil :: Fondness : ?",
    "options": [
      "Adoration",
      "Indifference",
      "Aversion",
      "Skepticism"
    ],
    "correctIndex": 0,
    "explanation": "Degree-of-Intensity relationship: boiling is a higher intensity of simmering; adoration is a higher intensity of fondness."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Granite : Igneous Rock :: Marble : ?",
    "options": [
      "Sedimentary Rock",
      "Metamorphic Rock",
      "Volcanic Ash",
      "Mineral Ore"
    ],
    "correctIndex": 1,
    "explanation": "Geological Taxonomy: granite is an igneous rock formed from cooled magma; marble is a metamorphic rock formed from recrystallized limestone."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Primary Key : Uniqueness :: Foreign Key : ?",
    "options": [
      "Disk Compression",
      "Password Hashing",
      "Referential Integrity",
      "Query Caching"
    ],
    "correctIndex": 2,
    "explanation": "Database Constraint–Purpose relationship: a primary key enforces row uniqueness; a foreign key enforces referential integrity across related tables."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Laconic : Terse :: Gregarious : ?",
    "options": [
      "Reclusive",
      "Hostile",
      "Pompous",
      "Sociable"
    ],
    "correctIndex": 3,
    "explanation": "Synonym relationship: laconic means terse (using very few words); gregarious means sociable (fond of company)."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "DNS : Domain Name to IP :: DHCP : ?",
    "options": [
      "Dynamic IP Assignment",
      "Packet Encryption",
      "File Compression",
      "Email Forwarding"
    ],
    "correctIndex": 0,
    "explanation": "Network Protocol–Function relationship: DNS resolves domain names to IP addresses; DHCP dynamically assigns IP configuration to hosts."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Cartographer : Map :: Lexicographer : ?",
    "options": [
      "Symphony",
      "Dictionary",
      "Blueprint",
      "Sculpture"
    ],
    "correctIndex": 1,
    "explanation": "Creator–Work relationship: a cartographer compiles maps; a lexicographer compiles dictionaries."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Choose the pair that exhibits the same relationship as \"Scabbard : Sword\":",
    "options": [
      "Quiver : Bowstring",
      "Pedestal : Column",
      "Holster : Pistol",
      "Hilt : Blade"
    ],
    "correctIndex": 2,
    "explanation": "Protective Sheath/Container–Weapon relationship: a scabbard holds and shields a sword; a holster holds and shields a pistol (a quiver holds arrows, not bowstrings)."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Antidote : Poison :: Firewall : ?",
    "options": [
      "Compiler Warning",
      "Disk Partition",
      "Power Surge",
      "Unauthorized Traffic"
    ],
    "correctIndex": 3,
    "explanation": "Countermeasure–Threat relationship: an antidote neutralizes poison; a firewall blocks unauthorized network traffic."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Candid : Deceitful :: Altruistic : ?",
    "options": [
      "Selfish",
      "Generous",
      "Courteous",
      "Diligent"
    ],
    "correctIndex": 0,
    "explanation": "Antonym relationship: candid (honest/open) is opposite to deceitful; altruistic (selfless) is opposite to selfish."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Farad : Capacitance :: Henry : ?",
    "options": [
      "Conductance",
      "Inductance",
      "Resistance",
      "Charge"
    ],
    "correctIndex": 1,
    "explanation": "SI Unit–Electrical Property relationship: farad measures capacitance; henry measures inductance (siemens measures conductance, coulomb measures charge)."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Wheat : Cereal :: Chickpea : ?",
    "options": [
      "Tuber",
      "Citrus",
      "Legume",
      "Conifer"
    ],
    "correctIndex": 2,
    "explanation": "Botanical Classification: wheat is classified as a cereal grain; chickpea (garbanzo) is classified as a legume."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Choose the pair that shares the primary relationship of \"Odometer : Distance\":",
    "options": [
      "Compass : Altitude",
      "Thermostat : Rainfall",
      "Chronometer : Weight",
      "Tachometer : Rotational Speed"
    ],
    "correctIndex": 3,
    "explanation": "Instrument–Measured Quantity: an odometer measures distance traveled; a tachometer measures rotational speed (RPM)."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Symmetric Encryption : Shared Secret :: Asymmetric Encryption : ?",
    "options": [
      "Public-Private Key Pair",
      "Unencrypted Plaintext",
      "Round-Robin Scheduling",
      "Parity Bit Check"
    ],
    "correctIndex": 0,
    "explanation": "Cryptography Mechanism–Key Model: symmetric encryption uses a single shared secret key; asymmetric encryption uses a mathematically linked public-private key pair."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Preamble : Constitution :: Prologue : ?",
    "options": [
      "Index",
      "Novel",
      "Footnote",
      "Bibliography"
    ],
    "correctIndex": 1,
    "explanation": "Introductory Section–Document: a preamble introduces a constitution; a prologue introduces a literary work or novel (footnotes/indexes/bibliographies are reference elements, not the full work)."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Apprehension : Terror :: Annoyance : ?",
    "options": [
      "Serenity",
      "Curiosity",
      "Fury",
      "Fatigue"
    ],
    "correctIndex": 2,
    "explanation": "Degree-of-Intensity relationship: terror is an extreme degree of apprehension; fury is an extreme degree of annoyance."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Silt : River :: Moraine : ?",
    "options": [
      "Volcano",
      "Desert Dune",
      "Coral Reef",
      "Glacier"
    ],
    "correctIndex": 3,
    "explanation": "Deposited Material–Geological Agent: silt is sediment deposited by a river; a moraine is debris deposited by a moving glacier."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "HARD",
    "statement": "Deadlock : Circular Wait :: Race Condition : ?",
    "options": [
      "Unsynchronized Shared State",
      "Read-Only Memory",
      "Static Type Checking",
      "Deterministic Sort"
    ],
    "correctIndex": 0,
    "explanation": "Concurrency Failure–Root Cause: deadlock arises from circular wait on locks; a race condition arises from unsynchronized concurrent access to shared mutable state."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "HARD",
    "statement": "Choose the pair matching the relationship in \"Exacerbate : Ameliorate\":",
    "options": [
      "Proliferate : Multiply",
      "Aggravate : Alleviate",
      "Corroborate : Substantiate",
      "Disseminate : Broadcast"
    ],
    "correctIndex": 1,
    "explanation": "Antonym pair (worsen vs. improve): exacerbate (make worse) ↔ ameliorate (make better); aggravate ↔ alleviate has the exact same meaning and opposition. The other three pairs are synonyms."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "HARD",
    "statement": "Paging : Memory Fragmentation :: Load Balancing : ?",
    "options": [
      "Syntax Parsing",
      "Disk Defragmentation",
      "Server Overload",
      "Schema Normalization"
    ],
    "correctIndex": 2,
    "explanation": "Mitigation–Problem relationship: paging mitigates external memory fragmentation; load balancing mitigates individual server overload."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "HARD",
    "statement": "Profligate : Thrifty :: Garrulous : ?",
    "options": [
      "Verbose",
      "Eloquent",
      "Boisterous",
      "Reticent"
    ],
    "correctIndex": 3,
    "explanation": "Antonym relationship: profligate (recklessly wasteful) is opposite to thrifty; garrulous (excessively talkative) is opposite to reticent (reserved/quiet)."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "HARD",
    "statement": "Choose the pair that mirrors the relationship of \"Iconoclast : Tradition\":",
    "options": [
      "Maverick : Orthodoxy",
      "Sybarite : Luxury",
      "Philanthropist : Charity",
      "Pedant : Accuracy"
    ],
    "correctIndex": 0,
    "explanation": "Challenger–Target relationship: an iconoclast challenges or attacks cherished traditions; a maverick breaks away from prevailing orthodoxy. The other pairs depict practitioners who embrace their objects."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "HARD",
    "statement": "CAP Theorem : Consistency vs. Availability :: ACID : ?",
    "options": [
      "Network Packet Routing",
      "Transactional Guarantees",
      "Graphics Rendering",
      "Garbage Collection"
    ],
    "correctIndex": 1,
    "explanation": "Distributed/Database Principle–Scope: CAP theorem characterizes trade-offs between consistency and availability under partitions; ACID defines database transactional guarantees (Atomicity, Consistency, Isolation, Durability)."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "HARD",
    "statement": "Euphemism : Harshness :: Parody : ?",
    "options": [
      "Gravity of Tragedy",
      "Clarity of Grammar",
      "Pretension of Original",
      "Accuracy of History"
    ],
    "correctIndex": 2,
    "explanation": "Literary Device–Effect/Target: a euphemism softens harshness; a parody satirizes the pretension or style of an original work."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "HARD",
    "statement": "Choose the pair matching \"Veneer : Core\":",
    "options": [
      "Foundation : Roof",
      "Kernel : Shell",
      "Anchor : Hull",
      "Facade : Interior"
    ],
    "correctIndex": 3,
    "explanation": "Outer Surface–Underlying Substance: a veneer is a thin outer layer covering a core; a facade is the outer front covering an interior."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "HARD",
    "statement": "Overfitting : High Variance :: Underfitting : ?",
    "options": [
      "High Bias",
      "Zero Loss",
      "Feature Scaling",
      "Cross-Validation"
    ],
    "correctIndex": 0,
    "explanation": "Machine Learning Error–Statistical Source: overfitting corresponds to high variance (memorizing noise); underfitting corresponds to high bias (oversimplified model assumptions)."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "HARD",
    "statement": "Panacea : Ailment :: Silver Bullet : ?",
    "options": [
      "Routine Maintenance",
      "Complex Problem",
      "Minor Typo",
      "Linear Scan"
    ],
    "correctIndex": 1,
    "explanation": "Universal Cure–Target (Idiomatic/Technical Analogy): a panacea is a supposed cure-all for every ailment; a silver bullet is a supposed effortless cure-all for a complex problem."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "EASY",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 180 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:206.99999999999997px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"23.88\" y1=\"45\" x2=\"63.48\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"63.48,45 59.141,47.484 59.141,42.516\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 168,12 168,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 135,78 168,78 168,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"153.48\" cy=\"30.48\" r=\"3.63\" fill=\"#0F172A\"/><circle cx=\"153.48\" cy=\"59.52\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"25.92\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"54.08\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"25.92\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"54.08\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"57.92\" cy=\"25.92\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"54.08\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"25.92\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"54.08\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"50.24\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"50.24\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"29.76\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"29.76\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"54.752\" y=\"22.752\" width=\"6.336\" height=\"6.336\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"54.08\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"18.912\" y=\"22.752\" width=\"6.336\" height=\"6.336\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"54.08\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 1,
    "explanation": "Step 1: left half folded right along center vertical line. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "EASY",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 180 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:206.99999999999997px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"45\" x2=\"78\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"45\" y1=\"66.12\" x2=\"45\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"45,26.52 47.484,30.859 42.516,30.859\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,12 168,45 102,45 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,45 168,12 102,12 102,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><rect x=\"116.071\" y=\"25.411\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/><polygon points=\"149.52,23.715 154.305,28.5 149.52,33.285 144.735,28.5\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"21.645\" y=\"21.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"54.08,19.36 58.72,24 54.08,28.64 49.44,24\" fill=\"#0F172A\"/><rect x=\"52.365\" y=\"21.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"25.92,19.36 30.560000000000002,24 25.92,28.64 21.28,24\" fill=\"#0F172A\"/><rect x=\"21.645\" y=\"53.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"54.08,51.36 58.72,56 54.08,60.64 49.44,56\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"21.005\" y=\"21.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"24,49.44 28.64,54.08 24,58.72 19.36,54.08\" fill=\"#0F172A\"/><rect x=\"53.005\" y=\"21.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"56,49.44 60.64,54.08 56,58.72 51.36,54.08\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"21.645\" y=\"21.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"54.08,19.36 58.72,24 54.08,28.64 49.44,24\" fill=\"#0F172A\"/><rect x=\"21.645\" y=\"53.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"54.08,51.36 58.72,56 54.08,60.64 49.44,56\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"53.005\" y=\"52.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"56,21.28 60.64,25.92 56,30.560000000000002 51.36,25.92\" fill=\"#0F172A\"/><rect x=\"21.005\" y=\"52.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"24,21.28 28.64,25.92 24,30.560000000000002 19.36,25.92\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 2,
    "explanation": "Step 1: bottom half folded up along center horizontal line. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "EASY",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 180 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:206.99999999999997px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"12\" x2=\"78\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"63.48\" y1=\"30.48\" x2=\"30.48\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"30.48,63.48 31.791,58.655 35.305,62.169\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"102,12 168,78 102,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"102,78 168,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"118.5\" cy=\"59.52\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"24\" cy=\"54.08\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"56\" cy=\"54.08\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"24\" cy=\"25.92\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"25.92\" cy=\"56\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"56\" cy=\"25.92\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"56\" cy=\"54.08\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"25.92\" cy=\"24\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"24\" cy=\"54.08\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"54.08\" cy=\"24\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 3,
    "explanation": "Step 1: top-right corner folded diagonally down-left across main diagonal. Unfolding reverses each crease in opposite order across every covered layer, producing 2 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "EASY",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 180 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:206.99999999999997px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"78\" x2=\"78\" y2=\"12\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"26.52\" y1=\"26.52\" x2=\"61.5\" y2=\"61.5\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"61.5,61.5 56.675,60.189 60.189,56.675\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,12 168,78 102,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,12 102,78 168,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><rect x=\"150.391\" y=\"59.071\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"54.925\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><rect x=\"20.365\" y=\"19.085\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"54.925\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><rect x=\"19.085\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><rect x=\"54.925\" y=\"20.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"53.645\" y=\"54.925\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><rect x=\"19.085\" y=\"20.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"19.085\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"19.085\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "Step 1: top-left corner folded down-right across anti-diagonal. Unfolding reverses each crease in opposite order across every covered layer, producing 2 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "EASY",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 180 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:206.99999999999997px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"66.12\" y1=\"45\" x2=\"26.52\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"26.52,45 30.859,42.516 30.859,47.484\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 135,78 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 102,12 102,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><rect x=\"110.791\" y=\"41.911\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/><circle cx=\"125.76\" cy=\"26.52\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"16.525\" y=\"37.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"37.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"37.005\" y=\"16.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"37.005\" y=\"57.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"16.525\" y=\"37.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"37.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"37.005\" y=\"57.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"37.005\" y=\"16.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 2,
    "explanation": "Step 1: right half folded left along center vertical line. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "EASY",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 180 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:206.99999999999997px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"45\" x2=\"78\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"45\" y1=\"23.88\" x2=\"45\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"45,63.48 42.516,59.141 47.484,59.141\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,45 168,78 102,78 102,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,78 168,45 102,45 102,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,61.33500000000001 139.785,66.12 135,70.905 130.215,66.12\" fill=\"#0F172A\"/><circle cx=\"115.2\" cy=\"54.9\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"40,55.839999999999996 44.64,60.48 40,65.11999999999999 35.36,60.48\" fill=\"#0F172A\"/><circle cx=\"20.8\" cy=\"49.6\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"59.2\" cy=\"49.6\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"40,14.879999999999999 44.64,19.52 40,24.16 35.36,19.52\" fill=\"#0F172A\"/><circle cx=\"20.8\" cy=\"30.4\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"40,55.839999999999996 44.64,60.48 40,65.11999999999999 35.36,60.48\" fill=\"#0F172A\"/><circle cx=\"20.8\" cy=\"49.6\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"40,14.879999999999999 44.64,19.52 40,24.16 35.36,19.52\" fill=\"#0F172A\"/><circle cx=\"20.8\" cy=\"30.4\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"60.48,35.36 65.11999999999999,40 60.48,44.64 55.839999999999996,40\" fill=\"#0F172A\"/><circle cx=\"49.6\" cy=\"20.8\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"19.52,35.36 24.16,40 19.52,44.64 14.879999999999999,40\" fill=\"#0F172A\"/><circle cx=\"30.4\" cy=\"20.8\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"19.52,35.36 24.16,40 19.52,44.64 14.879999999999999,40\" fill=\"#0F172A\"/><circle cx=\"30.4\" cy=\"59.2\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"60.48,35.36 65.11999999999999,40 60.48,44.64 55.839999999999996,40\" fill=\"#0F172A\"/><circle cx=\"49.6\" cy=\"59.2\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 1,
    "explanation": "Step 1: top half folded down along center horizontal line. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "EASY",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 180 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:206.99999999999997px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"23.88\" y1=\"45\" x2=\"63.48\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"63.48,45 59.141,47.484 59.141,42.516\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 168,12 168,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 135,78 168,78 168,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"144.24,25.2 153.48,25.2 153.48,34.44\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"48.96,20.8 57.92,20.8 57.92,29.76\" fill=\"#0F172A\"/><polygon points=\"31.04,20.8 22.08,20.8 22.08,29.76\" fill=\"#0F172A\"/><polygon points=\"48.96,59.2 57.92,59.2 57.92,50.24\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"20.8,48.96 20.8,57.92 29.76,57.92\" fill=\"#0F172A\"/><polygon points=\"20.8,31.04 20.8,22.08 29.76,22.08\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"59.2,31.04 59.2,22.08 50.24,22.08\" fill=\"#0F172A\"/><polygon points=\"59.2,48.96 59.2,57.92 50.24,57.92\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"48.96,20.8 57.92,20.8 57.92,29.76\" fill=\"#0F172A\"/><polygon points=\"31.04,20.8 22.08,20.8 22.08,29.76\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 3,
    "explanation": "Step 1: left half folded right along center vertical line. Unfolding reverses each crease in opposite order across every covered layer, producing 2 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "EASY",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 180 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:206.99999999999997px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"45\" x2=\"78\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"45\" y1=\"66.12\" x2=\"45\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"45,26.52 47.484,30.859 42.516,30.859\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,12 168,45 102,45 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,45 168,12 102,12 102,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"116.52\" cy=\"23.88\" r=\"3.63\" fill=\"#0F172A\"/><rect x=\"131.911\" y=\"31.351\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"22.08\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"37.005\" y=\"26.765\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"37.005\" y=\"47.245\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"22.08\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"37.005\" y=\"26.765\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"37.005\" y=\"47.245\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"19.52\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"26.765\" y=\"37.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"60.48\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"47.245\" y=\"37.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"60.48\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"47.245\" y=\"37.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"19.52\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"26.765\" y=\"37.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "Step 1: bottom half folded up along center horizontal line. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "EASY",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 180 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:206.99999999999997px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"12\" x2=\"78\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"26.52\" y1=\"59.52\" x2=\"59.52\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"59.52,26.52 58.209,31.345 54.695,27.831\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,12 168,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"102,12 168,78 168,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><rect x=\"153.031\" y=\"47.191\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/><circle cx=\"142.92\" cy=\"23.88\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"57.485\" y=\"42.125\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"47.68\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"16.525\" y=\"42.125\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"32.32\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"31.885\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"47.68\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"57.485\" y=\"42.125\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"47.68\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"42.125\" y=\"57.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"19.52\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"31.885\" y=\"16.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"60.48\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"16.525\" y=\"31.885\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"32.32\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"16.525\" y=\"42.125\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"32.32\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"31.885\" y=\"57.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"60.48\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 1,
    "explanation": "Step 1: bottom-left corner folded diagonally up-right across main diagonal. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "EASY",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 180 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:206.99999999999997px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"12\" x2=\"78\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"63.48\" y1=\"30.48\" x2=\"30.48\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"30.48,63.48 31.791,58.655 35.305,62.169\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"102,12 168,78 102,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"102,78 168,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"113.88,46.815 118.66499999999999,51.6 113.88,56.385000000000005 109.095,51.6\" fill=\"#0F172A\"/><circle cx=\"129.72\" cy=\"66.12\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"19.52,41.76 24.16,46.4 19.52,51.04 14.879999999999999,46.4\" fill=\"#0F172A\"/><circle cx=\"34.88\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"60.48,41.76 65.11999999999999,46.4 60.48,51.04 55.839999999999996,46.4\" fill=\"#0F172A\"/><circle cx=\"45.12\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"19.52,28.96 24.16,33.6 19.52,38.24 14.879999999999999,33.6\" fill=\"#0F172A\"/><circle cx=\"34.88\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"33.6,55.839999999999996 38.24,60.48 33.6,65.11999999999999 28.96,60.48\" fill=\"#0F172A\"/><circle cx=\"19.52\" cy=\"45.12\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"60.48,28.96 65.11999999999999,33.6 60.48,38.24 55.839999999999996,33.6\" fill=\"#0F172A\"/><circle cx=\"45.12\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"19.52,41.76 24.16,46.4 19.52,51.04 14.879999999999999,46.4\" fill=\"#0F172A\"/><circle cx=\"34.88\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"46.4,14.879999999999999 51.04,19.52 46.4,24.16 41.76,19.52\" fill=\"#0F172A\"/><circle cx=\"60.48\" cy=\"34.88\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"60.48,41.76 65.11999999999999,46.4 60.48,51.04 55.839999999999996,46.4\" fill=\"#0F172A\"/><circle cx=\"45.12\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"33.6,14.879999999999999 38.24,19.52 33.6,24.16 28.96,19.52\" fill=\"#0F172A\"/><circle cx=\"19.52\" cy=\"34.88\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 2,
    "explanation": "Step 1: top-right corner folded diagonally down-left across main diagonal. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "EASY",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 180 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:206.99999999999997px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"78\" x2=\"78\" y2=\"12\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"63.48\" y1=\"63.48\" x2=\"28.5\" y2=\"28.5\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"28.5,28.5 33.325,29.811 29.811,33.325\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,12 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,12 102,12 102,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"113.88\" cy=\"23.88\" r=\"3.63\" fill=\"#0F172A\"/><polygon points=\"129.72,27.015 134.505,31.8 129.72,36.585 124.935,31.8\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"19.52\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"34.88,22.56 39.52,27.2 34.88,31.84 30.240000000000002,27.2\" fill=\"#0F172A\"/><circle cx=\"60.48\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"52.8,40.48 57.44,45.12 52.8,49.76 48.16,45.12\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"19.52\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"34.88,22.56 39.52,27.2 34.88,31.84 30.240000000000002,27.2\" fill=\"#0F172A\"/><circle cx=\"60.48\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"45.12,22.56 49.76,27.2 45.12,31.84 40.48,27.2\" fill=\"#0F172A\"/><circle cx=\"19.52\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"34.88,48.16 39.52,52.8 34.88,57.44 30.240000000000002,52.8\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"19.52\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"27.2,30.240000000000002 31.84,34.88 27.2,39.52 22.56,34.88\" fill=\"#0F172A\"/><circle cx=\"60.48\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"45.12,48.16 49.76,52.8 45.12,57.44 40.48,52.8\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"60.48\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"45.12,22.56 49.76,27.2 45.12,31.84 40.48,27.2\" fill=\"#0F172A\"/><circle cx=\"19.52\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"27.2,40.48 31.84,45.12 27.2,49.76 22.56,45.12\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "Step 1: bottom-right corner folded up-left across anti-diagonal. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"66.12\" y1=\"45\" x2=\"26.52\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"26.52,45 30.859,42.516 30.859,47.484\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 135,78 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 102,12 102,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"23.88\" x2=\"135\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,63.48 132.516,59.141 137.484,59.141\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"225,45 225,78 192,78 192,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 192,45 192,78 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,45 192,78 225,78 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,78 192,45 225,45 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><rect x=\"199.471\" y=\"49.831\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/><circle cx=\"215.76\" cy=\"68.76\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"15.245\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"58.765\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"15.245\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"15.245\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"16.96\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"44.685\" y=\"15.245\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"63.04\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"29.325\" y=\"15.245\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"16.96\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"44.685\" y=\"58.765\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"63.04\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"29.325\" y=\"58.765\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"16.96\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"15.245\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"15.245\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"16.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"58.765\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"58.765\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"16.96\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 3,
    "explanation": "Step 1: right half folded left along center vertical line; Step 2: top half folded down along center horizontal line. Unfolding reverses each crease in opposite order across every covered layer, producing 8 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"23.88\" y1=\"45\" x2=\"63.48\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"63.48,45 59.141,47.484 59.141,42.516\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 168,12 168,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 135,78 168,78 168,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"23.88\" x2=\"135\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,63.48 132.516,59.141 137.484,59.141\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,45 258,78 225,78 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,78 258,45 225,45 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 225,78 258,78 258,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 258,45 258,78 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"247.44\" cy=\"67.44\" r=\"3.63\" fill=\"#0F172A\"/><polygon points=\"232.92,49.455 237.70499999999998,54.24 232.92,59.025000000000006 228.135,54.24\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"61.76\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"47.68,44.32 52.32,48.96 47.68,53.6 43.04,48.96\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"47.68,26.4 52.32,31.04 47.68,35.68 43.04,31.04\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"32.32,44.32 36.96,48.96 32.32,53.6 27.68,48.96\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"32.32,26.4 36.96,31.04 32.32,35.68 27.68,31.04\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"61.76\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"47.68,44.32 52.32,48.96 47.68,53.6 43.04,48.96\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"32.32,44.32 36.96,48.96 32.32,53.6 27.68,48.96\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"61.76\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"47.68,44.32 52.32,48.96 47.68,53.6 43.04,48.96\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"47.68,26.4 52.32,31.04 47.68,35.68 43.04,31.04\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"61.76\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"48.96,43.04 53.6,47.68 48.96,52.32 44.32,47.68\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"31.04,43.04 35.68,47.68 31.04,52.32 26.4,47.68\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"48.96,27.68 53.6,32.32 48.96,36.96 44.32,32.32\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"31.04,27.68 35.68,32.32 31.04,36.96 26.4,32.32\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "Step 1: left half folded right along center vertical line; Step 2: top half folded down along center horizontal line. Unfolding reverses each crease in opposite order across every covered layer, producing 8 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"66.12\" y1=\"45\" x2=\"26.52\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"26.52,45 30.859,42.516 30.859,47.484\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 135,78 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 102,12 102,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"66.12\" x2=\"135\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,26.52 137.484,30.859 132.516,30.859\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"225,45 192,45 192,12 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 225,12 192,12 192,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,12 192,45 225,45 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,45 192,12 225,12 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"203.88,19.095 208.665,23.88 203.88,28.665 199.095,23.88\" fill=\"#0F172A\"/><rect x=\"212.671\" y=\"31.351\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"19.52,14.879999999999999 24.16,19.52 19.52,24.16 14.879999999999999,19.52\" fill=\"#0F172A\"/><rect x=\"28.045\" y=\"26.765\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"60.48,14.879999999999999 65.11999999999999,19.52 60.48,24.16 55.839999999999996,19.52\" fill=\"#0F172A\"/><rect x=\"45.965\" y=\"26.765\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"19.52,14.879999999999999 24.16,19.52 19.52,24.16 14.879999999999999,19.52\" fill=\"#0F172A\"/><rect x=\"28.045\" y=\"26.765\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"19.52,55.839999999999996 24.16,60.48 19.52,65.11999999999999 14.879999999999999,60.48\" fill=\"#0F172A\"/><rect x=\"28.045\" y=\"47.245\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"60.48,14.879999999999999 65.11999999999999,19.52 60.48,24.16 55.839999999999996,19.52\" fill=\"#0F172A\"/><rect x=\"45.965\" y=\"26.765\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"60.48,55.839999999999996 65.11999999999999,60.48 60.48,65.11999999999999 55.839999999999996,60.48\" fill=\"#0F172A\"/><rect x=\"45.965\" y=\"47.245\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"19.52,14.879999999999999 24.16,19.52 19.52,24.16 14.879999999999999,19.52\" fill=\"#0F172A\"/><rect x=\"28.045\" y=\"26.765\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"19.52,55.839999999999996 24.16,60.48 19.52,65.11999999999999 14.879999999999999,60.48\" fill=\"#0F172A\"/><rect x=\"28.045\" y=\"47.245\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"19.52,14.879999999999999 24.16,19.52 19.52,24.16 14.879999999999999,19.52\" fill=\"#0F172A\"/><rect x=\"26.765\" y=\"28.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"60.48,14.879999999999999 65.11999999999999,19.52 60.48,24.16 55.839999999999996,19.52\" fill=\"#0F172A\"/><rect x=\"47.245\" y=\"28.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"19.52,55.839999999999996 24.16,60.48 19.52,65.11999999999999 14.879999999999999,60.48\" fill=\"#0F172A\"/><rect x=\"26.765\" y=\"45.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"60.48,55.839999999999996 65.11999999999999,60.48 60.48,65.11999999999999 55.839999999999996,60.48\" fill=\"#0F172A\"/><rect x=\"47.245\" y=\"45.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 1,
    "explanation": "Step 1: right half folded left along center vertical line; Step 2: bottom half folded up along center horizontal line. Unfolding reverses each crease in opposite order across every covered layer, producing 8 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"23.88\" y1=\"45\" x2=\"63.48\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"63.48,45 59.141,47.484 59.141,42.516\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 168,12 168,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 135,78 168,78 168,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"66.12\" x2=\"135\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,26.52 137.484,30.859 132.516,30.859\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,12 258,45 225,45 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,45 258,12 225,12 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 258,45 258,12 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 225,12 258,12 258,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"226.32,43.68 234.24,43.68 226.32,35.76\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"41.28,38.72 48.96,38.72 41.28,31.04\" fill=\"#0F172A\"/><polygon points=\"38.72,38.72 31.04,38.72 38.72,31.04\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"41.28,38.72 48.96,38.72 41.28,31.04\" fill=\"#0F172A\"/><polygon points=\"41.28,41.28 48.96,41.28 41.28,48.96\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"41.28,38.72 48.96,38.72 41.28,31.04\" fill=\"#0F172A\"/><polygon points=\"41.28,41.28 48.96,41.28 41.28,48.96\" fill=\"#0F172A\"/><polygon points=\"38.72,38.72 31.04,38.72 38.72,31.04\" fill=\"#0F172A\"/><polygon points=\"38.72,41.28 31.04,41.28 38.72,48.96\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"47.68,43.84 55.36,43.84 47.68,36.16\" fill=\"#0F172A\"/><polygon points=\"32.32,43.84 24.64,43.84 32.32,36.16\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 2,
    "explanation": "Step 1: left half folded right along center vertical line; Step 2: bottom half folded up along center horizontal line. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"45\" x2=\"78\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"45\" y1=\"23.88\" x2=\"45\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"45,63.48 42.516,59.141 47.484,59.141\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,45 168,78 102,78 102,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,78 168,45 102,45 102,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"135\" y1=\"12\" x2=\"135\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"156.12\" y1=\"45\" x2=\"116.52\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"116.52,45 120.859,42.516 120.859,47.484\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"225,78 192,78 192,45 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,78 225,78 225,45 192,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 192,45 192,78 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,45 225,45 225,78 192,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"199.92,70.08 209.16,70.08 199.92,60.84\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"15.68,64.32 24.64,64.32 15.68,55.36\" fill=\"#0F172A\"/><polygon points=\"64.32,64.32 55.36,64.32 64.32,55.36\" fill=\"#0F172A\"/><polygon points=\"15.68,15.68 24.64,15.68 15.68,24.64\" fill=\"#0F172A\"/><polygon points=\"64.32,15.68 55.36,15.68 64.32,24.64\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"15.68,64.32 24.64,64.32 15.68,55.36\" fill=\"#0F172A\"/><polygon points=\"15.68,15.68 24.64,15.68 15.68,24.64\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"15.68,64.32 24.64,64.32 15.68,55.36\" fill=\"#0F172A\"/><polygon points=\"64.32,64.32 55.36,64.32 64.32,55.36\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"22.08,66.88 31.04,66.88 22.08,60.48\" fill=\"#0F172A\"/><polygon points=\"57.92,66.88 48.96,66.88 57.92,60.48\" fill=\"#0F172A\"/><polygon points=\"22.08,13.12 31.04,13.12 22.08,19.52\" fill=\"#0F172A\"/><polygon points=\"57.92,13.12 48.96,13.12 57.92,19.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "Step 1: top half folded down along center horizontal line; Step 2: right half folded left along center vertical line. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"45\" x2=\"78\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"45\" y1=\"66.12\" x2=\"45\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"45,26.52 47.484,30.859 42.516,30.859\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,12 168,45 102,45 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,45 168,12 102,12 102,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"135\" y1=\"12\" x2=\"135\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"113.88\" y1=\"45\" x2=\"153.48\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"153.48,45 149.141,47.484 149.141,42.516\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,45 225,45 225,12 258,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 258,45 258,12 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,12 225,12 225,45 258,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,12 258,12 258,45 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"232.92\" cy=\"22.56\" r=\"3.63\" fill=\"#0F172A\"/><circle cx=\"247.44\" cy=\"37.08\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"47.68\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"47.68\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"47.68\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"32.32\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"40\" cy=\"24.64\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"54.08\" cy=\"38.72\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"25.92\" cy=\"38.72\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"40\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"54.08\" cy=\"41.28\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"25.92\" cy=\"41.28\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"47.68\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"32.32\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"47.68\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"32.32\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 3,
    "explanation": "Step 1: bottom half folded up along center horizontal line; Step 2: left half folded right along center vertical line. Unfolding reverses each crease in opposite order across every covered layer, producing 8 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"45\" x2=\"78\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"45\" y1=\"66.12\" x2=\"45\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"45,26.52 47.484,30.859 42.516,30.859\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,12 168,45 102,45 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,45 168,12 102,12 102,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"135\" y1=\"12\" x2=\"135\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"156.12\" y1=\"45\" x2=\"116.52\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"116.52,45 120.859,42.516 120.859,47.484\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"225,45 192,45 192,12 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,45 225,45 225,12 192,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,12 192,12 192,45 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,12 225,12 225,45 192,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><rect x=\"202.111\" y=\"19.471\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/><circle cx=\"215.76\" cy=\"22.56\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"17.805\" y=\"15.245\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"17.805\" y=\"58.765\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"17.805\" y=\"15.245\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"56.205\" y=\"15.245\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"17.805\" y=\"58.765\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"56.205\" y=\"58.765\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"17.805\" y=\"15.245\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"56.205\" y=\"15.245\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"15.245\" y=\"17.805\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"15.245\" y=\"56.205\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"58.765\" y=\"17.805\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"58.765\" y=\"56.205\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 1,
    "explanation": "Step 1: bottom half folded up along center horizontal line; Step 2: right half folded left along center vertical line. Unfolding reverses each crease in opposite order across every covered layer, producing 8 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"34\" x2=\"78\" y2=\"34\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"45\" y1=\"18.6\" x2=\"45\" y2=\"43.68\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"45,43.68 42.516,39.341 47.484,39.341\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,33.978 168,78 102,78 102,33.978\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,56.022 168,34.044 102,34.044 102,56.022\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"56\" x2=\"168\" y2=\"56\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"71.4\" x2=\"135\" y2=\"46.32\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,46.32 137.484,50.659 132.516,50.659\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,56.022 192,56.022 192,33.978 258,33.978\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,55.956 258,33.978 192,33.978 192,55.956\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,56.022 258,34.044 192,34.044 192,56.022\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"207.84\" cy=\"42.36\" r=\"3.63\" fill=\"#0F172A\"/><rect x=\"239.071\" y=\"44.551\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"29.333\" x2=\"72\" y2=\"29.333\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"50.667\" x2=\"72\" y2=\"50.667\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"23.36\" cy=\"37.44\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"39.565\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"21.248\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"13.133\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"29.333\" x2=\"72\" y2=\"29.333\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"50.667\" x2=\"72\" y2=\"50.667\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"23.36\" cy=\"37.44\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"39.565\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"63.872\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"55.757\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"29.333\" x2=\"72\" y2=\"29.333\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"50.667\" x2=\"72\" y2=\"50.667\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"23.36\" cy=\"37.44\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"39.565\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"63.872\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"55.757\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"21.248\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"13.133\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"29.333\" x2=\"72\" y2=\"29.333\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"50.667\" x2=\"72\" y2=\"50.667\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"37.44\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"39.565\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"63.872\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"55.757\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"21.248\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"13.133\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 2,
    "explanation": "Step 1: top third folded down over middle third; Step 2: bottom third folded up over middle third. Unfolding reverses each crease in opposite order across every covered layer, producing 6 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"34\" y1=\"12\" x2=\"34\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"18.6\" y1=\"45\" x2=\"43.68\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"43.68,45 39.341,47.484 39.341,42.516\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"123.978,12 168,12 168,78 123.978,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"124.044,12 124.044,78 146.022,78 146.022,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"146\" y1=\"12\" x2=\"146\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"161.4\" y1=\"45\" x2=\"136.32\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"136.32,45 140.659,42.516 140.659,47.484\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"236.022,12 236.022,78 213.978,78 213.978,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"235.956,12 213.978,12 213.978,78 235.956,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"214.044,78 236.022,78 236.022,12 214.044,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"235.956,78 235.956,12 235.956,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"221.7,23.055 226.48499999999999,27.84 221.7,32.625 216.915,27.84\" fill=\"#0F172A\"/><rect x=\"218.611\" y=\"60.391\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"29.333\" y1=\"8\" x2=\"29.333\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"50.667\" y1=\"8\" x2=\"50.667\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"36.8,18.72 41.44,23.36 36.8,28 32.16,23.36\" fill=\"#0F172A\"/><rect x=\"33.805\" y=\"54.925\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"21.888,18.72 26.528000000000002,23.36 21.888,28 17.248,23.36\" fill=\"#0F172A\"/><rect x=\"18.893\" y=\"54.925\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"29.333\" y1=\"8\" x2=\"29.333\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"50.667\" y1=\"8\" x2=\"50.667\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"36.8,18.72 41.44,23.36 36.8,28 32.16,23.36\" fill=\"#0F172A\"/><rect x=\"33.805\" y=\"54.925\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"64.512,18.72 69.152,23.36 64.512,28 59.872,23.36\" fill=\"#0F172A\"/><rect x=\"61.517\" y=\"54.925\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"29.333\" y1=\"8\" x2=\"29.333\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"50.667\" y1=\"8\" x2=\"50.667\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"23.36,32.16 28,36.8 23.36,41.44 18.72,36.8\" fill=\"#0F172A\"/><rect x=\"54.925\" y=\"33.805\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"23.36,59.872 28,64.512 23.36,69.152 18.72,64.512\" fill=\"#0F172A\"/><rect x=\"54.925\" y=\"61.517\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"23.36,17.248 28,21.888 23.36,26.528000000000002 18.72,21.888\" fill=\"#0F172A\"/><rect x=\"54.925\" y=\"18.893\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"29.333\" y1=\"8\" x2=\"29.333\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"50.667\" y1=\"8\" x2=\"50.667\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"36.8,18.72 41.44,23.36 36.8,28 32.16,23.36\" fill=\"#0F172A\"/><rect x=\"33.805\" y=\"54.925\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"64.512,18.72 69.152,23.36 64.512,28 59.872,23.36\" fill=\"#0F172A\"/><rect x=\"61.517\" y=\"54.925\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"21.888,18.72 26.528000000000002,23.36 21.888,28 17.248,23.36\" fill=\"#0F172A\"/><rect x=\"18.893\" y=\"54.925\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 3,
    "explanation": "Step 1: left third folded inward over center third; Step 2: right third folded inward over center third. Unfolding reverses each crease in opposite order across every covered layer, producing 6 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"34\" x2=\"78\" y2=\"34\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"45\" y1=\"18.6\" x2=\"45\" y2=\"43.68\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"45,43.68 42.516,39.341 47.484,39.341\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,33.978 168,78 102,78 102,33.978\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,56.022 168,34.044 102,34.044 102,56.022\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"56\" x2=\"168\" y2=\"56\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"71.4\" x2=\"135\" y2=\"46.32\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,46.32 137.484,50.659 132.516,50.659\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,56.022 192,56.022 192,33.978 258,33.978\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,55.956 258,33.978 192,33.978 192,55.956\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,56.022 258,34.044 192,34.044 192,56.022\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"211.8,42.36 219.72,42.36 215.76,48.96\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"29.333\" x2=\"72\" y2=\"29.333\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"50.667\" x2=\"72\" y2=\"50.667\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"27.2,37.44 34.88,37.44 31.04,43.84\" fill=\"#0F172A\"/><polygon points=\"27.2,21.248 34.88,21.248 31.04,14.848\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"29.333\" x2=\"72\" y2=\"29.333\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"50.667\" x2=\"72\" y2=\"50.667\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"27.2,37.44 34.88,37.44 31.04,43.84\" fill=\"#0F172A\"/><polygon points=\"27.2,63.872 34.88,63.872 31.04,57.472\" fill=\"#0F172A\"/><polygon points=\"27.2,21.248 34.88,21.248 31.04,14.848\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"29.333\" x2=\"72\" y2=\"29.333\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"50.667\" x2=\"72\" y2=\"50.667\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"27.2,37.44 34.88,37.44 31.04,43.84\" fill=\"#0F172A\"/><polygon points=\"27.2,63.872 34.88,63.872 31.04,57.472\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"29.333\" x2=\"72\" y2=\"29.333\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"50.667\" x2=\"72\" y2=\"50.667\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"37.44,27.2 37.44,34.88 43.84,31.04\" fill=\"#0F172A\"/><polygon points=\"63.872,27.2 63.872,34.88 57.472,31.04\" fill=\"#0F172A\"/><polygon points=\"21.248,27.2 21.248,34.88 14.848,31.04\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 1,
    "explanation": "Step 1: top third folded down over middle third; Step 2: bottom third folded up over middle third. Unfolding reverses each crease in opposite order across every covered layer, producing 3 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"28.5\" y1=\"12\" x2=\"28.5\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"17.28\" y1=\"45\" x2=\"39.72\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"39.72,45 35.381,47.484 35.381,42.516\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"118.5,12 168,12 168,78 118.5,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"118.5,12 118.5,78 135,78 135,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"151.5\" y1=\"12\" x2=\"151.5\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"162.72\" y1=\"45\" x2=\"140.28\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"140.28,45 144.619,42.516 144.619,47.484\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"241.5,12 241.5,78 208.5,78 208.5,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"241.5,12 225,12 225,78 241.5,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"208.5,78 225,78 225,12 208.5,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"214.44\" cy=\"27.84\" r=\"3.63\" fill=\"#0F172A\"/><rect x=\"232.471\" y=\"59.071\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"24\" y1=\"8\" x2=\"24\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"56\" y1=\"8\" x2=\"56\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"29.76\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"47.245\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><rect x=\"58.765\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"24\" y1=\"8\" x2=\"24\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"56\" y1=\"8\" x2=\"56\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"29.76\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"47.245\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"24\" y1=\"8\" x2=\"24\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"56\" y1=\"8\" x2=\"56\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"29.76\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"47.245\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><rect x=\"58.765\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"24\" y1=\"8\" x2=\"24\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"56\" y1=\"8\" x2=\"56\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"23.36\" cy=\"29.76\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"47.245\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"58.765\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "Step 1: left quarter strip folded right along x = 1/4; Step 2: right quarter strip folded left along x = 3/4. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"28.5\" x2=\"78\" y2=\"28.5\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"45\" y1=\"17.28\" x2=\"45\" y2=\"39.72\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"45,39.72 42.516,35.381 47.484,35.381\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,28.5 168,78 102,78 102,28.5\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,45 168,28.5 102,28.5 102,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"61.5\" x2=\"168\" y2=\"61.5\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"72.72\" x2=\"135\" y2=\"50.28\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,50.28 137.484,54.619 132.516,54.619\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,61.5 192,61.5 192,28.5 258,28.5\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,61.5 258,45 192,45 192,61.5\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,28.5 192,28.5 192,45 258,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"207.84\" cy=\"34.44\" r=\"3.63\" fill=\"#0F172A\"/><polygon points=\"242.16,50.775000000000006 246.945,55.56 242.16,60.345 237.375,55.56\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"24\" x2=\"72\" y2=\"24\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"56\" x2=\"72\" y2=\"56\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"23.36\" cy=\"29.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"56.64,45.6 61.28,50.24 56.64,54.88 52,50.24\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"24\" x2=\"72\" y2=\"24\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"56\" x2=\"72\" y2=\"56\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"23.36\" cy=\"29.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"56.64,45.6 61.28,50.24 56.64,54.88 52,50.24\" fill=\"#0F172A\"/><polygon points=\"56.64,57.12 61.28,61.76 56.64,66.39999999999999 52,61.76\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"24\" x2=\"72\" y2=\"24\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"56\" x2=\"72\" y2=\"56\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"23.36\" cy=\"29.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"56.64,45.6 61.28,50.24 56.64,54.88 52,50.24\" fill=\"#0F172A\"/><polygon points=\"56.64,57.12 61.28,61.76 56.64,66.39999999999999 52,61.76\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"24\" x2=\"72\" y2=\"24\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"56\" x2=\"72\" y2=\"56\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"29.76\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"50.24,52 54.88,56.64 50.24,61.28 45.6,56.64\" fill=\"#0F172A\"/><polygon points=\"61.76,52 66.39999999999999,56.64 61.76,61.28 57.12,56.64\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 2,
    "explanation": "Step 1: top quarter strip folded down along y = 1/4; Step 2: bottom quarter strip folded up along y = 3/4. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"12\" x2=\"78\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"26.52\" y1=\"59.52\" x2=\"59.52\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"59.52,26.52 58.209,31.345 54.695,27.831\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,12 168,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"102,12 168,78 168,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"78\" x2=\"168\" y2=\"12\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"116.52\" y1=\"26.52\" x2=\"151.5\" y2=\"61.5\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"151.5,61.5 146.675,60.189 150.189,56.675\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,78 225,45 258,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,12 225,45 258,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 258,78 258,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 258,12 258,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"243.48\" cy=\"45\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"57.92\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"40\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"57.92\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"40\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"50.24\" cy=\"33.6\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"46.4\" cy=\"29.76\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"33.6\" cy=\"50.24\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"29.76\" cy=\"46.4\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"57.92\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"40\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"40\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 3,
    "explanation": "Step 1: bottom-left corner folded diagonally up-right across main diagonal; Step 2: top-left corner folded down-right across anti-diagonal. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"12\" x2=\"78\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"63.48\" y1=\"30.48\" x2=\"30.48\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"30.48,63.48 31.791,58.655 35.305,62.169\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"102,12 168,78 102,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"102,78 168,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"78\" x2=\"168\" y2=\"12\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"153.48\" y1=\"63.48\" x2=\"118.5\" y2=\"28.5\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"118.5,28.5 123.325,29.811 119.811,33.325\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"225,45 192,78 192,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 192,12 192,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,78 225,45 192,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,12 225,45 192,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"206.52\" cy=\"45\" r=\"3.63\" fill=\"#0F172A\"/><polygon points=\"214.44,32.295 219.225,37.08 214.44,41.864999999999995 209.655,37.08\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"22.08\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"29.76,27.68 34.4,32.32 29.76,36.96 25.12,32.32\" fill=\"#0F172A\"/><circle cx=\"40\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"32.32,25.12 36.96,29.76 32.32,34.4 27.68,29.76\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"22.08\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"29.76,27.68 34.4,32.32 29.76,36.96 25.12,32.32\" fill=\"#0F172A\"/><circle cx=\"40\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"47.68,45.6 52.32,50.24 47.68,54.88 43.04,50.24\" fill=\"#0F172A\"/><circle cx=\"40\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"32.32,25.12 36.96,29.76 32.32,34.4 27.68,29.76\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"50.24,43.04 54.88,47.68 50.24,52.32 45.6,47.68\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"22.08\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"29.76,27.68 34.4,32.32 29.76,36.96 25.12,32.32\" fill=\"#0F172A\"/><circle cx=\"40\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"47.68,45.6 52.32,50.24 47.68,54.88 43.04,50.24\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"57.92\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"50.24,27.68 54.88,32.32 50.24,36.96 45.6,32.32\" fill=\"#0F172A\"/><circle cx=\"40\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"32.32,45.6 36.96,50.24 32.32,54.88 27.68,50.24\" fill=\"#0F172A\"/><circle cx=\"40\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"47.68,25.12 52.32,29.76 47.68,34.4 43.04,29.76\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"29.76,43.04 34.4,47.68 29.76,52.32 25.12,47.68\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 1,
    "explanation": "Step 1: top-right corner folded diagonally down-left across main diagonal; Step 2: bottom-right corner folded up-left across anti-diagonal. Unfolding reverses each crease in opposite order across every covered layer, producing 8 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"78\" x2=\"78\" y2=\"12\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"63.48\" y1=\"63.48\" x2=\"28.5\" y2=\"28.5\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"28.5,28.5 33.325,29.811 29.811,33.325\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,12 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,12 102,12 102,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"12\" x2=\"168\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"116.52\" y1=\"59.52\" x2=\"149.52\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"149.52,26.52 148.209,31.345 144.695,27.831\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"225,45 192,12 258,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 258,12 192,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,12 225,45 258,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,12 258,12 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><rect x=\"221.911\" y=\"20.791\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/><circle cx=\"236.88\" cy=\"22.56\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"37.005\" y=\"16.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"51.52\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"16.525\" y=\"37.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"51.52\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"37.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"28.48\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"37.005\" y=\"57.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"28.48\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"37.005\" y=\"16.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"51.52\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"37.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"28.48\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"37.005\" y=\"16.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"51.52\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"16.525\" y=\"37.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"51.52\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"37.005\" y=\"16.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"28.48\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"37.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"51.52\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"16.525\" y=\"37.005\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"28.48\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"37.005\" y=\"57.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"51.52\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "Step 1: bottom-right corner folded up-left across anti-diagonal; Step 2: bottom-left corner folded diagonally up-right across main diagonal. Unfolding reverses each crease in opposite order across every covered layer, producing 8 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"66.12\" y1=\"45\" x2=\"26.52\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"26.52,45 30.859,42.516 30.859,47.484\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 135,78 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 102,12 102,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"118.5\" y1=\"12\" x2=\"118.5\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"107.28\" y1=\"45\" x2=\"129.72\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"129.72,45 125.381,47.484 125.381,42.516\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"225,78 208.5,78 208.5,12 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"208.5,78 225,78 225,12 208.5,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"208.5,12 208.5,78 225,78 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"208.5,12 225,12 225,78 208.5,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"215.76\" cy=\"27.84\" r=\"3.63\" fill=\"#0F172A\"/><rect x=\"212.671\" y=\"59.071\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"24\" y1=\"8\" x2=\"24\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"31.04\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"28.045\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"45.965\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"24\" y1=\"8\" x2=\"24\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"31.04\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"28.045\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"16.96\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"13.965\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"24\" y1=\"8\" x2=\"24\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"31.04\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"28.045\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"16.96\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"13.965\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"45.965\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"63.04\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"60.045\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"24\" y1=\"8\" x2=\"24\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"23.36\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"28.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"16.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"13.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"45.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"60.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 2,
    "explanation": "Step 1: right half folded left along center vertical line; Step 2: left quarter strip folded right along x = 1/4. Unfolding reverses each crease in opposite order across every covered layer, producing 8 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"45\" x2=\"78\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"45\" y1=\"23.88\" x2=\"45\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"45,63.48 42.516,59.141 47.484,59.141\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,45 168,78 102,78 102,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,78 168,45 102,45 102,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"61.5\" x2=\"168\" y2=\"61.5\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"72.72\" x2=\"135\" y2=\"50.28\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,50.28 137.484,54.619 132.516,54.619\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,61.5 192,61.5 192,45 258,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,61.5 258,45 192,45 192,61.5\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,61.5 258,45 192,45 192,61.5\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,61.5 192,61.5 192,45 258,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"207.84,48.135000000000005 212.625,52.92 207.84,57.705 203.055,52.92\" fill=\"#0F172A\"/><circle cx=\"242.16\" cy=\"52.92\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"56\" x2=\"72\" y2=\"56\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"23.36,43.04 28,47.68 23.36,52.32 18.72,47.68\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"23.36,27.68 28,32.32 23.36,36.96 18.72,32.32\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"56\" x2=\"72\" y2=\"56\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"23.36,43.04 28,47.68 23.36,52.32 18.72,47.68\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"23.36,59.67999999999999 28,64.32 23.36,68.96 18.72,64.32\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"64.32\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"56\" x2=\"72\" y2=\"56\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"47.68,18.72 52.32,23.36 47.68,28 43.04,23.36\" fill=\"#0F172A\"/><circle cx=\"47.68\" cy=\"56.64\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"64.32,18.72 68.96,23.36 64.32,28 59.67999999999999,23.36\" fill=\"#0F172A\"/><circle cx=\"64.32\" cy=\"56.64\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"32.32,18.72 36.96,23.36 32.32,28 27.68,23.36\" fill=\"#0F172A\"/><circle cx=\"32.32\" cy=\"56.64\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"15.68,18.72 20.32,23.36 15.68,28 11.04,23.36\" fill=\"#0F172A\"/><circle cx=\"15.68\" cy=\"56.64\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"56\" x2=\"72\" y2=\"56\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"23.36,43.04 28,47.68 23.36,52.32 18.72,47.68\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"23.36,59.67999999999999 28,64.32 23.36,68.96 18.72,64.32\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"64.32\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"23.36,27.68 28,32.32 23.36,36.96 18.72,32.32\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"23.36,11.04 28,15.68 23.36,20.32 18.72,15.68\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"15.68\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 3,
    "explanation": "Step 1: top half folded down along center horizontal line; Step 2: bottom quarter strip folded up along y = 3/4. Unfolding reverses each crease in opposite order across every covered layer, producing 8 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "HARD",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 360 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:413.99999999999994px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"66.12\" y1=\"45\" x2=\"26.52\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"26.52,45 30.859,42.516 30.859,47.484\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 135,78 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 102,12 102,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"23.88\" x2=\"135\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,63.48 132.516,59.141 137.484,59.141\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"225,45 225,78 192,78 192,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 192,45 192,78 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,45 192,78 225,78 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,78 192,45 225,45 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"192\" y1=\"45\" x2=\"225\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"199.92\" y1=\"70.08\" x2=\"215.76\" y2=\"54.24\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"215.76,54.24 214.449,59.065 210.935,55.551\" fill=\"#FD4A32\"/><line x1=\"262\" y1=\"45\" x2=\"276\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"278,45 273,41.5 273,48.5\" fill=\"#64748B\"/><rect x=\"282\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"315,78 282,45 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,78 315,45 282,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,45 315,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,45 315,78 282,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,45 315,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"308.4\" cy=\"51.6\" r=\"3.63\" fill=\"#0F172A\"/><rect x=\"292.111\" y=\"49.831\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"33.6\" cy=\"46.4\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"17.805\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"14.4\" cy=\"65.6\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"12.685\" y=\"49.805\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"33.6\" cy=\"33.6\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"17.805\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"14.4\" cy=\"14.4\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"12.685\" y=\"24.205\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"46.4\" cy=\"46.4\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"56.205\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"65.6\" cy=\"65.6\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"61.325\" y=\"49.805\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"46.4\" cy=\"33.6\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"56.205\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"65.6\" cy=\"14.4\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"61.325\" y=\"24.205\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"33.6\" cy=\"46.4\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"17.805\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"33.6\" cy=\"33.6\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"17.805\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"46.4\" cy=\"46.4\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"56.205\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"46.4\" cy=\"33.6\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"56.205\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"33.6\" cy=\"46.4\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"17.805\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"14.4\" cy=\"65.6\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"12.685\" y=\"49.805\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"33.6\" cy=\"33.6\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"17.805\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"14.4\" cy=\"14.4\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"12.685\" y=\"24.205\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"46.4\" cy=\"33.6\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"44.685\" y=\"17.805\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"65.6\" cy=\"14.4\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"49.805\" y=\"12.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"33.6\" cy=\"33.6\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"29.325\" y=\"17.805\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"14.4\" cy=\"14.4\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"24.205\" y=\"12.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"46.4\" cy=\"46.4\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"44.685\" y=\"56.205\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"65.6\" cy=\"65.6\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"49.805\" y=\"61.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"33.6\" cy=\"46.4\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"29.325\" y=\"56.205\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"14.4\" cy=\"65.6\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"24.205\" y=\"61.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "Step 1: right half folded left along center vertical line; Step 2: top half folded down along center horizontal line; Step 3: bottom-left outer corner folded inward toward center. Unfolding reverses each crease in opposite order across every covered layer, producing 16 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "HARD",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 360 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:413.99999999999994px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"23.88\" y1=\"45\" x2=\"63.48\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"63.48,45 59.141,47.484 59.141,42.516\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 168,12 168,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 135,78 168,78 168,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"23.88\" x2=\"135\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,63.48 132.516,59.141 137.484,59.141\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,45 258,78 225,78 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,78 258,45 225,45 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 225,78 258,78 258,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 258,45 258,78 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"225\" y1=\"78\" x2=\"258\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"250.08\" y1=\"70.08\" x2=\"234.24\" y2=\"54.24\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"234.24,54.24 239.065,55.551 235.551,59.065\" fill=\"#FD4A32\"/><line x1=\"262\" y1=\"45\" x2=\"276\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"278,45 273,41.5 273,48.5\" fill=\"#64748B\"/><rect x=\"282\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"348,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,45 315,78 348,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,45 315,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,78 348,45 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,78 315,45 348,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,45 315,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"322.92,49.455 327.70500000000004,54.24 322.92,59.025000000000006 318.135,54.24\" fill=\"#0F172A\"/><circle cx=\"325.56\" cy=\"67.44\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"72\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"47.68,44.32 52.32,48.96 47.68,53.6 43.04,48.96\" fill=\"#0F172A\"/><circle cx=\"50.24\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"47.68,26.4 52.32,31.04 47.68,35.68 43.04,31.04\" fill=\"#0F172A\"/><circle cx=\"50.24\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"32.32,44.32 36.96,48.96 32.32,53.6 27.68,48.96\" fill=\"#0F172A\"/><circle cx=\"29.76\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"32.32,26.4 36.96,31.04 32.32,35.68 27.68,31.04\" fill=\"#0F172A\"/><circle cx=\"29.76\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"72\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"47.68,44.32 52.32,48.96 47.68,53.6 43.04,48.96\" fill=\"#0F172A\"/><circle cx=\"50.24\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"63.04,59.67999999999999 67.67999999999999,64.32 63.04,68.96 58.4,64.32\" fill=\"#0F172A\"/><polygon points=\"47.68,26.4 52.32,31.04 47.68,35.68 43.04,31.04\" fill=\"#0F172A\"/><circle cx=\"50.24\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"63.04,11.04 67.67999999999999,15.68 63.04,20.32 58.4,15.68\" fill=\"#0F172A\"/><polygon points=\"32.32,44.32 36.96,48.96 32.32,53.6 27.68,48.96\" fill=\"#0F172A\"/><circle cx=\"29.76\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"16.96,59.67999999999999 21.6,64.32 16.96,68.96 12.32,64.32\" fill=\"#0F172A\"/><polygon points=\"32.32,26.4 36.96,31.04 32.32,35.68 27.68,31.04\" fill=\"#0F172A\"/><circle cx=\"29.76\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"16.96,11.04 21.6,15.68 16.96,20.32 12.32,15.68\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"72\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"47.68,44.32 52.32,48.96 47.68,53.6 43.04,48.96\" fill=\"#0F172A\"/><circle cx=\"50.24\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"63.04,59.67999999999999 67.67999999999999,64.32 63.04,68.96 58.4,64.32\" fill=\"#0F172A\"/><polygon points=\"47.68,26.4 52.32,31.04 47.68,35.68 43.04,31.04\" fill=\"#0F172A\"/><circle cx=\"50.24\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"63.04,11.04 67.67999999999999,15.68 63.04,20.32 58.4,15.68\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"72\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"48.96,43.04 53.6,47.68 48.96,52.32 44.32,47.68\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"50.24\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"64.32,58.4 68.96,63.04 64.32,67.67999999999999 59.67999999999999,63.04\" fill=\"#0F172A\"/><polygon points=\"31.04,43.04 35.68,47.68 31.04,52.32 26.4,47.68\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"50.24\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"15.68,58.4 20.32,63.04 15.68,67.67999999999999 11.04,63.04\" fill=\"#0F172A\"/><polygon points=\"48.96,27.68 53.6,32.32 48.96,36.96 44.32,32.32\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"29.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"64.32,12.32 68.96,16.96 64.32,21.6 59.67999999999999,16.96\" fill=\"#0F172A\"/><polygon points=\"31.04,27.68 35.68,32.32 31.04,36.96 26.4,32.32\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"29.76\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"15.68,12.32 20.32,16.96 15.68,21.6 11.04,16.96\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 1,
    "explanation": "Step 1: left half folded right along center vertical line; Step 2: top half folded down along center horizontal line; Step 3: bottom-right corner folded diagonally inward toward center. Unfolding reverses each crease in opposite order across every covered layer, producing 12 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "HARD",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 360 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:413.99999999999994px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"66.12\" y1=\"45\" x2=\"26.52\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"26.52,45 30.859,42.516 30.859,47.484\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 135,78 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 102,12 102,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"66.12\" x2=\"135\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,26.52 137.484,30.859 132.516,30.859\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"225,45 192,45 192,12 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 225,12 192,12 192,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,12 192,45 225,45 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,45 192,12 225,12 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"192\" y1=\"45\" x2=\"225\" y2=\"12\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"199.92\" y1=\"19.92\" x2=\"215.76\" y2=\"35.76\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"215.76,35.76 210.935,34.449 214.449,30.935\" fill=\"#FD4A32\"/><line x1=\"262\" y1=\"45\" x2=\"276\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"278,45 273,41.5 273,48.5\" fill=\"#64748B\"/><rect x=\"282\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"282,45 315,12 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,45 315,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,12 282,45 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,12 315,45 282,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,45 315,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,12 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,12 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,45 315,12 282,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"305.76\" cy=\"35.76\" r=\"3.63\" fill=\"#0F172A\"/><rect x=\"290.791\" y=\"33.991\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"31.04\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"16.525\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"16.525\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"31.04\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"16.525\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"16.96\" cy=\"16.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"12.685\" y=\"25.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"16.525\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"16.96\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"12.685\" y=\"48.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"31.04\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"16.525\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"16.96\" cy=\"16.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"12.685\" y=\"25.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"16.525\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"16.96\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"12.685\" y=\"48.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"63.04\" cy=\"16.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"61.325\" y=\"25.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"63.04\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"61.325\" y=\"48.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"31.04\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"29.325\" y=\"16.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"16.96\" cy=\"16.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"25.485\" y=\"12.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"44.685\" y=\"16.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"63.04\" cy=\"16.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"48.525\" y=\"12.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"29.325\" y=\"57.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"16.96\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"25.485\" y=\"61.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"44.685\" y=\"57.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"63.04\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"48.525\" y=\"61.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 2,
    "explanation": "Step 1: right half folded left along center vertical line; Step 2: bottom half folded up along center horizontal line; Step 3: top-left corner folded diagonally inward toward center. Unfolding reverses each crease in opposite order across every covered layer, producing 16 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "HARD",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 360 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:413.99999999999994px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"23.88\" y1=\"45\" x2=\"63.48\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"63.48,45 59.141,47.484 59.141,42.516\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 168,12 168,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 135,78 168,78 168,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"66.12\" x2=\"135\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,26.52 137.484,30.859 132.516,30.859\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,12 258,45 225,45 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,45 258,12 225,12 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 258,45 258,12 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 225,12 258,12 258,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"225\" y1=\"12\" x2=\"258\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"250.08\" y1=\"19.92\" x2=\"234.24\" y2=\"35.76\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"234.24,35.76 235.551,30.935 239.065,34.449\" fill=\"#FD4A32\"/><line x1=\"262\" y1=\"45\" x2=\"276\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"278,45 273,41.5 273,48.5\" fill=\"#64748B\"/><rect x=\"282\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"348,45 315,45 315,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,12 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,12 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,45 315,12 348,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,12 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,45 315,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,12 348,45 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,12 315,45 348,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"324.24\" cy=\"35.76\" r=\"3.63\" fill=\"#0F172A\"/><polygon points=\"336.12,30.974999999999998 340.90500000000003,35.76 336.12,40.545 331.335,35.76\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"48.96\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"60.48,26.4 65.11999999999999,31.04 60.48,35.68 55.839999999999996,31.04\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"60.48,44.32 65.11999999999999,48.96 60.48,53.6 55.839999999999996,48.96\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"19.52,26.4 24.16,31.04 19.52,35.68 14.879999999999999,31.04\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"19.52,44.32 24.16,48.96 19.52,53.6 14.879999999999999,48.96\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"48.96\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"60.48,26.4 65.11999999999999,31.04 60.48,35.68 55.839999999999996,31.04\" fill=\"#0F172A\"/><circle cx=\"63.04\" cy=\"16.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"63.04,23.84 67.67999999999999,28.48 63.04,33.12 58.4,28.48\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"60.48,44.32 65.11999999999999,48.96 60.48,53.6 55.839999999999996,48.96\" fill=\"#0F172A\"/><circle cx=\"63.04\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"63.04,46.88 67.67999999999999,51.52 63.04,56.160000000000004 58.4,51.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"31.04\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"31.04,55.839999999999996 35.68,60.48 31.04,65.11999999999999 26.4,60.48\" fill=\"#0F172A\"/><circle cx=\"16.96\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"28.48,58.4 33.12,63.04 28.48,67.67999999999999 23.84,63.04\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"48.96,55.839999999999996 53.6,60.48 48.96,65.11999999999999 44.32,60.48\" fill=\"#0F172A\"/><circle cx=\"63.04\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"51.52,58.4 56.160000000000004,63.04 51.52,67.67999999999999 46.88,63.04\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"31.04,14.879999999999999 35.68,19.52 31.04,24.16 26.4,19.52\" fill=\"#0F172A\"/><circle cx=\"16.96\" cy=\"16.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"28.48,12.32 33.12,16.96 28.48,21.6 23.84,16.96\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"48.96,14.879999999999999 53.6,19.52 48.96,24.16 44.32,19.52\" fill=\"#0F172A\"/><circle cx=\"63.04\" cy=\"16.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"51.52,12.32 56.160000000000004,16.96 51.52,21.6 46.88,16.96\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"48.96\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"60.48,26.4 65.11999999999999,31.04 60.48,35.68 55.839999999999996,31.04\" fill=\"#0F172A\"/><circle cx=\"63.04\" cy=\"16.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"63.04,23.84 67.67999999999999,28.48 63.04,33.12 58.4,28.48\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"60.48,44.32 65.11999999999999,48.96 60.48,53.6 55.839999999999996,48.96\" fill=\"#0F172A\"/><circle cx=\"63.04\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"63.04,46.88 67.67999999999999,51.52 63.04,56.160000000000004 58.4,51.52\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"19.52,26.4 24.16,31.04 19.52,35.68 14.879999999999999,31.04\" fill=\"#0F172A\"/><circle cx=\"16.96\" cy=\"16.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"16.96,23.84 21.6,28.48 16.96,33.12 12.32,28.48\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"19.52,44.32 24.16,48.96 19.52,53.6 14.879999999999999,48.96\" fill=\"#0F172A\"/><circle cx=\"16.96\" cy=\"63.04\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"16.96,46.88 21.6,51.52 16.96,56.160000000000004 12.32,51.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 3,
    "explanation": "Step 1: left half folded right along center vertical line; Step 2: bottom half folded up along center horizontal line; Step 3: top-right corner folded diagonally inward toward center. Unfolding reverses each crease in opposite order across every covered layer, producing 16 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "HARD",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 360 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:413.99999999999994px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"66.12\" y1=\"45\" x2=\"26.52\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"26.52,45 30.859,42.516 30.859,47.484\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 135,78 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 102,12 102,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"23.88\" x2=\"135\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,63.48 132.516,59.141 137.484,59.141\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"225,45 225,78 192,78 192,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 192,45 192,78 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,45 192,78 225,78 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,78 192,45 225,45 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"192\" y1=\"45\" x2=\"225\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"199.92\" y1=\"70.08\" x2=\"215.76\" y2=\"54.24\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"215.76,54.24 214.449,59.065 210.935,55.551\" fill=\"#FD4A32\"/><line x1=\"262\" y1=\"45\" x2=\"276\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"278,45 273,41.5 273,48.5\" fill=\"#64748B\"/><rect x=\"282\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"315,78 282,45 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,78 315,45 282,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,45 315,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,45 315,78 282,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,45 315,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"313.68,46.32 304.44,46.32 313.68,55.56\" fill=\"#0F172A\"/><circle cx=\"297.84\" cy=\"51.6\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"38.72,41.28 29.76,41.28 38.72,50.24\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"46.4\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"38.72,38.72 29.76,38.72 38.72,29.76\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"33.6\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"41.28,41.28 50.24,41.28 41.28,50.24\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"46.4\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"41.28,38.72 50.24,38.72 41.28,29.76\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"33.6\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"38.72,41.28 29.76,41.28 38.72,50.24\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"46.4\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"9.28,70.72 9.28,61.76 18.24,70.72\" fill=\"#0F172A\"/><circle cx=\"14.4\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"38.72,38.72 29.76,38.72 38.72,29.76\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"33.6\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"9.28,9.28 9.28,18.24 18.24,9.28\" fill=\"#0F172A\"/><circle cx=\"14.4\" cy=\"24.64\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"41.28,41.28 50.24,41.28 41.28,50.24\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"46.4\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"70.72,70.72 70.72,61.76 61.76,70.72\" fill=\"#0F172A\"/><circle cx=\"65.6\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"41.28,38.72 50.24,38.72 41.28,29.76\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"33.6\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"70.72,9.28 70.72,18.24 61.76,9.28\" fill=\"#0F172A\"/><circle cx=\"65.6\" cy=\"24.64\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"38.72,41.28 29.76,41.28 38.72,50.24\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"46.4\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"9.28,70.72 9.28,61.76 18.24,70.72\" fill=\"#0F172A\"/><circle cx=\"14.4\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"38.72,38.72 29.76,38.72 38.72,29.76\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"33.6\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"9.28,9.28 9.28,18.24 18.24,9.28\" fill=\"#0F172A\"/><circle cx=\"14.4\" cy=\"24.64\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"41.28,38.72 41.28,29.76 50.24,38.72\" fill=\"#0F172A\"/><circle cx=\"46.4\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"70.72,9.28 61.76,9.28 70.72,18.24\" fill=\"#0F172A\"/><circle cx=\"55.36\" cy=\"14.4\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"38.72,38.72 38.72,29.76 29.76,38.72\" fill=\"#0F172A\"/><circle cx=\"33.6\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"9.28,9.28 18.24,9.28 9.28,18.24\" fill=\"#0F172A\"/><circle cx=\"24.64\" cy=\"14.4\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"41.28,41.28 41.28,50.24 50.24,41.28\" fill=\"#0F172A\"/><circle cx=\"46.4\" cy=\"56.64\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"70.72,70.72 61.76,70.72 70.72,61.76\" fill=\"#0F172A\"/><circle cx=\"55.36\" cy=\"65.6\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"38.72,41.28 38.72,50.24 29.76,41.28\" fill=\"#0F172A\"/><circle cx=\"33.6\" cy=\"56.64\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"9.28,70.72 18.24,70.72 9.28,61.76\" fill=\"#0F172A\"/><circle cx=\"24.64\" cy=\"65.6\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 1,
    "explanation": "Step 1: right half folded left along center vertical line; Step 2: top half folded down along center horizontal line; Step 3: bottom-left outer corner folded inward toward center. Unfolding reverses each crease in opposite order across every covered layer, producing 16 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "HARD",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 360 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:413.99999999999994px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"66.12\" y1=\"45\" x2=\"26.52\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"26.52,45 30.859,42.516 30.859,47.484\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 135,78 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 102,12 102,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"66.12\" x2=\"135\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,26.52 137.484,30.859 132.516,30.859\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"225,45 192,45 192,12 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 225,12 192,12 192,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,12 192,45 225,45 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,45 192,12 225,12 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"192\" y1=\"45\" x2=\"225\" y2=\"12\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"199.92\" y1=\"19.92\" x2=\"215.76\" y2=\"35.76\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"215.76,35.76 210.935,34.449 214.449,30.935\" fill=\"#FD4A32\"/><line x1=\"262\" y1=\"45\" x2=\"276\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"278,45 273,41.5 273,48.5\" fill=\"#64748B\"/><rect x=\"282\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"282,45 315,12 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,45 315,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,12 282,45 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,12 315,45 282,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,45 315,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,12 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,12 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,45 315,12 282,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"313.68,43.68 304.44,43.68 313.68,34.44\" fill=\"#0F172A\"/><rect x=\"294.751\" y=\"33.991\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"38.72,38.72 29.76,38.72 38.72,29.76\" fill=\"#0F172A\"/><rect x=\"20.365\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"9.28,9.28 9.28,18.24 18.24,9.28\" fill=\"#0F172A\"/><rect x=\"12.685\" y=\"21.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"38.72,41.28 29.76,41.28 38.72,50.24\" fill=\"#0F172A\"/><rect x=\"20.365\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"9.28,70.72 9.28,61.76 18.24,70.72\" fill=\"#0F172A\"/><rect x=\"12.685\" y=\"52.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"41.28,38.72 50.24,38.72 41.28,29.76\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"70.72,9.28 70.72,18.24 61.76,9.28\" fill=\"#0F172A\"/><rect x=\"61.325\" y=\"21.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"41.28,41.28 50.24,41.28 41.28,50.24\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"70.72,70.72 70.72,61.76 61.76,70.72\" fill=\"#0F172A\"/><rect x=\"61.325\" y=\"52.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"38.72,38.72 29.76,38.72 38.72,29.76\" fill=\"#0F172A\"/><rect x=\"20.365\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"38.72,41.28 29.76,41.28 38.72,50.24\" fill=\"#0F172A\"/><rect x=\"20.365\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"41.28,38.72 50.24,38.72 41.28,29.76\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"41.28,41.28 50.24,41.28 41.28,50.24\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"38.72,38.72 29.76,38.72 38.72,29.76\" fill=\"#0F172A\"/><rect x=\"20.365\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"9.28,9.28 9.28,18.24 18.24,9.28\" fill=\"#0F172A\"/><rect x=\"12.685\" y=\"21.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"38.72,41.28 29.76,41.28 38.72,50.24\" fill=\"#0F172A\"/><rect x=\"20.365\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"9.28,70.72 9.28,61.76 18.24,70.72\" fill=\"#0F172A\"/><rect x=\"12.685\" y=\"52.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"38.72,38.72 38.72,29.76 29.76,38.72\" fill=\"#0F172A\"/><rect x=\"29.325\" y=\"20.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"9.28,9.28 18.24,9.28 9.28,18.24\" fill=\"#0F172A\"/><rect x=\"21.645\" y=\"12.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"41.28,38.72 41.28,29.76 50.24,38.72\" fill=\"#0F172A\"/><rect x=\"44.685\" y=\"20.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"70.72,9.28 61.76,9.28 70.72,18.24\" fill=\"#0F172A\"/><rect x=\"52.365\" y=\"12.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"38.72,41.28 38.72,50.24 29.76,41.28\" fill=\"#0F172A\"/><rect x=\"29.325\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"9.28,70.72 18.24,70.72 9.28,61.76\" fill=\"#0F172A\"/><rect x=\"21.645\" y=\"61.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"41.28,41.28 41.28,50.24 50.24,41.28\" fill=\"#0F172A\"/><rect x=\"44.685\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><polygon points=\"70.72,70.72 61.76,70.72 70.72,61.76\" fill=\"#0F172A\"/><rect x=\"52.365\" y=\"61.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "Step 1: right half folded left along center vertical line; Step 2: bottom half folded up along center horizontal line; Step 3: top-left corner folded diagonally inward toward center. Unfolding reverses each crease in opposite order across every covered layer, producing 16 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "HARD",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 360 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:413.99999999999994px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"23.88\" y1=\"45\" x2=\"63.48\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"63.48,45 59.141,47.484 59.141,42.516\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 168,12 168,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 135,78 168,78 168,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"66.12\" x2=\"135\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,26.52 137.484,30.859 132.516,30.859\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,12 258,45 225,45 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,45 258,12 225,12 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 258,45 258,12 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 225,12 258,12 258,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"225\" y1=\"12\" x2=\"258\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"250.08\" y1=\"19.92\" x2=\"234.24\" y2=\"35.76\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"234.24,35.76 235.551,30.935 239.065,34.449\" fill=\"#FD4A32\"/><line x1=\"262\" y1=\"45\" x2=\"276\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"278,45 273,41.5 273,48.5\" fill=\"#64748B\"/><rect x=\"282\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"348,45 315,45 315,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,12 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,12 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,45 315,12 348,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,12 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,45 315,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,12 348,45 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,12 315,45 348,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><rect x=\"329.071\" y=\"33.991\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/><circle cx=\"320.28\" cy=\"25.2\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"53.645\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"45.12\" cy=\"20.8\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"45.12\" cy=\"59.2\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"20.365\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"34.88\" cy=\"20.8\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"20.365\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"34.88\" cy=\"59.2\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"53.645\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"45.12\" cy=\"20.8\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"61.325\" y=\"21.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"52.8\" cy=\"13.12\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"45.12\" cy=\"59.2\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"61.325\" y=\"52.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"52.8\" cy=\"66.88\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"53.645\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"45.12\" cy=\"20.8\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"61.325\" y=\"21.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"52.8\" cy=\"13.12\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"45.12\" cy=\"59.2\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"61.325\" y=\"52.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"52.8\" cy=\"66.88\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"20.365\" y=\"29.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"34.88\" cy=\"20.8\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"12.685\" y=\"21.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"27.2\" cy=\"13.12\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"20.365\" y=\"44.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"34.88\" cy=\"59.2\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"12.685\" y=\"52.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"27.2\" cy=\"66.88\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"29.325\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"20.8\" cy=\"45.12\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"21.645\" y=\"61.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"13.12\" cy=\"52.8\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"44.685\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"59.2\" cy=\"45.12\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"52.365\" y=\"61.325\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"66.88\" cy=\"52.8\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"29.325\" y=\"20.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"20.8\" cy=\"34.88\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"21.645\" y=\"12.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"13.12\" cy=\"27.2\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"44.685\" y=\"20.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"59.2\" cy=\"34.88\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"52.365\" y=\"12.685\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"66.88\" cy=\"27.2\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 2,
    "explanation": "Step 1: left half folded right along center vertical line; Step 2: bottom half folded up along center horizontal line; Step 3: top-right corner folded diagonally inward toward center. Unfolding reverses each crease in opposite order across every covered layer, producing 16 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "HARD",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 360 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:413.99999999999994px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"23.88\" y1=\"45\" x2=\"63.48\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"63.48,45 59.141,47.484 59.141,42.516\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 168,12 168,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 135,78 168,78 168,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"23.88\" x2=\"135\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,63.48 132.516,59.141 137.484,59.141\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,45 258,78 225,78 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,78 258,45 225,45 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 225,78 258,78 258,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 258,45 258,78 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"225\" y1=\"78\" x2=\"258\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"250.08\" y1=\"70.08\" x2=\"234.24\" y2=\"54.24\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"234.24,54.24 239.065,55.551 235.551,59.065\" fill=\"#FD4A32\"/><line x1=\"262\" y1=\"45\" x2=\"276\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"278,45 273,41.5 273,48.5\" fill=\"#64748B\"/><rect x=\"282\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"348,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,45 315,78 348,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,45 315,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,78 348,45 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,78 315,45 348,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,45 315,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"332.16\" cy=\"52.92\" r=\"3.63\" fill=\"#0F172A\"/><polygon points=\"320.28,58.69499999999999 325.065,63.48 320.28,68.265 315.49499999999995,63.48\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"72\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"56.64\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"45.12,53.28 49.76,57.92 45.12,62.56 40.48,57.92\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"45.12,17.439999999999998 49.76,22.08 45.12,26.72 40.48,22.08\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"34.88,53.28 39.52,57.92 34.88,62.56 30.240000000000002,57.92\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"34.88,17.439999999999998 39.52,22.08 34.88,26.72 30.240000000000002,22.08\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"72\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"56.64\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"45.12,53.28 49.76,57.92 45.12,62.56 40.48,57.92\" fill=\"#0F172A\"/><circle cx=\"64.32\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"54.08,62.239999999999995 58.72,66.88 54.08,71.52 49.44,66.88\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"45.12,17.439999999999998 49.76,22.08 45.12,26.72 40.48,22.08\" fill=\"#0F172A\"/><circle cx=\"64.32\" cy=\"24.64\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"54.08,8.48 58.72,13.12 54.08,17.759999999999998 49.44,13.12\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"72\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"47.68\" cy=\"56.64\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"57.92,40.48 62.56,45.12 57.92,49.76 53.28,45.12\" fill=\"#0F172A\"/><circle cx=\"55.36\" cy=\"64.32\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"66.88,49.44 71.52,54.08 66.88,58.72 62.239999999999995,54.08\" fill=\"#0F172A\"/><circle cx=\"32.32\" cy=\"56.64\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"22.08,40.48 26.72,45.12 22.08,49.76 17.439999999999998,45.12\" fill=\"#0F172A\"/><circle cx=\"24.64\" cy=\"64.32\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"13.12,49.44 17.759999999999998,54.08 13.12,58.72 8.48,54.08\" fill=\"#0F172A\"/><circle cx=\"47.68\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"57.92,30.240000000000002 62.56,34.88 57.92,39.52 53.28,34.88\" fill=\"#0F172A\"/><circle cx=\"55.36\" cy=\"15.68\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"66.88,21.28 71.52,25.92 66.88,30.560000000000002 62.239999999999995,25.92\" fill=\"#0F172A\"/><circle cx=\"32.32\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"22.08,30.240000000000002 26.72,34.88 22.08,39.52 17.439999999999998,34.88\" fill=\"#0F172A\"/><circle cx=\"24.64\" cy=\"15.68\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"13.12,21.28 17.759999999999998,25.92 13.12,30.560000000000002 8.48,25.92\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"72\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"56.64\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"45.12,53.28 49.76,57.92 45.12,62.56 40.48,57.92\" fill=\"#0F172A\"/><circle cx=\"64.32\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"54.08,62.239999999999995 58.72,66.88 54.08,71.52 49.44,66.88\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"45.12,17.439999999999998 49.76,22.08 45.12,26.72 40.48,22.08\" fill=\"#0F172A\"/><circle cx=\"64.32\" cy=\"24.64\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"54.08,8.48 58.72,13.12 54.08,17.759999999999998 49.44,13.12\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"34.88,53.28 39.52,57.92 34.88,62.56 30.240000000000002,57.92\" fill=\"#0F172A\"/><circle cx=\"15.68\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"25.92,62.239999999999995 30.560000000000002,66.88 25.92,71.52 21.28,66.88\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"34.88,17.439999999999998 39.52,22.08 34.88,26.72 30.240000000000002,22.08\" fill=\"#0F172A\"/><circle cx=\"15.68\" cy=\"24.64\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"25.92,8.48 30.560000000000002,13.12 25.92,17.759999999999998 21.28,13.12\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 3,
    "explanation": "Step 1: left half folded right along center vertical line; Step 2: top half folded down along center horizontal line; Step 3: bottom-right corner folded diagonally inward toward center. Unfolding reverses each crease in opposite order across every covered layer, producing 16 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "HARD",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 360 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:413.99999999999994px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"45\" x2=\"78\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"45\" y1=\"23.88\" x2=\"45\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"45,63.48 42.516,59.141 47.484,59.141\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,45 168,78 102,78 102,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,78 168,45 102,45 102,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"124\" y1=\"12\" x2=\"124\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"108.6\" y1=\"45\" x2=\"133.68\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"133.68,45 129.341,47.484 129.341,42.516\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,78 213.978,78 213.978,45 258,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"214.044,78 236.022,78 236.022,45 214.044,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,45 213.978,45 213.978,78 258,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"214.044,45 236.022,45 236.022,78 214.044,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"236\" y1=\"12\" x2=\"236\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"251.4\" y1=\"45\" x2=\"226.32\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"226.32,45 230.659,42.516 230.659,47.484\" fill=\"#FD4A32\"/><line x1=\"262\" y1=\"45\" x2=\"276\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"278,45 273,41.5 273,48.5\" fill=\"#64748B\"/><rect x=\"282\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"326.022,78 303.978,78 303.978,45 326.022,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"325.956,78 325.956,45 303.978,45 303.978,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"326.022,78 326.022,45 304.044,45 304.044,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"325.956,78 325.956,45 325.956,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"326.022,45 303.978,45 303.978,78 326.022,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"325.956,45 325.956,78 303.978,78 303.978,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"326.022,45 326.022,78 304.044,78 304.044,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"325.956,45 325.956,78 325.956,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"312.36\" cy=\"60.84\" r=\"3.63\" fill=\"#0F172A\"/><rect x=\"314.551\" y=\"65.671\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"29.333\" y1=\"8\" x2=\"29.333\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"50.667\" y1=\"8\" x2=\"50.667\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"37.44\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"39.565\" y=\"60.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"21.248\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"13.133\" y=\"60.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"37.44\" cy=\"24.64\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"39.565\" y=\"13.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"21.248\" cy=\"24.64\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"13.133\" y=\"13.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"29.333\" y1=\"8\" x2=\"29.333\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"50.667\" y1=\"8\" x2=\"50.667\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"37.44\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"39.565\" y=\"60.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"63.872\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"55.757\" y=\"60.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"21.248\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"13.133\" y=\"60.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"37.44\" cy=\"24.64\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"39.565\" y=\"13.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"63.872\" cy=\"24.64\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"55.757\" y=\"13.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"21.248\" cy=\"24.64\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"13.133\" y=\"13.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"29.333\" y1=\"8\" x2=\"29.333\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"50.667\" y1=\"8\" x2=\"50.667\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"37.44\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"39.565\" y=\"60.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"63.872\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"55.757\" y=\"60.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"21.248\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"13.133\" y=\"60.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"29.333\" y1=\"8\" x2=\"29.333\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"50.667\" y1=\"8\" x2=\"50.667\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"55.36\" cy=\"37.44\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"60.045\" y=\"39.565\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"55.36\" cy=\"63.872\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"60.045\" y=\"55.757\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"55.36\" cy=\"21.248\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"60.045\" y=\"13.133\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"24.64\" cy=\"37.44\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"13.965\" y=\"39.565\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"24.64\" cy=\"63.872\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"13.965\" y=\"55.757\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"24.64\" cy=\"21.248\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"13.965\" y=\"13.133\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 1,
    "explanation": "Step 1: top half folded down along center horizontal line; Step 2: left third folded inward over center third; Step 3: right third folded inward over center third. Unfolding reverses each crease in opposite order across every covered layer, producing 12 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "HARD",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 360 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:413.99999999999994px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"66.12\" y1=\"45\" x2=\"26.52\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"26.52,45 30.859,42.516 30.859,47.484\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 135,78 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 102,12 102,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"34\" x2=\"168\" y2=\"34\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"18.6\" x2=\"135\" y2=\"43.68\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,43.68 132.516,39.341 137.484,39.341\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"225,33.978 225,78 192,78 192,33.978\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,34.044 192,34.044 192,56.022 225,56.022\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,33.978 192,78 225,78 225,33.978\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,56.022 192,34.044 225,34.044 225,56.022\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"192\" y1=\"56\" x2=\"258\" y2=\"56\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"225\" y1=\"71.4\" x2=\"225\" y2=\"46.32\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"225,46.32 227.484,50.659 222.516,50.659\" fill=\"#FD4A32\"/><line x1=\"262\" y1=\"45\" x2=\"276\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"278,45 273,41.5 273,48.5\" fill=\"#64748B\"/><rect x=\"282\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"315,56.022 282,56.022 282,33.978 315,33.978\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,55.956 315,33.978 282,33.978 282,55.956\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,34.044 282,56.022 315,56.022 315,34.044\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,55.956 315,55.956 315,55.956\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,56.022 315,56.022 315,33.978 282,33.978\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,55.956 282,33.978 315,33.978 315,55.956\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,56.022 282,34.044 315,34.044 315,56.022\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"296.52\" cy=\"42.36\" r=\"3.63\" fill=\"#0F172A\"/><polygon points=\"305.76,42.855000000000004 310.545,47.64 305.76,52.425 300.97499999999997,47.64\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"29.333\" x2=\"72\" y2=\"29.333\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"50.667\" x2=\"72\" y2=\"50.667\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"22.08\" cy=\"37.44\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"31.04,37.92 35.68,42.56 31.04,47.2 26.4,42.56\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"21.248\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"31.04,11.488 35.68,16.128 31.04,20.768 26.4,16.128\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"37.44\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"48.96,37.92 53.6,42.56 48.96,47.2 44.32,42.56\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"21.248\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"48.96,11.488 53.6,16.128 48.96,20.768 44.32,16.128\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"29.333\" x2=\"72\" y2=\"29.333\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"50.667\" x2=\"72\" y2=\"50.667\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"22.08\" cy=\"37.44\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"31.04,37.92 35.68,42.56 31.04,47.2 26.4,42.56\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"63.872\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"31.04,54.112 35.68,58.752 31.04,63.392 26.4,58.752\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"21.248\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"31.04,11.488 35.68,16.128 31.04,20.768 26.4,16.128\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"29.333\" x2=\"72\" y2=\"29.333\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"50.667\" x2=\"72\" y2=\"50.667\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"22.08\" cy=\"37.44\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"31.04,37.92 35.68,42.56 31.04,47.2 26.4,42.56\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"63.872\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"31.04,54.112 35.68,58.752 31.04,63.392 26.4,58.752\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"21.248\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"31.04,11.488 35.68,16.128 31.04,20.768 26.4,16.128\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"37.44\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"48.96,37.92 53.6,42.56 48.96,47.2 44.32,42.56\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"63.872\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"48.96,54.112 53.6,58.752 48.96,63.392 44.32,58.752\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"21.248\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"48.96,11.488 53.6,16.128 48.96,20.768 44.32,16.128\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"29.333\" x2=\"72\" y2=\"29.333\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"50.667\" x2=\"72\" y2=\"50.667\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"37.44\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"42.56,26.4 47.2,31.04 42.56,35.68 37.92,31.04\" fill=\"#0F172A\"/><circle cx=\"63.872\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"58.752,26.4 63.392,31.04 58.752,35.68 54.112,31.04\" fill=\"#0F172A\"/><circle cx=\"21.248\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"16.128,26.4 20.768,31.04 16.128,35.68 11.488,31.04\" fill=\"#0F172A\"/><circle cx=\"37.44\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"42.56,44.32 47.2,48.96 42.56,53.6 37.92,48.96\" fill=\"#0F172A\"/><circle cx=\"63.872\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"58.752,44.32 63.392,48.96 58.752,53.6 54.112,48.96\" fill=\"#0F172A\"/><circle cx=\"21.248\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"16.128,44.32 20.768,48.96 16.128,53.6 11.488,48.96\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 2,
    "explanation": "Step 1: right half folded left along center vertical line; Step 2: top third folded down over middle third; Step 3: bottom third folded up over middle third. Unfolding reverses each crease in opposite order across every covered layer, producing 12 symmetric figures aligned symmetrically across the dashed fold creases."
  }
];
