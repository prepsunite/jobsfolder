# Stage 5 (SQL_WINDOW_FUNCTIONS) and Stage 6 (SQL_ADVANCED) — 20 Placement SQL Problems

STAGE_5_6_PROBLEMS = [
    # ── STAGE 5: WINDOW FUNCTIONS ────────────────────────────────────────────
    {
        "id": "sql-win-1",
        "topic_id": "sql-window-functions",
        "title": "Top 2 Highest-Paid Employees Per Department",
        "level": "MEDIUM",
        "category": "SQL_WINDOW_FUNCTIONS",
        "category_label": "DENSE_RANK() PARTITION BY",
        "ordered": True,
        "description": (
            "Write a SQL query using a window function to find employees who earn one of the **top 2 unique salaries** "
            "inside each department (`emp_salaries(emp_id, emp_name, dept_name, salary)`).\n\n"
            "Return `dept_name`, `emp_name`, `salary`, `sal_rank` ordered by `dept_name` ASC, `sal_rank` ASC, `emp_id` ASC."
        ),
        "constraints": ["Include ALL employees tied at rank 1 or rank 2", "Use DENSE_RANK() OVER (PARTITION BY dept_name ORDER BY salary DESC)"],
        "hints": ["Wrap DENSE_RANK() in a CTE, then filter WHERE sal_rank <= 2."],
        "company_tags": ["Amazon", "Google", "TCS Prime"],
        "explanation": "DENSE_RANK() preserves consecutive rank numbers (1, 1, 2) on salary ties so all tied earners at the top 2 unique salaries are kept.",
        "solution_sql": "WITH ranked AS (\n  SELECT emp_id,\n         emp_name,\n         dept_name,\n         salary,\n         DENSE_RANK() OVER (PARTITION BY dept_name ORDER BY salary DESC) AS sal_rank\n  FROM emp_salaries\n)\nSELECT dept_name, emp_name, salary, sal_rank\nFROM ranked\nWHERE sal_rank <= 2\nORDER BY dept_name ASC, sal_rank ASC, emp_id ASC;",
        "sample_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE emp_salaries (emp_id INT, emp_name TEXT, dept_name TEXT, salary INT);\n"
                "INSERT INTO emp_salaries VALUES (1,'Joe', 'IT',85000),(2,'Henry','Sales',80000),(3,'Sam','Sales',60000),(4,'Max','IT',90000),(5,'Janet','IT',69000),(6,'Randy','IT',85000);",
                "IT top-2 unique salaries = 90000 (Max) and 85000 (Joe, Randy); Janet excluded."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE emp_salaries (emp_id INT, emp_name TEXT, dept_name TEXT, salary INT);\n"
                "INSERT INTO emp_salaries VALUES (1,'Solo','HR',70000);",
                "Single employee gets rank 1."
            ),
        ],
        "hidden_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE emp_salaries (emp_id INT, emp_name TEXT, dept_name TEXT, salary INT);\n"
                "INSERT INTO emp_salaries VALUES (1,'A','Eng',100),(2,'B','Eng',100),(3,'C','Eng',90),(4,'D','Eng',80);",
                "Two employees tied at rank 1 -> rank 2 is 90 (C), NOT skipped as RANK() would!"
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE emp_salaries (emp_id INT, emp_name TEXT, dept_name TEXT, salary INT);\n"
                "INSERT INTO emp_salaries VALUES (2,'B','A',50),(1,'A','A',50);",
                "Tie ordering by emp_id ASC."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE emp_salaries (emp_id INT, emp_name TEXT, dept_name TEXT, salary INT);\n"
                "INSERT INTO emp_salaries VALUES (1,'X','Z',10),(2,'Y','A',20);",
                "Departments sorted alphabetically."
            ),
        ],
    },
    {
        "id": "sql-win-2",
        "topic_id": "sql-window-functions",
        "title": "Cumulative Daily Revenue Running Total",
        "level": "MEDIUM",
        "category": "SQL_WINDOW_FUNCTIONS",
        "category_label": "SUM() OVER Running Total",
        "ordered": True,
        "description": (
            "Given `daily_revenue(rev_date, revenue)` (unique `rev_date` per row), compute each day's running cumulative "
            "total revenue (`running_total`).\n\nReturn `rev_date`, `revenue`, `running_total` ordered by `rev_date` ASC."
        ),
        "constraints": ["Order chronologically by rev_date ASC"],
        "hints": ["SUM(revenue) OVER (ORDER BY rev_date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)."],
        "company_tags": ["Razorpay", "Flipkart", "Accenture"],
        "explanation": "Window frame UNBOUNDED PRECEDING TO CURRENT ROW sums all chronological days up through the current date.",
        "solution_sql": "SELECT rev_date,\n       revenue,\n       SUM(revenue) OVER (\n         ORDER BY rev_date ASC\n         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n       ) AS running_total\nFROM daily_revenue\nORDER BY rev_date ASC;",
        "sample_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE daily_revenue (rev_date TEXT, revenue INT);\n"
                "INSERT INTO daily_revenue VALUES ('2026-11-01',100),('2026-11-02',250),('2026-11-03',150);",
                "Running totals: 100 -> 350 -> 500."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE daily_revenue (rev_date TEXT, revenue INT);\n"
                "INSERT INTO daily_revenue VALUES ('2026-11-10',500),('2026-11-05',200);",
                "Input out of date order must be sorted prior to windowing."
            ),
        ],
        "hidden_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE daily_revenue (rev_date TEXT, revenue INT);\n"
                "INSERT INTO daily_revenue VALUES ('2026-01-01',0),('2026-01-02',100),('2026-01-03',0);",
                "Zero-revenue days carry forward running total."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE daily_revenue (rev_date TEXT, revenue INT);\n"
                "INSERT INTO daily_revenue VALUES ('2026-06-01',42);",
                "Single day returns 42."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE daily_revenue (rev_date TEXT, revenue INT);\n"
                "INSERT INTO daily_revenue VALUES ('2026-03-01',100),('2026-03-02',-30),('2026-03-03',50);",
                "Negative refund adjustment reduces running total cleanly."
            ),
        ],
    },
    {
        "id": "sql-win-3",
        "topic_id": "sql-window-functions",
        "title": "Warmer Temperature Days Using LAG()",
        "level": "MEDIUM",
        "category": "SQL_WINDOW_FUNCTIONS",
        "category_label": "LAG() Window Offset",
        "ordered": True,
        "description": (
            "Given `weather(id, record_date, temperature)`, find the `id`, `record_date`, and `temperature` of days "
            "whose temperature was strictly warmer than the **immediately previous calendar day** (`record_date - 1 day`) "
            "(beware gaps in dates!).\n\nOrder by `id` ASC."
        ),
        "constraints": ["Only compare against exact yesterday (1 calendar day prior), not just previous row if dates skip!"],
        "hints": ["Use LAG(record_date) OVER (ORDER BY record_date) and julianday(record_date) - julianday(prev_date) = 1."],
        "company_tags": ["Adobe", "Amazon", "TCS Digital"],
        "explanation": "Checking julianday difference = 1 prevents comparing Tuesday against Sunday when Monday is missing.",
        "solution_sql": "WITH lagged AS (\n  SELECT id,\n         record_date,\n         temperature,\n         LAG(record_date) OVER (ORDER BY record_date) AS prev_date,\n         LAG(temperature) OVER (ORDER BY record_date) AS prev_temp\n  FROM weather\n)\nSELECT id, record_date, temperature\nFROM lagged\nWHERE prev_date IS NOT NULL\n  AND ROUND(julianday(record_date) - julianday(prev_date)) = 1\n  AND temperature > prev_temp\nORDER BY id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE weather (id INT, record_date TEXT, temperature INT);\n"
                "INSERT INTO weather VALUES (1,'2026-01-01',10),(2,'2026-01-02',25),(3,'2026-01-03',20),(4,'2026-01-05',30);",
                "Jan 2 (25>10) passes; Jan 5 (30>20) FAILS because Jan 4 is missing!"
            ),
            (
                "CREATE TABLE weather (id INT, record_date TEXT, temperature INT);\n"
                "INSERT INTO weather VALUES (10,'2026-02-28',15),(11,'2026-03-01',18);",
                "Cross-month boundary Feb 28 -> Mar 1 works properly via julianday."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE weather (id INT, record_date TEXT, temperature INT);\n"
                "INSERT INTO weather VALUES (1,'2026-04-01',20),(2,'2026-04-02',20);",
                "Equal temperature excluded."
            ),
            (
                "CREATE TABLE weather (id INT, record_date TEXT, temperature INT);\n"
                "INSERT INTO weather VALUES (1,'2026-05-01',-10),(2,'2026-05-02',-5);",
                "Negative temperature improvement (-5 > -10)."
            ),
            (
                "CREATE TABLE weather (id INT, record_date TEXT, temperature INT);\n"
                "INSERT INTO weather VALUES (1,'2026-07-01',30);",
                "Single row -> empty."
            ),
        ],
    },
    {
        "id": "sql-win-4",
        "topic_id": "sql-window-functions",
        "title": "Latest Order Per Customer Using ROW_NUMBER",
        "level": "MEDIUM",
        "category": "SQL_WINDOW_FUNCTIONS",
        "category_label": "Latest-Record Deduplication",
        "ordered": True,
        "description": (
            "Return the most recent order (`order_id`, `customer_id`, `order_date`, `amount`) for each customer. "
            "If a customer placed multiple orders on the same latest date, pick the larger `order_id`.\n\n"
            "Order output by `customer_id` ASC."
        ),
        "constraints": ["Exactly 1 row per customer_id", "Break same-day ties by order_id DESC"],
        "hints": ["ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC, order_id DESC) AS rn."],
        "company_tags": ["Swiggy", "Flipkart", "Infosys SP"],
        "explanation": "Deterministic multi-column window ordering extracts each customer's exact latest order in one scan.",
        "solution_sql": "WITH ranked AS (\n  SELECT order_id, customer_id, order_date, amount,\n         ROW_NUMBER() OVER (\n           PARTITION BY customer_id\n           ORDER BY order_date DESC, order_id DESC\n         ) AS rn\n  FROM customer_tx\n)\nSELECT order_id, customer_id, order_date, amount\nFROM ranked\nWHERE rn = 1\nORDER BY customer_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE customer_tx (order_id INT, customer_id INT, order_date TEXT, amount INT);\n"
                "INSERT INTO customer_tx VALUES (1,10,'2026-10-01',200),(2,10,'2026-10-05',350),(3,10,'2026-10-05',410),(4,20,'2026-09-12',900);",
                "Customer 10 ties on Oct 5 -> order_id 3 wins over 2."
            ),
            (
                "CREATE TABLE customer_tx (order_id INT, customer_id INT, order_date TEXT, amount INT);\n"
                "INSERT INTO customer_tx VALUES (9,5,'2026-01-01',50);",
                "Single order."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE customer_tx (order_id INT, customer_id INT, order_date TEXT, amount INT);\n"
                "INSERT INTO customer_tx VALUES (1,2,'2026-01-02',10),(2,1,'2026-01-05',20);",
                "Ordered by customer_id ASC."
            ),
            (
                "CREATE TABLE customer_tx (order_id INT, customer_id INT, order_date TEXT, amount INT);\n"
                "INSERT INTO customer_tx VALUES (10,1,'2026-05-01',999),(5,1,'2026-06-01',10);",
                "Newer date wins even if order_id is smaller."
            ),
            (
                "CREATE TABLE customer_tx (order_id INT, customer_id INT, order_date TEXT, amount INT);\n"
                "INSERT INTO customer_tx VALUES (1,1,'2026-01-01',0);",
                "Zero amount allowed."
            ),
        ],
    },
    {
        "id": "sql-win-5",
        "topic_id": "sql-window-functions",
        "title": "3-Day Rolling Average Revenue",
        "level": "MEDIUM",
        "category": "SQL_WINDOW_FUNCTIONS",
        "category_label": "Moving Window Frame",
        "ordered": True,
        "description": (
            "Given contiguous daily entries in `daily_sales(sale_date, total_amount)` (one row per day), compute the "
            "3-day rolling average `moving_avg_3d = ROUND(AVG(...), 2)` including the current day and up to 2 preceding days.\n\n"
            "Return `sale_date`, `total_amount`, `moving_avg_3d` ordered by `sale_date` ASC."
        ),
        "constraints": ["Rows 1 and 2 average across 1 and 2 days respectively (standard SQL window frame)"],
        "hints": ["AVG(total_amount) OVER (ORDER BY sale_date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)."],
        "company_tags": ["Uber", "PayPal", "Goldman Sachs"],
        "explanation": "ROWS BETWEEN 2 PRECEDING AND CURRENT ROW defines a 3-row trailing moving window automatically shrinking at the boundary.",
        "solution_sql": "SELECT sale_date,\n       total_amount,\n       ROUND(AVG(total_amount) OVER (\n         ORDER BY sale_date ASC\n         ROWS BETWEEN 2 PRECEDING AND CURRENT ROW\n       ), 2) AS moving_avg_3d\nFROM daily_sales\nORDER BY sale_date ASC;",
        "sample_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE daily_sales (sale_date TEXT, total_amount INT);\n"
                "INSERT INTO daily_sales VALUES ('2026-10-01',100),('2026-10-02',200),('2026-10-03',300),('2026-10-04',400);",
                "Day1: 100.0, Day2: 150.0, Day3: 200.0, Day4: 300.0."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE daily_sales (sale_date TEXT, total_amount INT);\n"
                "INSERT INTO daily_sales VALUES ('2026-10-01',10),('2026-10-02',20),('2026-10-03',25);",
                "Non-integer average 55/3 = 18.33."
            ),
        ],
        "hidden_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE daily_sales (sale_date TEXT, total_amount INT);\n"
                "INSERT INTO daily_sales VALUES ('2026-01-01',500);",
                "Single row returns 500.0."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE daily_sales (sale_date TEXT, total_amount INT);\n"
                "INSERT INTO daily_sales VALUES ('2026-02-02',40),('2026-02-01',20);",
                "Unordered input sorted before windowing."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE daily_sales (sale_date TEXT, total_amount INT);\n"
                "INSERT INTO daily_sales VALUES ('2026-03-01',0),('2026-03-02',0),('2026-03-03',0);",
                "Zero amounts give 0.0."
            ),
        ],
    },
    {
        "id": "sql-win-6",
        "topic_id": "sql-window-functions",
        "title": "First Login Date & Device For Every Player",
        "level": "MEDIUM",
        "category": "SQL_WINDOW_FUNCTIONS",
        "category_label": "FIRST_VALUE / ROW_NUMBER Ranking",
        "ordered": True,
        "description": (
            "Given `player_logins(player_id, device_id, event_date, games_played)`, return each player's `player_id`, "
            "`first_login_date`, and the `first_device_id` used on that first login.\n\nOrder by `player_id` ASC."
        ),
        "constraints": ["At most 1 login per (player_id, event_date) guaranteed"],
        "hints": ["Rank per player_id ORDER BY event_date ASC using ROW_NUMBER() = 1."],
        "company_tags": ["Zynga", "Dream11", "Amazon"],
        "explanation": "Ranking rows per player chronologically cleanly pairs each player's earliest event_date with its corresponding device_id.",
        "solution_sql": "WITH ranked AS (\n  SELECT player_id,\n         event_date AS first_login_date,\n         device_id AS first_device_id,\n         ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY event_date ASC, device_id ASC) AS rn\n  FROM player_logins\n)\nSELECT player_id, first_login_date, first_device_id\nFROM ranked\nWHERE rn = 1\nORDER BY player_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE player_logins (player_id INT, device_id INT, event_date TEXT, games_played INT);\n"
                "INSERT INTO player_logins VALUES (1,2,'2026-03-01',5),(1,3,'2026-05-02',6),(2,1,'2026-06-25',1),(3,4,'2026-03-02',0);",
                "Player 1 first used device 2 on Mar 1 even if another row existed later."
            ),
            (
                "CREATE TABLE player_logins (player_id INT, device_id INT, event_date TEXT, games_played INT);\n"
                "INSERT INTO player_logins VALUES (2,9,'2026-01-10',0),(1,5,'2026-02-01',1);",
                "Ordered by player_id ASC."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE player_logins (player_id INT, device_id INT, event_date TEXT, games_played INT);\n"
                "INSERT INTO player_logins VALUES (1,5,'2026-01-01',0);",
                "Zero games_played still counts as first login."
            ),
            (
                "CREATE TABLE player_logins (player_id INT, device_id INT, event_date TEXT, games_played INT);\n"
                "INSERT INTO player_logins VALUES (7,2,'2026-09-05',1),(7,1,'2026-08-05',2);",
                "Earlier August date wins over Sept even though inserted second."
            ),
            (
                "CREATE TABLE player_logins (player_id INT, device_id INT, event_date TEXT, games_played INT);\n"
                "INSERT INTO player_logins VALUES (1,1,'2026-10-01',3),(1,2,'2026-10-02',4),(2,5,'2026-10-01',1);",
                "Two players sharing Oct 1 start date."
            ),
        ],
    },
    {
        "id": "sql-win-7",
        "topic_id": "sql-window-functions",
        "title": "Elevator Boarding Weight Limit Last Passenger",
        "level": "HARD",
        "category": "SQL_WINDOW_FUNCTIONS",
        "category_label": "Cumulative Weight Cutoff via Window",
        "ordered": True,
        "description": (
            "People wait in line (`turn` 1, 2, 3...) to board an elevator with max capacity `1000` kg in `boarding_queue(person_id, person_name, weight, turn)`.\n\n"
            "Write a SQL query returning the single `person_name` of the **last person who can board** without causing cumulative weight to exceed `1000`."
        ),
        "constraints": ["Return column: person_name", "First person always fits (<= 1000 kg)"],
        "hints": ["Compute running_weight = SUM(weight) OVER (ORDER BY turn), filter running_weight <= 1000, then ORDER BY turn DESC LIMIT 1."],
        "company_tags": ["Amazon", "Google", "Uber"],
        "explanation": "Cumulative window sum over boarding turn finds the frontier row right before weight exceeds 1000 kg.",
        "solution_sql": "WITH boarded AS (\n  SELECT person_name,\n         turn,\n         SUM(weight) OVER (ORDER BY turn ASC) AS total_weight\n  FROM boarding_queue\n)\nSELECT person_name\nFROM boarded\nWHERE total_weight <= 1000\nORDER BY turn DESC\nLIMIT 1;",
        "sample_cases": [
            (
                "CREATE TABLE boarding_queue (person_id INT, person_name TEXT, weight INT, turn INT);\n"
                "INSERT INTO boarding_queue VALUES (5,'Alice',250,1),(3,'Alex',350,2),(6,'John Cena',400,3),(2,'Marie',200,4),(4,'Bob',175,5),(1,'Winston',500,6);",
                "250+350+400 = 1000 exact -> John Cena boards last."
            ),
            (
                "CREATE TABLE boarding_queue (person_id INT, person_name TEXT, weight INT, turn INT);\n"
                "INSERT INTO boarding_queue VALUES (1,'Solo',1000,1),(2,'Next',1,2);",
                "Turn 1 hits exact 1000 limit."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE boarding_queue (person_id INT, person_name TEXT, weight INT, turn INT);\n"
                "INSERT INTO boarding_queue VALUES (1,'First',600,1),(2,'Second',500,2),(3,'Light',100,3);",
                "Queue stops once Second would push total to 1100; First stays as last boarder (Note: Light cannot skip ahead in strict FIFO turn order)."
            ),
            (
                "CREATE TABLE boarding_queue (person_id INT, person_name TEXT, weight INT, turn INT);\n"
                "INSERT INTO boarding_queue VALUES (1,'A',100,2),(2,'B',200,1);",
                "Turn order governs boarding, NOT person_id."
            ),
            (
                "CREATE TABLE boarding_queue (person_id INT, person_name TEXT, weight INT, turn INT);\n"
                "INSERT INTO boarding_queue VALUES (1,'All1',200,1),(2,'All2',200,2),(3,'All3',200,3);",
                "Everyone boards -> All3 is last."
            ),
        ],
    },
    {
        "id": "sql-win-8",
        "topic_id": "sql-window-functions",
        "title": "Numbers Appearing At Least 3 Times Consecutively",
        "level": "HARD",
        "category": "SQL_WINDOW_FUNCTIONS",
        "category_label": "LEAD & LAG Streak Detection",
        "ordered": True,
        "description": (
            "Given `logs(id, num)` ordered sequentially by `id`, find every distinct number (`consecutive_num`) that appears "
            "at least **three times consecutively** (adjacent `id` rows).\n\nOrder by `consecutive_num` ASC."
        ),
        "constraints": ["Ids may skip? Assume contiguous log sequence by id ordering via LAG/LEAD", "Return DISTINCT values"],
        "hints": ["Check WHERE num = LAG(num, 1) OVER (ORDER BY id) AND num = LAG(num, 2) OVER (ORDER BY id)."],
        "company_tags": ["Facebook", "Apple", "Microsoft"],
        "explanation": "Comparing each row against its preceding two rows using LAG(num, 1) and LAG(num, 2) detects 3+ consecutive runs cleanly.",
        "solution_sql": "WITH seq AS (\n  SELECT id,\n         num,\n         LAG(num, 1) OVER (ORDER BY id) AS prev1,\n         LAG(num, 2) OVER (ORDER BY id) AS prev2\n  FROM logs\n)\nSELECT DISTINCT num AS consecutive_num\nFROM seq\nWHERE num = prev1 AND num = prev2\nORDER BY consecutive_num ASC;",
        "sample_cases": [
            (
                "CREATE TABLE logs (id INT, num INT);\n"
                "INSERT INTO logs VALUES (1,1),(2,1),(3,1),(4,2),(5,1),(6,2),(7,2);",
                "1 appears at ids 1,2,3; 2 only twice consecutively."
            ),
            (
                "CREATE TABLE logs (id INT, num INT);\n"
                "INSERT INTO logs VALUES (1,5),(2,5),(3,5),(4,5);",
                "Four in a row still outputs 5 once."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE logs (id INT, num INT);\n"
                "INSERT INTO logs VALUES (1,1),(2,2),(3,1),(4,2),(5,1);",
                "Alternating values -> empty."
            ),
            (
                "CREATE TABLE logs (id INT, num INT);\n"
                "INSERT INTO logs VALUES (1,-3),(2,-3),(3,-3),(4,7),(5,7),(6,7);",
                "Negative and positive streaks sorted ASC."
            ),
            (
                "CREATE TABLE logs (id INT, num INT);\n"
                "INSERT INTO logs VALUES (1,NULL),(2,NULL),(3,NULL);",
                "NULL = NULL evaluates UNKNOWN in SQL, so NULL triplets do not falsely match."
            ),
        ],
    },
    {
        "id": "sql-win-9",
        "topic_id": "sql-window-functions",
        "title": "Department Pay Gap (Salary vs Next Highest)",
        "level": "HARD",
        "category": "SQL_WINDOW_FUNCTIONS",
        "category_label": "LEAD() Rank Gap Analysis",
        "ordered": True,
        "description": (
            "For each employee in `dept_comp(emp_id, dept_id, emp_name, salary)`, compute the gap `diff_from_higher_peer` "
            "between the **immediately higher** salary in the same department and their own salary "
            "(the top earner in each department gets `0`).\n\n"
            "Return `dept_id`, `emp_id`, `emp_name`, `salary`, `diff_from_higher_peer` ordered by `dept_id` ASC, `salary` DESC, `emp_id` ASC."
        ),
        "constraints": ["Compare against LAG(salary) OVER (PARTITION BY dept_id ORDER BY salary DESC, emp_id ASC)"],
        "hints": ["COALESCE(LAG(salary) OVER (PARTITION BY dept_id ORDER BY salary DESC, emp_id ASC) - salary, 0)."],
        "company_tags": ["Goldman Sachs", "Atlassian", "Walmart"],
        "explanation": "LAG over descending departmental salary exposes each employee's immediate higher neighbor, defaulting top earners to 0 via COALESCE.",
        "solution_sql": "SELECT dept_id,\n       emp_id,\n       emp_name,\n       salary,\n       COALESCE(LAG(salary) OVER (PARTITION BY dept_id ORDER BY salary DESC, emp_id ASC) - salary, 0) AS diff_from_higher_peer\nFROM dept_comp\nORDER BY dept_id ASC, salary DESC, emp_id ASC;",
        "sample_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE dept_comp (emp_id INT, dept_id INT, emp_name TEXT, salary INT);\n"
                "INSERT INTO dept_comp VALUES (1,10,'A',100),(2,10,'B',85),(3,10,'C',60),(4,20,'D',90);",
                "Dept 10: A=0, B=15, C=25; Dept 20: D=0."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE dept_comp (emp_id INT, dept_id INT, emp_name TEXT, salary INT);\n"
                "INSERT INTO dept_comp VALUES (1,1,'X',100),(2,1,'Y',100);",
                "Tied salaries yield diff 0 for both."
            ),
        ],
        "hidden_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE dept_comp (emp_id INT, dept_id INT, emp_name TEXT, salary INT);\n"
                "INSERT INTO dept_comp VALUES (5,2,'E',500);",
                "Single employee."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE dept_comp (emp_id INT, dept_id INT, emp_name TEXT, salary INT);\n"
                "INSERT INTO dept_comp VALUES (2,1,'B',70),(1,1,'A',70),(3,1,'C',40);",
                "Ordered deterministically on ties."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE dept_comp (emp_id INT, dept_id INT, emp_name TEXT, salary INT);\n"
                "INSERT INTO dept_comp VALUES (1,1,'A',200),(2,1,'B',199),(3,2,'C',300);",
                "Multi-department partitions stay isolated."
            ),
        ],
    },
    {
        "id": "sql-win-10",
        "topic_id": "sql-window-functions",
        "title": "Median Employee Salary Without Built-in Median",
        "level": "HARD",
        "category": "SQL_WINDOW_FUNCTIONS",
        "category_label": "ROW_NUMBER() + COUNT() Positional Median",
        "ordered": True,
        "description": (
            "Compute the **median** salary of each `company` in `company_salaries(emp_id, company, salary)`.\n"
            "If a company has an odd number of employees, pick the middle row (`(N+1)/2`); if even, return **both** middle rows "
            "(positions `N/2` and `N/2 + 1`), OR their average — specifically: return every middle employee row (`emp_id`, `company`, `salary`) "
            "whose sorted rank inside the company satisfies `rn IN ((total_cnt + 1) / 2, (total_cnt + 2) / 2)` (integer division).\n\n"
            "Order by `company` ASC, `salary` ASC, `emp_id` ASC."
        ),
        "constraints": ["Works identically for odd & even N via integer division", "Sort per company by salary ASC, emp_id ASC"],
        "hints": ["Select ROW_NUMBER() OVER (PARTITION BY company ORDER BY salary ASC, emp_id ASC) AS rn AND COUNT(*) OVER (PARTITION BY company) AS cnt."],
        "company_tags": ["Google", "Meta", "LeetCode Hard"],
        "explanation": "Integer division ((cnt + 1) / 2 and (cnt + 2) / 2) hits the exact single median index for odd cnt and both center indices for even cnt.",
        "solution_sql": "WITH ranked AS (\n  SELECT emp_id,\n         company,\n         salary,\n         ROW_NUMBER() OVER (PARTITION BY company ORDER BY salary ASC, emp_id ASC) AS rn,\n         COUNT(*) OVER (PARTITION BY company) AS cnt\n  FROM company_salaries\n)\nSELECT emp_id, company, salary\nFROM ranked\nWHERE rn BETWEEN (cnt + 1) / 2 AND (cnt + 2) / 2\nORDER BY company ASC, salary ASC, emp_id ASC;",
        "sample_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE company_salaries (emp_id INT, company TEXT, salary INT);\n"
                "INSERT INTO company_salaries VALUES (1,'A',2341),(2,'A',341),(3,'A',15),(4,'A',15314),(5,'A',451),(6,'A',513),(7,'B',15),(8,'B',13),(9,'B',1154),(10,'B',1345),(11,'B',1221);",
                "Company A (6 rows) -> positions 3 and 4; Company B (5 rows) -> position 3."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE company_salaries (emp_id INT, company TEXT, salary INT);\n"
                "INSERT INTO company_salaries VALUES (1,'Solo',500);",
                "1 row -> position 1 returned."
            ),
        ],
        "hidden_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE company_salaries (emp_id INT, company TEXT, salary INT);\n"
                "INSERT INTO company_salaries VALUES (1,'Even',10),(2,'Even',20);",
                "2 rows -> both positions 1 and 2 returned."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE company_salaries (emp_id INT, company TEXT, salary INT);\n"
                "INSERT INTO company_salaries VALUES (3,'Tie',50),(1,'Tie',50),(2,'Tie',50);",
                "3 equal rows -> middle emp_id 2 returned."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE company_salaries (emp_id INT, company TEXT, salary INT);\n"
                "INSERT INTO company_salaries VALUES (1,'X',100),(2,'X',200),(3,'X',300),(4,'X',400);",
                "Sorted 4 elements -> 200 and 300."
            ),
        ],
    },

    # ── STAGE 6: STRINGS, DATES, NULL EDGE CASES & PIVOTING ──────────────────
    {
        "id": "sql-adv-1",
        "topic_id": "sql-string-date-nulls",
        "title": "Normalize Candidate Names & Fix Email Formatting",
        "level": "BASIC",
        "category": "SQL_ADVANCED",
        "category_label": "String Normalization Functions",
        "ordered": True,
        "description": (
            "Write a SQL query to fix candidate display names (`proper_name`) in `raw_users(user_id, full_name)` where "
            "the first character is UPPERCASE and the rest of the characters are lowercase (trimmed of leading/trailing spaces).\n\n"
            "Return `user_id`, `proper_name` ordered by `user_id` ASC."
        ),
        "constraints": ["Use UPPER(SUBSTR(TRIM(full_name), 1, 1)) || LOWER(SUBSTR(TRIM(full_name), 2))"],
        "hints": ["Trim whitespace first using TRIM(full_name). Use || for string concatenation in SQLite."],
        "company_tags": ["TCS", "Infosys", "Wipro"],
        "explanation": "SQLite uses SUBSTR(str, 1, 1) (1-indexed) and || for concatenation after trimming leading/trailing spaces.",
        "solution_sql": "SELECT user_id,\n       UPPER(SUBSTR(TRIM(full_name), 1, 1)) || LOWER(SUBSTR(TRIM(full_name), 2)) AS proper_name\nFROM raw_users\nORDER BY user_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE raw_users (user_id INT, full_name TEXT);\n"
                "INSERT INTO raw_users VALUES (1,'aLICE'),(2,'  bOB '),(3,'CHARLIE');",
                "Alice, Bob, Charlie."
            ),
            (
                "CREATE TABLE raw_users (user_id INT, full_name TEXT);\n"
                "INSERT INTO raw_users VALUES (1,'x');",
                "Single character edge case -> 'X'."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE raw_users (user_id INT, full_name TEXT);\n"
                "INSERT INTO raw_users VALUES (2,'zOYA'),(1,'aARAV');",
                "Ordered by user_id ASC."
            ),
            (
                "CREATE TABLE raw_users (user_id INT, full_name TEXT);\n"
                "INSERT INTO raw_users VALUES (1,'   MEERA   ');",
                "Whitespace stripped from both sides."
            ),
            (
                "CREATE TABLE raw_users (user_id INT, full_name TEXT);\n"
                "INSERT INTO raw_users VALUES (1,'Dev');",
                "Already formatted passes unchanged."
            ),
        ],
    },
    {
        "id": "sql-adv-2",
        "topic_id": "sql-string-date-nulls",
        "title": "Patients With Specific Medical Condition Prefix",
        "level": "BASIC",
        "category": "SQL_ADVANCED",
        "category_label": "Delimited Token Pattern Matching",
        "ordered": True,
        "description": (
            "Given `patients(patient_id, patient_name, conditions)` where `conditions` contains space-separated codes "
            "(e.g. `'YFEV DIAB100 COUGH'`), return `patient_id`, `patient_name`, `conditions` for patients having Type I Diabetes "
            "(a token **starting with** `'DIAB1'`).\n\nOrder by `patient_id` ASC."
        ),
        "constraints": ["Match 'DIAB1%' at the start OR '% DIAB1%' mid-string; do NOT falsely match 'XDIAB1'!"],
        "hints": ["LIKE 'DIAB1%' OR LIKE '% DIAB1%', or pad with spaces: (' ' || COALESCE(conditions, '') || ' ') LIKE '% DIAB1%'."],
        "company_tags": ["Accenture", "Cognizant", "Deloitte"],
        "explanation": "Checking boundary spaces guarantees tokens like 'XDIAB1' inside another word are never falsely matched.",
        "solution_sql": "SELECT patient_id, patient_name, conditions\nFROM patients\nWHERE conditions LIKE 'DIAB1%'\n   OR conditions LIKE '% DIAB1%'\nORDER BY patient_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE patients (patient_id INT, patient_name TEXT, conditions TEXT);\n"
                "INSERT INTO patients VALUES (1,'Daniel','YFEV COUGH'),(2,'Alice',''),(3,'Bob','DIAB100 MYOP'),(4,'George','ACNE DIAB100'),(5,'Alain','DIAB201 XDIAB100');",
                "Bob & George match DIAB1; Alain has XDIAB100 (false prefix) -> excluded."
            ),
            (
                "CREATE TABLE patients (patient_id INT, patient_name TEXT, conditions TEXT);\n"
                "INSERT INTO patients VALUES (1,'S','SADIAB10');",
                "Suffix inside token must NOT match."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE patients (patient_id INT, patient_name TEXT, conditions TEXT);\n"
                "INSERT INTO patients VALUES (1,'NullCond',NULL),(2,'Ok','FLU DIAB1');",
                "NULL safely ignored; exact 'DIAB1' at end matches."
            ),
            (
                "CREATE TABLE patients (patient_id INT, patient_name TEXT, conditions TEXT);\n"
                "INSERT INTO patients VALUES (5,'B','DIAB1'),(2,'A','ASTHMA DIAB12');",
                "Sorted ascending."
            ),
            (
                "CREATE TABLE patients (patient_id INT, patient_name TEXT, conditions TEXT);\n"
                "INSERT INTO patients VALUES (1,'C','COUGH COLD FEVER');",
                "Zero matches -> empty."
            ),
        ],
    },
    {
        "id": "sql-adv-3",
        "topic_id": "sql-string-date-nulls",
        "title": "Comma-Separated Skills List Per Candidate (GROUP_CONCAT)",
        "level": "BASIC",
        "category": "SQL_ADVANCED",
        "category_label": "String Aggregation",
        "ordered": True,
        "description": (
            "Given `candidate_skills(candidate_id, skill)` (may contain duplicates), return each `candidate_id`, "
            "`num_skills`, and `skills_csv` — a comma-separated list (no spaces) of **unique** skills sorted **alphabetically ASC**.\n\n"
            "Order by `candidate_id` ASC."
        ),
        "constraints": ["Deduplicate duplicate (candidate_id, skill) rows", "Sort skills alphabetically inside GROUP_CONCAT"],
        "hints": ["Deduplicate & pre-sort rows in a CTE ordered by skill ASC before calling GROUP_CONCAT(skill, ',') in SQLite."],
        "company_tags": ["Zoho", "Capgemini", "Amazon"],
        "explanation": "Deduplicating with SELECT DISTINCT and sorting inside a subquery guarantees deterministic alphabetical CSV ordering in SQLite GROUP_CONCAT.",
        "solution_sql": "WITH uniq AS (\n  SELECT DISTINCT candidate_id, skill\n  FROM candidate_skills\n  ORDER BY candidate_id ASC, skill ASC\n)\nSELECT candidate_id,\n       COUNT(*) AS num_skills,\n       GROUP_CONCAT(skill, ',') AS skills_csv\nFROM uniq\nGROUP BY candidate_id\nORDER BY candidate_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE candidate_skills (candidate_id INT, skill TEXT);\n"
                "INSERT INTO candidate_skills VALUES (1,'SQL'),(1,'Python'),(1,'SQL'),(2,'Java'),(2,'C++');",
                "Candidate 1 -> 'Python,SQL' (count 2); Candidate 2 -> 'C++,Java' (count 2)."
            ),
            (
                "CREATE TABLE candidate_skills (candidate_id INT, skill TEXT);\n"
                "INSERT INTO candidate_skills VALUES (5,'React');",
                "Single skill without trailing comma."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE candidate_skills (candidate_id INT, skill TEXT);\n"
                "INSERT INTO candidate_skills VALUES (3,'Z'),(1,'A'),(1,'B'),(1,'A');",
                "Distinct dedupe on Candidate 1 + sorted candidate_id."
            ),
            (
                "CREATE TABLE candidate_skills (candidate_id INT, skill TEXT);\n"
                "INSERT INTO candidate_skills VALUES (1,'C'),(1,'B'),(1,'A');",
                "Alphabetical order A,B,C."
            ),
            (
                "CREATE TABLE candidate_skills (candidate_id INT, skill TEXT);",
                "Empty table -> 0 rows."
            ),
        ],
    },
    {
        "id": "sql-adv-4",
        "topic_id": "sql-string-date-nulls",
        "title": "Pivot Product Prices Across Stores (CASE Pivot)",
        "level": "MEDIUM",
        "category": "SQL_ADVANCED",
        "category_label": "Manual SQL Row-to-Column Pivot",
        "ordered": True,
        "description": (
            "Pivot `store_prices(product_id, store, price)` (where `store` is `'store1'`, `'store2'`, or `'store3'`) "
            "into one row per `product_id` with columns `product_id`, `store1`, `store2`, `store3` (`NULL` if not carried by that store).\n\n"
            "Order by `product_id` ASC."
        ),
        "constraints": ["Return NULL when a store doesn't list that product"],
        "hints": ["MAX(CASE WHEN store = 'store1' THEN price END) AS store1."],
        "company_tags": ["Flipkart", "Walmart", "TCS Digital"],
        "explanation": "Grouping by product_id with MAX(CASE WHEN ...) transposes narrow store rows cleanly into columns.",
        "solution_sql": "SELECT product_id,\n       MAX(CASE WHEN store = 'store1' THEN price END) AS store1,\n       MAX(CASE WHEN store = 'store2' THEN price END) AS store2,\n       MAX(CASE WHEN store = 'store3' THEN price END) AS store3\nFROM store_prices\nGROUP BY product_id\nORDER BY product_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE store_prices (product_id INT, store TEXT, price INT);\n"
                "INSERT INTO store_prices VALUES (0,'store1',95),(0,'store2',100),(0,'store3',105),(1,'store1',70),(1,'store3',80);",
                "Product 1 has store2 = NULL."
            ),
            (
                "CREATE TABLE store_prices (product_id INT, store TEXT, price INT);\n"
                "INSERT INTO store_prices VALUES (5,'store2',50);",
                "Single store populates store2 only."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE store_prices (product_id INT, store TEXT, price INT);\n"
                "INSERT INTO store_prices VALUES (2,'store3',0),(1,'store1',10);",
                "Zero price preserved cleanly as 0, not NULL."
            ),
            (
                "CREATE TABLE store_prices (product_id INT, store TEXT, price INT);",
                "Empty table -> 0 rows."
            ),
            (
                "CREATE TABLE store_prices (product_id INT, store TEXT, price INT);\n"
                "INSERT INTO store_prices VALUES (3,'store1',1),(3,'store2',2),(3,'store3',3);",
                "Full row populated."
            ),
        ],
    },
    {
        "id": "sql-adv-5",
        "topic_id": "sql-string-date-nulls",
        "title": "Next-Day Player Retention Percentage",
        "level": "HARD",
        "category": "SQL_ADVANCED",
        "category_label": "Cohort First-Day + D1 Retention",
        "ordered": True,
        "description": (
            "Compute the **Day-1 Retention Rate (`d1_retention_pct`)**: the percentage of players who logged back in "
            "**exactly 1 day after their very first login date**, rounded to 2 decimals (`0.0` if 0 players).\n\n"
            "Return a single column `d1_retention_pct`."
        ),
        "constraints": ["Only count players whose first_date + 1 day appears in game_activity", "Use MIN(event_date) per player"],
        "hints": ["CTE first_logins computes MIN(event_date) AS first_date per player; LEFT JOIN game_activity ON player_id AND date(first_date, '+1 day') = event_date."],
        "company_tags": ["Dream11", "Meta", "Razorpay"],
        "explanation": "Identifying each player's cohort signup date via MIN(event_date) then checking date(first_date, '+1 day') accurately measures Day-1 retention.",
        "solution_sql": "WITH first_logins AS (\n  SELECT player_id, MIN(event_date) AS first_date\n  FROM game_activity\n  GROUP BY player_id\n)\nSELECT COALESCE(\n  ROUND(100.0 * COUNT(DISTINCT a.player_id) / NULLIF(COUNT(DISTINCT f.player_id), 0), 2),\n  0.0\n) AS d1_retention_pct\nFROM first_logins f\nLEFT JOIN game_activity a\n  ON f.player_id = a.player_id\n AND a.event_date = date(f.first_date, '+1 day');",
        "sample_cases": [
            (
                "CREATE TABLE game_activity (player_id INT, event_date TEXT);\n"
                "INSERT INTO game_activity VALUES (1,'2026-03-01'),(1,'2026-03-02'),(2,'2026-03-01'),(3,'2026-03-02'),(3,'2026-03-05');",
                "Players 1,2,3 total (3); only Player 1 returned next day -> 33.33%."
            ),
            (
                "CREATE TABLE game_activity (player_id INT, event_date TEXT);\n"
                "INSERT INTO game_activity VALUES (1,'2026-01-31'),(1,'2026-02-01');",
                "Month rollover Jan 31 -> Feb 1 = 100.0%."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE game_activity (player_id INT, event_date TEXT);\n"
                "INSERT INTO game_activity VALUES (1,'2026-05-01'),(1,'2026-05-03');",
                "D2 login without D1 login -> 0.0%."
            ),
            (
                "CREATE TABLE game_activity (player_id INT, event_date TEXT);\n"
                "INSERT INTO game_activity VALUES (1,'2026-05-01'),(1,'2026-05-02'),(1,'2026-05-02');",
                "Duplicate D1 rows must not exceed 100.0%."
            ),
            (
                "CREATE TABLE game_activity (player_id INT, event_date TEXT);",
                "Empty table -> returns 0.0 safely."
            ),
        ],
    },
    {
        "id": "sql-adv-6",
        "topic_id": "sql-string-date-nulls",
        "title": "Consecutive Winning Streaks (Islands & Gaps)",
        "level": "HARD",
        "category": "SQL_ADVANCED",
        "category_label": "Islands & Gaps Grouping",
        "ordered": True,
        "description": (
            "Given match history `match_log(match_id, team_id, match_date, outcome)` (`'WIN'` or `'LOSS'`, unique dates per team), "
            "find each team's **longest consecutive WIN streak** (`longest_win_streak`), returning `0` if the team has zero wins.\n\n"
            "Return `team_id`, `longest_win_streak` ordered by `longest_win_streak` DESC, `team_id` ASC."
        ),
        "constraints": ["Include teams with 0 wins (longest_win_streak = 0)", "Consecutive means no LOSS between wins in match_date order"],
        "hints": ["Compute rn_all = ROW_NUMBER() OVER (PARTITION BY team_id ORDER BY match_date) minus rn_win = ROW_NUMBER() OVER (PARTITION BY team_id, outcome ORDER BY match_date) to group contiguous WIN streaks!"],
        "company_tags": ["Dream11", "Amazon", "Meta"],
        "explanation": "Subtracting an outcome-partitioned ROW_NUMBER from the overall chronological ROW_NUMBER assigns a constant island key to every uninterrupted run of WINs.",
        "solution_sql": "WITH seq AS (\n  SELECT team_id,\n         outcome,\n         ROW_NUMBER() OVER (PARTITION BY team_id ORDER BY match_date ASC) -\n         ROW_NUMBER() OVER (PARTITION BY team_id, outcome ORDER BY match_date ASC) AS grp\n  FROM match_log\n),\nwin_streaks AS (\n  SELECT team_id, grp, COUNT(*) AS streak_len\n  FROM seq\n  WHERE outcome = 'WIN'\n  GROUP BY team_id, grp\n),\nteams AS (\n  SELECT DISTINCT team_id FROM match_log\n)\nSELECT t.team_id,\n       COALESCE(MAX(w.streak_len), 0) AS longest_win_streak\nFROM teams t\nLEFT JOIN win_streaks w ON t.team_id = w.team_id\nGROUP BY t.team_id\nORDER BY longest_win_streak DESC, t.team_id ASC;",
        "sample_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE match_log (match_id INT, team_id INT, match_date TEXT, outcome TEXT);\n"
                "INSERT INTO match_log VALUES (1,1,'2026-01-01','WIN'),(2,1,'2026-01-02','WIN'),(3,1,'2026-01-03','LOSS'),(4,1,'2026-01-04','WIN'),(5,1,'2026-01-05','WIN'),(6,1,'2026-01-06','WIN'),(7,2,'2026-01-01','LOSS');",
                "Team 1 streaks: 2 then 3 -> longest = 3; Team 2 -> 0."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE match_log (match_id INT, team_id INT, match_date TEXT, outcome TEXT);\n"
                "INSERT INTO match_log VALUES (1,5,'2026-02-01','WIN');",
                "Single win -> 1."
            ),
        ],
        "hidden_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE match_log (match_id INT, team_id INT, match_date TEXT, outcome TEXT);\n"
                "INSERT INTO match_log VALUES (1,2,'2026-03-01','LOSS'),(2,1,'2026-03-01','LOSS');",
                "Both 0 sorted by team_id ASC."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE match_log (match_id INT, team_id INT, match_date TEXT, outcome TEXT);\n"
                "INSERT INTO match_log VALUES (1,1,'2026-04-03','WIN'),(2,1,'2026-04-02','LOSS'),(3,1,'2026-04-01','WIN');",
                "Out-of-order insertion must still evaluate chronologically."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE match_log (match_id INT, team_id INT, match_date TEXT, outcome TEXT);\n"
                "INSERT INTO match_log VALUES (1,1,'2026-05-01','WIN'),(2,1,'2026-05-10','WIN'),(3,1,'2026-05-20','WIN');",
                "Non-contiguous match dates still form streak 3 because no LOSS occurred in between."
            ),
        ],
    },
    {
        "id": "sql-adv-7",
        "topic_id": "sql-string-date-nulls",
        "title": "Duplicate Email Detection (Count >= 2)",
        "level": "BASIC",
        "category": "SQL_ADVANCED",
        "category_label": "Case-Insensitive Duplicate Audit",
        "ordered": True,
        "description": (
            "Write a query to detect all duplicate emails in `person_contacts(id, email)` ignoring case "
            "(e.g., `'A@x.com'` and `'a@x.com'` count as duplicates).\n\n"
            "Return `normalized_email` (lowercase) and `occurrences`, ordered by `occurrences` DESC, `normalized_email` ASC."
        ),
        "constraints": ["Ignore NULL emails", "Filter HAVING COUNT(*) >= 2"],
        "hints": ["GROUP BY LOWER(TRIM(email)) HAVING COUNT(*) >= 2."],
        "company_tags": ["TCS", "Wipro", "Cognizant"],
        "explanation": "Normalizing case and outer whitespace before GROUP BY exposes duplicate signups cleanly.",
        "solution_sql": "SELECT LOWER(TRIM(email)) AS normalized_email,\n       COUNT(*) AS occurrences\nFROM person_contacts\nWHERE email IS NOT NULL\nGROUP BY LOWER(TRIM(email))\nHAVING COUNT(*) >= 2\nORDER BY occurrences DESC, normalized_email ASC;",
        "sample_cases": [
            (
                "CREATE TABLE person_contacts (id INT, email TEXT);\n"
                "INSERT INTO person_contacts VALUES (1,'a@b.com'),(2,'c@d.com'),(3,'A@B.COM');",
                "'a@b.com' occurs twice."
            ),
            (
                "CREATE TABLE person_contacts (id INT, email TEXT);\n"
                "INSERT INTO person_contacts VALUES (1,'x@y.com'),(2,'z@y.com');",
                "All unique -> empty."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE person_contacts (id INT, email TEXT);\n"
                "INSERT INTO person_contacts VALUES (1,NULL),(2,NULL);",
                "NULLs must not group together as duplicate emails."
            ),
            (
                "CREATE TABLE person_contacts (id INT, email TEXT);\n"
                "INSERT INTO person_contacts VALUES (1,'b@x.com'),(2,'B@x.com'),(3,'a@x.com'),(4,'a@x.com');",
                "Equal counts sorted alphabetically."
            ),
            (
                "CREATE TABLE person_contacts (id INT, email TEXT);\n"
                "INSERT INTO person_contacts VALUES (1,' user@t.com'),(2,'USER@T.COM');",
                "Leading whitespace stripped before comparison."
            ),
        ],
    },
    {
        "id": "sql-adv-8",
        "topic_id": "sql-string-date-nulls",
        "title": "Human Traffic Of Stadium (3+ Adjacent IDs >= 100)",
        "level": "HARD",
        "category": "SQL_ADVANCED",
        "category_label": "Consecutive ID Islands >= Threshold",
        "ordered": True,
        "description": (
            "Given `stadium(id, visit_date, people)` with sequential `id` values (`1, 2, 3...`), display rows with "
            "`people >= 100` that belong to a run of **at least 3 consecutive `id`s** all having `people >= 100`.\n\n"
            "Return `id`, `visit_date`, `people` ordered by `visit_date` ASC."
        ),
        "constraints": ["Use island grouping id - ROW_NUMBER() OVER (ORDER BY id)", "Order by visit_date ASC"],
        "hints": ["Filter people >= 100, compute grp = id - ROW_NUMBER() OVER (ORDER BY id), keep groups with COUNT(*) OVER (PARTITION BY grp) >= 3."],
        "company_tags": ["Amazon", "Google", "LeetCode Hard"],
        "explanation": "Filtering to qualifying rows first makes `id - ROW_NUMBER()` constant across consecutive integer IDs so window COUNT(*) isolates runs >= 3.",
        "solution_sql": "WITH filtered AS (\n  SELECT id, visit_date, people,\n         id - ROW_NUMBER() OVER (ORDER BY id) AS grp\n  FROM stadium\n  WHERE people >= 100\n),\ngrouped AS (\n  SELECT id, visit_date, people,\n         COUNT(*) OVER (PARTITION BY grp) AS run_len\n  FROM filtered\n)\nSELECT id, visit_date, people\nFROM grouped\nWHERE run_len >= 3\nORDER BY visit_date ASC;",
        "sample_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE stadium (id INT, visit_date TEXT, people INT);\n"
                "INSERT INTO stadium VALUES (1,'2026-01-01',10),(2,'2026-01-02',109),(3,'2026-01-03',150),(4,'2026-01-04',99),(5,'2026-01-05',145),(6,'2026-01-06',1455),(7,'2026-01-07',199),(8,'2026-01-09',188);",
                "IDs 2,3 only length 2 -> excluded; IDs 5,6,7,8 consecutive -> all 4 returned."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE stadium (id INT, visit_date TEXT, people INT);\n"
                "INSERT INTO stadium VALUES (1,'2026-01-01',100),(2,'2026-01-02',100);",
                "Length 2 -> empty."
            ),
        ],
        "hidden_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE stadium (id INT, visit_date TEXT, people INT);\n"
                "INSERT INTO stadium VALUES (1,'2026-02-01',100),(2,'2026-02-02',100),(4,'2026-02-04',100);",
                "Gap at ID 3 breaks consecutive ID requirement -> empty."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE stadium (id INT, visit_date TEXT, people INT);\n"
                "INSERT INTO stadium VALUES (10,'2026-03-01',200),(11,'2026-03-02',200),(12,'2026-03-03',200);",
                "Starts at non-1 ID 10 -> works via id - ROW_NUMBER()."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE stadium (id INT, visit_date TEXT, people INT);\n"
                "INSERT INTO stadium VALUES (1,'2026-04-01',100),(2,'2026-04-02',99),(3,'2026-04-03',100),(4,'2026-04-04',100),(5,'2026-04-05',100);",
                "Only tail block 3,4,5 qualifies."
            ),
        ],
    },
    {
        "id": "sql-adv-9",
        "topic_id": "sql-string-date-nulls",
        "title": "Exchange Seats Adjacent Pair Swap",
        "level": "MEDIUM",
        "category": "SQL_ADVANCED",
        "category_label": "ID Arithmetic + Total Count Parity",
        "ordered": True,
        "description": (
            "In `seat(id, student)` (contiguous IDs `1..N`), swap the seat ID of every two consecutive students (`1 <-> 2`, `3 <-> 4`, ...). "
            "If `N` is odd, the last student keeps their original seat ID.\n\nReturn `id`, `student` ordered by swapped `id` ASC."
        ),
        "constraints": ["Contiguous IDs 1..N", "Odd tail ID stays unchanged"],
        "hints": ["Even id -> id - 1; odd id < max_id -> id + 1; odd id = max_id -> id."],
        "company_tags": ["Google", "Amazon", "Bloomberg"],
        "explanation": "CASE on id % 2 paired with MAX(id) OVER () computes the swapped seat number directly without self-joins.",
        "solution_sql": "WITH meta AS (\n  SELECT id, student, MAX(id) OVER () AS max_id\n  FROM seat\n)\nSELECT CASE\n         WHEN id % 2 = 1 AND id < max_id THEN id + 1\n         WHEN id % 2 = 0 THEN id - 1\n         ELSE id\n       END AS id,\n       student\nFROM meta\nORDER BY id ASC;",
        "sample_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE seat (id INT, student TEXT);\n"
                "INSERT INTO seat VALUES (1,'Abbot'),(2,'Doris'),(3,'Emerson'),(4,'Green'),(5,'Jeames');",
                "1<->2, 3<->4, 5 stays Jeames."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE seat (id INT, student TEXT);\n"
                "INSERT INTO seat VALUES (1,'Solo');",
                "Single odd student stays 1."
            ),
        ],
        "hidden_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE seat (id INT, student TEXT);\n"
                "INSERT INTO seat VALUES (1,'A'),(2,'B'),(3,'C'),(4,'D');",
                "Even total N swaps cleanly into B, A, D, C."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE seat (id INT, student TEXT);\n"
                "INSERT INTO seat VALUES (2,'B'),(1,'A'),(3,'C');",
                "Shuffled insert order still sorts swapped IDs ASC."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE seat (id INT, student TEXT);",
                "Empty table -> 0 rows."
            ),
        ],
    },
    {
        "id": "sql-adv-10",
        "topic_id": "sql-string-date-nulls",
        "title": "Exact-Day Overlapping Subscription Detector",
        "level": "HARD",
        "category": "SQL_ADVANCED",
        "category_label": "Date Interval Overlap Logic",
        "ordered": True,
        "description": (
            "Two users `u1` and `u2` (`u1 < u2`) in `user_plans(user_id, start_date, end_date)` had **at least 1 overlapping day** "
            "if `[u1.start_date, u1.end_date]` intersects `[u2.start_date, u2.end_date]` (treat `NULL` `end_date` as `'9999-12-31'`).\n\n"
            "Return all distinct overlapping pairs `user_a`, `user_b` (`user_a < user_b`) along with `overlap_days` (`1` if touching on 1 single boundary day).\n"
            "Order by `user_a` ASC, `user_b` ASC."
        ),
        "constraints": ["Inclusive start_date and end_date", "Overlap condition: start1 <= end2 AND start2 <= end1"],
        "hints": ["MIN_END = CASE WHEN e1 < e2 THEN e1 ELSE e2 END; MAX_START = CASE WHEN s1 > s2 THEN s1 ELSE s2 END; overlap_days = CAST(julianday(MIN_END) - julianday(MAX_START) + 1 AS INT)."],
        "company_tags": ["Netflix", "Stripe", "Salesforce"],
        "explanation": "Two closed intervals intersect iff max(start1, start2) <= min(end1, end2), and inclusive overlap days equal that difference + 1.",
        "solution_sql": "WITH norm AS (\n  SELECT user_id,\n         start_date,\n         COALESCE(end_date, '2099-12-31') AS eff_end\n  FROM user_plans\n)\nSELECT a.user_id AS user_a,\n       b.user_id AS user_b,\n       CAST(julianday(CASE WHEN a.eff_end < b.eff_end THEN a.eff_end ELSE b.eff_end END) -\n            julianday(CASE WHEN a.start_date > b.start_date THEN a.start_date ELSE b.start_date END) + 1 AS INT) AS overlap_days\nFROM norm a\nJOIN norm b ON a.user_id < b.user_id\nWHERE a.start_date <= b.eff_end\n  AND b.start_date <= a.eff_end\nORDER BY user_a ASC, user_b ASC;",
        "sample_cases": [
            (
                "CREATE TABLE user_plans (user_id INT, start_date TEXT, end_date TEXT);\n"
                "INSERT INTO user_plans VALUES (1,'2026-01-01','2026-01-10'),(2,'2026-01-08','2026-01-15'),(3,'2026-01-11','2026-01-20');",
                "User 1 & 2 overlap 3 days (8,9,10); User 2 & 3 overlap 5 days (11..15); User 1 & 3 disjoint."
            ),
            (
                "CREATE TABLE user_plans (user_id INT, start_date TEXT, end_date TEXT);\n"
                "INSERT INTO user_plans VALUES (1,'2026-02-01','2026-02-05'),(2,'2026-02-05','2026-02-09');",
                "Touch on single boundary day Feb 5 -> overlap_days = 1."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE user_plans (user_id INT, start_date TEXT, end_date TEXT);\n"
                "INSERT INTO user_plans VALUES (1,'2026-03-01','2026-03-05'),(2,'2026-03-06','2026-03-10');",
                "Adjacent disjoint days -> empty."
            ),
            (
                "CREATE TABLE user_plans (user_id INT, start_date TEXT, end_date TEXT);\n"
                "INSERT INTO user_plans VALUES (1,'2026-01-01',NULL),(2,'2026-06-01','2026-06-10');",
                "Ongoing NULL end_date covers all 10 days of User 2."
            ),
            (
                "CREATE TABLE user_plans (user_id INT, start_date TEXT, end_date TEXT);\n"
                "INSERT INTO user_plans VALUES (5,'2026-04-01','2026-04-30'),(2,'2026-04-10','2026-04-12');",
                "Smaller user_id 2 becomes user_a even if inserted second."
            ),
        ],
    },
]
