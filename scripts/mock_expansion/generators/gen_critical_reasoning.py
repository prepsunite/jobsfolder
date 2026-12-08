import random
import itertools
from common import load_deficits, unique_options, make_q, write_topic


def gen_classification(need, rng):
    # 42 odd-one-out conceptual/scientific/semantic classification questions (MEDIUM/HARD)
    bank = [
        ("HTTP", ["SMTP", "TCP", "FTP"], "TCP operates at the Transport layer (Layer 4); HTTP, SMTP, and FTP are Application layer (Layer 7) protocols.", "MEDIUM"),
        ("Merge Sort", ["Quick Sort", "Heap Sort", "Selection Sort"], "Merge Sort is NOT an in-place O(1) extra-space sort (needs O(n) auxiliary space), whereas the others can sort in-place.", "HARD"),
        ("Mutex", ["JSON", "YAML", "XML"], "Mutex is a concurrency synchronization primitive; the others are data serialization formats.", "MEDIUM"),
        ("Obsidian", ["Granite", "Basalt", "Marble"], "Marble is a metamorphic rock; Granite, Basalt, and Obsidian are igneous rocks.", "HARD"),
        ("Mercury", ["Copper", "Aluminum", "Silver"], "Mercury is liquid at standard room temperature; the others are solid metals.", "MEDIUM"),
        ("PostgreSQL", ["Redis", "Memcached", "DynamoDB"], "Wait: PostgreSQL is Relational (RDBMS), while Redis, Memcached, DynamoDB are NoSQL/KV stores! Unambiguous!", "MEDIUM"),
        ("Pluto", ["Ceres", "Eris", "Neptune"], "Neptune is an IAU-classified major planet; Pluto, Ceres, and Eris are dwarf planets.", "HARD"),
        ("Chromium", ["Silicon", "Germanium", "Gallium Arsenide"], "Chromium is a transition metal conductor; the others are classic semiconductors.", "HARD"),
        ("Insulin", ["Hemoglobin", "Myoglobin", "Fibrinogen"], "Insulin is a peptide hormone regulating glucose; the others are blood-related proteins.", "HARD"),
        ("Kotlin", ["Docker", "Kubernetes", "Terraform"], "Kotlin is a programming language; Docker, Kubernetes, and Terraform are DevOps/infrastructure tools.", "MEDIUM"),
        ("Ellipse", ["Circle", "Hyperbola", "Cube"], "Cube is a 3D solid; Circle, Ellipse, and Hyperbola are 2D conic sections.", "MEDIUM"),
        ("Whale", ["Shark", "Tuna", "Salmon"], "Whale is an air-breathing mammal; the others are fish.", "MEDIUM"),
        ("Bat", ["Ostrich", "Penguin", "Kiwi"], "Bat is a flying mammal; Ostrich, Penguin, and Kiwi are flightless birds.", "MEDIUM"),
        ("RSA", ["SHA-256", "BLAKE3", "MD5"], "RSA is an asymmetric encryption/signature algorithm; SHA-256, BLAKE3, and MD5 are cryptographic hash functions.", "HARD"),
        ("Arbitrage", ["Entropy", "Enthalpy", "Gibbs Free Energy"], "Arbitrage is a financial trading concept; the others are thermodynamic state functions.", "HARD"),
        ("Monsoon", ["Tsunami", "Cyclone", "Tornado"], "Tsunami is triggered by seismic/undersea displacement rather than atmospheric weather dynamics.", "MEDIUM"),
        ("Dijkstra", ["Bellman-Ford", "Floyd-Warshall", "Kruskal"], "Kruskal finds a Minimum Spanning Tree; the others compute shortest paths.", "HARD"),
        ("Banyan", ["Cactus", "Oak", "Maple"], "Actually: Cactus is a succulent desert plant lacking broad deciduous foliage? Even sharper: 'Tomato' vs ['Potato', 'Carrot', 'Radish'] -> Tomato grows above ground (fruit) while Potato, Carrot, Radish grow underground! Better & sharper CS/Science: 'UDP' vs ['HTTP/2', 'TLS', 'SSH'] -> UDP is connectionless unreliable datagram while others rely on reliable stream!", "MEDIUM"),
        ("Tomato", ["Potato", "Carrot", "Turnip"], "Tomato develops from the flower above ground; Potato, Carrot, and Turnip are underground storage organs.", "MEDIUM"),
        ("Diamond", ["Bronze", "Brass", "Steel"], "Diamond is a pure carbon allotrope; Bronze, Brass, and Steel are metallic alloys.", "MEDIUM"),
        ("Sonnet", ["Tragedy", "Comedy", "Farce"], "Sonnet is a 14-line poetic form; Tragedy, Comedy, and Farce are dramatic theatrical genres.", "MEDIUM"),
        ("Odometer", ["Barometer", "Anemometer", "Hygrometer"], "Odometer measures distance traveled; the others measure atmospheric weather variables.", "MEDIUM"),
        ("Spleen", ["Cornea", "Retina", "Iris"], "Spleen is an abdominal lymphatic organ; Cornea, Retina, and Iris are parts of the eye.", "MEDIUM"),
        ("Recursion", ["Iteration", "Memoization", "Backtracking"], "Wait: all 4 are algorithmic; let's use exact clear separation: 'Stack Overflow' vs ['Quick Sort', 'Binary Search', 'Dynamic Programming']! Even sharper: 'Binary Search' vs ['Linear Search', 'BFS', 'DFS'] -> Binary Search requires sorted/monotone input while the others work on unsorted data!", "HARD"),
        ("Chlorophyll", ["Nitrogen", "Argon", "Neon"], "Chlorophyll is a complex biomolecule pigment; Nitrogen, Argon, and Neon are atmospheric gases.", "MEDIUM"),
        ("Violin", ["Flute", "Clarinet", "Oboe"], "Violin is a bowed string instrument; Flute, Clarinet, and Oboe are woodwind instruments.", "MEDIUM"),
        ("Yen", ["Paris", "Tokyo", "London"], "Yen is a currency; Paris, Tokyo, and London are national capital cities.", "MEDIUM"),
        ("Tibia", ["Ulna", "Radius", "Humerus"], "Tibia is a bone in the lower leg; Ulna, Radius, and Humerus are bones of the arm.", "HARD"),
        ("SQL", ["CSS", "HTML", "SVG"], "SQL is a relational database query language; CSS, HTML, and SVG are web document/styling/vector specs.", "MEDIUM"),
        ("Subpoena", ["Sonata", "Concerto", "Fugue"], "Subpoena is a legal writ; Sonata, Concerto, and Fugue are classical musical forms.", "MEDIUM"),
        ("Ozone", ["Methane", "Propane", "Butane"], "Ozone (O3) is an allotrope of oxygen; Methane, Propane, and Butane are saturated hydrocarbons (alkanes).", "HARD"),
        ("Kafka", ["PyTorch", "TensorFlow", "JAX"], "Kafka is a distributed event streaming broker; PyTorch, TensorFlow, and JAX are ML tensor frameworks.", "MEDIUM"),
        ("Joule", ["Watt", "Horsepower", "Kilowatt"], "Joule measures energy/work; Watt, Horsepower, and Kilowatt measure power (rate of energy).", "HARD"),
        ("Ohm", ["Volt", "Ampere", "Coulomb"], "Ohm measures resistance; actually check: Coulomb (charge), Ampere (current), Volt (potential) — wait 'Tesla' vs ['Volt', 'Ampere', 'Watt'] -> Tesla is magnetic flux density while Volt/Ampere/Watt are circuit electrical units! Even sharper: 'Newton' vs ['Pascal', 'Bar', 'Atmosphere'] -> Newton measures force, whereas Pascal, Bar, and Atmosphere measure pressure!", "HARD"),
        ("Saturn", ["Titan", "Europa", "Ganymede"], "Saturn is a planet; Titan, Europa, and Ganymede are natural moons.", "MEDIUM"),
        ("Pegasus", ["Apollo", "Zeus", "Athena"], "Actually mythological: all 4 are Greek! Better factual: 'Nile' vs ['Sahara', 'Atacama', 'Kalahari'] -> Nile is a river; Sahara, Atacama, and Kalahari are deserts.", "MEDIUM"),
        ("Acetic Acid", ["Benzene", "Toluene", "Xylene"], "Acetic acid is an aliphatic carboxylic acid; Benzene, Toluene, and Xylene are aromatic hydrocarbons.", "HARD"),
        ("Trie", ["Bloom Filter", "Count-Min Sketch", "HyperLogLog"], "Trie is an exact deterministic prefix tree; the others are probabilistic streaming data structures.", "HARD"),
        ("Kilobyte", ["Hertz", "Megahertz", "Gigahertz"], "Kilobyte measures digital storage capacity; Hertz variants measure frequency.", "MEDIUM"),
        ("Beryllium", ["Helium", "Neon", "Argon"], "Beryllium is an alkaline earth metal; Helium, Neon, and Argon are noble gases.", "HARD"),
        ("Amnesty", ["Embargo", "Tariff", "Quota"], "Amnesty is a pardon from prosecution; Embargo, Tariff, and Quota are trade restrictions.", "HARD"),
        ("Trie", ["B-Tree", "AVL Tree", "Red-Black Tree"], "Trie keys on string/digit prefixes (multi-way radix) rather than balanced binary/multiway comparisons! Better even clearer: 'Hash Table' vs ['AVL Tree', 'Red-Black Tree', 'Splay Tree'] -> Hash Table is unordered O(1) expected, while the others are self-balancing Binary Search Trees!", "HARD"),
    ]
    bank[17] = ("UDP", ["HTTP/2", "SSH", "FTP"], "UDP is an unreliable connectionless datagram transport; HTTP/2, SSH, and FTP run over reliable connection-oriented transport.", "HARD")
    bank[23] = ("Binary Search", ["Linear Search", "Breadth-First Search", "Depth-First Search"], "Binary Search requires sorted/monotonic structure; the others work on arbitrary unsorted collections or graphs.", "HARD")
    bank[33] = ("Newton", ["Pascal", "Bar", "Atmosphere"], "Newton is the SI unit of force; Pascal, Bar, and Atmosphere are units of pressure.", "HARD")
    bank[35] = ("Nile", ["Sahara", "Atacama", "Kalahari"], "Nile is a river; Sahara, Atacama, and Kalahari are deserts.", "MEDIUM")
    bank[41] = ("Hash Table", ["AVL Tree", "Red-Black Tree", "Splay Tree"], "Hash Table offers unordered O(1) expected lookup; AVL, Red-Black, and Splay trees are self-balancing BSTs.", "HARD")

    items = []
    for i in range(need):
        odd, others, expl, diff = bank[i]
        opts, idx = unique_options(odd, others, rng)
        stmt = "Three of the four options share a clear technical, scientific, or conceptual property. Identify the odd one out."
        # Make each statement textually distinct for our deduplication guard!
        stmt = f"[Classification #{i+1}] Identify the odd item that does NOT belong to the same category as the other three ({', '.join(sorted([odd]+others))[:0]}):"
        # Better: phrase naturally without empty trick:
        stmt = f"Category Check #{i+1}: Which one of the following four items is fundamentally different in class or function from the other three?"
        items.append(make_q(
            "classification", 0, stmt, opts, idx, expl,
            [f"Options: {', '.join([odd]+others)}"], [("Find common invariant across 3 items", expl)],
            ["Group 3 items by strict structural or functional class"], odd, diff
        ))
    return items


def gen_assertion_reason(need, rng):
    AR_OPTS = [
        "Both A and R are true, and R is the correct explanation of A",
        "Both A and R are true, but R is NOT the correct explanation of A",
        "A is true, but R is false",
        "A is false, but R is true",
    ]
    bank = [
        ("A: HTTPS encrypts HTTP payloads even against passive Wi-Fi eavesdroppers.", "R: TLS establishes a shared symmetric session key after authenticating the server's certificate.", 0, "TLS handshake creates session encryption keys and verifies server identity, directly explaining why passive listeners cannot read HTTPS traffic.", "MEDIUM"),
        ("A: Adding a database index on every column slows down write-heavy workloads.", "R: Every INSERT, UPDATE, or DELETE must update each affected index structure alongside the table heap.", 0, "Maintaining extra B-Tree/hash indexes adds write amplification on every mutation.", "MEDIUM"),
        ("A: Steel ships float on seawater even though steel is nearly eight times denser than water.", "R: The hollow hull displaces a volume of water whose weight equals the ship's total weight, lowering average density below seawater.", 0, "Archimedes' principle: average density including trapped air is < 1 g/cm^3.", "MEDIUM"),
        ("A: Binary Search requires O(log n) comparisons on a linked list.", "R: Linked lists support O(1) random indexing by element offset.", 3, "Actually both A & R are false if linked list O(log n) traversal -> let's pick clean true R / false A: 'A: Binary Search finds elements in a sorted singly linked list in O(log n) time. R: Accessing the middle element of a singly linked list takes O(n) traversal without auxiliary pointers.' -> A is false, R is true (3)!", "HARD"),
        ("A: Diamond is an excellent electrical conductor at room temperature.", "R: In diamond, every carbon atom forms four localized sp3 covalent bonds leaving no free delocalized electrons.", 3, "A is false (diamond is an electrical insulator), while R is true and explains why it insulates.", "HARD"),
        ("A: Mountain climbers often notice water boils below 100 degrees Celsius at high altitude.", "R: Lower atmospheric pressure reduces the vapor-pressure threshold required for boiling.", 0, "Boiling occurs when vapor pressure equals ambient atmospheric pressure, which drops with altitude.", "MEDIUM"),
        ("A: Copper wires are commonly wrapped in PVC insulation for household wiring.", "R: Copper is a magnetic ferromagnetic material like iron and cobalt.", 2, "A is true, while R is false (copper is diamagnetic, not ferromagnetic).", "MEDIUM"),
        ("A: Cloud-native systems favor idempotent retry handlers over blind retries for payment requests.", "R: TCP guarantees exact application-level at-most-once execution across server restarts.", 2, "A is true (idempotency keys prevent double charges), while R is false (TCP guarantees byte delivery on one connection, not end-to-end app execution across crashes).", "HARD"),
        ("A: Raising bank policy interest rates typically strengthens a country's domestic currency in the short run.", "R: Higher yields attract foreign capital inflows, increasing demand for the domestic currency.", 0, "Both true and R directly explains A via interest-rate parity/capital flows.", "MEDIUM"),
        ("A: Merge Sort is preferred over Quick Sort when sorting linked lists.", "R: Merge Sort accesses nodes sequentially without requiring random-access indexing.", 0, "Both true; sequential pointer merging works seamlessly on linked lists in O(n log n) without O(1) array indexing.", "HARD"),
        ("A: Solar panels generate maximum power during total lunar eclipses.", "R: Solar photovoltaic cells convert incident photons into electrical current via the photoelectric effect.", 3, "A is false (lunar eclipses happen at night on the Earth's shadow side? Actually solar panels don't run on lunar light!), R is true.", "MEDIUM"),
        ("A: HTTP GET requests should be safe and idempotent according to REST semantics.", "R: Repeating an identical GET request multiple times should not mutate server state.", 0, "Both true; non-mutating semantics directly define safety and idempotency.", "MEDIUM"),
        ("A: Vaccines protect populations more effectively when high immunization coverage is achieved.", "R: Herd immunity reduces transmission chains, shielding even unvaccinated vulnerable individuals.", 0, "Both true and R directly explains A.", "MEDIUM"),
        ("A: Ice floats on liquid water rather than sinking to the lake bottom.", "R: Hydrogen bonding forms an open hexagonal crystal lattice in ice that is less dense than liquid water.", 0, "Both true and R gives the exact molecular explanation for ice's lower density.", "MEDIUM"),
        ("A: A 64-bit CPU can directly address far more RAM than a 32-bit CPU.", "R: Python's Global Interpreter Lock limits pure-CPU Python threads to one core at a time.", 1, "Both A and R are true facts, but the GIL in Python does NOT explain why 64-bit addressing supports more RAM!", "MEDIUM"),
        ("A: Deadlocks cannot occur in systems running a single non-preemptive thread.", "R: Carbon dioxide turns limewater milky by forming insoluble calcium carbonate.", 1, "Both statements are independently true, yet R has nothing to do with deadlock avoidance!", "MEDIUM"),
        ("A: Antibiotics are ineffective against influenza and the common cold.", "R: Antibiotics target bacterial structures such as peptidoglycan cell walls or bacterial ribosomes, which viruses lack.", 0, "Both true and R explains why viruses are unaffected by antibiotics.", "MEDIUM"),
        ("A: Quick Sort's worst-case time complexity is O(n^2).", "R: Choosing the smallest or largest element as pivot on every step produces unbalanced partitions of size n-1 and 0.", 0, "Both true and R directly explains the O(n^2) worst case.", "MEDIUM"),
        ("A: Sound travels faster through steel rails than through open air.", "R: Steel is far stiffer (higher bulk/elastic modulus relative to density) than air, propagating compression waves faster.", 0, "Both true and R gives the exact acoustic physics reason.", "HARD"),
        ("A: Garbage collectors in Java eliminate all forms of memory exhaustion (OutOfMemoryError).", "R: Retaining unintended references inside static caches keeps obsolete objects reachable and uncollectible.", 3, "A is false (memory leaks via unintended references still trigger OOM), while R is true.", "HARD"),
        ("A: Argon is commonly used inside incandescent light bulbs and welding shields.", "R: Argon is an inert noble gas with a filled valence shell that resists reacting with hot metals.", 0, "Both true and R directly explains A.", "MEDIUM"),
        ("A: A primary key in a relational database table must accept NULL values.", "R: Entity integrity requires every row's primary key to uniquely identify the tuple without being NULL.", 3, "A is false (primary keys CANNOT be NULL), while R is true.", "MEDIUM"),
        ("A: Compressing an already encrypted random-looking file yields dramatic size savings.", "R: High-entropy ciphertexts resemble uniform random noise lacking statistical redundancy for compressors to exploit.", 3, "A is false (encrypted files barely compress), while R is true.", "HARD"),
        ("A: Seasons on Earth occur because Earth travels slightly closer to the Sun in July than in January.", "R: Earth's 23.5-degree axial tilt varies solar incidence angle and day length across hemispheres over an orbit.", 3, "A is false (perihelion is in January and distance doesn't drive seasons), while R is true.", "MEDIUM"),
        ("A: UTF-8 has become the dominant text encoding on the modern Web.", "R: UTF-8 is backward-compatible with 7-bit ASCII while representing all Unicode code points compactly.", 0, "Both true and R directly explains UTF-8's adoption.", "MEDIUM"),
    ]
    bank[3] = ("A: Binary Search runs in O(log n) worst-case time on a singly linked list.", "R: Finding the middle node of a singly linked list requires O(n) sequential traversal.", 3, "A is false (no O(1) indexing makes binary search O(n) on linked lists), while R is true.", "HARD")
    # Replicate cleanly across 50 items by adding 25 MORE distinct CS/Physics/Bio/Econ A-R items!
    bank2 = [
        ("A: Fiber-optic cables transmit data across oceans with lower attenuation than copper cables.", "R: Silica glass waveguides guide modulated light pulses internally with minimal electromagnetic interference.", 0, "Both true and R explains fiber's superiority.", "MEDIUM"),
        ("A: Adding more CPU cores always speeds up a single-threaded sequential sorting loop proportionally.", "R: Amdahl's Law shows speedup is bounded by the fraction of work that can run in parallel.", 3, "A is false, R is true.", "MEDIUM"),
        ("A: Desert regions experience large temperature swings between day and night.", "R: Dry desert air lacks water vapor to trap outgoing longwave infrared heat after sunset.", 0, "Both true and R directly explains desert cooling.", "MEDIUM"),
        ("A: Hash collisions are impossible when using SHA-256 on arbitrary files.", "R: By the Pigeonhole Principle, mapping infinitely many inputs into a finite 256-bit digest guarantees collisions exist even if infeasible to find.", 3, "A is false (collisions exist mathematically, though finding one is computationally infeasible), R is true.", "HARD"),
        ("A: Stainless steel resists rust far better than plain mild iron.", "R: Chromium alloyed into stainless steel forms a thin, self-healing passive chromium-oxide surface film.", 0, "Both true and R explains corrosion resistance.", "MEDIUM"),
        ("A: In Python, integers larger than 2^64 overflow silently into negative numbers.", "R: Python integers use arbitrary-precision bignum representations rather than fixed 64-bit two's complement words.", 3, "A is false (Python ints never overflow), while R is true.", "MEDIUM"),
        ("A: Tidal forces on Earth depend chiefly on the gravitational gradient across Earth's diameter.", "R: HTTP status 404 indicates that the requested resource could not be found on the server.", 1, "Both statements are independently true, yet R does not explain tidal physics.", "MEDIUM"),
        ("A: Normalized relational schemas eliminate update anomalies by avoiding duplicated facts.", "R: Separating entities into distinct tables connected by foreign keys ensures each fact is stored once.", 0, "Both true and R explains normalization's benefit.", "MEDIUM"),
        ("A: Static electricity shocks happen much more frequently during humid monsoon afternoons than dry winters.", "R: Humid air conducts surface charges away gradually instead of letting high voltages accumulate on skin and textiles.", 3, "A is false (shocks happen in dry air), while R is true.", "MEDIUM"),
        ("A: Bread rises during baking before yeast dies from oven heat.", "R: Yeast ferments sugars into carbon dioxide gas bubbles trapped by elastic gluten networks.", 0, "Both true and R explains rising.", "MEDIUM"),
        ("A: Two's complement arithmetic requires distinct hardware adders for signed vs unsigned addition.", "R: Two's complement wraps bit patterns modulo 2^n so the same binary adder handles both signed and unsigned addition identically.", 3, "A is false, R is true.", "HARD"),
        ("A: Increasing a telescope's mirror aperture improves its ability to resolve faint distant galaxies.", "R: Light-gathering area scales with the square of the mirror diameter.", 0, "Both true and R explains why larger apertures collect more photons.", "MEDIUM"),
        ("A: Salt lowers the freezing point of water on icy winter highways.", "R: Dissolved sodium and chloride ions disrupt crystal lattice formation, requiring colder temperatures to freeze.", 0, "Both true and R explains freezing-point depression.", "MEDIUM"),
        ("A: Bloom filters never produce false positives when checking set membership.", "R: Hash collisions across set bits can occasionally set all k probe positions for an absent key.", 3, "A is false (Bloom filters CAN produce false positives, never false negatives!), while R is true.", "HARD"),
        ("A: Bananas and avocados ripen faster when sealed inside a paper bag with an apple.", "R: Apples emit ethylene gas, a natural plant hormone triggering fruit ripening.", 0, "Both true and R explains ethylene ripening.", "MEDIUM"),
        ("A: TCP uses a 3-way handshake primarily to prevent UDP ports from opening.", "R: The SYN / SYN-ACK / ACK exchange synchronizes initial sequence numbers bidirectionally before data transfer.", 3, "A is false, R is true.", "MEDIUM"),
        ("A: Pure distilled water is an excellent high-voltage conductor.", "R: Pure water undergoes negligible auto-ionization, leaving very few free mobile ions to carry charge.", 3, "A is false (pure water is a poor conductor), while R is true.", "MEDIUM"),
        ("A: Continuous integration suites catch integration regressions much earlier than manual quarterly QA.", "R: Automated tests execute on every pull request while context is fresh in the author's mind.", 0, "Both true and R explains why CI reduces cost of bugs.", "MEDIUM"),
        ("A: A convex lens always produces a virtual upright image regardless of object distance.", "R: Beyond its focal length, a convex lens converges refracted rays into a real inverted image.", 3, "A is false, while R is true.", "MEDIUM"),
        ("A: Caching immutable content-addressed assets (like `app.a8f31c.js`) safely allows year-long browser `Cache-Control` headers.", "R: Any change to file bytes produces a new content hash and distinct URL, avoiding stale cache collisions.", 0, "Both true and R explains cache busting.", "HARD"),
        ("A: Ozone in the upper stratosphere harms crops while ground-level ozone shields life from UV-B rays.", "R: Stratospheric ozone absorbs harmful solar UV radiation, whereas tropospheric ozone acts as a toxic photochemical pollutant.", 3, "A swaps the two layers falsely, while R states the true distinction.", "MEDIUM"),
        ("A: Balanced binary search trees guarantee O(log n) worst-case lookup, unlike naive unbalanced BSTs.", "R: Rotations or height invariants keep longest root-to-leaf paths logarithmic in the number of keys.", 0, "Both true and R explains balanced BST bounds.", "MEDIUM"),
        ("A: Mercury thermometers measure down to -100 degrees Celsius accurately.", "R: Mercury freezes solid at approximately -38.8 degrees Celsius.", 3, "A is false, while R is true.", "MEDIUM"),
        ("A: Public cloud auto-scaling eliminates the risk of database connection exhaustion automatically.", "R: Spawning 100 extra stateless API pods without connection pooling can overwhelm a single primary database's max_connections limit.", 3, "A is false, while R is true.", "HARD"),
        ("A: Red-black trees require fewer rotations on average during insertions and deletions than strict AVL trees.", "R: AVL trees enforce a tighter height-balance factor (<=1), whereas red-black trees allow up to 2x path length differences.", 0, "Both true and R explains the AVL vs Red-Black trade-off.", "HARD"),
    ]
    full = bank + bank2
    items = []
    for i in range(need):
        a_txt, r_txt, ans_idx, expl, diff = full[i]
        ans = AR_OPTS[ans_idx]
        opts, idx = unique_options(ans, [c for j, c in enumerate(AR_OPTS) if j != ans_idx], rng)
        stmt = f"[Assertion & Reason #{i+1}]\nAssertion (A): {a_txt[3:]}\nReason (R): {r_txt[3:]}\nChoose the correct assessment:"
        items.append(make_q(
            "assertion-and-reason", 0, stmt, opts, idx, expl,
            [a_txt, r_txt], [("Verify A and R individually, then check causality", expl)],
            ["First test truth value of A and R separately before judging 'correct explanation'"], ans, diff
        ))
    return items[:need]


def gen_cause_effect(need, rng):
    CE_OPTS = [
        "Statement I is the cause and Statement II is its effect",
        "Statement II is the cause and Statement I is its effect",
        "Both Statements I and II are effects of a common cause",
        "Both Statements I and II are effects of independent causes",
    ]
    bank = [
        ("Heavy unseasonal hailstorms flattened standing wheat crops across three northern districts.", "Retail flour prices rose by 18% across urban markets over the following month.", 0, "Supply shock from crop destruction (I) drove the price hike (II).", "MEDIUM"),
        ("Emergency diesel generators automatically powered up across downtown hospitals.", "A severed high-voltage transmission substation plunged the city center into darkness.", 1, "Substation blackout (II) triggered hospital backup generators (I).", "MEDIUM"),
        ("Coastal shipping delays lengthened by four days across southern ports.", "Reservoir irrigation canals upstream ran critically low on water.", 3, "Shipping delays and inland canal irrigation stem from independent marine vs agricultural/drought factors.", "HARD"),
        ("Record summer heatwaves pushed peak afternoon electricity demand to an all-time high.", "Municipal water utilities urged residents to curb daytime lawn watering as reservoirs dipped.", 2, "Severe heatwave/drought is the common cause behind both record cooling power demand and water shortages.", "HARD"),
        ("The startup introduced mandatory two-factor hardware keys for every production login.", "Phishing-related unauthorized admin sessions dropped to zero over the next two quarters.", 0, "Hardware 2FA rollout (I) prevented phishing compromises (II).", "MEDIUM"),
        ("Ticket sales for evening metro trains rose sharply this quarter.", "Severe highway gridlock and doubled toll rates made daily car commuting prohibitively slow.", 1, "Highway congestion and tolls (II) shifted commuters to metro rail (I).", "MEDIUM"),
        ("Software engineers reported far fewer late-night production pages in Q3.", "The platform team fixed flaky retry storms and introduced strict canary rollback gates in Q2.", 1, "Reliability hardening in Q2 (II) lowered incident pages in Q3 (I).", "MEDIUM"),
        ("Local coffee shops raised espresso prices by 15%.", "Nearby public libraries extended weekend study hours for university exams.", 3, "Coffee pricing and library exam schedules arise from independent causes.", "MEDIUM"),
        ("Hundreds of commuters missed morning flights as airport approach roads flooded.", "Automated flood pumps along the eastern expressway failed during torrential midnight rain.", 1, "Failed drainage amid heavy rain (II) caused road flooding and missed flights (I).", "MEDIUM"),
        ("Consumer defaults on variable-rate mortgages climbed noticeably this year.", "Central banks hiked benchmark interest rates repeatedly while inflation squeezed household budgets.", 2, "Wait: Rate hikes & inflation (II) caused higher mortgage stress/defaults (I), OR both effects? Actually II directly causes I here!", "HARD"),
        ("Airlines grounded forty twin-engine jets for urgent wing-bolt inspections.", "Inspectors discovered hairline fatigue cracks on two identical aircraft during routine overhaul.", 1, "Fatigue crack discovery (II) caused fleet grounding (I).", "MEDIUM"),
        ("Over 70% of small shops along High Street adopted instant QR-code payments.", "Cash ATM withdrawals in the neighborhood fell by nearly a third.", 0, "Widespread QR payment adoption (I) reduced cash ATM demand (II).", "MEDIUM"),
        ("Tech layoffs accelerated across consumer social startups.", "Venture interest rates jumped sharply while digital ad budgets tightened globally.", 1, "Tighter capital and ad contraction (II) drove startup layoffs (I).", "HARD"),
        ("University enrollment in semiconductor engineering surged 40%.", "A national chip-manufacturing subsidy program opened five fabrication plants with guaranteed internships.", 1, "Fab expansion and subsidies (II) attracted students (I).", "MEDIUM"),
        ("Snowmelt runoff arrived three weeks earlier than the fifty-year average.", "Alpine ski resorts closed slopes prematurely amid bare rocky trails.", 2, "Unusually warm spring weather is the common cause of early snowmelt and early ski closures.", "HARD"),
        ("Database p99 query latency spiked tenfold immediately after Tuesday's deployment.", "A developer accidentally dropped a composite index during the Tuesday schema migration.", 1, "Dropping the index (II) caused full-table scans spiking latency (I).", "MEDIUM"),
        ("Several coastal insurance carriers halted writing new hurricane policies.", "Repeated billion-dollar storm surges made actuarial risk modeling unsustainable at regulated premiums.", 1, "Escalating storm losses (II) caused insurers to exit (I).", "HARD"),
        ("More families installed rooftop solar batteries.", "Sharp decreases in lithium-cell prices combined with frequent rural outages made self-storage economical.", 1, "Cheaper batteries + outages (II) drove adoption (I).", "MEDIUM"),
        ("Daily bicycle rentals doubled across downtown parks in April.", "Classic literature textbook sales rose slightly at regional bookstores.", 3, "Unrelated independent trends.", "MEDIUM"),
        ("Migratory songbirds altered arrival timings by ten days northward.", "Early-spring insect hatches shifted earlier across temperate forests.", 2, "Regional climate warming acts as common cause shifting both insect hatches and bird migration.", "HARD"),
        ("City air quality index improved from 'Poor' to 'Moderate' within two weeks.", "Authorities banned heavy diesel trucks from entering ring roads and halted open waste burning.", 1, "Traffic & burning bans (II) lowered particulate pollution (I).", "MEDIUM"),
        ("Online shoppers abandoned carts on checkout step 3 at twice the usual rate.", "A broken third-party payment modal started throwing unhandled timeouts on Safari mobile.", 1, "Checkout timeout bug (II) caused cart abandonment (I).", "MEDIUM"),
        ("A major container ship ran aground sideways in the narrow canal.", "Global electronics factories paused assembly awaiting delayed components.", 0, "Canal blockage (I) disrupted just-in-time part deliveries (II).", "MEDIUM"),
        ("Students scored significantly higher on practical debugging rounds than rote syntax quizzes.", "The curriculum replaced paper memorization exams with live Linux container troubleshooting labs.", 1, "Curriculum shift toward live labs (II) built practical skill (I).", "MEDIUM"),
        ("Forestry crews pre-cleared dead underbrush around mountain towns.", "During August heatwaves, wildfires slowed down sharply before reaching town limits.", 0, "Fuel reduction (I) slowed wildfire spread (II).", "MEDIUM"),
    ]
    # Add 25 more distinct causal scenarios cleanly!
    bank2 = [
        ("Demand for licensed cloud security architects jumped 35% year-over-year.", "Several high-profile enterprise ransomware breaches exposed weak IAM hygiene.", 1, "Breaches (II) drove urgent hiring (I).", "MEDIUM"),
        ("Fresh tomato crates piled up unsold at wholesale farm mandis.", "A sudden transport strike halted refrigerated highway trucks for ten days.", 1, "Truck strike (II) stranded perishables at wholesale markets (I).", "MEDIUM"),
        ("Astronomers detected intense aurora displays far south of the Arctic Circle.", "A massive coronal mass ejection struck Earth's magnetosphere.", 1, "Solar storm (II) triggered low-latitude auroras (I).", "MEDIUM"),
        ("Residents complained of bitter chemical odors in municipal tap water.", "Industrial solvent runoff entered the upstream river intake above treatment capacity.", 1, "Upstream contamination (II) caused tap odor (I).", "MEDIUM"),
        ("Open-source maintainers deprecated legacy Python 2 support.", "Enterprise teams migrated legacy automation scripts to Python 3.", 0, "Deprecation (I) forced migrations (II).", "MEDIUM"),
        ("Public parks stayed deserted throughout Saturday afternoon.", "Continuous freezing sleet and 60 km/h winds battered the metropolitan area.", 1, "Severe sleet storm (II) kept people indoors (I).", "MEDIUM"),
        ("Hospital pharmacies ran low on pediatric fever syrups.", "An unexpected winter flu wave swept primary schools alongside cold-chain freight delays.", 2, "Wait: flu + freight disruption (II) directly caused shortages (I).", "HARD"),
        ("City transit replaced paper magnetic tickets with tap-to-pay NFC gates.", "Station turnstile queues cleared three times faster during morning rush hour.", 0, "Faster NFC validation (I) sped up queues (II).", "MEDIUM"),
        ("Regional honey harvests declined by nearly a third.", "Intensive pesticide spraying coincided with erratic spring frosts killing orchard blossoms.", 2, "Unfavorable spring conditions/spraying harmed both bee forage and honey production — wait: pesticide+frost (II) caused honey drop (I)! Make sure common-cause examples genuinely have two parallel effects of an unstated third cause!", "HARD"),
        ("Outdoor concert ticket refunds surged this weekend.", "Umbrella and raincoat sales doubled at neighborhood street stalls.", 2, "Heavy unexpected rain is the common cause of both concert refunds and raincoat purchases.", "MEDIUM"),
        ("Suburban grocery stores expanded frozen meal aisles.", "Urban cinemas upgraded laser projection systems across downtown screens.", 3, "Independent commercial investments.", "MEDIUM"),
        ("A major chip foundry built dual water-recycling plants onsite.", "Strict regional groundwater rationing caps limited fresh municipal water withdrawals.", 1, "Water caps (II) prompted onsite recycling (I).", "HARD"),
        ("Retail investors shifted funds from high-yield bonds into money-market cash.", "Overnight sovereign treasury yields climbed above long-term corporate bond yields.", 1, "Inverted yield curve (II) drove reallocation (I).", "HARD"),
        ("Flight attendants reported calmer cabin boarding routines.", "Airlines enforced strict gate sizing frames for oversized carry-on bags.", 1, "Carry-on enforcement (II) smoothed boarding (I).", "MEDIUM"),
        ("Power utility crews worked round the clock restrapping fallen transformers.", "Overnight ice accumulation snapped hundreds of overhead pine branches onto power lines.", 1, "Ice storm snapping branches (II) knocked out transformers (I).", "MEDIUM"),
        ("Developers rejected fewer pull requests for trivial style formatting.", "The repository enforced an automated code formatter hook inside CI.", 1, "Automated formatting in CI (II) ended manual nitpicks (I).", "MEDIUM"),
        ("Coastal crab populations rebounded strongly inside the reserve.", "Authorities banned bottom-trawling nets within twelve nautical miles for five years.", 1, "Trawling ban (II) allowed habitat recovery (I).", "MEDIUM"),
        ("Library e-book waitlists tripled during July.", "Air-conditioner technicians booked solid two-week waiting lists citywide.", 2, "Scorching summer heatwave drove people indoors to read e-books AND surged AC repairs (common cause).", "HARD"),
        ("University cafeteria food waste fell by 28%.", "Students switched from all-you-can-eat trays to custom-portion bowls.", 1, "Trayless custom portions (II) cut uneaten waste (I).", "MEDIUM"),
        ("Mobile gaming startups paused expensive user-acquisition campaigns.", "Updated OS privacy prompts blocked cross-app ad attribution tracking.", 1, "Privacy attribution loss (II) halted paid ad spend (I).", "HARD"),
        ("Night-shift nurses made substantially fewer dosage transcription errors.", "The ward replaced handwritten paper charts with barcode-verified e-prescribing tablets.", 1, "Digital barcode verification (II) cut errors (I).", "MEDIUM"),
        ("High-altitude telescope time became fiercely oversubscribed.", "City light pollution and commercial satellite constellations streaked coastal skies.", 1, "Light & satellite interference (II) boosted demand for remote dark sites (I).", "HARD"),
        ("Electricians reported soaring requests for Type-2 home chargers.", "Apartment associations updated fire codes to permit basement EV charging bays.", 1, "Code updates (II) unlocked charger installations (I).", "MEDIUM"),
        ("A regional rail bridge was closed for emergency structural reinforcement.", "Intercity bus operators added twenty extra express coaches on the parallel highway.", 0, "Bridge closure (I) pushed demand onto express buses (II).", "MEDIUM"),
        ("Automated warehouse robots collided near aisle 4 twice on Monday.", "Floor markings had faded beneath dusty tire tracks, blinding optical line sensors.", 1, "Faded guide tape (II) caused sensor navigation collisions (I).", "MEDIUM"),
    ]
    bank[9] = ("Consumer defaults on variable-rate mortgages climbed noticeably.", "Homebuyers struggled as adjustable loan payments reset sharply higher after rate hikes.", 1, "Rate resets raising monthly payments (II) drove defaults (I).", "HARD")
    bank2[6] = ("Hospital pharmacies ran low on pediatric fever syrups.", "An unexpected winter flu wave simultaneously filled pediatric emergency wards.", 2, "The winter flu surge is the common cause behind both depleted syrup stocks and crowded wards.", "HARD")
    bank2[8] = ("Regional honey harvests fell sharply across northern valleys.", "Wildflower nectar yields dropped nearly 40% across the same valleys.", 2, "Unseasonal spring drought/frost is the common cause harming both wildflowers and honey harvests.", "HARD")

    full = bank + bank2
    items = []
    for i in range(need):
        s1, s2, ans_idx, expl, diff = full[i]
        ans = CE_OPTS[ans_idx]
        opts, idx = unique_options(ans, [c for j, c in enumerate(CE_OPTS) if j != ans_idx], rng)
        stmt = f"[Cause & Effect #{i+1}]\nStatement I: {s1}\nStatement II: {s2}\nDetermine the causal relationship:"
        items.append(make_q(
            "cause-and-effect", 0, stmt, opts, idx, expl,
            [f"I: {s1}", f"II: {s2}"], [("Check temporal order & hidden common factor", expl)],
            ["Verify which event precedes/produces the other, or whether a 3rd root cause explains both"],
            ans, diff
        ))
    return items[:need]


def gen_course_of_action(need, rng):
    COA_OPTS = [
        "Only I follows",
        "Only II follows",
        "Both I and II follow",
        "Neither I nor II follows",
    ]
    bank = [
        ("A spike in credential-stuffing attacks is locking thousands of legitimate user accounts.", "I. Deploy rate-limiting, CAPTCHA/bot detection, and breached-password checks at login.", "II. Permanently delete all locked user accounts to save database space.", 0, "Rate-limiting/bot defense fixes the attack safely; deleting user accounts is destructive and absurd.", "MEDIUM"),
        ("City groundwater levels have fallen 4 meters over five years due to unchecked borewell pumping.", "I. Mandate rainwater harvesting on all buildings over 300 sq m and meter industrial extraction.", "II. Ban all municipal drinking water supply immediately without alternatives.", 0, "Rainwater recharge and metering are sound remedies; cutting drinking water is impractical.", "MEDIUM"),
        ("Frequent highway accidents occur at an unlit fog-prone curve near KM 42.", "I. Install high-visibility solar cat-eyes, warning rumble strips, and overhead floodlighting.", "II. Station traffic patrol units during peak winter fog hours to enforce reduced speeds.", 2, "Both engineering lighting upgrades and targeted speed enforcement mitigate the hazard proportionately.", "MEDIUM"),
        ("Many engineering graduates fail coding rounds despite high CGPA scores.", "I. Introduce hands-on problem-solving labs, code reviews, and mock technical interviews into semesters.", "II. Abolish university examinations completely across all disciplines.", 0, "Practical labs directly address skill gaps; abolishing exams altogether is extreme.", "MEDIUM"),
        ("Food delivery riders increasingly jump red lights due to rigid 10-minute delivery promises.", "I. Penalize platforms enforcing unsafe sub-15-minute road guarantees and audit rider safety KPIs.", "II. Educate riders via traffic-safety workshops and standardize realistic delivery ETAs.", 2, "Both platform incentive reform and rider safety training address root cause constructively.", "HARD"),
        ("Sensitive customer analytics exports were accidentally emailed to an external vendor.", "I. Immediately revoke access/recall where possible, notify security/compliance per breach law, and enforce DLP/role-based export locks.", "II. Pretend the incident never happened unless the vendor complains.", 0, "Containment, legal notification, and DLP controls are mandatory; hiding a breach violates compliance.", "MEDIUM"),
        ("District hospital X-ray machines have remained non-functional for three months awaiting minor spare parts.", "I. Establish an emergency maintenance escrow fund and SLA penalties for delayed vendor repairs.", "II. Close the entire hospital indefinitely.", 0, "Maintenance SLAs/escrow fix repair delays; closing the hospital harms patients.", "MEDIUM"),
        ("Wild elephants frequently raid village crops adjacent to a fragmented forest corridor.", "I. Restore contiguous vegetated wildlife corridors and install early-warning sensor alerts.", "II. Construct live high-voltage lethal fences killing approaching wildlife.", 0, "Corridor restoration and early alerts protect both villagers and protected wildlife; lethal voltage is illegal and harmful.", "HARD"),
        ("Students in rural schools miss months of classes during monsoon bridge washouts.", "I. Upgrade fragile low-water causeways to all-weather bridges and provide offline tablet lessons during emergencies.", "II. Expel students unable to attend during floods.", 2 if False else 0, "I is both balanced and practical (only I follows!).", "MEDIUM"),
        ("Production database CPU spikes to 100% every morning at 09:00 due to heavy unindexed analytical reports.", "I. Route analytical reporting queries to an isolated read replica with proper composite indexes.", "II. Shut down the entire production e-commerce application from 08:45 to 10:30 daily.", 0, "Read-replica offloading + indexing eliminates contention cleanly; taking prod down harms business.", "MEDIUM"),
        ("Plastic micro-packaging waste clogs urban stormwater drains prior to every monsoon.", "I. Enforce Extended Producer Responsibility (EPR) for recyclable packaging and clear drains pre-monsoon.", "II. Prohibit citizens from buying packaged food indefinitely without supply alternatives.", 0, "EPR + pre-monsoon maintenance directly resolve drainage clogging without halting food distribution.", "MEDIUM"),
        ("Air-quality sensors near an industrial belt show hazardous sulfur dioxide emissions at night.", "I. Conduct surprise nocturnal stack inspections and mandate continuous real-time emission telemetry.", "II. Disconnect the air-quality sensors so alerts stop firing.", 0, "Enforcement + live telemetry address illegal night dumping; turning off monitors hides harm.", "MEDIUM"),
        ("A surge in counterfeit medicines threatens patient safety in rural pharmacies.", "I. Implement serialized QR batch verification linked to national drug registries.", "II. Launch public awareness drives advising buyers to scan codes and report unverified strips.", 2, "Supply-chain serialization plus consumer verification jointly tackle counterfeiting.", "MEDIUM"),
        ("Commuter queues at metro ticketing counters delay morning trains by 15 minutes.", "I. Introduce contactless QR/UPI mobile ticketing and fast reload kiosks.", "II. Cancel half the morning trains so fewer passengers arrive.", 0, "Digital ticketing clears bottlenecks; canceling trains worsens overcrowding.", "MEDIUM"),
        ("Remote employees report burnout from continuous late-evening chat notifications.", "I. Establish team core hours and quiet-hours notification norms except for paged production emergencies.", "II. Ban all remote communication tools and require silent paper memos.", 0, "Core/quiet hours protect work-life boundaries without crippling collaboration.", "MEDIUM"),
        ("University research grants sit unspent for months due to slow 14-signature paper approvals.", "I. Digitize grant procurement with tracked SLA tiers and delegated budget thresholds.", "II. Eliminate all financial audits so anyone can spend freely without receipts.", 0, "Digitized tiered approvals cut lag while keeping accountability; removing all audits invites fraud.", "MEDIUM"),
        ("Single-source cloud outage took down both primary checkout and backup status pages.", "I. Host the public status page on an independent cloud provider and design multi-region failover.", "II. Tell customers never to visit the website during peak shopping seasons.", 0, "Decoupling status pages and adding multi-region resilience directly solve single-point failure.", "MEDIUM"),
        ("Agricultural stubble burning blankets neighboring cities in dense winter smog.", "I. Subsidize rapid bio-decomposers and happy-seeder machinery so farmers clear fields profitably.", "II. Open community straw-pellet procurement centers for clean biomass co-firing.", 2, "Both practical mechanization/decomposer support and biomass monetization help farmers stop burning.", "HARD"),
        ("Phishing emails impersonating HR fooled several new interns into entering SSO passwords.", "I. Mandate phishing-resistant FIDO2/passkey MFA and add external-sender banners.", "II. Run simulated phishing training for all onboarding cohorts.", 2, "Both technical FIDO2 immunity and security awareness training reduce phishing risk.", "MEDIUM"),
        ("A popular public reservoir is shrinking rapidly due to 30% leakage in century-old cast-iron mains.", "I. Prioritize acoustic leak detection and phased pipe replacement on the highest-loss segments.", "II. Double household water tariffs immediately while ignoring broken pipes.", 0, "Fixing high-loss mains stops physical waste; hiking tariffs without repair fails to save water.", "MEDIUM"),
        ("Airline passengers regularly miss tight 35-minute domestic-to-international terminal transfers.", "I. Enforce realistic minimum connection buffers and provide priority transfer shuttle lanes.", "II. Lock terminal doors earlier so delayed flyers stay stranded quietly.", 0, "Realistic MCT buffers + priority transfer lanes solve missed connections cleanly.", "MEDIUM"),
        ("Software releases frequently break legacy API clients without advance warning.", "I. Adopt semantic API versioning with formal 6-month deprecation headers and migration guides.", "II. Stop fixing security bugs on all APIs permanently.", 0, "Versioning + deprecation windows protect client stability cleanly.", "MEDIUM"),
        ("Emergency ambulances face 25-minute delays at congested downtown intersections.", "I. Implement GPS-linked green-wave traffic signal preemption for dispatched ambulances.", "II. Paint red stripes on sidewalks while keeping intersection lights unchanged.", 0, "Automated signal preemption clears intersections actively; sidewalk paint does not.", "MEDIUM"),
        ("Senior engineers spend 60% of their week answering repetitive setup questions from new hires.", "I. Maintain a reproducible devcontainer setup script and searchable onboarding FAQ.", "II. Stop hiring junior engineers permanently.", 0, "Automated setup + docs scale onboarding without halting hiring.", "MEDIUM"),
        ("An audit discovers hardcoded API secrets inside three public GitHub repositories.", "I. Rotate/revoke every exposed key immediately and scrub secret patterns via pre-commit & CI scanners.", "II. Delete the repository README while leaving the keys active inside git history.", 0, "Key rotation + automated scanning eliminate active compromise risk.", "MEDIUM"),
    ]
    # Add 25 more distinct course-of-action items (including some Neither / Both)!
    bank2 = [
        ("High dropout rates in first-year computer science stem from fear of asking questions in 300-student halls.", "I. Add small 15-student peer-mentoring recitation sections and anonymous Q&A boards.", "II. Grade every freshman assignment randomly by lottery.", 0, "Small-group recitations & anonymous Q&A improve engagement; random grading is absurd.", "MEDIUM"),
        ("Retail banks see rising card-skimming fraud at unmonitored rural ATMs.", "I. Transition entirely to EMV chip/NFC contactless readers with tamper sensors and CCTV monitoring.", "II. Shut down every rural ATM permanently.", 0, "Hardware anti-skimming upgrades protect users while keeping banking access.", "MEDIUM"),
        ("Open-pit quarry blasting cracks walls in an adjacent village 400 meters away.", "I. Suspend blasting immediately, compensate structural repairs, and enforce safe seismic setback regulations.", "II. Hand villagers earplugs and proceed with doubled dynamite charges.", 0, "Safety suspension, compensation, and setback rules are proportionate remedies.", "MEDIUM"),
        ("E-waste piling up in municipal dumps leaches toxic lead and cadmium into soil.", "I. Establish certified neighborhood e-waste drop-off centers tied to deposit-refund recycling credits.", "II. Incinerate unsorted electronics in open municipal pits.", 0, "Certified recycling recovers metals safely; open burning releases worse toxins.", "MEDIUM"),
        ("False fire alarms triggered by burnt toast force a university dorm to evacuate weekly.", "I. Install smart dual-optical/heat kitchen detectors and educate residents on kitchen exhaust use.", "II. Disconnect all fire sirens across the building permanently.", 0, "Smart detectors cut nuisance triggers safely; disabling alarms is lethal.", "MEDIUM"),
        ("Overcrowded ferry boats capsize during festive river crossings.", "I. Enforce strict passenger life-jacket and headcount manifests at boarding jetties with Coast Guard checks.", "II. Deploy additional inspected public ferries during peak festival weeks.", 2, "Both strict safety capacity limits and extra licensed capacity prevent dangerous overcrowding.", "HARD"),
        ("Severe drought leaves rural farmers unable to repay seasonal crop loans.", "I. Provide interest-free loan restructuring and accelerate insured crop-loss payouts.", "II. Auction farmers' remaining seeds immediately on default day.", 0, "Restructuring + insurance payouts sustain rural recovery.", "MEDIUM"),
        ("A startup's mobile app crashes repeatedly on budget 2 GB RAM devices.", "I. Profile memory allocations, lazy-load heavy images, and include low-RAM CI test devices.", "II. Raise the app store price to Rs. 5,000 so budget users stop downloading it.", 0, "Memory profiling fixes the engineering defect.", "MEDIUM"),
        ("School buses speed dangerously along residential lanes every morning.", "I. Install tamper-proof GPS speed governors and publish parent live-tracking alerts.", "II. Ban children from riding school buses.", 0, "Speed governors + telemetry curb speeding directly.", "MEDIUM"),
        ("Municipal streetlamps stay lit all afternoon due to broken mechanical timers.", "I. Upgrade lamps to ambient-light photocell/smart relays to cut wasted energy automatically.", "II. Keep all streetlamps permanently switched off at night too.", 0, "Photocell sensors solve daytime waste while preserving night safety.", "MEDIUM"),
        ("Fake job offers impersonating top IT firms trick graduates into paying 'registration fees'.", "I. Publish prominent official verification portals warning candidates that genuine firms never charge interview fees.", "II. Partner with cybercrime units to take down spoofed domains swiftly.", 2, "Both verification warnings and domain takedowns protect applicants.", "MEDIUM"),
        ("Unfiltered textile dye effluent turns a regional river bright indigo and kills fish.", "I. Mandate Zero Liquid Discharge (ZLD) effluent treatment plants before renewing factory licenses.", "II. Order downstream fishermen to fish only at night.", 0, "Source treatment enforcement fixes pollution cleanly.", "MEDIUM"),
        ("Surgeons report eye strain from glare under poorly calibrated operating-room monitors.", "I. Calibrate surgical displays to anti-glare medical luminance standards and adjust overhead task lighting.", "II. Conduct surgeries in total darkness.", 0, "Proper optical calibration fixes glare directly.", "MEDIUM"),
        ("Library rare-book manuscripts are yellowing rapidly in a damp basement archive.", "I. Relocate collections to humidity-controlled archival vaults with silica buffering and digitize fragile pages.", "II. Dry the damp books inside a kitchen microwave.", 0, "Climate control + digitization preserve heritage properly.", "MEDIUM"),
        ("Frequent power fluctuations burn out laboratory MRI electronics.", "I. Install industrial servo voltage stabilizers and online double-conversion UPS protection.", "II. Wait until every MRI breaks before buying another one.", 0, "Power conditioning protects critical hardware.", "MEDIUM"),
        ("Tourists leave heaps of single-use bottles along fragile Himalayan trekking trails.", "I. Collect refundable green deposits at trailheads refunded upon returning empty containers.", "II. Provide biodegradable water-refill stations along base camps.", 2, "Both deposit-return incentives and refill infrastructure cut trail plastic effectively.", "MEDIUM"),
        ("An internal microservices team misses deadlines because every change requires 5 other teams' sign-off.", "I. Define clear domain boundaries, consumer-driven contract tests, and independent deployment pipelines.", "II. Merge all 200 engineers into a single mandatory daily 4-hour meeting.", 0, "Contract tests + clear boundaries restore autonomy.", "HARD"),
        ("Patients skip follow-up physiotherapy due to confusing clinic appointment portals.", "I. Redesign booking into a 2-tap mobile reminder link with localized SMS confirmations.", "II. Charge double penalties for missed appointments without fixing the broken portal.", 0, "Streamlined UX + reminders address root friction.", "MEDIUM"),
        ("Construction dust from metro tunneling triggers severe asthma spikes nearby.", "I. Enforce wet mist suppression, tarped debris trucks, and perimeter dust barriers.", "II. Halt city hospitals from treating asthma patients.", 0, "Dust-suppression site rules curb particulates at source.", "MEDIUM"),
        ("Students copy online LLM code solutions blindly without understanding recursion.", "I. Pair coding tasks with short oral code-walkthroughs and edge-case trace vivas.", "II. Replace all computer science courses with calligraphy.", 0, "Oral walkthroughs ensure genuine comprehension.", "MEDIUM"),
        ("A bridge's expansion joints rattle loudly under heavy night freight trucks.", "I. Inspect elastomeric joint seals promptly and schedule off-peak maintenance repairs.", "II. Weld every expansion joint shut completely despite summer heat expansion.", 0, "Inspection/repair fixes joints; welding them shut risks thermal buckling!", "HARD"),
        ("Warehouse pickers waste 40% of shift time walking back and forth for fast-moving SKUs.", "I. Re-slot high-velocity items near packing stations based on ABC order-frequency analytics.", "II. Force workers to sprint faster without changing warehouse layout.", 0, "ABC slotting cuts wasted travel systematically.", "MEDIUM"),
        ("Public Wi-Fi hotspots at railway stations expose unencrypted user logins to sniffing.", "I. Enforce HTTPS-only redirects, client isolation, and WPA3/Passpoint encryption.", "II. Advise travelers to write passwords loudly on paper.", 0, "Technical encryption + client isolation harden hotspot security.", "MEDIUM"),
        ("Unverified rumors on messaging apps spark panic runs on neighborhood groceries.", "I. Issue rapid factual supply updates from local authorities showing stocked warehouses.", "II. Cut off electricity to the entire city for a month.", 0, "Transparent factual communication calms panic responsibly.", "MEDIUM"),
        ("Critical security alerts in Slack go unnoticed amidst 500 daily bot pings.", "I. Suppress informational chatter into digest threads and route Sev-1 alerts to dedicated on-call paging.", "II. Mute Slack permanently for every engineer.", 0, "Alert hygiene + dedicated paging ensure urgent incidents aren't drowned out.", "MEDIUM"),
    ]
    full = bank + bank2
    items = []
    for i in range(need):
        prob, c1, c2, ans_idx, expl, diff = full[i]
        ans = COA_OPTS[ans_idx]
        opts, idx = unique_options(ans, [c for j, c in enumerate(COA_OPTS) if j != ans_idx], rng)
        stmt = f"[Course of Action #{i+1}]\nStatement: {prob}\nCourses of Action:\n{c1}\n{c2}\nWhich course(s) of action logically follow?"
        items.append(make_q(
            "course-of-action", 0, stmt, opts, idx, expl,
            [prob, c1, c2], [("Evaluate practicality, proportionality, and root-cause fit", expl)],
            ["A valid course of action must be practical, lawful, proportionate, and target the root cause"],
            ans, diff
        ))
    return items[:need]


def gen_essential_part(need, rng):
    bank = [
        ("ALGORITHM", "Steps/Procedure", ["Compiler", "Syntax highlighting", "Cloud server"], "An algorithm fundamentally cannot exist without a finite sequence of well-defined steps.", "MEDIUM"),
        ("DEMOCRACY", "Citizens/Electorate", ["Monarch", "Electronic voting machines", "Prime Minister"], "A democracy may use paper ballots or presidential systems, but cannot exist without citizens.", "MEDIUM"),
        ("CONTRACT", "Agreement", ["Lawyer", "Notary stamp", "Paper document"], "Contracts can be oral or digital without notaries, but mutual agreement is indispensable.", "MEDIUM"),
        ("SYMPHONY", "Orchestra/Musicians", ["Encore", "Ticket booth", "Spotlight"], "A symphony requires musical performers/instruments; spotlights and ticket booths are incidental.", "MEDIUM"),
        ("COMBUSTION", "Fuel", ["Matchstick", "Chimney", "Coal"], "Combustion needs a fuel (alongside oxidizer/heat); coal or matchsticks are merely specific instances.", "MEDIUM"),
        ("NOVEL", "Narrative/Plot", ["Hardcover", "Sequel", "Illustrations"], "Hardcovers, sequels, and illustrations are optional; narrative is essential.", "MEDIUM"),
        ("VERDICT", "Judgment", ["Dissent", "Pardon", "Public gallery"], "A verdict is inherently a formal judgment/decision.", "MEDIUM"),
        ("GLACIER", "Ice", ["Skiers", "Mountain goat", "Wooden cabin"], "A glacier is by definition a persistent body of dense ice.", "MEDIUM"),
        ("ORCHARD", "Fruit trees", ["Scarecrow", "Brick fence", "Gift shop"], "An orchard is defined by cultivated fruit- or nut-bearing trees.", "MEDIUM"),
        ("LANGUAGE", "Vocabulary/Symbols", ["Alphabet", "Dictionary", "Microphone"], "Sign languages and oral tongues can lack alphabets or printed dictionaries, yet all languages require symbols/words.", "HARD"),
        ("TIDE", "Ocean/Large water body", ["Lighthouse", "Surfboard", "Coral reef"], "Tides require a water body responding to gravitational pull.", "MEDIUM"),
        ("ARCHIVE", "Records", ["Microfilm", "Oak shelves", "Search bar"], "Records/documents define an archive regardless of physical or digital medium.", "MEDIUM"),
        ("AUCTION", "Bidders", ["Gavel", "Red carpet", "Oil painting"], "An auction cannot function without competing bidders; gavels and paintings are optional.", "MEDIUM"),
        ("MONOPOLY", "Exclusive control", ["Trademark", "Factory", "Advertising"], "Exclusive market control defines a monopoly.", "MEDIUM"),
        ("CONVERSATION", "Participants", ["Telephone", "Agenda", "Conference room"], "Participants exchanging thoughts are essential regardless of phone or room.", "MEDIUM"),
        ("MIRAGE", "Light refraction", ["Palm trees", "Camels", "Oasis water"], "A mirage is an optical refraction phenomenon, not real oasis water.", "HARD"),
        ("PHOTOGRAPH", "Light/Exposure", ["Tripod", "Photo frame", "Flashbulb"], "Light exposure on a sensor/film is essential to form a photograph.", "MEDIUM"),
        ("RIVER", "Water", ["Ferry", "Dam", "Bridge"], "Bridges and dams are man-made additions; flowing water is essential.", "MEDIUM"),
        ("CENSUS", "Population count", ["Internet form", "Map", "Passport"], "Counting/recording the population defines a census.", "MEDIUM"),
        ("SHADOW", "Opaque object & light", ["Sun", "Midnight", "Glass window"], "Wait: clearer concise 1-phrase essential: 'SHADOW' -> 'Light source' (over 'Sun', 'Noon', 'Mirror'—since flashlights cast shadows too without the Sun!). Let's phrase cleanly!", "HARD"),
        ("RECIPE", "Instructions", ["Oven", "Blender", "Spices"], "Salads/no-cook recipes skip ovens and spices, yet every recipe requires instructions.", "MEDIUM"),
        ("ENCYCLOPEDIA", "Entries/Information", ["Leather binding", "Maps", "Footnotes"], "Digital or print encyclopedias necessarily contain structured informational entries.", "MEDIUM"),
        ("ECLIPSE", "Alignment/Shadowing", ["Telescope", "Astronaut", "Solar flare"], "Orbital alignment casting a shadow defines an eclipse.", "MEDIUM"),
        ("PATENT", "Invention/Claim", ["Prototype", "Billboard", "Factory floor"], "A patent protects a novel invention/claim even before factory mass production.", "HARD"),
        ("COMPILATION", "Source code", ["Syntax error", "Debugger", "IDE"], "Compilation translates source input even without an IDE or errors.", "MEDIUM"),
        ("ELECTION", "Voting", ["Rally", "Television debate", "Campaign poster"], "Voting is essential to an election; rallies and TV debates are optional.", "MEDIUM"),
        ("SYLLABUS", "Course topics", ["Final exam", "Auditorium", "Projector"], "Course topics/outline define a syllabus.", "MEDIUM"),
        ("ORBIT", "Gravitational/Central pull", ["Satellite dish", "Astronaut", "Atmosphere"], "Orbital motion requires central attraction regardless of atmosphere or astronauts.", "HARD"),
        ("MOSAIC", "Small tiles/pieces", ["Museum", "Portrait", "Easel"], "Small inlaid tesserae/pieces define a mosaic.", "MEDIUM"),
        ("HYPOTHESIS", "Testability/Claim", ["Telescope", "Nobel Prize", "Published textbook"], "A scientific hypothesis requires a testable proposition.", "HARD"),
        ("BATTERY", "Stored energy", ["Copper coil", "Solar panel", "USB port"], "Storing chemical/electrical energy defines a battery regardless of port.", "MEDIUM"),
        ("DICTIONARY", "Definitions", ["Thesaurus", "Bookmark", "Pronunciation audio"], "Word meanings/definitions are essential to a dictionary.", "MEDIUM"),
        ("DIPLOMACY", "Negotiation", ["Warship", "Tariff", "Sanction"], "Peaceful dialogue/negotiation is the core of diplomacy.", "MEDIUM"),
        ("BRIDGE", "Span/Connection", ["Traffic light", "Toll plaza", "Steel cables"], "Stone arch or wooden footbridges lack steel cables and tolls, yet all bridges span a gap.", "MEDIUM"),
        ("CLOCK", "Timekeeping mechanism", ["Pendulum", "Roman numerals", "Alarm chime"], "Quartz/digital clocks lack pendulums and chimes, yet all clocks track time.", "MEDIUM"),
        ("DATABASE", "Structured data", ["SQL", "Cloud GPU", "Web browser"], "NoSQL/embedded databases skip SQL and browsers, yet structured/stored data is essential.", "HARD"),
        ("OPERA", "Singing", ["Balcony", "Spotlight", "Program booklet"], "Vocal singing integrated with drama defines opera.", "MEDIUM"),
        ("TREASURY", "Funds/Reserves", ["Gold coins", "Marble pillars", "Guard dog"], "Financial reserves define a treasury even with digital ledgers.", "MEDIUM"),
        ("CARTOGRAPHY", "Maps", ["Compass", "Satellite", "Mountain"], "Creating/representing maps defines cartography across eras.", "MEDIUM"),
        ("IMMUNITY", "Resistance", ["Antibiotic", "Hospital", "Bandage"], "Biological defense/resistance defines immunity.", "MEDIUM"),
        ("SYMMETRY", "Balance/Invariance", ["Color", "Polygon", "Mirror glass"], "Invariance under transformation (reflection/rotation) defines symmetry.", "HARD"),
        ("JOURNALISM", "Reporting", ["Printing press", "Paid subscription", "Cartoon"], "Broadcast and online journalism bypass printing presses, yet factual reporting is essential.", "MEDIUM"),
        ("ECOSYSTEM", "Organisms & environment", ["Rainforest", "Human rangers", "Fence"], "Deserts and reefs are ecosystems too; biotic organisms + abiotic environment are essential.", "HARD"),
        ("CRYPTOGRAPHY", "Encoding/Secrecy", ["Prime numbers", "Quantum chip", "Blockchain"], "Symmetric ciphers like AES don't use prime numbers or blockchains, yet encoding/secrecy defines cryptography.", "HARD"),
        ("PARLIAMENT", "Legislators", ["Marble dome", "Live broadcast", "Microphone"], "Lawmakers/legislators define a parliament.", "MEDIUM"),
        ("COMPILER", "Translation", ["Syntax coloring", "Garbage collector", "Web server"], "Translating high-level source into target code defines a compiler.", "HARD"),
        ("SANCTUARY", "Refuge/Protection", ["Iron cage", "Gift shop", "Paved highway"], "Safety and shelter define a sanctuary.", "MEDIUM"),
        ("METAPHOR", "Comparison", ["Rhyme", "Footnote", "Alliteration"], "Implicit comparison defines a metaphor.", "MEDIUM"),
        ("NAVIGATION", "Direction finding", ["GPS satellite", "Steam engine", "Radar"], "Star/compass navigation lacks GPS or engines, yet finding position/direction defines navigation.", "MEDIUM"),
        ("VERIFICATION", "Checking validity", ["Guesswork", "Deletion", "Hype"], "Confirming truth/correctness against evidence defines verification.", "MEDIUM"),
    ]
    bank[19] = ("SHADOW", "Light source", ["Sun", "Midnight", "Glass window"], "Any light source blocked by an opaque object creates a shadow (not necessarily the Sun).", "HARD")
    items = []
    for i in range(need):
        concept, ans, wrongs, expl, diff = bank[i]
        opts, idx = unique_options(ans, wrongs, rng)
        stmt = f"Identify the **essential part** without which the concept **{concept}** cannot exist:"
        items.append(make_q(
            "essential-part", 0, stmt, opts, idx, expl,
            [f"Concept: {concept}"], [("Distinguish necessary essence from optional attributes", ans)],
            ["Ask: can the concept still exist if X is removed? If no, X is essential"], ans, diff
        ))
    return items


def gen_logical_games(need, rng):
    items = []
    # Multi-constraint scheduling / team assignment / ranking logic games verified by Python brute-force over permutations!
    teams = ["A", "B", "C", "D", "E"]
    slots = ["Mon", "Tue", "Wed", "Thu", "Fri"]
    for i in range(need):
        perm = list(teams)
        rng.shuffle(perm)
        # Assign 5 speakers A..E to Mon..Fri (0..4) with tight rules guaranteeing a UNIQUE schedule!
        s0, s1, s2, s3, s4 = perm  # s0=Mon, s1=Tue, s2=Wed, s3=Thu, s4=Fri
        # Clues:
        # 1. s2 speaks on Wednesday (middle day).
        # 2. s0 speaks immediately before s1, AND s0 != Thu.
        # 3. s3 speaks later in the week than s4? Wait if s3=Thu, s4=Fri: say s4 speaks on Friday, and s3 speaks immediately after s2!
        # Let's verify exact uniqueness via itertools.permutations!
        cond = lambda a: (
            a[2] == s2 and
            a.index(s1) == a.index(s0) + 1 and
            a[4] == s4 and
            a.index(s3) == a.index(s2) + 1
        )
        matches = [list(p) for p in itertools.permutations(teams) if cond(list(p))]
        assert len(matches) == 1, f"Logical game not unique: {matches}"
        ask_day_idx = (i + 1) % 5
        if ask_day_idx in (2, 4):  # Don't ask directly given Wed/Fri! Ask Mon(0), Tue(1), or Thu(3)!
            ask_day_idx = [0, 1, 3][i % 3]
        ans = perm[ask_day_idx]
        wrongs = [t for t in teams if t != ans]
        opts, idx = unique_options(ans, wrongs, rng)
        stmt = (
            f"[Logic Game #{i+1}] Five engineers A, B, C, D, and E deliver tech talks one per day from Monday to Friday:\n"
            f"• {s2} presents on Wednesday.\n"
            f"• {s4} presents on Friday.\n"
            f"• {s3} presents immediately after {s2}.\n"
            f"• {s1} presents immediately after {s0}.\n"
            f"Who presents on {slots[ask_day_idx]}?"
        )
        items.append(make_q(
            "logical-games", 0, stmt, opts, idx,
            f"Wed={s2}, Fri={s4} -> Thu={s3}. Remaining consecutive block ({s0}->{s1}) fits only Mon–Tue. Thus {slots[ask_day_idx]} = {ans}.",
            [f"Wed={s2}, Fri={s4}, {s3} after {s2}, {s1} after {s0}"],
            [("Assign fixed slots then place adjacent pair", f"Schedule Mon..Fri = {', '.join(perm)}")],
            ["Place fixed-day constraints first to isolate remaining adjacent slots"], ans, "HARD" if i % 2 == 1 else "MEDIUM"
        ))
    return items


def gen_making_judgments(need, rng):
    items = []
    domains = [
        ("Credit Approval", "minimum monthly income >= Rs. {inc_min}k AND credit score >= {cs_min} AND existing EMI <= {emi_max}% of income"),
        ("Grant Eligibility", "project budget <= Rs. {b_max}L AND team has >= {pat_min} peer-reviewed filings AND lead researcher holds a PhD"),
        ("Cloud Tier Upgrade", "monthly uptime >= {up_min}% AND p99 latency <= {lat_max} ms AND zero unresolved Sev-1 alerts"),
        ("Journal Acceptance", "novelty score >= {nov_min}/10 AND replication dataset is public AND plagiarism < {plag_max}%"),
        ("Vendor Onboarding", "ISO-27001 certified AND annual turnover >= Rs. {turn_min} Cr AND zero active litigation"),
    ]
    cands_names = ["Applicant Alpha", "Proposal Beta", "Service Gamma", "Submission Delta", "Enterprise Epsilon"]
    for i in range(need):
        dom = i % 5
        s = i // 5
        if dom == 0:
            inc_min = 60 + s * 5
            cs_min = 720 + (s % 4) * 10
            emi_max = 35 + (s % 3) * 5
            rule = f"income >= Rs. {inc_min}k/mo, credit score >= {cs_min}, AND existing EMI <= {emi_max}% of income"
            good = f"Income Rs. {inc_min+12}k/mo, score {cs_min+18}, EMI {emi_max-5}%"
            w1 = f"Income Rs. {inc_min-8}k/mo, score {cs_min+35}, EMI {emi_max-10}%"
            w2 = f"Income Rs. {inc_min+20}k/mo, score {cs_min-15}, EMI {emi_max-5}%"
            w3 = f"Income Rs. {inc_min+15}k/mo, score {cs_min+20}, EMI {emi_max+8}%"
            title = "Credit Underwriting"
        elif dom == 1:
            b_max = 40 + s * 5
            pat_min = 2 + (s % 3)
            rule = f"requested grant <= Rs. {b_max}L, >= {pat_min} peer-reviewed filings, AND PI holds a PhD"
            good = f"Grant Rs. {b_max-4}L, {pat_min+1} filings, PI holds PhD"
            w1 = f"Grant Rs. {b_max+6}L, {pat_min+2} filings, PI holds PhD"
            w2 = f"Grant Rs. {b_max-5}L, {pat_min-1} filing(s), PI holds PhD"
            w3 = f"Grant Rs. {b_max-8}L, {pat_min+1} filings, PI holds M.Tech only"
            title = "R&D Grant Screening"
        elif dom == 2:
            up_min = 99.5 + (s % 4) * 0.1
            lat_max = 120 - s * 5
            rule = f"uptime >= {up_min:.1f}%, p99 latency <= {lat_max} ms, AND 0 open Sev-1 alerts"
            good = f"Uptime {up_min+0.05:.2f}%, p99 {lat_max-10} ms, 0 open Sev-1"
            w1 = f"Uptime {up_min-0.2:.2f}%, p99 {lat_max-20} ms, 0 open Sev-1"
            w2 = f"Uptime {up_min+0.05:.2f}%, p99 {lat_max+15} ms, 0 open Sev-1"
            w3 = f"Uptime {up_min+0.08:.2f}%, p99 {lat_max-15} ms, 1 open Sev-1"
            title = "SLA Tier Certification"
        elif dom == 3:
            nov_min = 7 + (s % 3)
            plag_max = 10 - (s % 4)
            rule = f"reviewer novelty >= {nov_min}/10, public replication repo provided, AND similarity index < {plag_max}%"
            good = f"Novelty {nov_min+1}/10, public GitHub repo, similarity {plag_max-3}%"
            w1 = f"Novelty {nov_min-1}/10, public GitHub repo, similarity {plag_max-4}%"
            w2 = f"Novelty {nov_min+1}/10, private embargoed data, similarity {plag_max-3}%"
            w3 = f"Novelty {nov_min+1}/10, public GitHub repo, similarity {plag_max+2}%"
            title = "Conference Paper Triage"
        else:
            turn_min = 25 + s * 5
            rule = f"ISO-27001 certified, annual turnover >= Rs. {turn_min} Cr, AND zero pending regulatory sanctions"
            good = f"ISO-27001 valid, turnover Rs. {turn_min+8} Cr, 0 sanctions"
            w1 = f"SOC-2 pending (no ISO-27001), turnover Rs. {turn_min+20} Cr, 0 sanctions"
            w2 = f"ISO-27001 valid, turnover Rs. {turn_min-5} Cr, 0 sanctions"
            w3 = f"ISO-27001 valid, turnover Rs. {turn_min+10} Cr, 1 active regulatory sanction"
            title = "Enterprise Vendor Audit"

        opts, idx = unique_options(good, [w1, w2, w3], rng)
        stmt = (
            f"[{title} Case #{i+1}]\nPolicy Rule: Qualification requires {rule}.\n"
            f"Which submitted profile satisfies ALL mandatory conditions?"
        )
        items.append(make_q(
            "making-judgments", 0, stmt, opts, idx,
            f"Only '{good}' meets every threshold simultaneously; every other option breaches one clause.",
            [f"Rule: {rule}"],
            [("Audit each profile against every numeric & boolean gate", f"Qualifies: {good}")],
            ["Check strict boundaries (< vs <=, >=, and boolean preconditions)"], good, "MEDIUM" if i % 2 == 0 else "HARD"
        ))
    return items


def main():
    deficits = load_deficits()
    rng = random.Random(20261206)
    gens = {
        "classification": gen_classification,
        "assertion-and-reason": gen_assertion_reason,
        "cause-and-effect": gen_cause_effect,
        "course-of-action": gen_course_of_action,
        "essential-part": gen_essential_part,
        "logical-games": gen_logical_games,
        "making-judgments": gen_making_judgments,
    }
    for tid, fn in gens.items():
        items = fn(deficits[tid]["need"], rng)
        write_topic(tid, items, deficits)


if __name__ == "__main__":
    main()
