export const QUESTIONS = [
  {
    "topic_id": "syllogisms",
    "difficulty": "EASY",
    "statement": "**Statements:**\n• All laptops are computers.\n• Some computers are tablets.\n\n**Conclusions:**\nI. Some laptops are tablets.\nII. Some computers are laptops.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 1,
    "explanation": "All laptops are inside computers, so \"Some computers are laptops\" (II) definitely follows by conversion. There is no definite overlap between laptops and tablets, so I does not follow."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "EASY",
    "statement": "**Statements:**\n• All engineers are analysts.\n• All analysts are problem-solvers.\n\n**Conclusions:**\nI. All engineers are problem-solvers.\nII. Some problem-solvers are engineers.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Both I and II follow"
    ],
    "correctIndex": 3,
    "explanation": "Engineers ⊆ Analysts ⊆ Problem-solvers. Therefore all engineers are problem-solvers (I), and converting \"All engineers are problem-solvers\" gives \"Some problem-solvers are engineers\" (II)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "EASY",
    "statement": "**Statements:**\n• No bug is a feature.\n• All patches are bugs.\n\n**Conclusions:**\nI. No patch is a feature.\nII. Some bugs are patches.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "Since patches lie completely inside bugs and bugs have zero overlap with features, no patch can be a feature (I). From \"All patches are bugs\", \"Some bugs are patches\" (II) also follows."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "EASY",
    "statement": "**Statements:**\n• Some servers are routers.\n• Some routers are switches.\n\n**Conclusions:**\nI. Some servers are switches.\nII. No server is a switch.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Either I or II follows",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "Between \"servers\" and \"switches\", no direct relation is fixed. Conclusion I (\"Some\") and II (\"No\") form a complementary I-E either/or pair with the same subject and predicate."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "EASY",
    "statement": "**Statements:**\n• All databases are structured.\n• No structured item is corrupted.\n\n**Conclusions:**\nI. No database is corrupted.\nII. Some corrupted items are databases.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "Databases lie completely inside structured items, which are disjoint from corrupted items. Thus No database is corrupted (I) definitely follows, and II is false."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• Some compilers are interpreters.\n• No interpreter is slow.\n\n**Conclusions:**\nI. Some compilers are not slow.\nII. All slow things are compilers.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "The portion of compilers that are interpreters cannot be slow (since no interpreter is slow), so \"Some compilers are not slow\" (I) definitely follows. II is unwarranted."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• Only a few APIs are RESTful.\n• All RESTful services are stateless.\n\n**Conclusions:**\nI. Some APIs are stateless.\nII. All APIs can be stateless.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "\"Only a few APIs are RESTful\" implies Some APIs are RESTful and Some APIs are not RESTful. Since all RESTful are stateless, Some APIs are stateless (I). The non-RESTful APIs may still be stateless, so All APIs being stateless is a valid possibility (II)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• Only a few caches are Redis.\n• No Redis is slow.\n\n**Conclusions:**\nI. All caches being Redis is a possibility.\nII. Some caches are not slow.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 1,
    "explanation": "\"Only a few caches are Redis\" guarantees some caches are NOT Redis, so \"All caches being Redis\" is impossible (I fails). The caches that ARE Redis cannot be slow, so Some caches are not slow (II) definitely follows."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• All arrays are linear.\n• Some linear structures are dynamic.\n• All dynamic items are flexible.\n\n**Conclusions:**\nI. Some flexible items are linear.\nII. Some arrays are flexible.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "Since some linear structures are dynamic and all dynamic items are flexible, there is a guaranteed overlap between linear and flexible items (I follows). Arrays need not overlap dynamic/flexible items (II fails)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• Some candidates are shortlisted.\n• All shortlisted people take interviews.\n• No interview is unfair.\n\n**Conclusions:**\nI. Some candidates take interviews.\nII. No shortlisted person is unfair.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "Some candidates ⊆ shortlisted ⊆ interview-takers, so Some candidates take interviews (I). Shortlisted ⊆ interview and interview is disjoint from unfair, so No shortlisted person is unfair (II)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• No triangle is a circle.\n• Some circles are squares.\n• All squares are polygons.\n\n**Conclusions:**\nI. Some polygons are circles.\nII. Some polygons are not triangles.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "Some circles are squares and all squares are polygons → those overlapping elements are both circles and polygons (I follows). Because those elements belong to circles and no circle is a triangle, those polygons are definitely not triangles (II follows)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• All files are encrypted.\n• No encrypted item is public.\n• Some drafts are public.\n\n**Conclusions:**\nI. Some drafts are not files.\nII. No file is a draft.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "Public and encrypted (hence files) are disjoint. The drafts that are public cannot be files, so \"Some drafts are not files\" (I) follows. Other non-public drafts could still be files, so II does not definitely follow."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• Some tokens are JWTs.\n• Some JWTs are expired.\n• No expired token is valid.\n\n**Conclusions:**\nI. Some JWTs are not valid.\nII. All valid tokens being JWTs is a possibility.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "The JWTs that are expired cannot be valid, giving I. Meanwhile, valid items face no restriction against sitting inside the non-expired portion of JWTs, so II is a valid possibility."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "MEDIUM",
    "statement": "**Statements:**\n• Only scripts are automated.\n• Some scripts are Python.\n\n**Conclusions:**\nI. All automated things are scripts.\nII. Some automated things being Python is a possibility.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "\"Only A are B\" means \"All B are A, and B cannot belong to anything outside A\". Thus All automated things are scripts (I follows). Because automated cannot overlap anything other than scripts, \"Some automated are Python\" is blocked (II fails)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "HARD",
    "statement": "**Statements:**\n• Every node is an edge.\n• Only a few edges are weighted.\n• No weighted thing is unweighted.\n\n**Conclusions:**\nI. At least some edges are not unweighted.\nII. All weighted things being nodes is a possibility.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "Some edges are weighted and no weighted thing is unweighted, so those weighted edges are not unweighted (I follows). Every node is an edge, and no restriction forbids weighted edges from lying inside the node subset (II is possible)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "HARD",
    "statement": "**Statements:**\n• No stack is a queue.\n• All queues are lists.\n• Some lists are trees.\n\n**Conclusions:**\nI. All trees being stacks is a possibility.\nII. Some lists are not stacks.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "All queues are lists and no stack is a queue, so the queue elements inside lists can never be stacks (II follows). Meanwhile, lists overlapping trees and stacks can place all trees inside the non-queue portion of stacks without violating any statement (I is a valid possibility). Both I and II follow."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "HARD",
    "statement": "**Statements:**\n• All commits are tracked.\n• Some tracked items are staged.\n• No staged item is discarded.\n\n**Conclusions:**\nI. Some tracked items are not discarded.\nII. All commits being discarded is a possibility.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "Tracked items overlapping staged cannot be discarded (I follows). Commits lie inside tracked items, and need not overlap staged items at all, so all commits could lie inside the non-staged region that overlaps discarded (II is possible)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "HARD",
    "statement": "**Statements:**\n• Only a few routes are protected.\n• All protected routes require auth.\n• No auth requires cookies.\n\n**Conclusions:**\nI. No protected route requires cookies.\nII. Some routes do not require auth.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 0,
    "explanation": "Protected routes ⊆ require auth, which is disjoint from requiring cookies, so No protected route requires cookies (I follows). Even though some routes are NOT protected, those unprotected routes might still require auth in some scenario, so II is not definite."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "HARD",
    "statement": "**Statements:**\n• Some bugs are critical.\n• All critical issues are blockers.\n• Only a few blockers are resolved.\n\n**Conclusions:**\nI. Some blockers are critical.\nII. All critical issues being resolved is a possibility.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "From \"All critical issues are blockers\", \"Some blockers are critical\" (I) definitely follows. \"Only a few blockers are resolved\" guarantees some blockers stay unresolved, but those unresolved ones can be non-critical blockers, allowing all critical issues to be resolved (II is possible)."
  },
  {
    "topic_id": "syllogisms",
    "difficulty": "HARD",
    "statement": "**Statements:**\n• No pod is a node.\n• Some clusters are pods.\n• All networks are nodes.\n\n**Conclusions:**\nI. Some clusters are not networks.\nII. No network is a pod.",
    "options": [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    "correctIndex": 2,
    "explanation": "All networks lie inside nodes, and no pod is a node, so No network is a pod (II follows). The clusters that are pods cannot be nodes and hence cannot be networks, so Some clusters are not networks (I follows)."
  }
];
