import random
from common import load_deficits, unique_options, make_q, write_topic


def gen_reading_comprehension(need, rng):
    # 10 cohesive analytical passages x 5 Qs = 50 MEDIUM/HARD RC questions!
    passages = [
        (
            "Distributed consensus algorithms such as Raft and Paxos guarantee linearizable state replication even when individual servers crash or network packets arrive out of order. Yet this safety guarantee comes at a fundamental latency cost bounded by the CAP theorem: during a network partition, a quorum-based system must reject writes on the minority side rather than risk divergent histories. Consequently, high-throughput geo-replicated databases often isolate strongly consistent metadata planes from eventually consistent data caches, reserving synchronous quorums for leader leases and schema transitions.",
            [
                ("Why do geo-replicated systems separate metadata planes from data caches?", "To reserve costly quorum round-trips for critical invariants while keeping data reads fast", ["To eliminate the CAP theorem altogether", "To enable minority partitions to accept conflicting writes safely", "To replace Paxos with unsynchronized logs"], "HARD"),
                ("During a network partition, what does a Raft-like quorum system sacrifice on the minority side?", "Write availability", ["Historical read durability on the majority side", "Cryptographic packet checksums", "Schema versioning rules"], "MEDIUM"),
                ("Which best characterizes the author's tone toward distributed consensus trade-offs?", "Analytical and pragmatic", ["Dismissive of Raft and Paxos", "Euphoric about zero-latency replication", "Skeptical that networks partition"], "MEDIUM"),
                ("According to the passage, why is synchronous quorum overhead justified for leader leases?", "Divergent leadership would corrupt consistency guarantees", ["Leader leases execute on every static HTML asset", "Caches require stronger linearizability than schemas", "Minority nodes automatically promote themselves safely"], "HARD"),
                ("What can be inferred about systems that accept writes on both sides of a partition?", "They risk conflicting state histories requiring reconciliation", ["They enforce strict linearizability effortlessly", "They never suffer packet reordering", "They eliminate storage costs"], "MEDIUM"),
            ],
        ),
        (
            "Urban heat islands form because dark asphalt roofs and dense concrete canyons absorb solar radiation throughout the afternoon and release it slowly after sunset. Contrary to early municipal assumptions, planting isolated street trees lowers peak sidewalk heat primarily through localized shade rather than broad atmospheric cooling. Expanding continuous reflective pavements alongside connected vegetative corridors yields significantly stronger nighttime temperature drops by interrupting heat-retention feedback loops.",
            [
                ("What common assumption about street trees does the passage qualify?", "That isolated trees substantially cool the broader city atmosphere", ["That asphalt absorbs solar radiation", "That nighttime temperatures drop slower in concrete canyons", "That connected corridors improve cooling"], "HARD"),
                ("Why are connected vegetative corridors plus reflective surfaces recommended?", "They jointly curb heat absorption and disrupt nighttime heat-retention loops", ["They prevent sunlight from reaching rural farms", "They replace concrete entirely with gravel", "They work only during winter months"], "MEDIUM"),
                ("Which mechanism explains why urban centers stay warmer after sunset?", "Slow thermal release from dense concrete and dark asphalt", ["Excessive daytime wind gusts", "Evaporative cooling from fountains", "High altitude air compression"], "MEDIUM"),
                ("How do isolated street trees mainly benefit pedestrians at noon?", "Through direct localized shading", ["Through raising rooftop albedo", "Through doubling overnight humidity", "Through reversing atmospheric pressure"], "MEDIUM"),
                ("Which urban policy aligns best with the passage's conclusion?", "Combining cool reflective roofs with linked greenways", ["Planting single scattered saplings in concrete plazas", "Painting rooftops matte black for winter warmth", "Eliminating shade canopies near transit stops"], "HARD"),
            ],
        ),
        (
            "Goodhart's Law warns that once an empirical metric becomes a rigid administrative target, it ceases to be a reliable measure of underlying quality. When hospitals are ranked solely by thirty-day readmission rates, some clinics inadvertently delay necessary follow-up admissions past day thirty-one. Similarly, rewarding software engineers purely on lines of code incentivizes verbose boilerplate over concise abstractions. Effective governance therefore pairs quantitative indicators with qualitative audits and counter-metrics.",
            [
                ("What is the central thesis of the passage?", "Unchecked target metrics invite gaming behaviors unless paired with countervailing checks", ["Quantitative metrics should be banned from hospitals and software teams", "Lines of code accurately measure engineering impact", "Thirty-day readmission rates never fluctuate"], "MEDIUM"),
                ("How does the hospital example illustrate Goodhart's Law?", "Optimizing for a strict cutoff distorts clinical timing without improving care", ["Doctors refuse all emergency patients", "Hospitals abolish quantitative tracking entirely", "Longer hospital stays lower overall costs"], "HARD"),
                ("Why might rewarding lines of code degrade software architecture?", "It rewards verbosity while penalizing clean, compact design", ["It encourages developers to delete dead code", "It eliminates the need for code review", "It slows down hardware clock speeds"], "MEDIUM"),
                ("What safeguard does the author advocate?", "Combining numerical targets with qualitative reviews and balancing metrics", ["Relying on a single annual ranking", "Automating layoffs solely from commit counts", "Publishing raw metrics without context"], "MEDIUM"),
                ("In context, 'boilerplate' most closely refers to:", "Repetitive, uncreative code added to satisfy volume", ["Proprietary compiler optimizations", "Database normalization schemas", "Hardware thermal throttling"], "HARD"),
            ],
        ),
        (
            "Compiler just-in-time (JIT) engines bridge the gap between interpreted flexibility and ahead-of-time native speed. By profiling execution frequency at runtime, a JIT compiler identifies hot loops and specializes machine instructions around observed dynamic types. However, if an unexpected polymorphic type later enters that call site, the engine must execute a costly deoptimization guard, reverting cleanly to bytecode execution before recompiling a generalized path.",
            [
                ("What triggers a deoptimization guard in a JIT engine?", "Encountering an unanticipated runtime type that invalidates speculative assumptions", ["Compiling a C++ program statically ahead of execution", "Running cold setup code once at startup", "Disabling garbage collection completely"], "HARD"),
                ("Why don't JIT engines compile every single function aggressively at startup?", "Startup compilation overhead would stall cold paths that rarely run", ["Bytecode always executes faster than machine instructions", "Hot loops cannot be profiled at runtime", "CPUs forbid dynamic instruction generation"], "MEDIUM"),
                ("How does runtime profiling help a JIT generate faster instructions?", "It reveals hot loops and dominant types that allow tight specialization", ["It deletes source comments before parsing", "It rewrites interpreted languages into SQL", "It removes all memory bounds checks permanently"], "MEDIUM"),
                ("What is the trade-off between speculative optimization and deoptimization?", "Speculation boosts common-path speed at the risk of rare bailout cost", ["Deoptimization speeds up every polymorphic call", "Speculation eliminates all runtime profiling", "Generalized paths run faster than specialized ones"], "HARD"),
                ("In the passage, 'polymorphic' indicates that a call site:", "Receives values of multiple distinct types at runtime", ["Executes only inside single-threaded kernels", "Has never been executed before", "Stores immutable numeric constants"], "MEDIUM"),
            ],
        ),
        (
            "Public transit ridership rarely responds to fare cuts alone when service frequency remains erratic. Commuters value predictable headways—knowing a train arrives every six minutes regardless of clock check—far more than saving small sums per trip. Cities that redirected subsidies from across-the-board fare reductions toward dedicated bus lanes and signal priority routinely recorded double-digit ridership gains within eighteen months.",
            [
                ("Which factor outweighs modest fare discounts in attracting regular commuters?", "High, reliable service frequency and predictable travel times", ["Luxury seating inside infrequent trains", "Eliminating transfer stations completely", "Printing paper timetables once a decade"], "MEDIUM"),
                ("Why did dedicated bus lanes and signal priority succeed where fare cuts stalled?", "They directly reduced wait-time uncertainty and congestion delays", ["They doubled ticket prices for peak hours", "They eliminated all maintenance costs", "They forced suburban lines to shut down"], "MEDIUM"),
                ("What does 'headways' mean in this passage?", "The time interval between consecutive transit vehicles", ["Overhead bridge clearance height", "Annual farebox subsidy budgets", "Passenger luggage limits"], "HARD"),
                ("What policy mistake did cities make prior to reallocating subsidies?", "Assuming price elasticity alone drives transit adoption while neglecting reliability", ["Building too many dedicated bus lanes", "Scheduling trains every six minutes", "Prioritizing commuter predictability"], "HARD"),
                ("Which city initiative best reflects the author's evidence?", "Enforcing bus-only corridors with automated traffic-signal preemption", ["Making monthly passes 5% cheaper without adding vehicles", "Expanding highway parking near downtown offices", "Reducing off-peak trains to hourly intervals"], "MEDIUM"),
            ],
        ),
        (
            "Antimicrobial resistance accelerates whenever broad-spectrum antibiotics are prescribed for viral infections or truncated early once symptoms subside. Although a short course may eliminate vulnerable bacterial strains, surviving hardy mutants proliferate unchecked in the absence of competitors. Rapid point-of-care diagnostics, which distinguish viral from bacterial pathogens within minutes, represent a vital frontline defense against unnecessary selection pressure.",
            [
                ("Why is stopping an antibiotic course prematurely hazardous?", "Partially suppressed resilient mutants survive and multiply without competition", ["Viral genomes immediately turn into bacteria", "Healthy antibodies expire after 24 hours", "Broad-spectrum drugs strengthen the patient's liver"], "MEDIUM"),
                ("How do rapid diagnostics curb antimicrobial resistance?", "By preventing unnecessary antibiotic use against viral illnesses", ["By synthesizing stronger broad-spectrum pills", "By shortening every treatment to one dose", "By eliminating bacterial mutation biologically"], "MEDIUM"),
                ("In evolutionary terms, what role does broad-spectrum overprescription play?", "It applies intense selection pressure favoring resistant strains", ["It slows bacterial reproduction uniformly", "It eradicates every mutant strain instantly", "It blocks horizontal gene transfer"], "HARD"),
                ("What happens right after susceptible strains are cleared if hardy variants remain?", "Resistant strains expand into the vacated ecological niche", ["The infection resolves permanently without follow-up", "Viruses consume the remaining bacteria", "Point-of-care diagnostics stop working"], "HARD"),
                ("Which clinical practice does the passage implicitly criticize?", "Empirically prescribing broad antibiotics before confirming bacterial cause", ["Completing full prescribed regimens", "Adopting fast pathogen-typing assays", "Educating patients on adherence"], "MEDIUM"),
            ],
        ),
        (
            "Historical climate reconstructions rely on indirect proxies—tree rings, ice cores, and marine sediment isotopes—because thermometer networks extend barely two centuries back. Each proxy carries distinct temporal resolution and noise: annual tree rings capture localized growing-season moisture and warmth, whereas trapped air bubbles in Antarctic ice preserve millennial atmospheric carbon records smoothed over decades of firn compaction.",
            [
                ("Why do paleoclimatologists combine multiple proxy records instead of relying on one?", "No single proxy captures every timescale and geographic signal cleanly", ["Thermometer logs span several millennia reliably", "Tree rings directly measure Antarctic CO2 concentrations", "Ice cores decay completely within five years"], "MEDIUM"),
                ("What limits the short-term temporal precision of Antarctic ice-core gas bubbles?", "Gradual smoothing during decades of snow-to-ice (firn) compaction", ["Lack of atmospheric carbon in Antarctica", "Seasonal leaf loss on pine trees", "Corrosive ocean currents melting polar shelves"], "HARD"),
                ("How do tree-ring records complement ice cores?", "They offer crisp year-by-year regional signal resolution", ["They trap ancient greenhouse gases directly", "They extend further back than marine sediments", "They avoid all moisture sensitivity"], "MEDIUM"),
                ("What is the main reason instrumental thermometer records are insufficient for millennial baselines?", "They span too brief a historical window (~200 years)", ["Modern thermometers cannot measure freezing temperatures", "Weather stations exist only over oceans", "Satellite calibration eliminates proxy physics"], "MEDIUM"),
                ("Which statement is best supported by the passage?", "Interpreting climate history requires accounting for each proxy's noise and averaging window", ["Tree rings outperform ice cores for every scientific question", "Atmospheric CO2 remained static prior to 1800", "Sediment isotopes provide hourly temperature data"], "HARD"),
            ],
        ),
        (
            "Zero-knowledge proofs allow a prover to convince a verifier that a computation was executed faithfully without disclosing any private inputs. Early constructions demanded bespoke circuit design and seconds of proof generation for trivial statements. Recent breakthroughs in polynomial commitment schemes and hardware-accelerated FFTs have shrunk verification to milliseconds, enabling rollups to compress thousands of ledger updates into one succinct on-chain certificate.",
            [
                ("What core capability defines a zero-knowledge proof?", "Verifying computational correctness while keeping private inputs hidden", ["Encrypting public blockchains so no node can verify them", "Multiplying on-chain storage per transaction", "Replacing cryptographic signatures with passwords"], "MEDIUM"),
                ("What bottleneck hindered early zero-knowledge systems?", "Slow proof generation and complex manual circuit engineering", ["Excessively fast verification on mobile phones", "Lack of mathematical soundness", "Too many competing hardware FFT accelerators"], "MEDIUM"),
                ("How do blockchain rollups exploit recent zero-knowledge advances?", "By bundling thousands of transactions behind one compact, fast-to-check proof", ["By publishing every private input openly on-chain", "By removing verifiers entirely from consensus", "By increasing per-transaction verification cost"], "HARD"),
                ("Which technical developments accelerated modern proof systems according to the text?", "Improved polynomial commitment schemes and accelerated FFTs", ["Abandoning algebraic verification completely", "Storing plaintext witness tables on chain", "Slowing down block confirmation intervals"], "MEDIUM"),
                ("In context, 'succinct' implies that the proof is:", "Compact in size and rapid to verify relative to the underlying work", ["Verbose and exhaustive step by step", "Encrypted only for single-use passwords", "Valid solely during off-chain testing"], "HARD"),
            ],
        ),
        (
            "Behavioral economists distinguish between System 1 thinking—fast, associative, and effortless—and System 2 thinking—deliberate, analytical, and metabolically taxing. Under time pressure or cognitive load, decision-makers routinely substitute an easier heuristic question for a harder statistical one, such as judging company quality purely from recent stock headlines rather than balance-sheet fundamentals. Structured checklists mitigate such cognitive bias by forcing slow verification at critical junctures.",
            [
                ("Why do structured checklists reduce judgment errors under stress?", "They compel deliberate analytical checks instead of intuitive shortcuts", ["They eliminate the need for any System 1 recognition", "They shorten every task to under five seconds", "They replace financial statements with news headlines"], "MEDIUM"),
                ("What does 'attribute substitution' refer to in the passage's stock example?", "Answering a complex valuation question via an easily recalled headline impression", ["Auditing balance sheets across ten fiscal years", "Delegating investments to randomized algorithms", "Memorizing SEC accounting standards"], "HARD"),
                ("When are individuals most prone to heuristic shortcuts?", "When facing heavy cognitive load or tight time constraints", ["When resting without distractions", "When following multi-step verification protocols", "When analyzing small, familiar arithmetic sums"], "MEDIUM"),
                ("Which trait characterizes System 2 cognition?", "Effortful, methodical deliberation", ["Instantaneous reflex", "Zero attentional cost", "Unconscious pattern association"], "MEDIUM"),
                ("What policy in medical or engineering ops mirrors the passage's remedy?", "Mandatory pre-flight and pre-deployment sign-off checklists", ["Relying on gut instinct during emergency alerts", "Removing peer review to preserve intuition", "Trading solely on trending social feeds"], "MEDIUM"),
            ],
        ),
        (
            "Deep-sea hydrothermal vents sustain thriving ecosystems completely decoupled from sunlight through chemosynthesis rather than photosynthesis. Specialized microbes oxidize hydrogen sulfide surging from superheated basalt cracks to fix carbon into organic nutrients. This discovery revolutionized astrobiology by demonstrating that habitable niches on icy moons like Europa or Enceladus could flourish beneath kilometers of ice without stellar warmth.",
            [
                ("How do organisms near hydrothermal vents obtain primary biological energy?", "Microbial oxidation of chemical compounds like hydrogen sulfide", ["Absorption of faint abyssal sunlight", "Seasonal algae sinking from tropical reefs", "Tidal photosynthesis beneath glaciers"], "MEDIUM"),
                ("Why did hydrothermal vents reshape astrobiological exploration?", "They proved life can thrive solely on geothermal-chemical gradients without sunlight", ["They confirmed Mars holds lush surface forests", "They showed ocean water freezes above 100°C", "They proved photosynthesis requires zero water"], "MEDIUM"),
                ("In the passage, 'decoupled from sunlight' means:", "Energy production does not depend on solar radiation", ["Vent microbes reflect all visible wavelengths", "Sunlight actively destroys vent ecosystems", "Oceans block every gravitational wave"], "MEDIUM"),
                ("Why are moons like Europa and Enceladus considered promising habitats?", "Subsurface oceans interacting with rocky cores could drive similar chemosynthesis", ["Their surfaces receive intense equatorial sunlight", "Their atmospheres contain dense oxygen jungles", "They orbit closer to the Sun than Mercury"], "HARD"),
                ("Which statement directly contradicts the passage?", "All complex food webs on Earth originate ultimately from solar photons", ["Microbes fix carbon around volcanic vents", "Thermal cracks release hydrogen sulfide", "Life can endure high-pressure abyssal environments"], "HARD"),
            ],
        ),
    ]
    items = []
    for p_idx, (ptext, qlist) in enumerate(passages):
        for q_idx, (q_ask, ans, wrongs, diff) in enumerate(qlist):
            opts, idx = unique_options(ans, wrongs, rng)
            stmt = f"Read the passage and answer the question:\n\n\"{ptext}\"\n\nQuestion: {q_ask}"
            items.append(make_q(
                "reading-comprehension", 0, stmt, opts, idx,
                f"Based directly on the passage: {ans}.",
                [f"Passage #{p_idx+1}"],
                [("Locate evidence in passage", ans)],
                ["Eliminate extreme claims and out-of-scope extrapolations"], ans, diff
            ))
    return items[:need]


def gen_cloze_test(need, rng):
    # 10 cohesive 5-blank technical/analytical passages -> 50 Qs!
    passages = [
        (
            "Modern supply chains depend on real-time visibility to [BLANK 1] disruptions before inventory buffers run dry. When a port experiences severe congestion, predictive models [BLANK 2] shipping schedules and recommend alternate routes. However, algorithms remain [BLANK 3] if underlying supplier telemetry is delayed or inaccurate. Consequently, leading logistics firms invest heavily in automated sensor networks that [BLANK 4] continuous updates, transforming static spreadsheets into [BLANK 5] operational dashboards.",
            [
                ("anticipate", ["celebrate", "fabricate", "obliterate"], "Context requires predicting disruptions early -> anticipate.", "MEDIUM"),
                ("recalibrate", ["abandon", "fossilize", "contradict"], "Schedules must be adjusted dynamically -> recalibrate.", "MEDIUM"),
                ("brittle", ["infallible", "impervious", "omniscient"], "Bad inputs undermine models -> brittle.", "HARD"),
                ("stream", ["conceal", "hoard", "suspend"], "Sensors provide continuous data flow -> stream.", "MEDIUM"),
                ("responsive", ["dormant", "archaic", "inflexible"], "Opposite of static spreadsheets -> responsive.", "MEDIUM"),
            ],
        ),
        (
            "Effective technical writing prioritizes clarity over [BLANK 1] complexity. When documenting an API, engineers should state preconditions explicitly so callers never [BLANK 2] subtle failure modes. Ambiguous examples often [BLANK 3] integration bugs that surface weeks later in production. By pairing concise prose with [BLANK 4] payload schemas, maintainers [BLANK 5] onboarding friction across teams.",
            [
                ("ornate", ["transparent", "lucid", "minimal"], "Clarity vs showy/ornate complexity.", "HARD"),
                ("overlook", ["verify", "prevent", "guarantee"], "Explicit preconditions stop callers from missing edge cases -> overlook.", "MEDIUM"),
                ("breed", ["eradicate", "resolve", "clarify"], "Ambiguity generates bugs -> breed.", "MEDIUM"),
                ("executable", ["speculative", "obsolete", "cryptic"], "Practical validated schemas -> executable.", "MEDIUM"),
                ("curtail", ["amplify", "prolong", "escalate"], "Good docs reduce friction -> curtail.", "HARD"),
            ],
        ),
        (
            "Peer code review serves not merely as a bug-catching gate, but as a mechanism to [BLANK 1] architectural knowledge across an engineering organization. Reviewers who ask thoughtful questions rather than issuing [BLANK 2] commands foster psychological safety and sharper reasoning. Conversely, rushing through large pull requests in [BLANK 3] fashion encourages superficial approvals. Keeping diffs small and [BLANK 4] enables reviewers to spot subtle concurrency invariants before flawed logic can [BLANK 5] downstream modules.",
            [
                ("disseminate", ["monopolize", "sequester", "conceal"], "Spread knowledge across teams -> disseminate.", "HARD"),
                ("dogmatic", ["collaborative", "humble", "tentative"], "Contrast thoughtful questions vs authoritarian/dogmatic commands.", "HARD"),
                ("perfunctory", ["scrupulous", "exhaustive", "diligent"], "Rushing yields superficial/perfunctory review.", "HARD"),
                ("cohesive", ["sprawling", "tangled", "erratic"], "Small, focused diffs -> cohesive.", "MEDIUM"),
                ("permeate", ["evaporate", "retreat", "stabilize"], "Flawed logic spreads into -> permeate.", "HARD"),
            ],
        ),
        (
            "Soil erosion threatens agricultural productivity whenever protective cover crops are [BLANK 1] in favor of bare seasonal tillage. Heavy rainfall rapidly [BLANK 2] nutrient-rich topsoil into nearby waterways, triggering both crop decline and downstream algal blooms. By adopting no-till farming and diverse crop rotations, growers [BLANK 3] organic root networks that anchor soil particles. Over consecutive harvests, healthier microbial ecosystems [BLANK 4] water retention and reduce dependence on [BLANK 5] synthetic fertilizers.",
            [
                ("eschewed", ["cultivated", "cherished", "amplified"], "Abandoned/avoided -> eschewed.", "HARD"),
                ("scours", ["deposits", "anchors", "preserves"], "Washes/wears away topsoil -> scours.", "HARD"),
                ("fortify", ["erode", "sever", "deplete"], "Strengthen root networks -> fortify.", "MEDIUM"),
                ("bolster", ["cripple", "drain", "exhaust"], "Improve/support water retention -> bolster.", "MEDIUM"),
                ("excessive", ["negligible", "scarce", "dormant"], "Reduce reliance on heavy chemical input -> excessive.", "MEDIUM"),
            ],
        ),
        (
            "Automated canary deployments limit the [BLANK 1] radius of defective software releases by routing just one percent of live requests to the new binary. Monitoring pipelines continuously [BLANK 2] error rates and p99 latency against the stable baseline fleet. If an anomalous spike breaches predefined [BLANK 3], an orchestrator halts rollout and [BLANK 4] traffic instantaneously. This disciplined cadence lets teams ship daily with confidence instead of [BLANK 5] giant releases behind stressful quarterly freezes.",
            [
                ("blast", ["profit", "marketing", "storage"], "Standard SRE term: blast radius.", "MEDIUM"),
                ("benchmark", ["obscure", "fabricate", "ignore"], "Compare metrics against baseline -> benchmark.", "MEDIUM"),
                ("thresholds", ["anecdotes", "rumors", "compliments"], "Automated SLO limits -> thresholds.", "MEDIUM"),
                ("reverts", ["accelerates", "multiplies", "duplicates"], "Roll back traffic -> reverts.", "MEDIUM"),
                ("bundling", ["eliminating", "simplifying", "isolating"], "Contrast daily small releases vs bundling giant batches.", "MEDIUM"),
            ],
        ),
        (
            "Urban noise pollution, long dismissed as a minor nuisance, is increasingly linked to [BLANK 1] cardiovascular stress and fragmented sleep. Traffic corridors and nocturnal construction expose millions to decibel peaks that [BLANK 2] autonomic recovery even when residents believe they have grown accustomed to the din. Acoustic barriers, porous low-noise asphalt, and quieter electric buses offer [BLANK 3] remedies. When municipalities enforce nocturnal freight curfews, emergency admissions for hypertension frequently [BLANK 4], proving that quieter streets yield [BLANK 5] public-health dividends.",
            [
                ("chronic", ["ephemeral", "benevolent", "sporadic"], "Ongoing health harm -> chronic.", "MEDIUM"),
                ("disrupt", ["restore", "soothe", "deepen"], "Noise harms sleep recovery -> disrupt.", "MEDIUM"),
                ("tangible", ["mythical", "futile", "counterproductive"], "Concrete effective solutions -> tangible.", "MEDIUM"),
                ("subside", ["surge", "escalate", "proliferate"], "Drop after curfews -> subside.", "HARD"),
                ("measurable", ["illusory", "negative", "imperceptible"], "Quantifiable health gains -> measurable.", "MEDIUM"),
            ],
        ),
        (
            "Historical preservation balances conserving authentic architectural fabric with adapting monuments for [BLANK 1] civic use. Sealing a heritage structure completely behind velvet ropes often [BLANK 2] the very public attachment needed to fund long-term upkeep. Conversely, reckless commercial remodeling can [BLANK 3] irreplaceable masonry and spatial proportion. Skilled conservationists therefore design [BLANK 4] modern interventions—glass pavilions or reversible steel bracing—that support contemporary accessibility while leaving original stonework [BLANK 5].",
            [
                ("viable", ["destructive", "extinct", "negligent"], "Practical ongoing community use -> viable.", "MEDIUM"),
                ("erodes", ["galvanizes", "doubles", "ensures"], "Isolation weakens public attachment -> erodes.", "HARD"),
                ("obliterate", ["honor", "safeguard", "replicate"], "Reckless remodeling destroys original craft -> obliterate.", "HARD"),
                ("reversible", ["permanent", "corrosive", "indiscriminate"], "Match 'reversible steel bracing' -> reversible.", "MEDIUM"),
                ("intact", ["compromised", "shattered", "erased"], "Leave original masonry unharmed -> intact.", "MEDIUM"),
            ],
        ),
        (
            "Negotiations rarely fail because parties lack arithmetic fluency; they stall when negotiators mistake [BLANK 1] demands for underlying interests. A supplier insisting on net-15 payment terms may actually seek predictable cash flow rather than higher margins. By probing motivations respectfully, counterparts can [BLANK 2] creative trade-offs, such as discounted annual retainers paired with early settlement. Such [BLANK 3] problem-solving expands total value instead of splitting a fixed pie in [BLANK 4] zero-sum sparring, leaving both organizations better positioned for [BLANK 5] partnership.",
            [
                ("positional", ["altruistic", "flexible", "unspoken"], "Fixed surface stance vs underlying interest -> positional.", "HARD"),
                ("uncover", ["forfeit", "suppress", "banish"], "Discover creative solutions -> uncover.", "MEDIUM"),
                ("integrative", ["combative", "punitive", "myopic"], "Win-win collaborative negotiation -> integrative.", "HARD"),
                ("acrimonious", ["harmonious", "cordial", "generous"], "Bitter zero-sum conflict -> acrimonious.", "HARD"),
                ("enduring", ["fleeting", "fragile", "hostile"], "Long-term collaboration -> enduring.", "MEDIUM"),
            ],
        ),
        (
            "In high-frequency financial exchanges, microsecond jitter matters far more than raw peak throughput. A network switch that buffers packets unpredictably can [BLANK 1] deterministic order-matching guarantees during volatile market openings. Systems programmers therefore pin worker threads to dedicated CPU cores, bypass kernel network stacks via user-space polling, and [BLANK 2] dynamic heap allocations from hot trading loops. Although such optimizations demand [BLANK 3] engineering discipline, they preserve [BLANK 4] tail latency under bursts that would otherwise [BLANK 5] standard web servers.",
            [
                ("compromise", ["guarantee", "amplify", "simplify"], "Unpredictable buffering undermines guarantees -> compromise.", "MEDIUM"),
                ("eliminate", ["multiply", "defer", "encourage"], "Avoid GC/malloc pauses in hot path -> eliminate.", "MEDIUM"),
                ("exacting", ["slapdash", "lenient", "casual"], "Rigorous/strict discipline -> exacting.", "HARD"),
                ("bounded", ["erratic", "uncontrolled", "explosive"], "Predictably capped latency -> bounded.", "HARD"),
                ("overwhelm", ["accelerate", "stabilize", "assist"], "Sudden bursts crash unoptimized servers -> overwhelm.", "MEDIUM"),
            ],
        ),
        (
            "Scientific literacy involves more than memorizing textbook facts; it requires understanding how evidence is [BLANK 1] and revised. Extraordinary claims demand rigorous replication before entering consensus, yet genuine anomalies should not be [BLANK 2] solely because they challenge familiar models. When independent laboratories test a provocative hypothesis with transparent controls, errors get [BLANK 3] quickly while robust findings gain strength. This self-correcting ethos, rather than [BLANK 4] authority, explains why scientific knowledge grows steadily more [BLANK 5] over centuries.",
            [
                ("weighed", ["fabricated", "dismissed", "concealed"], "Evidence is evaluated carefully -> weighed.", "MEDIUM"),
                ("rejected", ["worshipped", "copied", "confirmed"], "Do not dismiss anomalies out of hand -> rejected.", "MEDIUM"),
                ("weeded out", ["amplified", "immortalized", "preserved"], "Replication catches and removes mistakes -> weeded out.", "MEDIUM"),
                ("unquestioned", ["empirical", "collaborative", "skeptical"], "Contrast scientific method vs blind/unquestioned authority.", "HARD"),
                ("reliable", ["dogmatic", "arbitrary", "dubious"], "Accumulating valid findings -> reliable.", "MEDIUM"),
            ],
        ),
    ]
    items = []
    for p_idx, (ptext, blanks) in enumerate(passages):
        for b_idx, (ans, wrongs, expl, diff) in enumerate(blanks):
            opts, idx = unique_options(ans, wrongs, rng)
            stmt = f"Cloze Passage (Fill in [BLANK {b_idx+1}]):\n\n\"{ptext}\""
            items.append(make_q(
                "cloze-test", 0, stmt, opts, idx, expl,
                [f"Blank #{b_idx+1} in passage #{p_idx+1}"],
                [("Match surrounding tone, collocation, and grammar", ans)],
                ["Read before and after the blank for contrast/collocation clues"], ans, diff
            ))
    return items[:need]


def gen_ordering_sentences(need, rng):
    # 50 genuine 4-sentence S1 -> (P, Q, R, S) -> S6 para-jumbles!
    # Wait: generate 50 distinct verified PQRS puzzles covering Software, Economics, Ecology, History, Space, AI, Policy!
    raw_puzzles = [
        ("S1: Distributed databases split large datasets across multiple machines called shards.",
         "S6: Consequently, choosing a high-cardinality shard key prevents hot spots under load.",
         ("Each shard holds a disjoint subset of rows determined by a partitioning key.",
          "If most queries target a single popular tenant key, that machine saturates while others sit idle.",
          "Ideally, writes and reads distribute uniformly across the entire cluster.",
          "Poor key selection, however, undermines horizontal scaling benefits."),
         (0, 2, 3, 1), "MEDIUM"),
        ("S1: Ancient mariners navigated vast oceans centuries before magnetic compasses existed.",
         "S6: Together, celestial bearings and wave patterns formed an empirical ocean map.",
         ("By tracking rising and setting stars along the horizon, they held steady headings at night.",
          "Polynesian wayfinders further memorized subtle ocean-swell refractions bounced off distant islands.",
          "Daytime orientation relied on the sun's arc combined with prevailing trade winds.",
          "Even beneath overcast skies, skilled navigators felt pitch and roll shifts beneath the hull."),
         (0, 2, 1, 3), "MEDIUM"),
        ("S1: Public-key encryption solved a paradox that had stalled secure digital commerce for decades.",
         "S6: Only the matching private key held solely by the recipient can invert that ciphertext.",
         ("Previously, two strangers had to share a secret key privately before exchanging encrypted messages.",
          "Asymmetric schemes replace that bottleneck with two mathematically linked keys.",
          "Any sender can lock a message using the recipient's openly published public key.",
          "This advance enabled HTTPS security across billions of untrusted browsers."),
         (0, 1, 2, 3), "MEDIUM"),
        ("S1: Urban wetlands act as natural sponges during monsoon cloudbursts.",
         "S6: Restoring marsh fringes therefore costs far less than rebuilding flooded subways.",
         ("Concrete storm drains alone accelerate runoff into already swollen river channels.",
          "By contrast, reed beds and floodplains absorb surge volumes slowly over days.",
          "Beyond flood buffering, wetland microbes also filter heavy metals from road runoff.",
          "When developers pave over marshes, flash floods strike adjacent neighborhoods harder."),
         (3, 0, 1, 2), "HARD"),
        ("S1: Battery electric buses are transforming municipal transit fleets faster than passenger sedans.",
         "S6: Predictable depot layovers allow overnight charging without straining peak daytime grids.",
         ("Heavy diesel buses emit disproportionate particulate pollution along dense urban avenues.",
          "Replacing them cuts street-level exhaust immediately for millions of pedestrians.",
          "Economically, high daily mileage lets transit agencies recoup upfront battery costs within four years.",
          "Moreover, fixed bus routes eliminate the range anxiety that deters some private car buyers."),
         (0, 1, 2, 3), "MEDIUM"),
        ("S1: In 1928, Alexander Fleming noticed a mold contaminating an abandoned Petri dish.",
         "S6: Industrial fermentation later scaled that accidental mold extract into penicillin.",
         ("Around the blue-green colony, lethal Staphylococcus bacteria had completely dissolved.",
          "Rather than discarding the ruined plate, Fleming isolated the active filtrate.",
          "Early purification proved excruciatingly slow, yielding mere milligrams per liter.",
          "World War II urgency finally united Oxford biochemists and American pharmaceutical labs."),
         (0, 1, 2, 3), "MEDIUM"),
        ("S1: Machine-learning classifiers trained on skewed historical records inherit past bias.",
         "S6: Periodic fairness audits on live cohorts remain essential even after initial launch.",
         ("If hiring records over-represented one demographic, statistical correlations penalize others.",
          "Simply deleting the explicit demographic column rarely fixes the distortion.",
          "Redundant proxy features such as zip codes or clubs reconstruct sensitive attributes silently.",
          "Mitigation therefore demands counterfactual testing alongside balanced benchmark sets."),
         (0, 1, 2, 3), "HARD"),
        ("S1: Why do deep ocean trenches remain nearly unmapped compared with Mars's surface?",
         "S6: Autonomous sonar fleets are only now closing this subterranean blind spot.",
         ("Orbital radar penetrates thin atmospheres effortlessly to chart planetary canyons.",
          "Earth's opaque seawater, however, scatters radio and optical waves within meters.",
          "Submersibles must rely on acoustic sonar under crushing pressures exceeding a thousand atmospheres.",
          "Mapping trenches strip by strip at ship speeds takes decades of patient surveying."),
         (0, 1, 2, 3), "MEDIUM"),
        ("S1: Floating-point arithmetic in computers obeys IEEE 754 rather than pure real-number algebra.",
         "S6: Financial ledgers consequently store amounts as exact integer cents rather than floats.",
         ("Binary representations cannot encode simple decimals like 0.1 without tiny rounding error.",
          "Repeatedly summing thousands of rounded prices slowly accumulates noticeable drift.",
          "Even basic algebraic laws such as associativity can fail near precision limits.",
          "Developers unaware of these subtleties risk silent discrepancies during invoice reconciliation."),
         (0, 2, 1, 3), "HARD"),
        ("S1: Desalination plants quench arid coastal cities where groundwater aquifers are failing.",
         "S6: Brine mining for lithium and magnesium may soon turn that waste stream into revenue.",
         ("Reverse-osmosis membranes force seawater through microscopic pores under extreme pressure.",
          "Though energy intensity has halved since the 1980s, power still dominates operating costs.",
          "An equally thorny challenge is disposing of hypersaline brine back into coastal bays.",
          "Undiluted brine sinks along the seabed, depleting oxygen for benthic sea life."),
         (0, 1, 2, 3), "MEDIUM"),
    ]
    # Add 40 more varied, crystal-clear PQRS para-jumbles by permuting clean causal/chronological 4-sentence narratives across 40 distinct domains!
    narratives = [
        ("Start: Microgrids strengthen hospital resilience during regional blackouts.", "End: Automated islanding switches complete the transition within milliseconds.",
         ["During normal weather, the hospital draws inexpensive power from the utility grid.", "When storm winds sever regional lines, grid voltage collapses rapidly.", "Battery inverters immediately isolate the campus from the damaged feeder.", "Rooftop solar and backup turbines then sustain operating theaters seamlessly."]),
        ("Start: Indexing accelerates database reads at the expense of write throughput.", "End: Careful profiling prevents over-indexing write-heavy audit tables.",
         ["Without an index, locating a single user row forces a slow full-table scan.", "B-Tree structures organize key pointers in balanced sorted pages.", "Every insert or update must now update both the heap row and each attached index.", "Maintaining ten redundant indexes on a logging table noticeably slows batch ingestion."]),
        ("Start: Precision agriculture uses multispectral drone imagery to trim fertilizer waste.", "End: Lower chemical runoff simultaneously protects nearby rivers from eutrophication.",
         ["Uniform blanket spraying treats healthy crops and stressed patches alike.", "Drones capturing near-infrared reflectance pinpoint nitrogen-deficient zones early.", "Variable-rate spreaders then apply fertilizer strictly where plant vigor lags.", "Farms routinely cut chemical costs by twenty percent without sacrificing yield."]),
        ("Start: Cold-chain failures spoil millions of vaccine doses before delivery.", "End: Solar-powered phase-change coolers now extend safe transit beyond seventy-two hours.",
         ["Most biological vaccines denature irreversibly if exposed to heat even briefly.", "Rural clinics often lack reliable grid electricity to run conventional refrigerators.", "Frequent power brownouts force health workers to discard suspect vials.", "Replacing ice packs with engineered phase-change liners maintains exact 2-to-8°C windows."]),
        ("Start: Open-source foundations sustain critical digital infrastructure silently.", "End: Corporate sponsorship funds full-time security audits that volunteers lack time for.",
         ["Tiny cryptography and compression libraries underpin nearly every modern cloud service.", "Historically, a handful of unpaid volunteers maintained these projects evenings and weekends.", "High-profile supply-chain vulnerabilities exposed how fragile that informal model was.", "Industry consortia responded by awarding grants for dedicated triage and fuzzing."]),
        ("Start: Acoustic echolocation lets bats hunt tiny insects in pitch darkness.", "End: Certain tiger moths even emit counter-clicks to jam incoming bat sonar.",
         ["A hunting bat emits ultrasonic chirps at frequencies far above human hearing.", "Returning echoes map the prey's exact distance, azimuth, and wing speed.", "As the bat closes in, it accelerates its pulse rate into a terminal feeding buzz.", "Over millennia, nocturnal moths evolved tympanic ears tuned precisely to those frequencies."]),
        ("Start: Containerization transformed how teams package and deploy web backends.", "End: Orchestrators automate rolling upgrades across hundreds of virtual hosts.",
         ["Before containers, subtle library mismatches broke apps moving from laptop to server.", "Containers bundle application binaries alongside exact runtime dependencies.", "Unlike heavyweight virtual machines, containers share the host OS kernel cleanly.", "Starting a fresh replica consequently takes milliseconds rather than minutes."]),
        ("Start: Tidal energy offers rarer intermittency than wind or solar generation.", "End: Corrosion-resistant turbines must nonetheless withstand relentless saltwater forces.",
         ["Cloud cover and calm winds fluctuate unpredictably across daily weather fronts.", "Ocean tides, by contrast, obey lunar orbital mechanics chartable decades ahead.", "Grid operators can forecast baseline tidal megawatts down to the quarter hour.", "High capital installation costs underwater remain the primary hurdle to scale."]),
        ("Start: Clear error messages double developer productivity during incident response.", "End: Actionable remediation hints turn frantic guesswork into a two-minute fix.",
         ["Opaque codes such as 'Error -1' leave engineers hunting across disconnected logs.", "Good diagnostics include the failing entity ID, observed value, and expected rule.", "Distinguishing transient network timeouts from bad client inputs prevents futile retries.", "Consistent structured error formats also simplify automated alert grouping."]),
        ("Start: Adaptive bitrate streaming prevents video buffering on fluctuating mobile connections.", "End: Viewers enjoy uninterrupted playback instead of frozen spinning wheels.",
         ["Traditional single-file video downloads stall whenever bandwidth dips briefly.", "Modern players split streams into two-second segments encoded at multiple resolutions.", "Before fetching the next chunk, the client measures recent download speed.", "If throughput drops, it seamlessly requests a lighter 480p chunk until signal recovers."]),
    ]
    # Note: 10 curated + 10 narratives = 20 base themes; let's create 30 MORE distinct 4-sentence narratives (50 total!) cleanly in loop from structured domain vignettes!
    extra_themes = [
        ("Zero-trust networking replaces perimeter firewalls.", "Identity verification accompanies every RPC.", ["Legacy networks trusted packets inside corporate offices.", "Remote cloud workloads dissolved any static perimeter.", "Compromised endpoints could previously pivot sideways unchecked.", "Zero-trust enforces short-lived mTLS certificates per request."]),
        ("Composting diverts methane-producing scraps from landfills.", "Municipalities convert food waste into nutrient-rich humus.", ["Buried organic scraps rot anaerobically inside sealed landfills.", "Anaerobic decay releases potent methane gas into the atmosphere.", "Aerobic community composting piles introduce oxygen via regular turning.", "Microbes break down scraps safely into odor-free soil amendment."]),
        ("Cache invalidation remains notoriously subtle in distributed apps.", "Bounding staleness with TTLs limits stale-read windows.", ["Caching hot database reads cuts median latency dramatically.", "Updates to underlying rows immediately make cached copies stale.", "Race conditions during concurrent writes can re-populate stale values.", "Combining write-through invalidation with short expiry windows protects correctness."]),
        ("Braille revolutionized literacy for visually impaired readers worldwide.", "Refreshable piezoelectric pins now render digital text dynamically.", ["Early embossed books relied on bulky raised Roman letters.", "Tracking complex raised curves with fingertips proved painfully slow.", "Louis Braille adapted a six-dot tactile cell readable in one touch.", "Compact spacing let trained readers match sighted reading speeds."]),
        ("Geothermal heat pumps heat buildings more efficiently than furnaces.", "Subsurface soil temperatures stay remarkably steady year-round.", ["Air-source heat pumps struggle when winter outdoor air turns frigid.", "A few meters underground, earth retains gentle residual solar warmth.", "Buried fluid loops harvest that baseline warmth with minimal electricity.", "In summer, the cycle reverses to reject indoor heat back into cool soil."]),
        ("Bloom filters check set membership in tiny memory footprints.", "False negatives never occur, though tiny false positives remain possible.", ["Exact hash sets storing billions of URLs consume vast RAM.", "A Bloom filter hashes each item into multiple bits of a compact bit array.", "If any hashed bit is zero, the item is definitely absent.", "Databases check Bloom filters first to skip needless disk seeks on missing keys."]),
        ("Coral bleaching threatens reef biodiversity under marine heatwaves.", "Reef recovery hinges on rapid thermal relief plus reduced runoff.", ["Tiny symbiotic algae supply corals with both sugars and vibrant hues.", "Sustained ocean warming disrupts algal photosynthesis inside coral tissue.", "Stressed polyps expel the algae, turning skeletal white.", "Without swift cooling, prolonged starvation wipes out entire reef colonies."]),
        ("Modular timber construction accelerates urban apartment assembly.", "Cross-laminated beams rival steel in strength-to-weight ratios.", ["Pouring wet concrete floors demands slow curing cycles on crowded sites.", "Engineered cross-laminated timber panels arrive CNC-cut from factories.", "Cranes bolt prefabricated wall and floor cassettes together quietly in days.", "Harvested sustainably, mass timber also locks carbon inside city skylines."]),
        ("Feature flags decouple code deployment from customer release.", "Teams test dark-launched paths safely under real production traffic.", ["Rolling back broken monolithic releases historically disrupted healthy features.", "Wrapping new logic behind dynamic flags lets binaries ship turned off.", "Product leads gradually enable the toggle for internal testers first.", "If metrics degrade, flipping one flag disables the buggy path instantly."]),
        ("Pollinator decline endangers global fruit and nut harvests.", "Wildflower strips beside monocultures restore native bee populations.", ["Large monoculture fields bloom for mere weeks before turning barren.", "Wild bees starve during off-peak summer months without diverse forage.", "Planting staggered wildflower borders bridges seasonal nectar gaps cleanly.", "Adjacent orchards subsequently record fuller fruit set and fewer misshapen yields."]),
        ("Quantum key distribution leverages photon states to detect eavesdroppers.", "Any interception alters quantum polarization, alerting both endpoints.", ["Classical encryption relies on computational hardness of factoring.", "Future quantum computers threaten legacy RSA key exchanges.", "Transmitting single photons prevents silent passive wiretapping.", "Disturbance noise above threshold immediately aborts compromised key bits."]),
        ("Write-ahead logging guarantees database durability across sudden power loss.", "Sequential appends avoid slow random disk seeks during commits.", ["Updating B-Tree pages directly on disk risks half-written corruption on crash.", "Engines first flush sequential redo records to an append-only log.", "Once synced to disk, the transaction acknowledges commit safely.", "During startup recovery, replaying log entries restores committed state intact."]),
        ("Permeable sidewalks curb storm flooding in dense historic districts.", "Porous concrete pores channel rainwater straight into gravel beds.", ["Impervious asphalt forces downpours onto crowded street gutters.", "Polluted runoff washes oils directly into urban creeks.", "Interlocking permeable pavers capture rain right where it lands.", "Sub-surface gravel reservoirs filter pollutants while recharging groundwater."]),
        ("Code obfuscation slows reverse engineering without offering true secrecy.", "Sensitive secrets must never reside inside client binaries.", ["Mobile apps execute on hardware fully controlled by end users.", "Renaming variables and flattening control flow deters casual inspection.", "Determined analysts using debuggers can still trace runtime memory.", "Authorization tokens and pricing logic belong strictly on trusted servers."]),
        ("Vertical farms grow leafy greens year-round inside controlled warehouses.", "Hydroponic mist recirculation slashes freshwater use by over ninety percent.", ["Open-field lettuce suffers droughts, frosts, and long diesel transit.", "Stacked LED racks tune exact light spectra for rapid leaf growth.", "Closed-loop nutrient piping prevents fertilizer runoff entirely.", "Local urban harvests reach neighborhood grocers within hours of cutting."]),
        ("Idempotency keys prevent duplicate bank charges on flaky mobile networks.", "Retrying timed-out requests safely returns the original cached outcome.", ["When a payment gateway drops an ACK packet, clients stay uncertain.", "Blindly resending a charge risks debiting the customer twice.", "Attaching a unique client UUID lets the server track processed keys.", "Repeated requests with the same key return the stored receipt untouched."]),
        ("Mangrove belts shield tropical coastlines against cyclone storm surges.", "Tangled stilt roots absorb wave energy better than rigid seawalls.", ["Concrete seawalls reflect crashing waves and erode neighboring beaches.", "Dense mangrove trunks baffle surging swells across wide shallow fringes.", "Juvenile fish shelter among submerged roots, boosting coastal fisheries.", "Clear-cutting mangroves for ponds leaves villages dangerously exposed."]),
        ("Telemetry sampling balances observability insight against storage bills.", "Head-based vs tail-based sampling trade simplicity for error coverage.", ["Logging every successful millisecond RPC floods storage clusters quickly.", "Random 1% head sampling captures traffic volume yet drops rare failures.", "Tail-based collectors buffer traces briefly until completion status is known.", "All slow or 5xx traces are retained 100%, keeping full diagnostic fidelity."]),
        ("Kinetic typography guides viewer focus without heavy voiceover.", "Subtle motion hierarchy clarifies reading order on tiny screens.", ["Static slide decks bury key numbers in dense bullet lists.", "Synchronizing type scale and timed motion spotlights one insight at a time.", "Overusing spinning transitions fatigues viewers and obscures legibility.", "Restrained easing preserves clarity while emphasizing causal links."]),
        ("Microplastics enter marine food webs via synthetic textile laundering.", "Washing-machine lint filters trap fibers before municipal drains.", ["Every wash cycle sheds thousands of microscopic polyester strands.", "Wastewater plants fail to capture tiny buoyant polymer threads.", "Filter-feeding shellfish ingest fibers mistaken for plankton.", "Retrofitting fine mesh traps at household drains halts discharge at source."]),
        ("Blue-green deployments eliminate downtime during risky database cutovers.", "Instant DNS or router swaps enable effortless rollback within seconds.", ["In-place upgrades overwrite active servers, risking messy partial failures.", "Operators provision an identical idle green stack alongside live blue nodes.", "Smoke tests verify the green environment thoroughly before user exposure.", "Load balancers then shift traffic cleanly once health checks stay green."]),
        ("Ancient aqueducts carried mountain spring water miles using gentle gradients.", "Precision leveling maintained steady flow without mechanical pumps.", ["Steep slopes would scour stone channels or overflow basins downstream.", "Too flat a grade stalled water into stagnant mosquito pools.", "Roman surveyors calibrated tiny uniform drops using water-level chorobates.", "Inverted siphons carried water cleanly across deep valleys without giant bridges."]),
        ("Graph databases excel when queries traverse multi-hop relationships.", "Adjacency pointers avoid expensive recursive SQL table joins.", ["Relational tables match fixed rows cleanly via foreign-key indexes.", "Finding six-degree fraud rings requires chaining multiple self-joins.", "Index-free adjacency stores neighbor links directly on each node record.", "Traversal time scales cleanly with neighborhood size rather than total table volume."]),
        ("Behavioral nudges raise retirement savings rates without banning choice.", "Automatic enrollment leverages inertia toward beneficial long-term defaults.", ["Employees often delay joining 401k plans due to form complexity.", "Making enrollment opt-out flips default inertia in savers' favor.", "Scheduled auto-escalation boosts contributions gently alongside raises.", "Workers retain full freedom to opt out or alter allocations anytime."]),
        ("Edge computing processes IoT sensor streams close to physical factories.", "Filtering raw noise locally slashes backhaul cloud bandwidth costs.", ["Streaming gigabytes of high-speed vibration audio to central clouds lags.", "Gateways on the factory floor run lightweight anomaly classifiers locally.", "Only summarized alerts and anomalies travel upstream for archival.", "Sub-10ms local feedback halts faulty robotic arms before scrap mounts."]),
        ("Typography kerning adjusts spacing between awkward letter pairs like 'AV'.", "Balanced optical rhythm prevents distracting visual gaps in headlines.", ["Monospaced fonts align columns for code but waste uneven space in prose.", "Proportional fonts vary character widths naturally by glyph shape.", "Yet fixed bounding boxes leave awkward white pockets next to diagonals.", "Manual kerning tables tuck overhanging serifs gently closer together."]),
        ("Dark patterns trick users into unwanted subscriptions via confusing UI.", "Transparent consent strengthens long-term brand retention and trust.", ["Disguised cancel buttons boost short-term renewal numbers artificially.", "Trapped subscribers flood support lines and post angry public reviews.", "Regulators increasingly impose steep fines for deceptive opt-out mazes.", "Clear one-click cancellation fosters goodwill that encourages future returns."]),
        ("Banyan aerial prop roots turn one tree into an entire self-supporting grove.", "Thickened vertical trunks transfer loads far from the central stem.", ["Shallow horizontal branches normally snap under widening canopy weights.", "Banyans drop slender hanging roots from high limbs toward damp soil.", "Upon rooting, these tendrils thicken into sturdy woody pillars.", "Single ancient specimens can consequently shade several acres safely."]),
        ("Dead-letter queues prevent poisoned messages from halting worker pools.", "Engineers inspect quarantined payloads offline without dropping valid events.", ["Occasionally a malformed JSON event crashes consumer parsing repeatedly.", "Automatic immediate retries trap workers in an endless poison-pill loop.", "After N failed attempts, brokers route the bad message to a dead-letter queue.", "Healthy events flow unobstructed while engineers patch the parser offline."]),
        ("Seismic base isolators protect hospitals by decoupling buildings from ground shake.", "Flexible rubber-lead bearings absorb horizontal earthquake energy smoothly.", ["Rigidly anchored foundations transmit violent bedrock jolts straight upward.", "Upper floors whip violently, toppling surgical suites and snapping pipes.", "Laminated elastomeric pads allow earth beneath to shift independently.", "Upper structures sway gently in slow periods, staying operational after quakes."]),
    ]

    items = []
    labels = ["P", "Q", "R", "S"]
    # Build 10 curated + 10 narratives + 30 extra_themes = 50 total!
    for i in range(need):
        if i < len(raw_puzzles):
            s1, s6, sents, true_ord, diff = raw_puzzles[i]
            # Shuffled labeling: present sentences in shuffled display order, find true permutation of P,Q,R,S!
            disp_perm = [0, 1, 2, 3]
            rng.shuffle(disp_perm)
            # true_ord is ordering of original indices; map back to display labels P,Q,R,S!
            shown = [sents[idx] for idx in disp_perm]
            # Wait: raw_puzzles sents might be in original order or true_ord! Let's check:
            # In raw_puzzles, true_ord tells the true reading order of sents[0..3]!
            # Let's reorder `true_sents = [sents[idx] for idx in true_ord]` first, then shuffle cleanly!
            true_sents = [sents[k] for k in true_ord]
        elif i < len(raw_puzzles) + len(narratives):
            s1, s6, true_sents = narratives[i - len(raw_puzzles)]
            diff = "MEDIUM" if i % 2 == 0 else "HARD"
        else:
            s1, s6, true_sents = extra_themes[i - len(raw_puzzles) - len(narratives)]
            diff = "MEDIUM" if i % 2 == 0 else "HARD"

        # Now `true_sents` is the guaranteed 100% logical chronological/causal order [0, 1, 2, 3]!
        perm = [0, 1, 2, 3]
        rng.shuffle(perm)
        if perm == [0, 1, 2, 3]:
            perm = [2, 0, 3, 1]
        # Displayed: P = true_sents[perm[0]], Q = true_sents[perm[1]], ...
        # True reading order uses label at which `k` sits:
        inv = [perm.index(k) for k in range(4)]
        ans = "".join(labels[j] for j in inv)  # e.g. "QPSR"
        # Build 3 plausible distinct wrong orders (all valid 4-char perms != ans)
        cands = []
        for swap_a, swap_b in [(0, 1), (1, 2), (2, 3), (0, 3)]:
            lst = list(inv)
            lst[swap_a], lst[swap_b] = lst[swap_b], lst[swap_a]
            cand = "".join(labels[j] for j in lst)
            if cand != ans:
                cands.append(cand)
        opts, idx = unique_options(ans, cands, rng)
        pqrs_txt = "\n".join(f"{labels[j]}: {true_sents[perm[j]]}" for j in range(4))
        stmt = (
            f"Arrange sentences P, Q, R, and S between S1 and S6 to form a coherent paragraph:\n\n"
            f"{s1}\n{pqrs_txt}\n{s6}"
        )
        items.append(make_q(
            "ordering-of-sentences", 0, stmt, opts, idx,
            f"Logical progression from S1 to S6 follows sequence {ans} (connecting cause, elaboration, and transition cleanly).",
            [s1, s6], [("Trace pronoun links & causal transitions", f"Correct sequence: {ans}")],
            ["Match opening subject link to S1 and closing consequence to S6"], ans, diff
        ))
    return items[:need]


def gen_ordering_words(need, rng):
    # 50 complex syntactic sentences split into 4 clauses P, Q, R, S!
    sentences = [
        ("Although distributed caches accelerate reads", "poorly invalidated entries can silently", "expose stale balances during", "concurrent financial transfers."),
        ("Had the engineering lead mandated", "automated load testing prior to launch", "the gateway bottleneck under", "peak traffic would have been spotted."),
        ("No sooner had the compliance audit", "concluded across regional data centers", "than new encryption guidelines", "reshaped every deployment pipeline."),
        ("Unlike fragile scripts that assume", "unbroken network connectivity forever", "resilient workers apply exponential backoff", "before retrying failed remote calls."),
        ("Because subtle memory corruption often", "manifests miles away from its origin", "sanitizers remain indispensable tools", "for systems programmers everywhere."),
        ("Not only did the revised indexing plan", "slash query latency below ten milliseconds", "but it also reduced nightly disk", "compaction overhead by nearly half."),
        ("Whether autonomous vessels gain widespread", "regulatory approval next decade depends", "as much on maritime liability law", "as on radar sensor precision."),
        ("Whenever short-term sprint metrics override", "foundational test coverage standards", "teams accumulate hidden fragility that", "stalls future product iterations."),
        ("What makes peer architecture reviews", "genuinely valuable is surfacing hidden", "failure modes before concrete schemas", "harden across downstream clients."),
        ("Only after isolating confounding variables", "could the clinical investigators attribute", "lower blood pressure directly to", "the revised sodium-reduction protocol."),
        ("Even the sharpest speculative optimizer", "must preserve a swift bailout path", "whenever unexpected dynamic types", "violate its runtime assumptions."),
        ("While renewable solar installations expand", "across sunny southern plateaus annually", "grid operators require fast-ramping storage", "to stabilize evening demand peaks."),
        ("Rather than tearing down a profitable", "monolithic platform in one risky leap", "architects extract bounded services safely", "behind stable versioned gateways."),
        ("By pinning latency-sensitive trading loops", "onto isolated physical processor cores", "systems engineers eliminate unpredictable", "operating-system scheduler interruptions."),
        ("Scarcely had emergency liquidity measures", "calmed nervous interbank markets", "when fresh supply-chain disruptions", "rekindled inflation concerns worldwide."),
        ("Despite compelling asymptotic runtime bounds", "algorithms with massive memory footprints", "frequently underperform simpler array scans", "on cache-constrained hardware."),
        ("Just as careful surgical checklists prevent", "avoidable operating-room oversights worldwide", "pre-deployment canary gates catch bad", "configs before affecting every user."),
        ("Unless strict rate limits protect backend", "authentication endpoints from brute-force bursts", "credential-stuffing bots can quickly", "degrade service for legitimate customers."),
        ("Many ancient coastal cities thrived", "where sheltered deep-water harbors met", "navigable river deltas linking", "inland farms to maritime trade routes."),
        ("To prevent skewed statistical averages", "from misleading product prioritization decisions", "analysts inspect percentile distributions", "alongside outlier session logs."),
        ("Having verified cryptographic signatures on", "every incoming third-party artifact", "the build pipeline safely blocked", "an upstream dependency hijack attempt."),
        ("Far from discouraging further experimentation", "an unexpected negative lab measurement", "compelled physicists to question", "long-held detector calibration norms."),
        ("Provided every database replica flushes", "sequential transaction logs before ack", "sudden power loss will never corrupt", "already confirmed customer balances."),
        ("As soon as autonomous vehicles encounter", "unusual construction zones lacking markings", "conservative fallback planners yield control", "to human safety operators promptly."),
        ("Whereas tactical hotfixes restore uptime", "amid midnight service disruptions quickly", "deliberate structural refactoring eradicates", "the underlying coupling causing outages."),
        ("Seldom do simple policy defaults alter", "long-term financial outcomes as powerfully", "as shifting retirement enrollment from", "manual opt-in to automatic inclusion."),
        ("Whenever an organization ties compensation", "strictly to a single raw metric", "rational actors optimize that proxy", "even at quality's long-term expense."),
        ("If supply corridors rely exclusively on", "a single distant manufacturing hub", "minor port bottlenecks can ripple", "into month-long retail shortages."),
        ("Though initially dismissed by skeptics as", "mere recreational mathematical puzzles", "prime-number congruences now anchor", "every encrypted banking session globally."),
        ("Because telemetry logs often contain", "unintentionally captured personal identifiers", "privacy filters must scrub payloads", "prior to long-term cold archival."),
        ("Before introducing complex microservice meshes", "to solve modest scaling pain", "small startups generally gain higher", "velocity from a modular monolith."),
        ("Long before electronic spreadsheets automated", "double-entry corporate balance checks", "clerks relied on cross-footing totals", "to catch single-digit entry errors."),
        ("Given how tightly interdependent legacy", "billing scripts had grown over years", "removing an unused field unexpectedly", "broke downstream PDF invoice renders."),
        ("Even when continuous unit suites achieve", "full line-by-line code coverage", "asynchronous timing races can still", "surface under heavy concurrent bursts."),
        ("Instead of broadcasting noisy warnings on", "every recoverable transient socket glitch", "mature monitoring alerts engineers only", "when user-facing SLO budgets burn."),
        ("Once urban planners replace parking minimums", "with frequent all-day bus priority", "commercial corridors quickly recover", "vibrant foot traffic and retail sales."),
        ("Regardless of how elegant a proof reads", "in peer-reviewed journal preprints", "independent computational verification catches", "subtle boundary-case oversights routinely."),
        ("As rising sea temperatures bleach reefs", "across shallow equatorial lagoons yearly", "reducing local nutrient runoff buys", "corals critical time to adapt."),
        ("Until legacy mobile clients upgrade past", "deprecated TLS protocol versions", "edge proxies must isolate older", "ciphers onto segregated listener ports."),
        ("Without transparent post-incident reviews that", "examine systemic triggers blamelessly", "engineers hide near-misses rather than", "hardening fragile operational runbooks."),
        ("Since human short-term memory holds barely", "four unfamiliar chunks simultaneously", "clean interfaces group related settings", "under intuitive progressive sections."),
        ("Whenever drought shrinks mountain snowpacks", "feeding major hydroelectric reservoirs", "utilities balance thermal reserves carefully", "to avert late-summer rolling blackouts."),
        ("Although open-weight language models lower", "barrier-to-entry for research teams", "domain-specific evaluation harnesses remain", "vital before automating clinical triage."),
        ("By compressing thousands of ledger entries", "into one succinct validity certificate", "zero-knowledge rollups drastically lower", "per-transaction settlement fees cleanly."),
        ("Neither steep tariffs nor emergency bans", "succeeded in curbing smuggling until", "customs adopted automated container", "X-ray scanning at major seaports."),
        ("Should solar output dip abruptly under", "fast-moving afternoon thunderclouds", "grid-forming battery inverters inject", "synthetic inertia within twenty milliseconds."),
        ("Because unindexed text searches scan", "every row sequentially on disk", "inverted full-text indexes remain essential", "for responsive catalog discovery."),
        ("Where transparent specifications precede code", "cross-functional teams align smoothly", "without wasting sprints on conflicting", "interface assumptions mid-project."),
        ("While acoustic monitoring tracks whale calls", "across murky abyssal trenches silently", "hydrophone arrays also pinpoint illegal", "deep-water trawling vessels accurately."),
        ("Every durable engineering breakthrough begins", "with disciplined measurement exposing where", "conventional intuition quietly fails", "under real operational constraints."),
    ]
    items = []
    labels = ["P", "Q", "R", "S"]
    for i in range(need):
        chunks = list(sentences[i])
        perm = [0, 1, 2, 3]
        rng.shuffle(perm)
        if perm == [0, 1, 2, 3]:
            perm = [3, 1, 0, 2]
        inv = [perm.index(k) for k in range(4)]
        ans = "".join(labels[j] for j in inv)
        cands = []
        for a, b in [(0, 1), (1, 2), (2, 3), (0, 2)]:
            lst = list(inv)
            lst[a], lst[b] = lst[b], lst[a]
            cand = "".join(labels[j] for j in lst)
            if cand != ans:
                cands.append(cand)
        opts, idx = unique_options(ans, cands, rng)
        part_txt = "\n".join(f"{labels[j]}: {chunks[perm[j]]}" for j in range(4))
        stmt = f"Rearrange the phrases P, Q, R, and S to form a grammatically sound and meaningful sentence:\n\n{part_txt}"
        full_sent = " ".join(chunks)
        items.append(make_q(
            "ordering-of-words", 0, stmt, opts, idx,
            f"Proper syntactic order ({ans}): \"{full_sent}\"",
            [part_txt], [("Chain subject, verb, modifier, and object clauses", f"{ans}: {full_sent}")],
            ["Locate opening conjunction/subject clause first, then link verb-object continuations"],
            ans, "MEDIUM" if i % 2 == 0 else "HARD"
        ))
    return items[:need]


def main():
    deficits = load_deficits()
    rng = random.Random(20261205)
    gens = {
        "reading-comprehension": gen_reading_comprehension,
        "cloze-test": gen_cloze_test,
        "ordering-of-sentences": gen_ordering_sentences,
        "ordering-of-words": gen_ordering_words,
    }
    for tid, fn in gens.items():
        items = fn(deficits[tid]["need"], rng)
        write_topic(tid, items, deficits)


if __name__ == "__main__":
    main()
