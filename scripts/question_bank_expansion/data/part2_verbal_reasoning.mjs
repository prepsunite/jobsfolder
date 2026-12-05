export const SLOT_START_BY_TOPIC = {
  "syllogisms": 21,
  "logical-sequence-of-words": 16,
  "verification-of-truth": 13,
  "series-completion": 16,
  "statement-and-inferences": 13
};

export const QUESTIONS = [
  {
    "topic_id": "syllogisms",
    "difficulty": "EASY",
    "statement": "**Statements:**\n• All keyboards are peripherals.\n• All peripherals are hardware.\n\n**Conclusions:**\nI. All keyboards are hardware.\nII. No hardware is a keyboard.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "Keyboards lie inside peripherals, which lie inside hardware, so all keyboards are hardware (I follows). Consequently, some hardware items are keyboards, making II definitely false."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "EASY",
    "statement": "**Statements:**\n• Some interns are developers.\n• All developers are coders.\n\n**Conclusions:**\nI. All interns are coders.\nII. Some interns are coders.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 1,
    "explanation": "The interns who are developers must also be coders, so \"Some interns are coders\" (II) definitely follows. Interns outside the developer group may not be coders, so I does not follow."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "EASY",
    "statement": "**Statements:**\n• No diamond is a pearl.\n• Some pearls are gems.\n\n**Conclusions:**\nI. Some gems are not diamonds.\nII. Some gems are pearls.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "From \"Some pearls are gems\", conversion gives \"Some gems are pearls\" (II follows). Because pearls are completely disjoint from diamonds, those gems that are pearls cannot be diamonds (I follows)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "EASY",
    "statement": "**Statements:**\n• All novels are books.\n• Some books are journals.\n\n**Conclusions:**\nI. All journals are novels.\nII. No novel is a journal.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 3,
    "explanation": "Books overlap journals, while novels are a subset of books. Journals may lie entirely outside novels or partially overlap them, so neither \"All journals are novels\" (I) nor \"No novel is a journal\" (II) is guaranteed."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "EASY",
    "statement": "**Statements:**\n• Some rivers are canals.\n• Some canals are streams.\n\n**Conclusions:**\nI. Some rivers are streams.\nII. No river is a stream.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "No direct link is fixed between rivers and streams, so individually neither I nor II follows. Because \"Some A are B\" and \"No A is B\" form a complementary I-E pair, either I or II must follow."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "EASY",
    "statement": "**Statements:**\n• No magnet is plastic.\n• All compasses are magnets.\n\n**Conclusions:**\nI. No compass is plastic.\nII. All plastics are compasses.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "All compasses lie completely within magnets, and magnets have zero overlap with plastic. Therefore, no compass can be plastic (I follows) and II is impossible."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "EASY",
    "statement": "**Statements:**\n• All sparrows are birds.\n• No bird is a reptile.\n\n**Conclusions:**\nI. Some reptiles are sparrows.\nII. No reptile is a sparrow.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 1,
    "explanation": "Sparrows are a subset of birds, and birds are disjoint from reptiles. Hence no sparrow is a reptile, and its converse \"No reptile is a sparrow\" (II) definitely follows while I is false."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "EASY",
    "statement": "**Statements:**\n• Some watches are clocks.\n• All clocks are timers.\n\n**Conclusions:**\nI. All timers are watches.\nII. No timer is a watch.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 3,
    "explanation": "Since some watches are clocks and all clocks are timers, at least some timers are watches, making II definitely false. Timers outside watches may exist, so I does not definitely follow either."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "EASY",
    "statement": "**Statements:**\n• All roses are flowers.\n• All lotuses are flowers.\n\n**Conclusions:**\nI. Some flowers are roses.\nII. Some flowers are lotuses.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "Converting \"All roses are flowers\" yields \"Some flowers are roses\" (I), and converting \"All lotuses are flowers\" yields \"Some flowers are lotuses\" (II). Both conclusions follow."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• All students are scholars.\n• Some scholars are athletes.\n\n**Conclusions:**\nI. All students are athletes.\nII. Some students are not athletes.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Either I or II follows"
    ],
    "correctIndex": 3,
    "explanation": "Students lie inside scholars, and some scholars are athletes. Students could all be athletes or some could be non-athletes. Since I (\"All\") and II (\"Some... not\") form a complementary A-O pair, either I or II follows."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• Only a few smartphones are 5G-enabled.\n• All 5G-enabled devices are fast.\n\n**Conclusions:**\nI. Some smartphones are not 5G-enabled.\nII. No smartphone is fast.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "\"Only a few smartphones are 5G-enabled\" means both \"Some are\" and \"Some are not\" 5G-enabled, so I follows. Since the 5G-enabled smartphones are fast, some smartphones are fast, making II false."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• Only a few printers are wireless.\n• No wireless device is wired.\n\n**Conclusions:**\nI. All printers being wireless is a possibility.\nII. Some printers are not wired.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 1,
    "explanation": "\"Only a few printers are wireless\" guarantees some printers are NOT wireless, so \"All printers being wireless\" is impossible (I fails). The printers that are wireless cannot be wired, so II definitely follows."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• All reviewers are mentors.\n• Some mentors are managers.\n\n**Conclusions:**\nI. Some mentors are reviewers.\nII. Some reviewers being managers is a possibility.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "From \"All reviewers are mentors\", conversion gives \"Some mentors are reviewers\" (I follows). Because no negative constraint separates reviewers and managers inside mentors, they may overlap (II is a valid possibility)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• All jackets are garments.\n• Some garments are woolen.\n• No woolen item is synthetic.\n\n**Conclusions:**\nI. Some garments are not synthetic.\nII. Some jackets are woolen.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "The garments that are woolen cannot be synthetic, proving \"Some garments are not synthetic\" (I follows). Jackets need not intersect the woolen portion of garments, so II does not definitely follow."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• No drone is a submarine.\n• All submarines are vessels.\n• Some vessels are warships.\n\n**Conclusions:**\nI. No warship is a drone.\nII. Some vessels are not drones.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 1,
    "explanation": "All submarines are vessels and no submarine is a drone, so the submarine portion of vessels cannot be drones (II follows). Warships outside submarines could still be drones, so I fails."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• Some cups are plates.\n• Some plates are bowls.\n• No bowl is a spoon.\n\n**Conclusions:**\nI. Some cups are bowls.\nII. No cup is a spoon.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 3,
    "explanation": "Cups and bowls share only an indirect \"some\" bridge via plates, so I is uncertain. Cups also have no guaranteed exclusion from spoons, so II does not follow."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• All managers are leaders.\n• No leader is careless.\n• Some trainees are careless.\n\n**Conclusions:**\nI. No manager is careless.\nII. Some trainees are not leaders.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "Managers lie inside leaders and leaders are disjoint from careless, so no manager is careless (I). Trainees who are careless cannot belong to leaders, giving \"Some trainees are not leaders\" (II)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• Some doctors are surgeons.\n• All surgeons are specialists.\n• Only a few specialists are professors.\n\n**Conclusions:**\nI. Some doctors are specialists.\nII. All specialists being professors is a possibility.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "Doctors overlapping surgeons must lie inside specialists, giving I. \"Only a few specialists are professors\" fixes that some specialists are not professors, making II impossible."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• No train is a ferry.\n• Some ferries are electric.\n• All electric vehicles are quiet.\n\n**Conclusions:**\nI. All quiet vehicles are ferries.\nII. Some quiet vehicles are not trains.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 1,
    "explanation": "The ferries that are electric are also quiet, and since no ferry is a train, those quiet vehicles cannot be trains (II follows). Quiet vehicles can exist outside ferries, so I fails."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• All planets are spheres.\n• No sphere is flat.\n• Some asteroids are spheres.\n\n**Conclusions:**\nI. Some asteroids are planets.\nII. No asteroid is a planet.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Either I or II follows"
    ],
    "correctIndex": 3,
    "explanation": "Planets lie inside spheres and some asteroids are spheres, leaving the overlap between asteroids and planets undetermined. \"Some asteroids are planets\" and \"No asteroid is a planet\" form a complementary I-E pair."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• Only a few tickets are refundable.\n• All refundable tickets are digital.\n• Some digital tickets are discounted.\n\n**Conclusions:**\nI. Some tickets are digital.\nII. Some refundable tickets are discounted.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "Some tickets are refundable and all refundable tickets are digital, so some tickets are digital (I follows). Discounted digital tickets need not overlap refundable tickets, so II fails."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• All mangoes are fruits.\n• Some fruits are sour.\n• No sour item is sweet.\n\n**Conclusions:**\nI. No mango is sweet.\nII. All mangoes being sweet is a possibility.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 1,
    "explanation": "Mangoes sit inside fruits without necessarily overlapping sour items. Thus mangoes can lie completely outside sour and completely inside sweet, making II possible and I unwarranted."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• No chair is a bench.\n• No bench is a stool.\n• All stools are wooden.\n\n**Conclusions:**\nI. No chair is a stool.\nII. All wooden items are stools.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 3,
    "explanation": "Chairs and stools are both disjoint from benches, which still allows chairs and stools to overlap or be disjoint (I fails). \"All stools are wooden\" does not imply \"All wooden items are stools\" (II fails)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "HARD",
    "statement": "**Statements:**\n• Only a few sensors are optical.\n• No optical sensor is analog.\n• All analog devices are calibrated.\n\n**Conclusions:**\nI. Some sensors are not analog.\nII. Some calibrated devices are not optical.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "Sensors that are optical cannot be analog, proving I. All analog devices lie inside calibrated devices and are disjoint from optical sensors, so those calibrated devices are not optical (II follows)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "HARD",
    "statement": "**Statements:**\n• All directors are founders.\n• Some founders are engineers.\n• No engineer is an auditor.\n\n**Conclusions:**\nI. Some founders are not auditors.\nII. No director is an auditor.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "The founders who are engineers cannot be auditors, proving I. Directors lie inside founders without any mandatory link to engineers, so directors could still be auditors (II fails)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "HARD",
    "statement": "**Statements:**\n• No glacier is a desert.\n• All deserts are arid.\n• Only a few arid regions are inhabited.\n\n**Conclusions:**\nI. Some arid regions are glaciers.\nII. All deserts being inhabited is a possibility.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 1,
    "explanation": "Glaciers need not intersect arid regions at all, so I fails. Although some arid regions must remain uninhabited, all uninhabited arid regions can lie outside deserts, allowing all deserts to be inhabited (II follows)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "HARD",
    "statement": "**Statements:**\n• Some theorems are lemmas.\n• All lemmas are proven.\n• No proven statement is contradictory.\n\n**Conclusions:**\nI. Some contradictory statements are theorems.\nII. No theorem is contradictory.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Either I or II follows"
    ],
    "correctIndex": 3,
    "explanation": "Theorems overlapping lemmas are proven and hence not contradictory, but non-lemma theorems may or may not be contradictory. Thus I (\"Some T are C\") and II (\"No T is C\") form an indeterminate I-E complementary pair: either I or II follows."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "HARD",
    "statement": "**Statements:**\n• Only a few capsules are tablets.\n• No tablet is a syrup.\n• Some syrups are bitter.\n\n**Conclusions:**\nI. Some capsules are not syrups.\nII. All bitter items being capsules is a possibility.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "The capsules that are tablets cannot be syrups (I follows). Because only tablets—not the rest of capsules—are barred from syrups, syrups and all bitter items can sit inside the non-tablet portion of capsules (II is possible)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "HARD",
    "statement": "**Statements:**\n• All circuits are boards.\n• Only a few boards are silicon.\n• All silicon items are fragile.\n\n**Conclusions:**\nI. All fragile items being boards is a possibility.\nII. All boards being silicon is a possibility.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "All silicon items and any remaining fragile items can lie entirely within boards without violating any rule (I is possible). However, \"Only a few boards are silicon\" forbids all boards from being silicon (II fails)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "HARD",
    "statement": "**Statements:**\n• No vowel is a consonant.\n• Some letters are vowels.\n• All digits are consonants.\n\n**Conclusions:**\nI. All letters being digits is a possibility.\nII. Some letters are not digits.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 1,
    "explanation": "All digits lie inside consonants, which are disjoint from vowels. Because some letters are vowels, those letters can never be digits (II definitely follows), making \"All letters being digits\" impossible (I fails)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "EASY",
    "statement": "Arrange the following stages of human life in chronological order:\n1. Adulthood\n2. Infancy\n3. Old Age\n4. Childhood\n5. Adolescence",
    "options": [
      "2, 4, 5, 1, 3",
      "2, 5, 4, 1, 3",
      "4, 2, 5, 1, 3",
      "2, 4, 1, 5, 3"
    ],
    "correctIndex": 0,
    "explanation": "Chronological human development order: Infancy (2) → Childhood (4) → Adolescence (5) → Adulthood (1) → Old Age (3)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "EASY",
    "statement": "Arrange the following units of time from shortest to longest:\n1. Century\n2. Hour\n3. Week\n4. Second\n5. Year",
    "options": [
      "4, 2, 5, 3, 1",
      "4, 2, 3, 5, 1",
      "2, 4, 3, 5, 1",
      "4, 3, 2, 5, 1"
    ],
    "correctIndex": 1,
    "explanation": "Ascending duration: Second (4) < Hour (2) < Week (3) < Year (5) < Century (1)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "EASY",
    "statement": "Arrange the following educational stages in chronological progression:\n1. Doctorate\n2. Primary School\n3. High School\n4. Kindergarten\n5. Undergraduate Degree",
    "options": [
      "4, 2, 5, 3, 1",
      "2, 4, 3, 5, 1",
      "4, 2, 3, 5, 1",
      "4, 3, 2, 5, 1"
    ],
    "correctIndex": 2,
    "explanation": "Standard academic order: Kindergarten (4) → Primary School (2) → High School (3) → Undergraduate Degree (5) → Doctorate (1)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "EASY",
    "statement": "Arrange the following steps of making tea in logical chronological order:\n1. Serve in Cup\n2. Boil Water\n3. Strain Tea\n4. Add Tea Leaves\n5. Steep Mixture",
    "options": [
      "2, 5, 4, 3, 1",
      "4, 2, 5, 3, 1",
      "2, 4, 3, 5, 1",
      "2, 4, 5, 3, 1"
    ],
    "correctIndex": 3,
    "explanation": "Chronological preparation: Boil Water (2) → Add Tea Leaves (4) → Steep Mixture (5) → Strain Tea (3) → Serve in Cup (1)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "EASY",
    "statement": "Arrange the following polygons in increasing order of number of sides:\n1. Hexagon\n2. Triangle\n3. Pentagon\n4. Octagon\n5. Quadrilateral",
    "options": [
      "2, 5, 3, 1, 4",
      "2, 3, 5, 1, 4",
      "5, 2, 3, 1, 4",
      "2, 5, 1, 3, 4"
    ],
    "correctIndex": 0,
    "explanation": "Number of sides: Triangle (3) < Quadrilateral (4) < Pentagon (5) < Hexagon (6) < Octagon (8), giving 2, 5, 3, 1, 4."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "EASY",
    "statement": "Arrange the following bodies of water from smallest to largest:\n1. Ocean\n2. Puddle\n3. Sea\n4. Pond\n5. Lake",
    "options": [
      "2, 4, 3, 5, 1",
      "2, 4, 5, 3, 1",
      "4, 2, 5, 3, 1",
      "2, 5, 4, 3, 1"
    ],
    "correctIndex": 1,
    "explanation": "Ascending scale: Puddle (2) < Pond (4) < Lake (5) < Sea (3) < Ocean (1)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "EASY",
    "statement": "Arrange the following stages of cotton garment manufacturing from raw material to buyer:\n1. Yarn\n2. Shirt\n3. Cotton Crop\n4. Fabric\n5. Customer",
    "options": [
      "3, 4, 1, 2, 5",
      "1, 3, 4, 2, 5",
      "3, 1, 4, 2, 5",
      "3, 1, 2, 4, 5"
    ],
    "correctIndex": 2,
    "explanation": "Production chain: Cotton Crop (3) → spun into Yarn (1) → woven into Fabric (4) → stitched into Shirt (2) → sold to Customer (5)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "EASY",
    "statement": "Arrange the following biological levels of organization from simplest to most complex:\n1. Organ\n2. Cell\n3. Organism\n4. Tissue\n5. Organ System",
    "options": [
      "2, 4, 1, 3, 5",
      "4, 2, 1, 5, 3",
      "2, 1, 4, 5, 3",
      "2, 4, 1, 5, 3"
    ],
    "correctIndex": 3,
    "explanation": "Biological hierarchy: Cell (2) → Tissue (4) → Organ (1) → Organ System (5) → Organism (3)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "EASY",
    "statement": "Arrange the following steps of mailing a physical letter in logical order:\n1. Delivery\n2. Write Letter\n3. Drop in Postbox\n4. Affix Stamp\n5. Sorting at Post Office",
    "options": [
      "2, 4, 3, 5, 1",
      "2, 3, 4, 5, 1",
      "4, 2, 3, 5, 1",
      "2, 4, 5, 3, 1"
    ],
    "correctIndex": 0,
    "explanation": "Standard postal flow: Write Letter (2) → Affix Stamp (4) → Drop in Postbox (3) → Sorting at Post Office (5) → Delivery (1)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "EASY",
    "statement": "Arrange the following stages of butterfly metamorphosis in chronological order:\n1. Adult Butterfly\n2. Larva (Caterpillar)\n3. Egg\n4. Pupa (Chrysalis)\n5. Hatching",
    "options": [
      "3, 2, 5, 4, 1",
      "3, 5, 2, 4, 1",
      "5, 3, 2, 4, 1",
      "3, 5, 4, 2, 1"
    ],
    "correctIndex": 1,
    "explanation": "Life cycle sequence: Egg (3) → Hatching (5) → Larva/Caterpillar (2) → Pupa/Chrysalis (4) → Adult Butterfly (1)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "EASY",
    "statement": "Arrange the following words in alphabetical dictionary order:\n1. Branch\n2. Brain\n3. Brake\n4. Brand\n5. Brave",
    "options": [
      "2, 1, 3, 4, 5",
      "3, 2, 1, 4, 5",
      "2, 3, 1, 4, 5",
      "2, 3, 4, 1, 5"
    ],
    "correctIndex": 2,
    "explanation": "Comparing after \"bra\": Brain (i) < Brake (k) < Branch (nc) < Brand (nd) < Brave (v), yielding 2, 3, 1, 4, 5."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "MEDIUM",
    "statement": "Arrange the following metric length units from smallest to largest:\n1. Kilometer\n2. Millimeter\n3. Meter\n4. Micrometer\n5. Centimeter",
    "options": [
      "4, 2, 3, 5, 1",
      "2, 4, 5, 3, 1",
      "4, 5, 2, 3, 1",
      "4, 2, 5, 3, 1"
    ],
    "correctIndex": 3,
    "explanation": "Powers of 10 in meters: Micrometer (10^-6, 4) < Millimeter (10^-3, 2) < Centimeter (10^-2, 5) < Meter (10^0, 3) < Kilometer (10^3, 1)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "MEDIUM",
    "statement": "Arrange the following taxonomic ranks from broadest to narrowest:\n1. Family\n2. Kingdom\n3. Species\n4. Order\n5. Genus",
    "options": [
      "2, 4, 1, 5, 3",
      "2, 1, 4, 5, 3",
      "4, 2, 1, 5, 3",
      "2, 4, 5, 1, 3"
    ],
    "correctIndex": 0,
    "explanation": "Taxonomic hierarchy (broadest to narrowest): Kingdom (2) > Order (4) > Family (1) > Genus (5) > Species (3)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "MEDIUM",
    "statement": "Arrange the following steps of the natural water cycle starting from surface heating:\n1. Precipitation\n2. Runoff to Rivers\n3. Evaporation\n4. Cloud Formation\n5. Condensation",
    "options": [
      "3, 4, 5, 1, 2",
      "3, 5, 4, 1, 2",
      "5, 3, 4, 1, 2",
      "3, 5, 1, 4, 2"
    ],
    "correctIndex": 1,
    "explanation": "Hydrologic cycle: Evaporation (3) → Condensation (5) → Cloud Formation (4) → Precipitation (1) → Runoff to Rivers (2)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "MEDIUM",
    "statement": "Arrange the following Git workflow actions in chronological order when contributing a feature:\n1. Push to Remote\n2. Create Feature Branch\n3. Merge Pull Request\n4. Stage Changes\n5. Commit Changes",
    "options": [
      "2, 5, 4, 1, 3",
      "4, 2, 5, 1, 3",
      "2, 4, 5, 1, 3",
      "2, 4, 5, 3, 1"
    ],
    "correctIndex": 2,
    "explanation": "Standard Git flow: Create Feature Branch (2) → Stage Changes (4) → Commit Changes (5) → Push to Remote (1) → Merge Pull Request (3)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "MEDIUM",
    "statement": "Arrange the following corporate hierarchy roles from lowest to highest authority:\n1. Vice President\n2. Associate Engineer\n3. Chief Executive Officer\n4. Engineering Manager\n5. Senior Engineer",
    "options": [
      "2, 4, 5, 1, 3",
      "2, 5, 4, 3, 1",
      "5, 2, 4, 1, 3",
      "2, 5, 4, 1, 3"
    ],
    "correctIndex": 3,
    "explanation": "Ascending corporate ladder: Associate Engineer (2) → Senior Engineer (5) → Engineering Manager (4) → Vice President (1) → Chief Executive Officer (3)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "MEDIUM",
    "statement": "Arrange the following astronomical scales from smallest to largest:\n1. Galaxy\n2. Planet\n3. Moon\n4. Solar System\n5. Universe",
    "options": [
      "3, 2, 4, 1, 5",
      "2, 3, 4, 1, 5",
      "3, 2, 1, 4, 5",
      "3, 4, 2, 1, 5"
    ],
    "correctIndex": 0,
    "explanation": "Scale hierarchy: Moon (3) < Planet (2) < Solar System (4) < Galaxy (1) < Universe (5)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "MEDIUM",
    "statement": "Arrange the following steps of an academic peer-reviewed paper lifecycle:\n1. Publication\n2. Literature Survey\n3. Peer Review\n4. Manuscript Submission\n5. Experimentation",
    "options": [
      "2, 5, 3, 4, 1",
      "2, 5, 4, 3, 1",
      "5, 2, 4, 3, 1",
      "2, 4, 5, 3, 1"
    ],
    "correctIndex": 1,
    "explanation": "Research lifecycle: Literature Survey (2) → Experimentation (5) → Manuscript Submission (4) → Peer Review (3) → Publication (1)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "MEDIUM",
    "statement": "Arrange the following Scrum Agile sprint activities in chronological order:\n1. Sprint Retrospective\n2. Product Backlog Creation\n3. Daily Standups\n4. Sprint Planning\n5. Sprint Review",
    "options": [
      "2, 3, 4, 5, 1",
      "4, 2, 3, 5, 1",
      "2, 4, 3, 5, 1",
      "2, 4, 3, 1, 5"
    ],
    "correctIndex": 2,
    "explanation": "Scrum cadence: Product Backlog Creation (2) → Sprint Planning (4) → Daily Standups (3) → Sprint Review (5) → Sprint Retrospective (1)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "MEDIUM",
    "statement": "Arrange the following food chain organisms from producer to apex consumer:\n1. Eagle\n2. Grasshopper\n3. Snake\n4. Grass\n5. Frog",
    "options": [
      "4, 2, 3, 5, 1",
      "2, 4, 5, 3, 1",
      "4, 5, 2, 3, 1",
      "4, 2, 5, 3, 1"
    ],
    "correctIndex": 3,
    "explanation": "Trophic chain: Grass (4) → Grasshopper (2) → Frog (5) → Snake (3) → Eagle (1)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "MEDIUM",
    "statement": "Arrange the following words in alphabetical dictionary order:\n1. Algorithm\n2. Algebra\n3. Align\n4. Allocate\n5. Alias",
    "options": [
      "2, 1, 5, 3, 4",
      "1, 2, 5, 3, 4",
      "2, 5, 1, 3, 4",
      "2, 1, 3, 5, 4"
    ],
    "correctIndex": 0,
    "explanation": "Alphabetical comparison: Algebra (alge) < Algorithm (algo) < Alias (alia) < Align (alig) < Allocate (allo), giving 2, 1, 5, 3, 4."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "MEDIUM",
    "statement": "Arrange the following democratic legislative steps in logical order:\n1. Presidential Assent\n2. Bill Drafting\n3. Parliamentary Debate\n4. Gazette Notification\n5. Voting and Approval",
    "options": [
      "2, 5, 3, 1, 4",
      "2, 3, 5, 1, 4",
      "3, 2, 5, 1, 4",
      "2, 3, 1, 5, 4"
    ],
    "correctIndex": 1,
    "explanation": "Law-making order: Bill Drafting (2) → Parliamentary Debate (3) → Voting and Approval (5) → Presidential Assent (1) → Gazette Notification (4)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "MEDIUM",
    "statement": "Arrange the following ISO paper sizes from smallest area to largest area:\n1. A1\n2. A4\n3. A2\n4. A5\n5. A3",
    "options": [
      "1, 3, 5, 2, 4",
      "4, 5, 2, 3, 1",
      "4, 2, 5, 3, 1",
      "2, 4, 5, 3, 1"
    ],
    "correctIndex": 2,
    "explanation": "In ISO 216, higher numbers denote smaller sheets (each step halves the previous area): A5 (4) < A4 (2) < A3 (5) < A2 (3) < A1 (1)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "MEDIUM",
    "statement": "Arrange the following human digestive organs in the order food passes through them:\n1. Large Intestine\n2. Stomach\n3. Mouth\n4. Small Intestine\n5. Esophagus",
    "options": [
      "3, 5, 2, 1, 4",
      "3, 2, 5, 4, 1",
      "5, 3, 2, 4, 1",
      "3, 5, 2, 4, 1"
    ],
    "correctIndex": 3,
    "explanation": "Alimentary canal order: Mouth (3) → Esophagus (5) → Stomach (2) → Small Intestine (4) → Large Intestine (1)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "MEDIUM",
    "statement": "Arrange the following stages of an ATM cash withdrawal transaction:\n1. Dispense Cash\n2. Insert Card\n3. Enter PIN\n4. Select Amount\n5. Collect Receipt",
    "options": [
      "2, 3, 4, 1, 5",
      "2, 4, 3, 1, 5",
      "3, 2, 4, 1, 5",
      "2, 3, 1, 4, 5"
    ],
    "correctIndex": 0,
    "explanation": "Standard ATM sequence: Insert Card (2) → Enter PIN (3) → Select Amount (4) → Dispense Cash (1) → Collect Receipt (5)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "MEDIUM",
    "statement": "Arrange the following steps of metallurgy from mining to finished steel beam:\n1. Molten Metal\n2. Iron Ore\n3. Steel Beam\n4. Smelting in Furnace\n5. Crushing and Concentration",
    "options": [
      "2, 4, 5, 1, 3",
      "2, 5, 4, 1, 3",
      "5, 2, 4, 1, 3",
      "2, 5, 1, 4, 3"
    ],
    "correctIndex": 1,
    "explanation": "Extraction sequence: Iron Ore (2) → Crushing and Concentration (5) → Smelting in Furnace (4) → Molten Metal (1) → cast/rolled into Steel Beam (3)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "HARD",
    "statement": "Arrange the following computer boot sequence steps from power-on to user desktop:\n1. OS Kernel Initialization\n2. Power-On Self-Test (POST)\n3. Bootloader Execution\n4. Firmware (BIOS/UEFI) Startup\n5. Login Shell Launch",
    "options": [
      "4, 2, 1, 3, 5",
      "2, 4, 3, 1, 5",
      "4, 2, 3, 1, 5",
      "4, 3, 2, 1, 5"
    ],
    "correctIndex": 2,
    "explanation": "System boot order: Firmware Startup (4) → POST (2) → Bootloader Execution (3) → OS Kernel Initialization (1) → Login Shell Launch (5)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "HARD",
    "statement": "Arrange the following CPU instruction cycle stages in execution order:\n1. Write Back\n2. Instruction Fetch\n3. Execute (ALU)\n4. Instruction Decode\n5. Memory Access",
    "options": [
      "2, 4, 3, 1, 5",
      "2, 3, 4, 5, 1",
      "4, 2, 3, 5, 1",
      "2, 4, 3, 5, 1"
    ],
    "correctIndex": 3,
    "explanation": "Classic 5-stage RISC pipeline: Instruction Fetch (2) → Instruction Decode (4) → Execute (3) → Memory Access (5) → Write Back (1)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "HARD",
    "statement": "Arrange the following electromagnetic waves from shortest wavelength to longest wavelength:\n1. Radio Waves\n2. Gamma Rays\n3. Visible Light\n4. Infrared\n5. X-Rays",
    "options": [
      "2, 5, 3, 4, 1",
      "5, 2, 3, 4, 1",
      "2, 5, 4, 3, 1",
      "2, 3, 5, 4, 1"
    ],
    "correctIndex": 0,
    "explanation": "Increasing wavelength (decreasing frequency): Gamma Rays (2) < X-Rays (5) < Visible Light (3) < Infrared (4) < Radio Waves (1)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "HARD",
    "statement": "Arrange the following clinical drug trial stages in regulatory sequence:\n1. Phase III Large-Scale Efficacy\n2. Preclinical Animal Testing\n3. Phase I Safety in Healthy Volunteers\n4. Regulatory Market Approval\n5. Phase II Exploratory Efficacy",
    "options": [
      "2, 3, 1, 5, 4",
      "2, 3, 5, 1, 4",
      "3, 2, 5, 1, 4",
      "2, 5, 3, 1, 4"
    ],
    "correctIndex": 1,
    "explanation": "Clinical approval flow: Preclinical (2) → Phase I (3) → Phase II (5) → Phase III (1) → Regulatory Market Approval (4)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "HARD",
    "statement": "Arrange the following Big-O time complexity classes from slowest growth (most efficient for large N) to fastest growth:\n1. O(N^2)\n2. O(1)\n3. O(N log N)\n4. O(2^N)\n5. O(log N)",
    "options": [
      "2, 5, 1, 3, 4",
      "5, 2, 3, 1, 4",
      "2, 5, 3, 1, 4",
      "2, 3, 5, 1, 4"
    ],
    "correctIndex": 2,
    "explanation": "Asymptotic growth order (best to worst): O(1) (2) < O(log N) (5) < O(N log N) (3) < O(N^2) (1) < O(2^N) (4)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "HARD",
    "statement": "Arrange the following machine learning workflow stages in standard order:\n1. Model Deployment\n2. Feature Engineering\n3. Data Collection\n4. Hyperparameter Tuning\n5. Data Cleaning",
    "options": [
      "3, 5, 2, 1, 4",
      "3, 2, 5, 4, 1",
      "5, 3, 2, 4, 1",
      "3, 5, 2, 4, 1"
    ],
    "correctIndex": 3,
    "explanation": "ML pipeline order: Data Collection (3) → Data Cleaning (5) → Feature Engineering (2) → Hyperparameter Tuning (4) → Model Deployment (1)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "HARD",
    "statement": "Arrange the following browser page-rendering pipeline steps in execution order:\n1. Layout (Reflow)\n2. Parse HTML to DOM\n3. Composite Layers\n4. Construct Render Tree\n5. Paint Pixels",
    "options": [
      "2, 4, 1, 5, 3",
      "2, 1, 4, 5, 3",
      "4, 2, 1, 5, 3",
      "2, 4, 5, 1, 3"
    ],
    "correctIndex": 0,
    "explanation": "Critical rendering path: Parse HTML to DOM (2) → Construct Render Tree (4) → Layout/Reflow (1) → Paint Pixels (5) → Composite Layers (3)."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "HARD",
    "statement": "Arrange the following words in alphabetical dictionary order:\n1. Synchronize\n2. Syntax\n3. Synergy\n4. Syndicate\n5. Synthesis",
    "options": [
      "4, 3, 2, 1, 5",
      "4, 1, 3, 2, 5",
      "1, 4, 3, 2, 5",
      "4, 1, 2, 3, 5"
    ],
    "correctIndex": 2,
    "explanation": "All five words begin with \"syn\": Synchronize (sync, 1) < Syndicate (synd, 4) < Synergy (syne, 3) < Syntax (synta, 2) < Synthesis (synthe, 5). Correct order: 1, 4, 3, 2, 5."
  },
  {
    "topic_id": "logical-sequence-of-words",
    "difficulty": "HARD",
    "statement": "Arrange the following geological eons and eras from oldest to most recent:\n1. Cenozoic Era\n2. Hadean Eon\n3. Mesozoic Era\n4. Paleozoic Era\n5. Archean Eon",
    "options": [
      "2, 5, 3, 4, 1",
      "5, 2, 4, 3, 1",
      "2, 5, 4, 3, 1",
      "2, 4, 5, 3, 1"
    ],
    "correctIndex": 2,
    "explanation": "Geological timeline (oldest to newest): Hadean Eon (2) → Archean Eon (5) → Paleozoic Era (4) → Mesozoic Era (3) → Cenozoic Era (1)."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "EASY",
    "statement": "Which element MUST a natural river ALWAYS have?",
    "options": [
      "Flowing water within a channel",
      "A hydroelectric dam",
      "Steel suspension bridges",
      "Cargo barges"
    ],
    "correctIndex": 0,
    "explanation": "By definition, a river is a natural flowing watercourse moving within banks/a channel; dams, bridges, and barges are human additions."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "EASY",
    "statement": "Which component MUST a printed hardcover book ALWAYS have?",
    "options": [
      "Color illustrations",
      "Bound pages",
      "A glossary at the end",
      "An author photograph"
    ],
    "correctIndex": 1,
    "explanation": "A printed hardcover book necessarily consists of bound pages; illustrations, glossaries, and author photos are optional."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "EASY",
    "statement": "Which property is ALWAYS true of any Euclidean triangle?",
    "options": [
      "All three sides have equal length",
      "One angle measures 90 degrees",
      "It has three straight sides and three interior angles summing to 180 degrees",
      "Its perimeter is an integer"
    ],
    "correctIndex": 2,
    "explanation": "Every Euclidean triangle by definition has three straight sides whose three interior angles sum to 180 degrees. Equilateral, right-angled, and integer-perimeter triangles are special cases."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "EASY",
    "statement": "Which condition MUST hold for a natural rainbow to appear in the sky?",
    "options": [
      "Midnight total darkness",
      "Active lightning strikes",
      "Below-freezing snowfall",
      "Light (such as sunlight) refracting through water droplets"
    ],
    "correctIndex": 3,
    "explanation": "Rainbows are optical phenomena caused by light refracting, reflecting, and dispersing through suspended water droplets; darkness, lightning, and snow are not required."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "EASY",
    "statement": "Which part MUST a wearable shoe ALWAYS have?",
    "options": [
      "A sole",
      "Fabric shoelaces",
      "Metal buckles",
      "A pointed heel"
    ],
    "correctIndex": 0,
    "explanation": "Every shoe requires a protective bottom sole; slip-ons and loafers lack laces, buckles, and pointed heels."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "EASY",
    "statement": "Which characteristic is ALWAYS true of every desert biome on Earth?",
    "options": [
      "Tall shifting sand dunes",
      "Very low annual precipitation",
      "Daytime temperatures exceeding 45 degrees Celsius",
      "Wild camels"
    ],
    "correctIndex": 1,
    "explanation": "Deserts are defined by aridity (very low annual precipitation). Polar deserts like Antarctica have ice instead of sand dunes, camels, or high heat."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "EASY",
    "statement": "Which feature MUST a functional mirror ALWAYS possess?",
    "options": [
      "A carved wooden frame",
      "Magnifying curved glass",
      "A smooth reflective surface",
      "Wall-mounting brackets"
    ],
    "correctIndex": 2,
    "explanation": "A mirror functions by specular reflection from a smooth reflective surface; frames, curvature, and wall brackets are optional."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "EASY",
    "statement": "Which statement is ALWAYS true of any Gregorian calendar leap year?",
    "options": [
      "It contains 53 Sundays",
      "February ends on the 28th",
      "January has only 30 days",
      "It has 366 days including February 29"
    ],
    "correctIndex": 3,
    "explanation": "Every Gregorian leap year adds February 29, giving 366 days. Which weekday occurs 53 times depends on the starting day of the year, and January always has 31 days."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "EASY",
    "statement": "Which feature MUST a functioning wristwatch ALWAYS have?",
    "options": [
      "A mechanism to track and display time",
      "A leather strap",
      "A built-in stopwatch",
      "Glowing radium hands"
    ],
    "correctIndex": 0,
    "explanation": "By definition, a wristwatch tracks and indicates time; straps may be metal or silicone, and stopwatches or luminous hands are optional."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "EASY",
    "statement": "Which element MUST an active classroom school ALWAYS have?",
    "options": [
      "An Olympic swimming pool",
      "Students and instruction/teachers",
      "Mandatory school buses",
      "Air-conditioned auditoriums"
    ],
    "correctIndex": 1,
    "explanation": "Education requires learners and instruction/teachers; pools, buses, and auditoriums are optional facilities."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "EASY",
    "statement": "Which statement is ALWAYS true for ANY circle in a 2D plane?",
    "options": [
      "Its radius is a rational number",
      "Its area exceeds its circumference numerically",
      "Every point on its boundary is equidistant from its center",
      "Its diameter equals 2"
    ],
    "correctIndex": 2,
    "explanation": "By geometric definition, a circle is the locus of points at a fixed constant distance (radius) from a center. For radius 0.5, area (0.25*pi) is smaller than circumference (pi)."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which statement is ALWAYS true for ANY two odd integers a and b?",
    "options": [
      "Their product a * b is even",
      "Their difference a - b is odd",
      "Their sum a + b is prime",
      "Their sum a + b is even"
    ],
    "correctIndex": 3,
    "explanation": "Let a = 2m + 1 and b = 2n + 1. Then a + b = 2(m + n + 1), which is ALWAYS even. Meanwhile, a * b is odd, a - b is even, and a + b = 4 (for 1 + 3) is not prime."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which statement is ALWAYS true of the product of ANY three consecutive integers n(n + 1)(n + 2)?",
    "options": [
      "It is divisible by 6",
      "It is strictly positive",
      "It is divisible by 12",
      "It is an odd integer"
    ],
    "correctIndex": 0,
    "explanation": "Among any three consecutive integers, at least one is even (divisible by 2) and exactly one is divisible by 3, so their product is ALWAYS divisible by 2 * 3 = 6. Counterexamples: n = 1 gives 6 (not divisible by 12), n = 0 gives 0 (not strictly positive)."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which statement is ALWAYS true for ANY real number x?",
    "options": [
      "x^2 > x",
      "x^2 >= 0",
      "1 / x is a real number",
      "x^3 >= x^2"
    ],
    "correctIndex": 1,
    "explanation": "The square of any real number is always non-negative (x^2 >= 0). Counterexamples: x = 0.5 violates x^2 > x, x = 0 makes 1/x undefined, and x = -1 violates x^3 >= x^2."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which statement is ALWAYS true for ANY convex polygon with n >= 3 sides?",
    "options": [
      "All interior angles are acute",
      "Each exterior angle equals 60 degrees",
      "The sum of its exterior angles (one per vertex) is 360 degrees",
      "It has n diagonals"
    ],
    "correctIndex": 2,
    "explanation": "For every convex polygon regardless of n, walking around the perimeter turns a full circle: the exterior angles ALWAYS sum to 360 degrees."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which property ALWAYS holds for a non-empty valid min-heap data structure?",
    "options": [
      "The array is sorted in ascending order",
      "The maximum element sits at the root",
      "Every leaf node equals zero",
      "The minimum element is located at the root"
    ],
    "correctIndex": 3,
    "explanation": "By the min-heap invariant (parent <= children), the root ALWAYS holds the global minimum. Siblings and subtrees need not be globally sorted."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which statement is ALWAYS true of a standard FIFO queue after any sequence of valid enqueue and dequeue operations while non-empty?",
    "options": [
      "The next element dequeued is the oldest remaining element in the queue",
      "The most recently enqueued element is dequeued first",
      "Dequeue runs in O(N) time even in a circular buffer",
      "The queue length never decreases"
    ],
    "correctIndex": 0,
    "explanation": "First-In, First-Out (FIFO) guarantees that the earliest-inserted element still present is ALWAYS the next item removed on dequeue."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which statement is ALWAYS true for ANY finite undirected simple graph G = (V, E)?",
    "options": [
      "Every vertex has the same degree",
      "The sum of degrees of all vertices is even",
      "G contains at least one cycle",
      "Number of edges is less than number of vertices"
    ],
    "correctIndex": 1,
    "explanation": "By the Handshaking Lemma, sum(deg(v)) = 2|E|, which is ALWAYS an even integer. Regularity, cycles, and |E| < |V| depend on the specific graph."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which statement is ALWAYS true when inserting N distinct keys into a hash table with M buckets where N > M?",
    "options": [
      "Every bucket receives exactly one key",
      "Lookup time becomes strictly O(1) with zero collisions",
      "At least one bucket experiences a hash collision",
      "The hash function crashes"
    ],
    "correctIndex": 2,
    "explanation": "By the Pigeonhole Principle, placing N > M keys into M buckets guarantees at least one bucket receives 2 or more keys (a collision)."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which statement is ALWAYS true for the SQL aggregate query SELECT COUNT(*) FROM orders; on any valid relational table?",
    "options": [
      "It returns NULL if the table is empty",
      "It excludes rows that contain NULL in non-key columns",
      "It requires a GROUP BY clause to compile",
      "It returns an integer greater than or equal to 0"
    ],
    "correctIndex": 3,
    "explanation": "COUNT(*) counts all rows including rows with NULL values and returns 0 on an empty table, so the result is ALWAYS an integer >= 0."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which requirement is ALWAYS satisfied by any relational table in First Normal Form (1NF)?",
    "options": [
      "Every column holds atomic (indivisible) values rather than nested lists or repeating groups",
      "Every non-key attribute is numeric",
      "The table has at most three columns",
      "There are zero foreign keys"
    ],
    "correctIndex": 0,
    "explanation": "First Normal Form strictly requires atomic attribute values in each cell and no repeating groups; data types, column count, and foreign keys are unrestricted."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which statement is ALWAYS true for any finite discrete probability distribution over sample space S?",
    "options": [
      "Every outcome has equal probability 1/|S|",
      "Every event probability lies in [0, 1] and all elementary outcome probabilities sum to 1",
      "At least one outcome has probability 0.5",
      "No outcome can have probability 0"
    ],
    "correctIndex": 1,
    "explanation": "By Kolmogorov probability axioms, each probability satisfies 0 <= P(e) <= 1 and the sum over all disjoint elementary outcomes equals 1."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which statement is ALWAYS true of a valid palindrome string S of length n?",
    "options": [
      "n must be an odd integer",
      "All characters in S are identical",
      "For every index 0 <= i < n, S[i] equals S[n - 1 - i]",
      "S contains no vowels"
    ],
    "correctIndex": 2,
    "explanation": "A palindrome reads identically forwards and backwards, meaning S[i] === S[n - 1 - i] for every valid index. Counterexamples: \"noon\" has even length and mixed vowels."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which statement is ALWAYS true for ANY valid IPv4 address in standard dotted-decimal notation?",
    "options": [
      "Each of the four numbers can range up to 512",
      "It always begins with 192",
      "It uses hexadecimal letters A through F",
      "It represents a 32-bit value written as four octets each in 0..255"
    ],
    "correctIndex": 3,
    "explanation": "IPv4 addresses are 32-bit integers split into four 8-bit octets, so each decimal segment is ALWAYS between 0 and 255."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which property ALWAYS holds for an array stored in contiguous virtual memory of element size B bytes (0-indexed)?",
    "options": [
      "Element i is located at base_address + i * B, giving O(1) random access",
      "Inserting at index 0 always takes O(1) time",
      "All elements must be sorted",
      "The array can resize in place with zero reallocation cost"
    ],
    "correctIndex": 0,
    "explanation": "Contiguous memory layout guarantees direct address arithmetic base + i * B for O(1) indexed access. Inserting at index 0 requires shifting O(N) elements."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which statement is ALWAYS true whenever an object is dropped from rest in a vacuum near Earth's surface (uniform gravity g)?",
    "options": [
      "Heavier objects hit the ground faster than lighter objects",
      "All objects experience the same downward acceleration g regardless of mass",
      "Velocity remains constant during the fall",
      "Kinetic energy stays zero throughout"
    ],
    "correctIndex": 1,
    "explanation": "In a vacuum with no air drag, gravitational acceleration g is independent of mass, so all bodies accelerate equally downward."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which statement is ALWAYS true for ANY bipartite undirected graph G?",
    "options": [
      "G is a complete graph",
      "Every vertex has degree at most 2",
      "G contains zero odd-length cycles",
      "G has an even number of vertices"
    ],
    "correctIndex": 2,
    "explanation": "A classic graph theory theorem states that a graph is bipartite if and only if it contains no odd-length cycles (for instance, a 3-vertex path is bipartite with an odd number of vertices)."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "MEDIUM",
    "statement": "Which statement is ALWAYS true for ANY comparison-based sorting algorithm on N distinct elements in the worst case?",
    "options": [
      "It uses O(1) auxiliary space",
      "It completes in O(N) comparisons",
      "It is stable for equal keys",
      "It performs Omega(N log N) comparisons"
    ],
    "correctIndex": 3,
    "explanation": "By the decision-tree lower bound (log2(N!) = Omega(N log N)), any general comparison sort MUST perform Omega(N log N) comparisons in the worst case."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "HARD",
    "statement": "Which statement is ALWAYS true whenever a resource deadlock exists among processes in an operating system?",
    "options": [
      "All four Coffman conditions—mutual exclusion, hold-and-wait, no preemption, and circular wait—hold simultaneously",
      "Exactly two processes are involved",
      "The CPU utilization is 100%",
      "Memory paging has failed"
    ],
    "correctIndex": 0,
    "explanation": "Deadlock occurs if and only if all four Coffman conditions hold simultaneously; three or more processes may form the wait cycle, and CPU utilization can actually drop toward 0%."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "HARD",
    "statement": "Which statement is ALWAYS true for ANY k-bit signed integer in two's complement representation (k >= 2)?",
    "options": [
      "Positive and negative ranges have identical magnitude",
      "The representable range is [-2^(k-1), 2^(k-1) - 1]",
      "Zero has two distinct bit representations (+0 and -0)",
      "Overflow never occurs when adding two negative numbers"
    ],
    "correctIndex": 1,
    "explanation": "Two's complement has a unique representation for 0 (all zero bits), giving one extra negative value: [-2^(k-1), 2^(k-1) - 1]. Adding two large negatives can underflow/overflow."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "HARD",
    "statement": "Which statement is ALWAYS true for any square n x n matrix A whose determinant det(A) = 0?",
    "options": [
      "All entries of A are zero",
      "A is an identity matrix",
      "A has no multiplicative inverse (A is singular)",
      "A has no eigenvalues"
    ],
    "correctIndex": 2,
    "explanation": "A square matrix is invertible if and only if det(A) != 0, so det(A) = 0 ALWAYS means A is singular (non-invertible) and has 0 as an eigenvalue."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "HARD",
    "statement": "Which statement is ALWAYS true for any two statistically independent events A and B with P(A) > 0 and P(B) > 0?",
    "options": [
      "A and B are mutually exclusive (P(A and B) = 0)",
      "P(A or B) = P(A) + P(B)",
      "P(A | B) = 0",
      "P(A and B) = P(A) * P(B)"
    ],
    "correctIndex": 3,
    "explanation": "Independence means P(A and B) = P(A) * P(B) > 0, which guarantees A and B are NOT mutually exclusive when both have positive probability."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "HARD",
    "statement": "Which statement is ALWAYS true when running Dijkstra's shortest-path algorithm from source s on a directed graph with strictly positive edge weights?",
    "options": [
      "Once a vertex u is popped/settled with minimum tentative distance, its final shortest distance from s is permanently correct",
      "It works identically when negative-weight cycles exist",
      "It always visits every vertex in BFS hop-count order",
      "It requires the graph to be acyclic (a DAG)"
    ],
    "correctIndex": 0,
    "explanation": "With non-negative (here strictly positive) weights, any detour through unsettled vertices cannot produce a smaller total distance, so greedy settling is ALWAYS optimal even on graphs with positive cycles."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "HARD",
    "statement": "Which statement is ALWAYS true for ANY full binary tree (every internal node has 0 or 2 children) with L leaves?",
    "options": [
      "Its height equals L - 1",
      "It has exactly L - 1 internal nodes (total 2L - 1 nodes)",
      "All leaves sit at the exact same depth",
      "It must be a complete binary tree"
    ],
    "correctIndex": 1,
    "explanation": "In every full (proper) binary tree, I = L - 1, giving total nodes N = 2L - 1. Full binary trees can still be unbalanced, so leaves need not share depth."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "HARD",
    "statement": "Which statement is ALWAYS true for ANY ACID-compliant relational database transaction that executes COMMIT successfully?",
    "options": [
      "All rows in the table are locked forever afterward",
      "The transaction automatically runs in SERIALIZABLE isolation level",
      "Its committed state changes persist durably even across a subsequent power failure",
      "No other transaction can read the table later"
    ],
    "correctIndex": 2,
    "explanation": "The Durability (D) guarantee of ACID ensures that once COMMIT succeeds, the changes survive system crashes/power loss (via write-ahead logging). Default isolation is often READ COMMITTED rather than SERIALIZABLE."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "HARD",
    "statement": "Which statement is ALWAYS true for ANY context-free grammar that is regular (a Type-3 regular language)?",
    "options": [
      "It cannot be recognized by a Deterministic Finite Automaton (DFA)",
      "It requires an unbounded stack to recognize",
      "It can recognize the language { a^n b^n | n >= 1 }",
      "It can be recognized by a Finite Automaton using O(1) auxiliary memory"
    ],
    "correctIndex": 3,
    "explanation": "Every regular language is recognized by a DFA with finitely many states (O(1) memory independent of input length). { a^n b^n } is non-regular and requires a stack."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "HARD",
    "statement": "Which statement is ALWAYS true for ANY valid AVL height-balanced binary search tree of N nodes?",
    "options": [
      "For every node, the heights of its left and right subtrees differ by at most 1, bounding tree height to O(log N)",
      "Left and right subtrees of every node have equal node counts",
      "Inorder traversal yields descending order",
      "Every deletion requires zero rotations"
    ],
    "correctIndex": 0,
    "explanation": "The AVL invariant enforces |height(left) - height(right)| <= 1 at every node, which mathematically proves O(log N) worst-case height; node counts need not be equal."
  },
  {
    "topic_id": "verification-of-truth",
    "difficulty": "HARD",
    "statement": "Which statement is ALWAYS true for ANY non-empty finite set of numbers whose arithmetic mean is M and median is D?",
    "options": [
      "M and D are always equal",
      "M lies strictly between or equal to the minimum and maximum elements of the set",
      "At least half the elements exceed M",
      "D is always larger than M"
    ],
    "correctIndex": 1,
    "explanation": "The arithmetic mean M of any non-empty finite set ALWAYS satisfies min <= M <= max. Skewed sets (e.g., {1, 1, 100}) show M != D and fewer than half of elements exceed M."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "EASY",
    "statement": "Find the next number in the series: 3, 8, 15, 24, 35, ?",
    "options": [
      "48",
      "46",
      "49",
      "52"
    ],
    "correctIndex": 0,
    "explanation": "Terms follow n^2 - 1 (or increasing odd differences +5, +7, +9, +11, +13): 35 + 13 = 48 (= 7^2 - 1)."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "EASY",
    "statement": "Complete the series: 7, 10, 16, 28, 52, ?",
    "options": [
      "96",
      "100",
      "98",
      "104"
    ],
    "correctIndex": 1,
    "explanation": "Differences double at each step (+3, +6, +12, +24, +48): 52 + 48 = 100."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "EASY",
    "statement": "Find the missing term in the alternating series: 18, 25, 21, 28, 24, ?, 27",
    "options": [
      "30",
      "32",
      "31",
      "29"
    ],
    "correctIndex": 2,
    "explanation": "Alternating rule (+7, -4): 18 + 7 = 25, 25 - 4 = 21, 21 + 7 = 28, 28 - 4 = 24, 24 + 7 = 31, 31 - 4 = 27."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "EASY",
    "statement": "Find the wrong number in the series: 6, 13, 27, 55, 111, 224",
    "options": [
      "27",
      "55",
      "111",
      "224"
    ],
    "correctIndex": 3,
    "explanation": "Rule is (term * 2) + 1: 6*2+1=13, 13*2+1=27, 27*2+1=55, 55*2+1=111, so the next term must be 111*2+1 = 223 (not 224)."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "EASY",
    "statement": "Complete the alphabetical pair series: BY, DW, FU, HS, ?",
    "options": [
      "JQ",
      "JP",
      "IR",
      "KQ"
    ],
    "correctIndex": 0,
    "explanation": "The first letter shifts +2 (B, D, F, H, J) and the second letter is its reverse-alphabet mirror moving -2 (Y, W, U, S, Q): JQ."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "EASY",
    "statement": "Find the next number: 3, 6, 11, 18, 27, ?",
    "options": [
      "36",
      "38",
      "40",
      "35"
    ],
    "correctIndex": 1,
    "explanation": "Differences are consecutive odd numbers (+3, +5, +7, +9, +11): 27 + 11 = 38 (also n^2 + 2 for n = 1..6)."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "EASY",
    "statement": "Complete the Fibonacci-style series: 2, 3, 5, 8, 13, 21, ?",
    "options": [
      "32",
      "33",
      "34",
      "35"
    ],
    "correctIndex": 2,
    "explanation": "Each term is the sum of the two preceding terms: 2 + 3 = 5, 3 + 5 = 8, 5 + 8 = 13, 8 + 13 = 21, 13 + 21 = 34."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "EASY",
    "statement": "Find the next number in the series: 180, 177, 168, 141, ?",
    "options": [
      "84",
      "72",
      "66",
      "60"
    ],
    "correctIndex": 3,
    "explanation": "Subtract successive powers of 3 (-3, -9, -27, -81): 180 - 3 = 177, 177 - 9 = 168, 168 - 27 = 141, and 141 - 81 = 60."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "EASY",
    "statement": "Complete the series: Z, X, U, Q, L, ?",
    "options": [
      "F",
      "G",
      "E",
      "H"
    ],
    "correctIndex": 0,
    "explanation": "Reverse alphabet steps (-2, -3, -4, -5, -6): Z(26) -> X(24) -> U(21) -> Q(17) -> L(12) -> 12 - 6 = 6 = F."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "EASY",
    "statement": "Find the next term in the mixed-step series: 4, 10, 22, 46, 94, ?",
    "options": [
      "188",
      "190",
      "192",
      "186"
    ],
    "correctIndex": 1,
    "explanation": "Differences double each step (+6, +12, +24, +48, +96), equivalently T(n) = 2 * T(n-1) + 2: 94 * 2 + 2 = 190."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "EASY",
    "statement": "What is the next number: 10, 15, 25, 40, 60, ?",
    "options": [
      "80",
      "90",
      "85",
      "75"
    ],
    "correctIndex": 2,
    "explanation": "Differences increase by +5 each step (+5, +10, +15, +20, +25): 60 + 25 = 85."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "MEDIUM",
    "statement": "Find the next number in the prime-difference series: 5, 7, 10, 15, 22, 33, ?",
    "options": [
      "44",
      "45",
      "48",
      "46"
    ],
    "correctIndex": 3,
    "explanation": "Consecutive prime numbers are added (+2, +3, +5, +7, +11, +13): 33 + 13 = 46."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "MEDIUM",
    "statement": "Identify the wrong term in the series: 3, 7, 15, 31, 65, 127",
    "options": [
      "65",
      "15",
      "31",
      "127"
    ],
    "correctIndex": 0,
    "explanation": "Rule: (prev * 2) + 1 -> 3*2+1=7, 7*2+1=15, 15*2+1=31, 31*2+1=63 (not 65), and 63*2+1=127."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "MEDIUM",
    "statement": "Complete the interleaved series: 15, 40, 19, 36, 23, 32, ?, 28",
    "options": [
      "25",
      "27",
      "29",
      "26"
    ],
    "correctIndex": 1,
    "explanation": "Odd positions increase by +4 (15, 19, 23, 27); even positions decrease by -4 (40, 36, 32, 28). Missing term is 23 + 4 = 27."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "MEDIUM",
    "statement": "Find the missing term: 2, 12, 36, 80, 150, ?",
    "options": [
      "242",
      "248",
      "252",
      "256"
    ],
    "correctIndex": 2,
    "explanation": "Pattern n^3 + n^2 for n = 1, 2, 3, 4, 5, 6: 1+1=2, 8+4=12, 27+9=36, 64+16=80, 125+25=150, next 6^3 + 6^2 = 216 + 36 = 252."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "MEDIUM",
    "statement": "Complete the letter-pair series: BD, EG, HJ, KM, ?",
    "options": [
      "NO",
      "NP",
      "MO",
      "OP"
    ],
    "correctIndex": 1,
    "explanation": "Both letters in each pair advance by +3: B(2)->E(5)->H(8)->K(11)->N(14), and D(4)->G(7)->J(10)->M(13)->P(16). Result: NP."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "MEDIUM",
    "statement": "Find the next number: 1, 3, 12, 60, 360, ?",
    "options": [
      "2160",
      "2520",
      "1800",
      "2880"
    ],
    "correctIndex": 1,
    "explanation": "Multipliers increase by +1 each step (*3, *4, *5, *6, *7): 1*3=3, 3*4=12, 12*5=60, 60*6=360, 360*7 = 2520."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "MEDIUM",
    "statement": "Identify the wrong term in the series: 8, 9, 17, 44, 108, 235",
    "options": [
      "17",
      "44",
      "108",
      "235"
    ],
    "correctIndex": 3,
    "explanation": "Differences are consecutive cubes (+1^3, +2^3, +3^3, +4^3, +5^3): 8+1=9, 9+8=17, 17+27=44, 44+64=108, so next should be 108 + 125 = 233 (not 235)."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "MEDIUM",
    "statement": "Complete the alphanumeric series: C3F, F6I, I9L, L12O, ?",
    "options": [
      "O15R",
      "O15Q",
      "N15R",
      "P15S"
    ],
    "correctIndex": 0,
    "explanation": "First letter +3 (C->F->I->L->O), middle number +3 (3, 6, 9, 12, 15), last letter +3 (F->I->L->O->R). Result: O15R."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "MEDIUM",
    "statement": "Find the missing number: 9, 17, 33, 65, ?, 257",
    "options": [
      "127",
      "129",
      "131",
      "133"
    ],
    "correctIndex": 1,
    "explanation": "Differences double each step (+8, +16, +32, +64, +128): 65 + 64 = 129 (check: 129 + 128 = 257)."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "MEDIUM",
    "statement": "What replaces the question mark: 240, 240, 120, 40, 10, ?",
    "options": [
      "5",
      "1",
      "2",
      "4"
    ],
    "correctIndex": 2,
    "explanation": "Successive divisors increase by +1 (/1, /2, /3, /4, /5): 240/1=240, 240/2=120, 120/3=40, 40/4=10, 10/5 = 2."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "MEDIUM",
    "statement": "Complete the series: 3, 10, 29, 66, 127, ?",
    "options": [
      "216",
      "214",
      "220",
      "218"
    ],
    "correctIndex": 3,
    "explanation": "Pattern n^3 + 2 for n = 1, 2, 3, 4, 5, 6: 1+2=3, 8+2=10, 27+2=29, 64+2=66, 125+2=127, next 6^3 + 2 = 216 + 2 = 218."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "MEDIUM",
    "statement": "Find the next letter cluster: ACE, FHJ, KMO, PRT, ?",
    "options": [
      "UWY",
      "UVX",
      "TWY",
      "UYZ"
    ],
    "correctIndex": 0,
    "explanation": "Each cluster steps +2 internally (A+2=C+2=E) and shifts +5 from cluster to cluster: P(16)+5=U(21), R(18)+5=W(23), T(20)+5=Y(25) -> UWY."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "MEDIUM",
    "statement": "Find the missing term: 7, 15, 32, 67, 138, ?",
    "options": [
      "276",
      "281",
      "279",
      "283"
    ],
    "correctIndex": 1,
    "explanation": "Rule: prev * 2 + k with k = 1, 2, 3, 4, 5: 7*2+1=15, 15*2+2=32, 32*2+3=67, 67*2+4=138, 138*2+5 = 281."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "MEDIUM",
    "statement": "Identify the wrong term in the series: 4, 16, 36, 64, 100, 148, 196",
    "options": [
      "64",
      "100",
      "148",
      "196"
    ],
    "correctIndex": 2,
    "explanation": "Squares of consecutive even integers: 2^2=4, 4^2=16, 6^2=36, 8^2=64, 10^2=100, 12^2=144 (not 148), 14^2=196."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "MEDIUM",
    "statement": "Find the next number: 1, 2, 5, 10, 17, 26, ?",
    "options": [
      "35",
      "36",
      "38",
      "37"
    ],
    "correctIndex": 3,
    "explanation": "Second-order constant difference of +2; first differences are +1, +3, +5, +7, +9, +11 -> 26 + 11 = 37 (also (n-1)^2 + 1)."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "HARD",
    "statement": "Find the next number in the series: 2, 5, 11, 23, 47, 95, ?",
    "options": [
      "191",
      "189",
      "193",
      "187"
    ],
    "correctIndex": 0,
    "explanation": "Rule: (prev * 2) + 1 -> 2*2+1=5, 5*2+1=11, 11*2+1=23, 23*2+1=47, 47*2+1=95, 95*2+1 = 191."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "HARD",
    "statement": "Complete the 3-part alphanumeric series: B2E, E5I, I10N, N17T, ?",
    "options": [
      "T26Z",
      "T26A",
      "U26A",
      "T25A"
    ],
    "correctIndex": 1,
    "explanation": "1st letters: B(2)+3=E(5)+4=I(9)+5=N(14)+6=T(20). Numbers: 2(+3)->5(+5)->10(+7)->17(+9)->26. Last letters: E(5)+4=I(9)+5=N(14)+6=T(20)+7=27 mod 26 = A(1). Result: T26A."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "HARD",
    "statement": "Find the missing term: 4, 6, 12, 30, 90, 315, ?",
    "options": [
      "1102.5",
      "1260",
      "1260.5",
      "945"
    ],
    "correctIndex": 1,
    "explanation": "Multipliers step by +0.5 (*1.5, *2, *2.5, *3, *3.5, *4): 4*1.5=6, 6*2=12, 12*2.5=30, 30*3=90, 90*3.5=315, 315*4 = 1260."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "HARD",
    "statement": "Identify the wrong term in the series: 10, 14, 28, 32, 64, 68, 132",
    "options": [
      "28",
      "64",
      "68",
      "132"
    ],
    "correctIndex": 3,
    "explanation": "Alternating operations (+4, *2): 10+4=14, 14*2=28, 28+4=32, 32*2=64, 64+4=68, so next must be 68 * 2 = 136 (not 132)."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "HARD",
    "statement": "Find the next number: 3, 4, 10, 33, 136, ?",
    "options": [
      "685",
      "680",
      "684",
      "690"
    ],
    "correctIndex": 0,
    "explanation": "Rule: term(k) = prev * k + k -> 3*1+1=4, 4*2+2=10, 10*3+3=33, 33*4+4=136, next 136*5 + 5 = 680 + 5 = 685."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "HARD",
    "statement": "Find the missing term in the second-order series: 2, 5, 11, 21, 36, 57, ?",
    "options": [
      "83",
      "85",
      "87",
      "81"
    ],
    "correctIndex": 1,
    "explanation": "First differences are 3, 6, 10, 15, 21 (which increase by +3, +4, +5, +6, so next first diff = 21 + 7 = 28). Thus 57 + 28 = 85."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "HARD",
    "statement": "Complete the series: Z1A, X2D, U6I, Q24P, ?",
    "options": [
      "L120Y",
      "M120Y",
      "L120Z",
      "L100Y"
    ],
    "correctIndex": 0,
    "explanation": "1st letters: Z(26)-2=X(24)-3=U(21)-4=Q(17)-5=L(12). Middle numbers are factorials: 1!, 2!, 3!, 4!, 5! = 120. Last letters are square positions: 1^2=A, 2^2=D, 3^2=I, 4^2=P, 5^2=25=Y. Result: L120Y."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "HARD",
    "statement": "Find the next number in the alternating-sign difference series: 50, 42, 58, 26, 90, ?",
    "options": [
      "-38",
      "154",
      "-34",
      "26"
    ],
    "correctIndex": 0,
    "explanation": "Differences alternate sign and double in magnitude: -8, +16, -32, +64, -128 -> 90 - 128 = -38."
  },
  {
    "topic_id": "series-completion",
    "difficulty": "HARD",
    "statement": "Find the missing number: 6, 11, 21, 36, 56, ?, 111",
    "options": [
      "78",
      "80",
      "81",
      "82"
    ],
    "correctIndex": 2,
    "explanation": "Differences increase by +5 each step (+5, +10, +15, +20, +25, +30): 56 + 25 = 81 (check: 81 + 30 = 111)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "EASY",
    "statement": "Passage: All full-time employees at Firm V receive 24 days of paid annual leave regardless of department.\nInference: Meera, a full-time finance analyst at Firm V, is entitled to 24 days of paid annual leave.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 0,
    "explanation": "The rule applies universally to every full-time employee regardless of department, so Meera definitely receives 24 days of paid annual leave."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "EASY",
    "statement": "Passage: City K banned single-use plastic shopping bags in all retail stores starting January 1.\nInference: Retail stores in City K are permitted to hand out single-use plastic shopping bags to customers in February.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 3,
    "explanation": "Since the ban began January 1 across all retail stores, handing out single-use plastic bags in February directly contradicts the ban (definitely false)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "EASY",
    "statement": "Passage: During the college hackathon, 140 teams submitted web applications and 60 teams submitted hardware prototypes.\nInference: Most teams winning top prizes built hardware prototypes.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 2,
    "explanation": "The passage gives only submission counts by category, with zero information about prize winners or judging outcomes (data inadequate)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "EASY",
    "statement": "Passage: Commuters on Metro Line 4 experienced 20-minute delays throughout Tuesday morning due to an overnight power substation fault.\nInference: The overnight power substation fault disrupted Tuesday morning schedules on Metro Line 4.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 0,
    "explanation": "The passage explicitly attributes Tuesday morning's 20-minute delays on Metro Line 4 to the overnight power substation fault (definitely true)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "EASY",
    "statement": "Passage: No candidate without a valid government photo ID is allowed inside Examination Hall B.\nInference: Rohit forgot his government photo ID at home, yet the invigilator must allow him inside Examination Hall B under the stated rule.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 3,
    "explanation": "Having a valid government photo ID is a strict prerequisite for entry into Examination Hall B, so permitting Rohit inside without one directly contradicts the rule (definitely false)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "EASY",
    "statement": "Passage: Sales of electric two-wheelers in Town P doubled over the past two years after three fast-charging stations opened along the main highway.\nInference: Greater charging availability likely encouraged more buyers in Town P to choose electric two-wheelers.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 1,
    "explanation": "While other factors like fuel prices could also contribute, charging station expansion strongly supports higher EV adoption as a plausible explanation (probably true)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "EASY",
    "statement": "Passage: University Library U closes at 8:00 PM on weekdays and stays closed all day on Sundays.\nInference: Students can borrow physical books from University Library U at 9:30 PM on Wednesday.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 3,
    "explanation": "Wednesday is a weekday, when the library closes at 8:00 PM, so borrowing physical books inside the library at 9:30 PM contradicts the schedule (definitely false)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "EASY",
    "statement": "Passage: Tech startup S offers both remote and hybrid roles for its backend engineering team.\nInferences:\nI. Every backend engineer at Tech startup S works exclusively from the office five days a week.\nII. Remote work is an available option for backend engineers at Tech startup S.",
    "options": [
      "Only inference I follows",
      "Only inference II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 1,
    "explanation": "Offering remote and hybrid roles confirms remote work is available (II follows) and contradicts mandatory 5-day office attendance for everyone (I fails)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "EASY",
    "statement": "Passage: A clinic accepts walk-in patients from 9 AM to 12 PM and scheduled appointments from 2 PM to 6 PM.\nInferences:\nI. Patients with scheduled appointments are seen in the afternoon window.\nII. Walk-in patients are treated only before noon.",
    "options": [
      "Only inference I follows",
      "Only inference II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "2 PM–6 PM is the afternoon window for scheduled appointments (I follows), and 9 AM–12 PM is strictly before noon for walk-ins (II follows)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "EASY",
    "statement": "Passage: After migrating its static marketing assets to a CDN, Website W reduced average page load time in Europe from 2.8 seconds to 0.9 seconds.\nInference: Before the CDN migration, European visitors experienced faster average page load times on Website W than after the migration.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 3,
    "explanation": "Load time fell from 2.8 seconds before migration to 0.9 seconds after migration, so pre-migration pages were slower, not faster (definitely false)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "EASY",
    "statement": "Passage: Every finalist in the national debate competition must submit an original 500-word essay before October 10.\nInference: Priya submitted her essay on October 12 and qualified as a finalist.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 3,
    "explanation": "Submitting before October 10 is mandatory for every finalist; submitting on October 12 violates the deadline, so she could not qualify under the stated rule (definitely false)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: Out of 200 engineering graduates interviewed at Campus Fair Y, 110 received offers in software roles, 50 received offers in core hardware roles, and 20 received offers in both.\nInference: Exactly 140 graduates received at least one offer across software or core hardware roles.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 0,
    "explanation": "By inclusion-exclusion, |Software U Hardware| = 110 + 50 - 20 = 140 graduates. This follows mathematically with certainty (definitely true)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: Company Q switched from quarterly performance reviews to bi-weekly 1-on-1 feedback sessions, and project delivery delays fell by 25% over the next two quarters.\nInference: More frequent feedback likely helped teams surface and resolve blockers earlier.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 1,
    "explanation": "Because other operational changes are not ruled out, attributing the improvement to earlier blocker resolution is a strong plausible inference rather than a certainty (probably true)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: In Country N, solar electricity generation rose by 35% in 2025, while total national electricity demand grew by 6%.\nInference: Coal-fired power plants in Country N were completely shut down by the end of 2025.",
    "options": [
      "Definitely true",
      "Probably true",
      "Probably false",
      "Definitely false"
    ],
    "correctIndex": 2,
    "explanation": "A 35% rise in solar generation from an unstated baseline does not imply total fossil-fuel capacity reached zero; claiming complete shutdown is overreaching and probably false."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: Any user account that enters an incorrect password five consecutive times is automatically locked for 30 minutes.\nInference: A user who enters an incorrect password twice and then enters the correct password on the third attempt will have their account locked.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 3,
    "explanation": "Lockout requires five consecutive incorrect attempts; succeeding on the third attempt breaks the streak before five failures (definitely false)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: Online retailer M introduced free next-day returns on footwear and saw shoe order volume rise 28%, though net profit margins on footwear shrank by 3 percentage points.\nInferences:\nI. Easier return policies boosted customer willingness to order footwear.\nII. Return shipping and processing costs likely offset part of the revenue gain.",
    "options": [
      "Only inference I follows",
      "Only inference II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "A 28% volume jump alongside 3-point margin compression supports both inferences: lower purchase friction drove orders (I), while free-return fulfillment weighed on margins (II)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: Three microservices (Auth, Billing, Search) share a single Redis cluster. CPU usage on the Redis cluster hit 98% only when Billing's nightly invoice job started running.\nInference: Billing's nightly invoice job likely triggered an unusually heavy burst of Redis commands during its run.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 1,
    "explanation": "Because the 98% Redis CPU spike coincided exclusively with Billing's nightly job, a heavy command burst from that job is strongly plausible, though an indirect lock or external trigger is not ruled out (probably true)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: Town H planted 15,000 shade trees along major avenues in 2024.\nInference: Average household electricity bills in Town H dropped by 22% in 2025.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 2,
    "explanation": "The passage mentions only tree planting in 2024 and provides no electricity tariff, weather, or billing data for 2025 (data inadequate)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: All scholarships in Program P are awarded solely on merit-test percentile, except sports quota seats which require state-level medals.\nInferences:\nI. Family income is the primary criterion for Program P merit scholarships.\nII. An athlete with a state-level medal may qualify under the sports quota.",
    "options": [
      "Only inference I follows",
      "Only inference II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 1,
    "explanation": "Merit scholarships depend solely on test percentile—not family income (I fails). State-level medalists meet the stated sports-quota requirement (II follows)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: In a blind taste test of 120 coffee drinkers, 72 preferred Roast A over Roast B, while 48 preferred Roast B.\nInference: More than half of the surveyed participants regularly drink espresso every morning.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 2,
    "explanation": "The passage reports only roast preferences between Roast A and Roast B; it provides no information about espresso habits or daily consumption frequency (data inadequate)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: Hospital R introduced automated barcode checks before medication administration and saw dosing errors decline by 64% over 12 months.\nInference: Barcode verification helped catch mismatched patient prescriptions before administration.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 1,
    "explanation": "A 64% drop in dosing errors following barcode checks strongly indicates the checks intercepted prescription mismatches (probably true)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: Company J mandates two-factor authentication (2FA) for all VPN logins, and employees without corporate hardware keys cannot connect to production servers.\nInferences:\nI. An employee using only a password without 2FA can log into the VPN.\nII. Access to production servers requires a corporate hardware key.",
    "options": [
      "Only inference I follows",
      "Only inference II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 1,
    "explanation": "Password-only VPN login violates mandatory 2FA (I fails). Requiring corporate hardware keys for production servers is directly stated (II follows)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: Farmers in Valley Z switched from flood irrigation to drip irrigation and maintained identical crop yields while using 40% less groundwater.\nInference: Drip irrigation used more water per kilogram of crop harvested than flood irrigation.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 3,
    "explanation": "Identical yield with 40% less water means water consumption per kilogram decreased by 40%, directly contradicting the claim that it used more water (definitely false)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: Only candidates who score at least 75% in both Aptitude and Technical sections advance to the HR round at Firm D.\nInference: Sneha scored 92% in Technical and 70% in Aptitude, so she will advance to the HR round.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 3,
    "explanation": "Advancement requires >= 75% in BOTH sections; Sneha's 70% in Aptitude falls below the cutoff (definitely false)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: Open-source Repository K requires every pull request to pass continuous integration linting and receive at least two maintainer approvals before merging.\nInferences:\nI. A pull request with three maintainer approvals but failing CI lint checks cannot yet be merged.\nII. Maintainers are allowed to bypass CI linting for urgent fixes.",
    "options": [
      "Only inference I follows",
      "Only inference II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "Both CI linting and two approvals are required for every PR, so failing lint blocks merge regardless of approvals (I follows). No emergency bypass exception is stated (II fails)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: Between 2021 and 2025, average smartphone battery capacity in mid-range phones rose from 4,000 mAh to 5,200 mAh, while screen refresh rates jumped from 60 Hz to 120 Hz.\nInference: Real-world screen-on time necessarily increased by exactly 30% for every user.",
    "options": [
      "Definitely true",
      "Probably true",
      "Probably false",
      "Definitely false"
    ],
    "correctIndex": 2,
    "explanation": "While battery capacity grew 30%, higher 120 Hz screen refresh rates also draw more power, so assuming an exact 30% runtime gain for every user ignores increased power draw (probably false)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: Whenever the regional power grid exceeds 92% capacity, industrial plants automatically shift backup generators online to prevent brownouts.\nInference: If industrial plants have not shifted backup generators online, the regional power grid is currently at or below 92% capacity.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 0,
    "explanation": "Contrapositive deduction: (Load > 92%) -> (Generators online). Therefore (Generators NOT online) -> (Load <= 92%), which is definitely true."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "MEDIUM",
    "statement": "Passage: Museum M waived ticket fees on the first Sunday of every month, and monthly visitor counts grew by 45% primarily on those free Sundays.\nInference: Ticket pricing had previously deterred some prospective visitors from attending Museum M.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 1,
    "explanation": "A concentrated 45% attendance surge specifically on fee-waiver days strongly suggests admission cost was a barrier for many visitors (probably true)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "HARD",
    "statement": "Passage: Every cache entry in Gateway G carries a 5-minute TTL. During a flash sale, product stock changed every 10 seconds, yet users saw stale stock counts for up to 5 minutes.\nInference: Serving uninvalidated cached responses within the 5-minute TTL window exposed users to stale inventory data.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 0,
    "explanation": "Stock mutated every 10 seconds while cache entries lived up to 5 minutes without invalidation, directly causing stale reads up to 5 minutes (definitely true)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "HARD",
    "statement": "Passage: A study across 40 coding bootcamps found that graduates who completed pair-programming projects landed first jobs 3 weeks faster than solo-project peers, even when controlling for prior GPA.\nInferences:\nI. Collaborative coding practice correlates with faster job placement independent of prior GPA.\nII. Pair programming guarantees a 100% job placement rate for all participants.",
    "options": [
      "Only inference I follows",
      "Only inference II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "Controlling for GPA shows an independent positive association with placement speed (I follows). Nothing supports a 100% job guarantee (II fails)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "HARD",
    "statement": "Passage: Airline A reported zero fatal accidents in 2025, while Airline B operated five times as many flights and experienced one minor runway excursion with zero injuries.\nInference: Airline A has vastly superior pilot training standards compared to Airline B.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 2,
    "explanation": "Comparing a single minor zero-injury incident across vastly different flight volumes gives no direct evidence about pilot training standards (data inadequate)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "HARD",
    "statement": "Passage: Database cluster D routes all write queries to a single primary node and spreads read queries across three read replicas with asynchronous replication lag averaging 400 ms.\nInference: A user who updates their profile picture and immediately reloads the page 50 ms later via a read replica will immediately see the new picture.",
    "options": [
      "Definitely true",
      "Probably true",
      "Probably false",
      "Definitely false"
    ],
    "correctIndex": 2,
    "explanation": "At 50 ms after the write, an asynchronous replica averaging 400 ms replication lag has likely not received the update yet, so seeing the new picture immediately is probably false."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "HARD",
    "statement": "Passage: Unless an applicant holds both an active cloud certification and at least two years of Kubernetes production experience, the DevOps panel rejects the resume at screening.\nInference: Kunal's resume was rejected at DevOps screening, so Kunal lacks an active cloud certification.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 2,
    "explanation": "Rejection occurs if an applicant lacks EITHER the certification OR the two years of Kubernetes experience (or both). Kunal could hold an active cloud certification and still be rejected for having under two years of Kubernetes experience (data inadequate)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "HARD",
    "statement": "Passage: City T replaced 12% of its diesel buses with electric buses in Q1, and ambient fine-particulate pollution near central bus depots fell by 9%, even though private car traffic rose 4%.\nInferences:\nI. Private cars produce zero particulate pollution.\nII. Lower diesel bus exhaust at busy bus depots contributed to cleaner air around those depots.",
    "options": [
      "Only inference I follows",
      "Only inference II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 1,
    "explanation": "Claiming private cars emit zero particulates is unsupported and factually wrong (I fails). Pollution near depots fell despite a 4% rise in car traffic, pointing to lower diesel bus emissions at depots (II follows)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "HARD",
    "statement": "Passage: In an e-commerce A/B test, Variant B raised checkout conversion from 3.0% to 3.6%, yet 30-day net revenue per visitor dropped because Variant B heavily promoted low-margin clearance bundles.\nInference: Optimizing solely for checkout conversion rate can reduce overall business profitability if product mix shifts toward low-margin items.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 0,
    "explanation": "The experiment directly demonstrates higher conversion paired with lower net revenue per visitor driven by low-margin bundles (definitely true)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "HARD",
    "statement": "Passage: Every packet sent over Protocol P contains a 32-bit CRC checksum, and receivers discard any packet whose computed checksum mismatches the header value.\nInferences:\nI. A packet modified by random single-bit line noise will be detected and discarded if its CRC mismatches.\nII. Protocol P encrypts packet payloads against eavesdropping.",
    "options": [
      "Only inference I follows",
      "Only inference II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "CRC mismatch triggers packet discard, catching line-noise corruption (I follows). A checksum verifies integrity, not confidentiality/encryption (II fails)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "HARD",
    "statement": "Passage: Survey data showed that 85% of remote engineers at Firm E reported higher daily focus, while 62% of junior hires under 1 year of tenure reported slower ramp-up without in-person desk mentoring.\nInference: A blanket one-size-fits-all remote mandate could trade off senior focus gains against slower onboarding for junior engineers.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 1,
    "explanation": "The split survey outcomes (high focus overall vs. 62% junior ramp-up friction) make this organizational trade-off strongly plausible (probably true)."
  },
  {
    "topic_id": "statement-and-inferences",
    "difficulty": "HARD",
    "statement": "Passage: No node in an immutable Merkle tree can have its stored data altered without changing its cryptographic hash and every ancestor hash up to the root.\nInference: Two Merkle trees with identical root hashes (assuming collision-resistant hashing) have identical underlying data blocks.",
    "options": [
      "Definitely true",
      "Probably true",
      "Data inadequate",
      "Definitely false"
    ],
    "correctIndex": 0,
    "explanation": "Because any data alteration propagates hash changes up to the root, under collision-resistant hashing identical root hashes imply identical underlying data (definitely true)."
  }
];
