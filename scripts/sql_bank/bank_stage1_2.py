# Stage 1 (SQL_SELECT) and Stage 2 (SQL_AGGREGATION) — 20 Placement SQL Problems

STAGE_1_2_PROBLEMS = [
    # ── STAGE 1: SELECT, FILTERING & SORTING ─────────────────────────────────
    {
        "id": "sql-sel-1",
        "topic_id": "sql-select-basics",
        "title": "Senior Engineers Above Salary Threshold",
        "level": "BASIC",
        "category": "SQL_SELECT",
        "category_label": "Filtering & Multi-Predicate WHERE",
        "ordered": True,
        "description": (
            "Write a SQL query to return `emp_id`, `full_name`, and `salary` of employees in the `'Engineering'` "
            "department who have `years_exp >= 4` and `salary > 85000`.\n\n"
            "Return results sorted by `salary` DESC, then `emp_id` ASC."
        ),
        "constraints": ["Return columns: emp_id, full_name, salary", "Sort by salary DESC, emp_id ASC"],
        "hints": ["Combine conditions in WHERE using AND.", "Use ORDER BY salary DESC, emp_id ASC for tie-breaking."],
        "company_tags": ["TCS Digital", "Infosys", "Accenture"],
        "explanation": "Filter rows on department, experience, and salary in WHERE, then sort descending by salary with emp_id ascending for deterministic ties.",
        "solution_sql": "SELECT emp_id, full_name, salary\nFROM employees\nWHERE department = 'Engineering'\n  AND years_exp >= 4\n  AND salary > 85000\nORDER BY salary DESC, emp_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE employees (emp_id INT, full_name TEXT, department TEXT, years_exp INT, salary INT);\n"
                "INSERT INTO employees VALUES (101,'Aarav','Engineering',5,95000),(102,'Diya','Engineering',3,92000),(103,'Kabir','HR',6,90000),(104,'Meera','Engineering',6,110000),(105,'Rohan','Engineering',4,85000);",
                "Standard mix of departments, tenure, and salary boundary."
            ),
            (
                "CREATE TABLE employees (emp_id INT, full_name TEXT, department TEXT, years_exp INT, salary INT);\n"
                "INSERT INTO employees VALUES (1,'Ananya','Engineering',4,90000),(2,'Vikram','Engineering',7,90000),(3,'Neha','Sales',5,120000);",
                "Tie on salary resolved by emp_id ASC."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE employees (emp_id INT, full_name TEXT, department TEXT, years_exp INT, salary INT);\n"
                "INSERT INTO employees VALUES (10,'Zoya','Engineering',2,100000),(11,'Aman','Marketing',8,150000);",
                "Zero qualifying rows returns empty table."
            ),
            (
                "CREATE TABLE employees (emp_id INT, full_name TEXT, department TEXT, years_exp INT, salary INT);\n"
                "INSERT INTO employees VALUES (5,'Esha','Engineering',4,85001),(6,'Karan','Engineering',4,85000);",
                "Strict > 85000 boundary check."
            ),
            (
                "CREATE TABLE employees (emp_id INT, full_name TEXT, department TEXT, years_exp INT, salary INT);\n"
                "INSERT INTO employees VALUES (20,'Siddharth','Engineering',10,140000),(19,'Priya','Engineering',5,140000),(21,'Tara','Engineering',4,99000);",
                "Equal top salaries sorted by emp_id ascending."
            ),
        ],
    },
    {
        "id": "sql-sel-2",
        "topic_id": "sql-select-basics",
        "title": "Unique Active Cities Alphabetically",
        "level": "BASIC",
        "category": "SQL_SELECT",
        "category_label": "DISTINCT & Sorting",
        "ordered": True,
        "description": (
            "Write a SQL query to find all unique `city` names from the `warehouses` table where `is_active = 1` "
            "and `capacity > 0`.\n\nReturn a single column `city` ordered alphabetically (`ASC`)."
        ),
        "constraints": ["Return column: city", "Exclude duplicates, inactive rows, and capacity <= 0"],
        "hints": ["Use SELECT DISTINCT city.", "Filter both is_active = 1 and capacity > 0 before ordering."],
        "company_tags": ["Wipro", "Cognizant", "Capgemini"],
        "explanation": "SELECT DISTINCT deduplicates matching active warehouse cities and ORDER BY city ASC sorts alphabetically.",
        "solution_sql": "SELECT DISTINCT city\nFROM warehouses\nWHERE is_active = 1 AND capacity > 0\nORDER BY city ASC;",
        "sample_cases": [
            (
                "CREATE TABLE warehouses (wh_id INT, city TEXT, is_active INT, capacity INT);\n"
                "INSERT INTO warehouses VALUES (1,'Pune',1,500),(2,'Bengaluru',1,800),(3,'Pune',1,200),(4,'Delhi',0,400),(5,'Chennai',1,0);",
                "Deduplicates Pune while excluding inactive Delhi and zero-capacity Chennai."
            ),
            (
                "CREATE TABLE warehouses (wh_id INT, city TEXT, is_active INT, capacity INT);\n"
                "INSERT INTO warehouses VALUES (1,'Mumbai',1,100),(2,'Hyderabad',1,300);",
                "Alphabetical ordering."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE warehouses (wh_id INT, city TEXT, is_active INT, capacity INT);\n"
                "INSERT INTO warehouses VALUES (1,'Kolkata',0,900),(2,'Jaipur',1,-5);",
                "No valid active positive-capacity warehouse."
            ),
            (
                "CREATE TABLE warehouses (wh_id INT, city TEXT, is_active INT, capacity INT);\n"
                "INSERT INTO warehouses VALUES (1,'Noida',1,10),(2,'Noida',0,50),(3,'Noida',1,20);",
                "Single distinct city across active and inactive rows."
            ),
            (
                "CREATE TABLE warehouses (wh_id INT, city TEXT, is_active INT, capacity INT);\n"
                "INSERT INTO warehouses VALUES (1,'Ahmedabad',1,1),(2,'Surat',1,1),(3,'Ahmedabad',1,5);",
                "Minimum positive capacity of 1 included."
            ),
        ],
    },
    {
        "id": "sql-sel-3",
        "topic_id": "sql-select-basics",
        "title": "Products Missing Discount Or Low Stock",
        "level": "BASIC",
        "category": "SQL_SELECT",
        "category_label": "NULL Handling & OR Logic",
        "ordered": True,
        "description": (
            "Write a query to retrieve `product_id`, `product_name`, and `stock` for all products where either "
            "`discount_pct IS NULL` OR `stock < 10`, AND `discontinued = 0`.\n\nOrder by `product_id` ASC."
        ),
        "constraints": ["Remember SQL operator precedence: AND binds tighter than OR", "Use parentheses around OR conditions"],
        "hints": ["Never write discount_pct = NULL; use IS NULL.", "Wrap (discount_pct IS NULL OR stock < 10) in parentheses."],
        "company_tags": ["Amazon", "Flipkart", "Accenture"],
        "explanation": "Parentheses ensure discontinued = 0 applies to both branches of the OR predicate.",
        "solution_sql": "SELECT product_id, product_name, stock\nFROM products\nWHERE discontinued = 0\n  AND (discount_pct IS NULL OR stock < 10)\nORDER BY product_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE products (product_id INT, product_name TEXT, discount_pct INT, stock INT, discontinued INT);\n"
                "INSERT INTO products VALUES (1,'Mouse',NULL,25,0),(2,'Keyboard',10,5,0),(3,'Monitor',15,20,0),(4,'Cable',NULL,3,1);",
                "Product 4 is excluded because discontinued = 1."
            ),
            (
                "CREATE TABLE products (product_id INT, product_name TEXT, discount_pct INT, stock INT, discontinued INT);\n"
                "INSERT INTO products VALUES (7,'SSD',0,10,0),(8,'RAM',NULL,10,0);",
                "Boundary stock = 10 excluded unless discount_pct IS NULL."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE products (product_id INT, product_name TEXT, discount_pct INT, stock INT, discontinued INT);\n"
                "INSERT INTO products VALUES (1,'A',0,50,1),(2,'B',5,9,0),(3,'C',0,0,0);",
                "Operator precedence trap check: discontinued = 1 row with NULL or low stock."
            ),
            (
                "CREATE TABLE products (product_id INT, product_name TEXT, discount_pct INT, stock INT, discontinued INT);\n"
                "INSERT INTO products VALUES (1,'X',20,10,0);",
                "Empty result set."
            ),
            (
                "CREATE TABLE products (product_id INT, product_name TEXT, discount_pct INT, stock INT, discontinued INT);\n"
                "INSERT INTO products VALUES (5,'Stand',NULL,0,0),(2,'Hub',NULL,9,0);",
                "Sorted ascending by product_id."
            ),
        ],
    },
    {
        "id": "sql-sel-4",
        "topic_id": "sql-select-basics",
        "title": "Top 3 Fastest Delivered Express Orders",
        "level": "BASIC",
        "category": "SQL_SELECT",
        "category_label": "ORDER BY & LIMIT",
        "ordered": True,
        "description": (
            "Write a SQL query to return the top `3` fastest delivered `'EXPRESS'` orders (`status = 'DELIVERED'` and `shipping_mode = 'EXPRESS'`).\n\n"
            "Return `order_id`, `customer_name`, and `delivery_mins`, ordered by `delivery_mins` ASC and `order_id` ASC."
        ),
        "constraints": ["Return at most 3 rows", "Columns: order_id, customer_name, delivery_mins"],
        "hints": ["Filter status and shipping_mode first.", "Apply ORDER BY delivery_mins ASC, order_id ASC LIMIT 3."],
        "company_tags": ["Swiggy", "Zomato", "Deloitte"],
        "explanation": "Filters delivered express orders, resolves identical delivery times deterministically via order_id, and caps output to 3 rows.",
        "solution_sql": "SELECT order_id, customer_name, delivery_mins\nFROM deliveries\nWHERE status = 'DELIVERED' AND shipping_mode = 'EXPRESS'\nORDER BY delivery_mins ASC, order_id ASC\nLIMIT 3;",
        "sample_cases": [
            (
                "CREATE TABLE deliveries (order_id INT, customer_name TEXT, shipping_mode TEXT, status TEXT, delivery_mins INT);\n"
                "INSERT INTO deliveries VALUES (10,'Riya','EXPRESS','DELIVERED',22),(11,'Sam','STANDARD','DELIVERED',15),(12,'Adi','EXPRESS','DELIVERED',18),(13,'Kiran','EXPRESS','CANCELLED',10),(14,'Dev','EXPRESS','DELIVERED',22),(15,'Nia','EXPRESS','DELIVERED',30);",
                "Excludes STANDARD and CANCELLED orders; ties at 22 mins broken by order_id."
            ),
            (
                "CREATE TABLE deliveries (order_id INT, customer_name TEXT, shipping_mode TEXT, status TEXT, delivery_mins INT);\n"
                "INSERT INTO deliveries VALUES (1,'A','EXPRESS','DELIVERED',12),(2,'B','EXPRESS','DELIVERED',14);",
                "Fewer than 3 qualifying rows returns all available matches."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE deliveries (order_id INT, customer_name TEXT, shipping_mode TEXT, status TEXT, delivery_mins INT);\n"
                "INSERT INTO deliveries VALUES (5,'A','EXPRESS','DELIVERED',20),(3,'B','EXPRESS','DELIVERED',20),(4,'C','EXPRESS','DELIVERED',20),(1,'D','EXPRESS','DELIVERED',20);",
                "All four tied on delivery_mins -> smallest 3 order_ids returned."
            ),
            (
                "CREATE TABLE deliveries (order_id INT, customer_name TEXT, shipping_mode TEXT, status TEXT, delivery_mins INT);\n"
                "INSERT INTO deliveries VALUES (1,'A','STANDARD','DELIVERED',5);",
                "No express orders returns 0 rows."
            ),
            (
                "CREATE TABLE deliveries (order_id INT, customer_name TEXT, shipping_mode TEXT, status TEXT, delivery_mins INT);\n"
                "INSERT INTO deliveries VALUES (9,'A','EXPRESS','DELIVERED',45),(8,'B','EXPRESS','DELIVERED',19),(7,'C','EXPRESS','DELIVERED',19),(6,'D','EXPRESS','IN_TRANSIT',5);",
                "Ignores IN_TRANSIT."
            ),
        ],
    },
    {
        "id": "sql-sel-5",
        "topic_id": "sql-select-basics",
        "title": "Candidates With Valid Gmail Or Outlook Domain",
        "level": "BASIC",
        "category": "SQL_SELECT",
        "category_label": "LIKE Pattern Matching",
        "ordered": True,
        "description": (
            "Write a SQL query to find `candidate_id`, `email` for candidates whose email ends with `'@gmail.com'` or `'@outlook.com'` "
            "(case-insensitive) and does NOT contain any spaces.\n\nOrder by `candidate_id` ASC."
        ),
        "constraints": ["Return columns: candidate_id, email", "Exclude emails containing spaces"],
        "hints": ["Use LOWER(email) LIKE '%@gmail.com' OR LOWER(email) LIKE '%@outlook.com'.", "Check email NOT LIKE '% %'."],
        "company_tags": ["Infosys", "TCS Ninja", "Wipro"],
        "explanation": "Normalizing case with LOWER ensures '@GMAIL.COM' matches while NOT LIKE '% %' filters malformed whitespace emails.",
        "solution_sql": "SELECT candidate_id, email\nFROM candidates\nWHERE email NOT LIKE '% %'\n  AND (LOWER(email) LIKE '%@gmail.com' OR LOWER(email) LIKE '%@outlook.com')\nORDER BY candidate_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE candidates (candidate_id INT, email TEXT);\n"
                "INSERT INTO candidates VALUES (1,'riya@gmail.com'),(2,'aman@yahoo.com'),(3,'NEHA@OUTLOOK.COM'),(4,'bad email@gmail.com');",
                "Row 4 has a space and is excluded; uppercase row 3 matches."
            ),
            (
                "CREATE TABLE candidates (candidate_id INT, email TEXT);\n"
                "INSERT INTO candidates VALUES (10,'x@gmail.com.fake'),(11,'y@outlook.com');",
                "Suffix anchor prevents matching '.fake'."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE candidates (candidate_id INT, email TEXT);\n"
                "INSERT INTO candidates VALUES (1,'a@gmail.com'),(2,'b@company.in'),(3,'c@Outlook.Com');",
                "Mixed-case domain match."
            ),
            (
                "CREATE TABLE candidates (candidate_id INT, email TEXT);\n"
                "INSERT INTO candidates VALUES (5,'@gmail.com'),(6,'user@gmail.com ');",
                "Trailing space excluded by NOT LIKE '% %'."
            ),
            (
                "CREATE TABLE candidates (candidate_id INT, email TEXT);\n"
                "INSERT INTO candidates VALUES (1,'test@proton.me');",
                "Empty output when no domain matches."
            ),
        ],
    },
    {
        "id": "sql-sel-6",
        "topic_id": "sql-select-basics",
        "title": "Bestselling Tech Books In Mid-Price Range",
        "level": "BASIC",
        "category": "SQL_SELECT",
        "category_label": "BETWEEN, IN & Multi-Column Sort",
        "ordered": True,
        "description": (
            "Find `book_id`, `title`, `rating`, `price` of books whose `genre IN ('SQL', 'Algorithms', 'Systems')`, "
            "`price BETWEEN 300 AND 800`, and `rating >= 4.2`.\n\nSort by `rating` DESC, `price` ASC, `book_id` ASC."
        ),
        "constraints": ["Inclusive price bounds 300..800", "Sort rating DESC, price ASC, book_id ASC"],
        "hints": ["BETWEEN is inclusive in SQL.", "Filter all three predicates in WHERE."],
        "company_tags": ["Cognizant", "Capgemini", "Zoho"],
        "explanation": "Applies IN and inclusive BETWEEN predicates, then orders highest rated and lowest priced first.",
        "solution_sql": "SELECT book_id, title, rating, price\nFROM books\nWHERE genre IN ('SQL', 'Algorithms', 'Systems')\n  AND price BETWEEN 300 AND 800\n  AND rating >= 4.2\nORDER BY rating DESC, price ASC, book_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE books (book_id INT, title TEXT, genre TEXT, price INT, rating REAL);\n"
                "INSERT INTO books VALUES (1,'SQL Mastery','SQL',450,4.6),(2,'DSA Core','Algorithms',300,4.6),(3,'OS Internals','Systems',800,4.2),(4,'Fiction Novel','Fiction',400,4.9),(5,'Expensive DSA','Algorithms',850,4.8);",
                "Inclusive 300 and 800 price bounds and 4.2 rating boundary."
            ),
            (
                "CREATE TABLE books (book_id INT, title TEXT, genre TEXT, price INT, rating REAL);\n"
                "INSERT INTO books VALUES (9,'G1','SQL',500,4.19),(10,'G2','SQL',299,4.5);",
                "Just below rating and price thresholds."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE books (book_id INT, title TEXT, genre TEXT, price INT, rating REAL);\n"
                "INSERT INTO books VALUES (3,'B','SQL',500,4.5),(1,'A','Systems',500,4.5),(2,'C','Algorithms',400,4.5);",
                "Lower price wins tie on rating; book_id breaks tie on price."
            ),
            (
                "CREATE TABLE books (book_id INT, title TEXT, genre TEXT, price INT, rating REAL);\n"
                "INSERT INTO books VALUES (1,'Clean SQL','SQL',600,4.8);",
                "Single match."
            ),
            (
                "CREATE TABLE books (book_id INT, title TEXT, genre TEXT, price INT, rating REAL);\n"
                "INSERT INTO books VALUES (1,'Art','Design',500,5.0);",
                "Genre mismatch returns empty."
            ),
        ],
    },
    {
        "id": "sql-sel-7",
        "topic_id": "sql-select-basics",
        "title": "Employee Performance Bonus Tier Classification",
        "level": "MEDIUM",
        "category": "SQL_SELECT",
        "category_label": "CASE WHEN Conditional Logic",
        "ordered": True,
        "description": (
            "Assign a `bonus_tier` and compute `bonus_amount` for each active employee (`is_active = 1`):\n"
            "- If `perf_score >= 90`: tier `'PLATINUM'`, bonus = `ROUND(salary * 0.20, 2)`\n"
            "- Else if `perf_score >= 75`: tier `'GOLD'`, bonus = `ROUND(salary * 0.10, 2)`\n"
            "- Else: tier `'STANDARD'`, bonus = `0.0`\n\n"
            "Return `emp_id`, `emp_name`, `bonus_tier`, `bonus_amount` ordered by `emp_id` ASC."
        ),
        "constraints": ["Only include is_active = 1", "Columns: emp_id, emp_name, bonus_tier, bonus_amount"],
        "hints": ["Evaluate >= 90 before >= 75 inside CASE WHEN.", "Inactive employees must be excluded via WHERE is_active = 1."],
        "company_tags": ["Deloitte", "Accenture", "TCS Prime"],
        "explanation": "Uses two synchronized CASE WHEN expressions over active employees while guarding NULL or lower scores into STANDARD.",
        "solution_sql": "SELECT emp_id,\n       emp_name,\n       CASE\n         WHEN perf_score >= 90 THEN 'PLATINUM'\n         WHEN perf_score >= 75 THEN 'GOLD'\n         ELSE 'STANDARD'\n       END AS bonus_tier,\n       CASE\n         WHEN perf_score >= 90 THEN ROUND(salary * 0.20, 2)\n         WHEN perf_score >= 75 THEN ROUND(salary * 0.10, 2)\n         ELSE 0.0\n       END AS bonus_amount\nFROM employee_reviews\nWHERE is_active = 1\nORDER BY emp_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE employee_reviews (emp_id INT, emp_name TEXT, salary INT, perf_score INT, is_active INT);\n"
                "INSERT INTO employee_reviews VALUES (1,'Anil',100000,92,1),(2,'Bhavna',80000,75,1),(3,'Chetan',60000,60,1),(4,'Deepa',90000,95,0);",
                "Active employees split across tiers; inactive Deepa excluded."
            ),
            (
                "CREATE TABLE employee_reviews (emp_id INT, emp_name TEXT, salary INT, perf_score INT, is_active INT);\n"
                "INSERT INTO employee_reviews VALUES (10,'Zara',55555,90,1),(11,'Kiran',50000,NULL,1);",
                "Boundary score 90 and NULL perf_score -> STANDARD."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE employee_reviews (emp_id INT, emp_name TEXT, salary INT, perf_score INT, is_active INT);\n"
                "INSERT INTO employee_reviews VALUES (5,'X',120000,89,1),(6,'Y',120000,74,1);",
                "Exact boundary values 89 (GOLD) and 74 (STANDARD)."
            ),
            (
                "CREATE TABLE employee_reviews (emp_id INT, emp_name TEXT, salary INT, perf_score INT, is_active INT);\n"
                "INSERT INTO employee_reviews VALUES (1,'Inactive',100000,99,0);",
                "Empty result if everyone inactive."
            ),
            (
                "CREATE TABLE employee_reviews (emp_id INT, emp_name TEXT, salary INT, perf_score INT, is_active INT);\n"
                "INSERT INTO employee_reviews VALUES (2,'B',73450,78,1),(1,'A',45123,91,1);",
                "Order by emp_id ASC."
            ),
        ],
    },
    {
        "id": "sql-sel-8",
        "topic_id": "sql-select-basics",
        "title": "Campus Placement Eligibility Screener",
        "level": "MEDIUM",
        "category": "SQL_SELECT",
        "category_label": "Complex Boolean Filters & COALESCE",
        "ordered": True,
        "description": (
            "Find `roll_no`, `student_name`, `branch`, `cgpa` of students eligible for a Tier-1 placement drive:\n"
            "- `cgpa >= 7.5`\n"
            "- `COALESCE(active_backlogs, 0) = 0`\n"
            "- `branch IN ('CSE', 'IT', 'ECE')` OR (`branch = 'EEE'` AND `cgpa >= 8.2`)\n\n"
            "Order by `cgpa` DESC, `roll_no` ASC."
        ),
        "constraints": ["Treat NULL active_backlogs as 0", "Sort by cgpa DESC, roll_no ASC"],
        "hints": ["Wrap the branch OR condition inside parentheses.", "Use COALESCE(active_backlogs, 0) = 0."],
        "company_tags": ["TCS Prime", "Infosys SP", "Cognizant"],
        "explanation": "Applies COALESCE for NULL backlog rows and nested parentheses for branch-specific CGPA cutoffs.",
        "solution_sql": "SELECT roll_no, student_name, branch, cgpa\nFROM students\nWHERE cgpa >= 7.5\n  AND COALESCE(active_backlogs, 0) = 0\n  AND (branch IN ('CSE', 'IT', 'ECE') OR (branch = 'EEE' AND cgpa >= 8.2))\nORDER BY cgpa DESC, roll_no ASC;",
        "sample_cases": [
            (
                "CREATE TABLE students (roll_no TEXT, student_name TEXT, branch TEXT, cgpa REAL, active_backlogs INT);\n"
                "INSERT INTO students VALUES ('CS01','Aarav','CSE',8.1,0),('EE02','Riya','EEE',8.0,0),('EE03','Karan','EEE',8.4,NULL),('IT04','Meera','IT',7.6,1),('EC05','Dev','ECE',7.5,0);",
                "EE02 misses 8.2 EEE cutoff; EE03 NULL backlog counts as 0; IT04 disqualified by backlog."
            ),
            (
                "CREATE TABLE students (roll_no TEXT, student_name TEXT, branch TEXT, cgpa REAL, active_backlogs INT);\n"
                "INSERT INTO students VALUES ('ME01','Ravi','MECH',9.5,0),('CS02','Nia','CSE',7.49,0);",
                "Unlisted branch MECH and CGPA 7.49 rejected."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE students (roll_no TEXT, student_name TEXT, branch TEXT, cgpa REAL, active_backlogs INT);\n"
                "INSERT INTO students VALUES ('CS10','Z','CSE',8.5,0),('IT02','A','IT',8.5,0),('EE01','E','EEE',8.2,0);",
                "Tie-breaking via roll_no ASC and exact 8.2 EEE boundary."
            ),
            (
                "CREATE TABLE students (roll_no TEXT, student_name TEXT, branch TEXT, cgpa REAL, active_backlogs INT);\n"
                "INSERT INTO students VALUES ('EE99','NullCgpa','EEE',NULL,0);",
                "NULL CGPA safely ignored."
            ),
            (
                "CREATE TABLE students (roll_no TEXT, student_name TEXT, branch TEXT, cgpa REAL, active_backlogs INT);\n"
                "INSERT INTO students VALUES ('IT05','K','IT',7.5,NULL),('EE05','L','EEE',9.0,2);",
                "EEE with backlog rejected."
            ),
        ],
    },
    {
        "id": "sql-sel-9",
        "topic_id": "sql-select-basics",
        "title": "Paginated Leaderboard Slice (Page 2)",
        "level": "MEDIUM",
        "category": "SQL_SELECT",
        "category_label": "Pagination with LIMIT & OFFSET",
        "ordered": True,
        "description": (
            "A coding contest leaderboard displays `4` verified (`is_disqualified = 0`) participants per page ordered by "
            "`score` DESC, `penalty_mins` ASC, `user_id` ASC.\n\n"
            "Write a query to return **Page 2** (`user_id`, `username`, `score`), i.e. ranks 5 through 8."
        ),
        "constraints": ["Page size = 4, return Page 2 (OFFSET 4 LIMIT 4)", "Exclude disqualified rows first"],
        "hints": ["Filter is_disqualified = 0 before sorting and paginating.", "Use LIMIT 4 OFFSET 4."],
        "company_tags": ["Flipkart", "Atlassian", "Zoho"],
        "explanation": "Applies multi-key tie-breaking sort on valid contestants, then skips the first page (4 rows) and returns the next 4.",
        "solution_sql": "SELECT user_id, username, score\nFROM contest_board\nWHERE is_disqualified = 0\nORDER BY score DESC, penalty_mins ASC, user_id ASC\nLIMIT 4 OFFSET 4;",
        "sample_cases": [
            (
                "CREATE TABLE contest_board (user_id INT, username TEXT, score INT, penalty_mins INT, is_disqualified INT);\n"
                "INSERT INTO contest_board VALUES (1,'u1',400,20,0),(2,'u2',400,10,0),(3,'u3',350,30,0),(4,'u4',300,15,0),(5,'u5',300,25,0),(6,'u6',250,10,0),(7,'u7',200,5,0),(8,'u8',150,40,0),(9,'u9',999,1,1),(10,'u10',100,10,0);",
                "Disqualified u9 ignored; Page 2 returns ranks 5..8."
            ),
            (
                "CREATE TABLE contest_board (user_id INT, username TEXT, score INT, penalty_mins INT, is_disqualified INT);\n"
                "INSERT INTO contest_board VALUES (1,'a',100,5,0),(2,'b',90,5,0),(3,'c',80,5,0);",
                "Fewer than 5 total valid users yields empty Page 2."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE contest_board (user_id INT, username TEXT, score INT, penalty_mins INT, is_disqualified INT);\n"
                "INSERT INTO contest_board VALUES (1,'a',100,10,0),(2,'b',100,10,0),(3,'c',100,10,0),(4,'d',100,10,0),(5,'e',100,10,0),(6,'f',100,10,0);",
                "Partial Page 2 with 2 rows when 6 exist."
            ),
            (
                "CREATE TABLE contest_board (user_id INT, username TEXT, score INT, penalty_mins INT, is_disqualified INT);\n"
                "INSERT INTO contest_board VALUES (8,'h',50,1,0),(7,'g',50,1,0),(6,'f',50,1,0),(5,'e',50,1,0),(4,'d',50,2,0),(3,'c',50,2,0),(2,'b',50,2,0),(1,'a',50,2,0);",
                "Secondary tie-breaker penalty_mins ASC before user_id ASC."
            ),
            (
                "CREATE TABLE contest_board (user_id INT, username TEXT, score INT, penalty_mins INT, is_disqualified INT);\n"
                "INSERT INTO contest_board VALUES (1,'a',10,1,1);",
                "Only disqualified user present -> empty."
            ),
        ],
    },
    {
        "id": "sql-sel-10",
        "topic_id": "sql-select-basics",
        "title": "Undirected Unique Flight Corridors",
        "level": "HARD",
        "category": "SQL_SELECT",
        "category_label": "Canonical Pair Deduplication",
        "ordered": True,
        "description": (
            "Given direct flight legs `(origin, destination)`, treat `(DEL, BLR)` and `(BLR, DEL)` as the SAME "
            "undirected route corridor.\n\n"
            "Write a SQL query to output each unique corridor once as `city_a`, `city_b` where `city_a < city_b` "
            "(alphabetically), ignoring any invalid self-loop (`origin = destination`). Sort by `city_a` ASC, `city_b` ASC."
        ),
        "constraints": ["Return columns: city_a, city_b", "Use scalar MIN(origin, destination) / CASE in SQLite"],
        "hints": ["Normalize every row into canonical order: city_a = CASE WHEN origin < destination THEN origin ELSE destination END.", "Wrap with DISTINCT and filter origin <> destination."],
        "company_tags": ["Uber", "MakeMyTrip", "Amazon"],
        "explanation": "Canonicalizing directional pairs using CASE WHEN ensures bidirectional edges collapse cleanly under SELECT DISTINCT.",
        "solution_sql": "SELECT DISTINCT\n       CASE WHEN origin < destination THEN origin ELSE destination END AS city_a,\n       CASE WHEN origin < destination THEN destination ELSE origin END AS city_b\nFROM flight_legs\nWHERE origin <> destination\nORDER BY city_a ASC, city_b ASC;",
        "sample_cases": [
            (
                "CREATE TABLE flight_legs (flight_id INT, origin TEXT, destination TEXT);\n"
                "INSERT INTO flight_legs VALUES (1,'DEL','BLR'),(2,'BLR','DEL'),(3,'BOM','HYD'),(4,'DEL','DEL'),(5,'HYD','BOM');",
                "Collapses DEL-BLR/BLR-DEL and BOM-HYD/HYD-BOM while dropping DEL-DEL."
            ),
            (
                "CREATE TABLE flight_legs (flight_id INT, origin TEXT, destination TEXT);\n"
                "INSERT INTO flight_legs VALUES (1,'MAA','PNQ'),(2,'MAA','PNQ');",
                "Duplicate unidirectional legs collapse to one row."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE flight_legs (flight_id INT, origin TEXT, destination TEXT);\n"
                "INSERT INTO flight_legs VALUES (1,'CCJ','CCJ');",
                "Only self-loop returns empty."
            ),
            (
                "CREATE TABLE flight_legs (flight_id INT, origin TEXT, destination TEXT);\n"
                "INSERT INTO flight_legs VALUES (1,'Z','A'),(2,'A','M'),(3,'M','Z'),(4,'Z','M');",
                "Multiple triangles sorted lexicographically."
            ),
            (
                "CREATE TABLE flight_legs (flight_id INT, origin TEXT, destination TEXT);\n"
                "INSERT INTO flight_legs VALUES (1,'GOI','AMD');",
                "Reorders single reverse pair to AMD -> GOI."
            ),
        ],
    },

    # ── STAGE 2: AGGREGATIONS, GROUP BY & HAVING ─────────────────────────────
    {
        "id": "sql-agg-1",
        "topic_id": "sql-aggregations-groupby",
        "title": "Customer Spend & Order Summary",
        "level": "BASIC",
        "category": "SQL_AGGREGATION",
        "category_label": "GROUP BY, COUNT & SUM",
        "ordered": True,
        "description": (
            "Write a SQL query to calculate each customer's total completed orders (`order_count`) and total spend "
            "(`total_spent`) for orders where `status = 'COMPLETED'`.\n\n"
            "Return `customer_id`, `order_count`, `total_spent` ordered by `total_spent` DESC, `customer_id` ASC."
        ),
        "constraints": ["Filter status = 'COMPLETED' before aggregating", "Order by total_spent DESC, customer_id ASC"],
        "hints": ["Use WHERE status = 'COMPLETED' before GROUP BY customer_id."],
        "company_tags": ["TCS", "Infosys", "Wipro"],
        "explanation": "WHERE removes non-completed orders prior to GROUP BY; SUM and COUNT compute totals per customer.",
        "solution_sql": "SELECT customer_id,\n       COUNT(*) AS order_count,\n       SUM(amount) AS total_spent\nFROM orders\nWHERE status = 'COMPLETED'\nGROUP BY customer_id\nORDER BY total_spent DESC, customer_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE orders (order_id INT, customer_id INT, status TEXT, amount INT);\n"
                "INSERT INTO orders VALUES (1,10,'COMPLETED',500),(2,10,'COMPLETED',300),(3,20,'COMPLETED',800),(4,20,'CANCELLED',900),(5,30,'CANCELLED',400);",
                "Customer 30 excluded because they have no COMPLETED order; 10 and 20 tie at 800."
            ),
            (
                "CREATE TABLE orders (order_id INT, customer_id INT, status TEXT, amount INT);\n"
                "INSERT INTO orders VALUES (1,5,'COMPLETED',120),(2,6,'COMPLETED',250);",
                "Simple two-customer rollup."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE orders (order_id INT, customer_id INT, status TEXT, amount INT);\n"
                "INSERT INTO orders VALUES (1,1,'PENDING',500);",
                "Empty output if all pending."
            ),
            (
                "CREATE TABLE orders (order_id INT, customer_id INT, status TEXT, amount INT);\n"
                "INSERT INTO orders VALUES (1,3,'COMPLETED',100),(2,1,'COMPLETED',100),(3,2,'COMPLETED',100);",
                "Tie resolved by customer_id ASC."
            ),
            (
                "CREATE TABLE orders (order_id INT, customer_id INT, status TEXT, amount INT);\n"
                "INSERT INTO orders VALUES (1,9,'COMPLETED',0),(2,9,'COMPLETED',0);",
                "Zero-amount completed orders still count."
            ),
        ],
    },
    {
        "id": "sql-agg-2",
        "topic_id": "sql-aggregations-groupby",
        "title": "High-Paying Departments With Minimum Headcount",
        "level": "BASIC",
        "category": "SQL_AGGREGATION",
        "category_label": "GROUP BY & HAVING Clause",
        "ordered": True,
        "description": (
            "Find every `department` that has at least `3` employees and an average salary strictly greater than `70000`.\n\n"
            "Return `department`, `headcount`, and `avg_salary` (rounded to 2 decimal places), sorted by `avg_salary` DESC, `department` ASC."
        ),
        "constraints": ["Use HAVING for aggregate conditions", "ROUND(AVG(salary), 2) AS avg_salary"],
        "hints": ["COUNT(*) >= 3 AND AVG(salary) > 70000 belong in HAVING, not WHERE."],
        "company_tags": ["Accenture", "Capgemini", "Cognizant"],
        "explanation": "HAVING filters grouped departments after computing COUNT(*) and AVG(salary).",
        "solution_sql": "SELECT department,\n       COUNT(*) AS headcount,\n       ROUND(AVG(salary), 2) AS avg_salary\nFROM staff\nGROUP BY department\nHAVING COUNT(*) >= 3 AND AVG(salary) > 70000\nORDER BY avg_salary DESC, department ASC;",
        "sample_cases": [
            (
                "CREATE TABLE staff (emp_id INT, department TEXT, salary INT);\n"
                "INSERT INTO staff VALUES (1,'Engineering',80000),(2,'Engineering',90000),(3,'Engineering',75000),(4,'Design',95000),(5,'Design',95000),(6,'Support',60000),(7,'Support',65000),(8,'Support',70000);",
                "Design fails headcount (<3); Support fails avg (>70000); Engineering qualifies."
            ),
            (
                "CREATE TABLE staff (emp_id INT, department TEXT, salary INT);\n"
                "INSERT INTO staff VALUES (1,'AI',100000),(2,'AI',110000),(3,'AI',120000),(4,'Data',80000),(5,'Data',85000),(6,'Data',90000);",
                "Multiple qualifying departments sorted DESC."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE staff (emp_id INT, department TEXT, salary INT);\n"
                "INSERT INTO staff VALUES (1,'Ops',70000),(2,'Ops',70000),(3,'Ops',70000);",
                "Strict > 70000 excludes exact 70000 average."
            ),
            (
                "CREATE TABLE staff (emp_id INT, department TEXT, salary INT);\n"
                "INSERT INTO staff VALUES (1,'R&D',70001),(2,'R&D',70000),(3,'R&D',70000);",
                "Fractional average 70000.33 passes."
            ),
            (
                "CREATE TABLE staff (emp_id INT, department TEXT, salary INT);\n"
                "INSERT INTO staff VALUES (1,'A',90000),(2,'A',90000),(3,'A',90000),(4,'B',90000),(5,'B',90000),(6,'B',90000);",
                "Tie broken by department ASC."
            ),
        ],
    },
    {
        "id": "sql-agg-3",
        "topic_id": "sql-aggregations-groupby",
        "title": "Daily Active Users (DAU) Per Day",
        "level": "BASIC",
        "category": "SQL_AGGREGATION",
        "category_label": "COUNT(DISTINCT)",
        "ordered": True,
        "description": (
            "Given an `app_events` log of user clicks, compute the Daily Active Users (`dau`) for each `event_date` "
            "(where `event_type <> 'CRASH'`).\n\n"
            "Return `event_date`, `dau` ordered chronologically by `event_date` ASC."
        ),
        "constraints": ["Exclude CRASH events", "Count unique user_id per event_date"],
        "hints": ["Use COUNT(DISTINCT user_id) AS dau.", "Filter event_type <> 'CRASH' in WHERE."],
        "company_tags": ["Meta", "Flipkart", "Razorpay"],
        "explanation": "Multiple clicks by the same user on the same date count once toward DAU via COUNT(DISTINCT user_id).",
        "solution_sql": "SELECT event_date, COUNT(DISTINCT user_id) AS dau\nFROM app_events\nWHERE event_type <> 'CRASH'\nGROUP BY event_date\nORDER BY event_date ASC;",
        "sample_cases": [
            (
                "CREATE TABLE app_events (event_id INT, user_id INT, event_date TEXT, event_type TEXT);\n"
                "INSERT INTO app_events VALUES (1,101,'2026-11-01','OPEN'),(2,101,'2026-11-01','CLICK'),(3,102,'2026-11-01','OPEN'),(4,103,'2026-11-01','CRASH'),(5,101,'2026-11-02','CLICK');",
                "User 101 clicked twice on Nov 1 (counts once); 103 only had CRASH."
            ),
            (
                "CREATE TABLE app_events (event_id INT, user_id INT, event_date TEXT, event_type TEXT);\n"
                "INSERT INTO app_events VALUES (1,1,'2026-11-05','OPEN'),(2,2,'2026-11-05','OPEN'),(3,3,'2026-11-05','OPEN');",
                "Three distinct users on single date."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE app_events (event_id INT, user_id INT, event_date TEXT, event_type TEXT);\n"
                "INSERT INTO app_events VALUES (1,1,'2026-01-01','CRASH'),(2,2,'2026-01-01','CRASH');",
                "All CRASH events produces empty output."
            ),
            (
                "CREATE TABLE app_events (event_id INT, user_id INT, event_date TEXT, event_type TEXT);\n"
                "INSERT INTO app_events VALUES (1,1,'2026-02-03','VIEW'),(2,1,'2026-02-01','VIEW'),(3,2,'2026-02-02','VIEW');",
                "Chronological sorting check."
            ),
            (
                "CREATE TABLE app_events (event_id INT, user_id INT, event_date TEXT, event_type TEXT);\n"
                "INSERT INTO app_events VALUES (1,5,'2026-03-10','OPEN'),(2,5,'2026-03-10','CLICK'),(3,5,'2026-03-10','CRASH');",
                "User with mixed valid + crash events counts as 1 DAU."
            ),
        ],
    },
    {
        "id": "sql-agg-4",
        "topic_id": "sql-aggregations-groupby",
        "title": "Payment Method Volume & Peak Transaction",
        "level": "BASIC",
        "category": "SQL_AGGREGATION",
        "category_label": "MIN, MAX & SUM Grouping",
        "ordered": True,
        "description": (
            "Summarize all `'SUCCESS'` payments by `payment_method`. Return `payment_method`, `tx_count`, `min_amount`, "
            "`max_amount`, and `total_volume`.\n\nOrder by `total_volume` DESC, `payment_method` ASC."
        ),
        "constraints": ["Filter status = 'SUCCESS'", "Columns: payment_method, tx_count, min_amount, max_amount, total_volume"],
        "hints": ["Use COUNT(*), MIN(amount), MAX(amount), SUM(amount)."],
        "company_tags": ["Paytm", "PhonePe", "TCS"],
        "explanation": "Single-pass aggregation across successful transactions grouped by payment_method.",
        "solution_sql": "SELECT payment_method,\n       COUNT(*) AS tx_count,\n       MIN(amount) AS min_amount,\n       MAX(amount) AS max_amount,\n       SUM(amount) AS total_volume\nFROM payments\nWHERE status = 'SUCCESS'\nGROUP BY payment_method\nORDER BY total_volume DESC, payment_method ASC;",
        "sample_cases": [
            (
                "CREATE TABLE payments (tx_id INT, payment_method TEXT, status TEXT, amount INT);\n"
                "INSERT INTO payments VALUES (1,'UPI','SUCCESS',200),(2,'UPI','SUCCESS',1500),(3,'CARD','SUCCESS',1700),(4,'CARD','FAILED',5000);",
                "UPI and CARD tie at 1700 total_volume -> CARD sorts first alphabetically."
            ),
            (
                "CREATE TABLE payments (tx_id INT, payment_method TEXT, status TEXT, amount INT);\n"
                "INSERT INTO payments VALUES (1,'NETBANKING','SUCCESS',4500);",
                "Single transaction gives min = max = total = 4500."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE payments (tx_id INT, payment_method TEXT, status TEXT, amount INT);\n"
                "INSERT INTO payments VALUES (1,'UPI','FAILED',900);",
                "No successful transactions."
            ),
            (
                "CREATE TABLE payments (tx_id INT, payment_method TEXT, status TEXT, amount INT);\n"
                "INSERT INTO payments VALUES (1,'UPI','SUCCESS',100),(2,'WALLET','SUCCESS',300),(3,'CARD','SUCCESS',200);",
                "Ordered strictly by total_volume DESC."
            ),
            (
                "CREATE TABLE payments (tx_id INT, payment_method TEXT, status TEXT, amount INT);\n"
                "INSERT INTO payments VALUES (1,'UPI','SUCCESS',50),(2,'UPI','SUCCESS',50),(3,'UPI','SUCCESS',50);",
                "Identical values across rows."
            ),
        ],
    },
    {
        "id": "sql-agg-5",
        "topic_id": "sql-aggregations-groupby",
        "title": "Order Cancellation Rate Per Warehouse",
        "level": "MEDIUM",
        "category": "SQL_AGGREGATION",
        "category_label": "Conditional Aggregation & Float Division",
        "ordered": True,
        "description": (
            "Compute the percentage cancellation rate (`cancel_rate_pct`) for each `warehouse_code`:\n"
            "`cancel_rate_pct = ROUND(100.0 * cancelled_orders / total_orders, 2)`.\n\n"
            "Return `warehouse_code`, `total_orders`, `cancelled_orders`, `cancel_rate_pct` ordered by `cancel_rate_pct` DESC, `warehouse_code` ASC."
        ),
        "constraints": ["Beware integer division in SQL — multiply by 100.0", "Statuses may be SHIPPED, PENDING, CANCELLED"],
        "hints": ["Compute cancelled_orders using SUM(CASE WHEN status = 'CANCELLED' THEN 1 ELSE 0 END)."],
        "company_tags": ["Amazon", "Flipkart", "Delhivery"],
        "explanation": "Multiplying by 100.0 avoids integer truncation, and CASE WHEN inside SUM counts cancelled rows in one GROUP BY pass.",
        "solution_sql": "SELECT warehouse_code,\n       COUNT(*) AS total_orders,\n       SUM(CASE WHEN status = 'CANCELLED' THEN 1 ELSE 0 END) AS cancelled_orders,\n       ROUND(100.0 * SUM(CASE WHEN status = 'CANCELLED' THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancel_rate_pct\nFROM shipments\nGROUP BY warehouse_code\nORDER BY cancel_rate_pct DESC, warehouse_code ASC;",
        "sample_cases": [
            (
                "CREATE TABLE shipments (ship_id INT, warehouse_code TEXT, status TEXT);\n"
                "INSERT INTO shipments VALUES (1,'BLR-1','CANCELLED'),(2,'BLR-1','SHIPPED'),(3,'BLR-1','SHIPPED'),(4,'DEL-2','CANCELLED'),(5,'DEL-2','CANCELLED'),(6,'MUM-1','SHIPPED');",
                "BLR-1 = 33.33%, DEL-2 = 100.0%, MUM-1 = 0.0%."
            ),
            (
                "CREATE TABLE shipments (ship_id INT, warehouse_code TEXT, status TEXT);\n"
                "INSERT INTO shipments VALUES (1,'PNQ','PENDING'),(2,'PNQ','CANCELLED');",
                "50.0% rate."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE shipments (ship_id INT, warehouse_code TEXT, status TEXT);\n"
                "INSERT INTO shipments VALUES (1,'W1','SHIPPED'),(2,'W2','SHIPPED');",
                "Tie at 0.0% broken by warehouse_code ASC."
            ),
            (
                "CREATE TABLE shipments (ship_id INT, warehouse_code TEXT, status TEXT);\n"
                "INSERT INTO shipments VALUES (1,'W9','CANCELLED'),(2,'W9','SHIPPED'),(3,'W9','SHIPPED'),(4,'W9','SHIPPED'),(5,'W9','SHIPPED'),(6,'W9','SHIPPED'),(7,'W9','SHIPPED');",
                "1/7 -> 14.29% precision rounding."
            ),
            (
                "CREATE TABLE shipments (ship_id INT, warehouse_code TEXT, status TEXT);\n"
                "INSERT INTO shipments VALUES (1,'A','CANCELLED'),(2,'B','CANCELLED');",
                "Both 100% tie broken alphabetically."
            ),
        ],
    },
    {
        "id": "sql-agg-6",
        "topic_id": "sql-aggregations-groupby",
        "title": "Monthly Net Revenue Breakdown (Paid vs Refunded)",
        "level": "MEDIUM",
        "category": "SQL_AGGREGATION",
        "category_label": "Date Grouping & Pivoted Metrics",
        "ordered": True,
        "description": (
            "For each `month` (`'YYYY-MM'` derived from `tx_date`), report:\n"
            "- `paid_total`: sum of `amount` where `tx_type = 'PAID'`\n"
            "- `refund_total`: sum of `amount` where `tx_type = 'REFUND'`\n"
            "- `net_revenue`: `paid_total - refund_total`\n\n"
            "Return `month`, `paid_total`, `refund_total`, `net_revenue` ordered by `month` ASC."
        ),
        "constraints": ["Return 0 (not NULL) when a month has no PAID or no REFUND rows", "Order chronologically by month ASC"],
        "hints": ["Use strftime('%Y-%m', tx_date) AS month.", "SUM(CASE WHEN tx_type = 'REFUND' THEN amount ELSE 0 END) prevents NULL subtraction issues."],
        "company_tags": ["Razorpay", "Stripe", "PayPal"],
        "explanation": "Conditional SUM with ELSE 0 guarantees net_revenue never turns NULL when one side has zero transactions in a month.",
        "solution_sql": "SELECT strftime('%Y-%m', tx_date) AS month,\n       SUM(CASE WHEN tx_type = 'PAID' THEN amount ELSE 0 END) AS paid_total,\n       SUM(CASE WHEN tx_type = 'REFUND' THEN amount ELSE 0 END) AS refund_total,\n       SUM(CASE WHEN tx_type = 'PAID' THEN amount ELSE -amount END) AS net_revenue\nFROM billing_ledger\nGROUP BY strftime('%Y-%m', tx_date)\nORDER BY month ASC;",
        "sample_cases": [
            (
                "CREATE TABLE billing_ledger (tx_id INT, tx_date TEXT, tx_type TEXT, amount INT);\n"
                "INSERT INTO billing_ledger VALUES (1,'2026-10-03','PAID',1000),(2,'2026-10-18','REFUND',250),(3,'2026-11-01','PAID',600);",
                "Nov has 0 refunds so refund_total = 0 and net_revenue = 600."
            ),
            (
                "CREATE TABLE billing_ledger (tx_id INT, tx_date TEXT, tx_type TEXT, amount INT);\n"
                "INSERT INTO billing_ledger VALUES (1,'2026-09-29','REFUND',400),(2,'2026-09-10','PAID',300);",
                "Refund exceeding paid produces negative net_revenue (-100)."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE billing_ledger (tx_id INT, tx_date TEXT, tx_type TEXT, amount INT);\n"
                "INSERT INTO billing_ledger VALUES (1,'2026-12-01','REFUND',500);",
                "Month with only REFUND rows."
            ),
            (
                "CREATE TABLE billing_ledger (tx_id INT, tx_date TEXT, tx_type TEXT, amount INT);\n"
                "INSERT INTO billing_ledger VALUES (1,'2026-01-31','PAID',100),(2,'2026-02-01','PAID',200),(3,'2026-01-01','PAID',50);",
                "Multiple entries per month sorted YYYY-MM ASC."
            ),
            (
                "CREATE TABLE billing_ledger (tx_id INT, tx_date TEXT, tx_type TEXT, amount INT);\n"
                "INSERT INTO billing_ledger VALUES (1,'2026-05-05','PAID',100),(2,'2026-05-06','REFUND',100);",
                "Exact zero net_revenue month."
            ),
        ],
    },
    {
        "id": "sql-agg-7",
        "topic_id": "sql-aggregations-groupby",
        "title": "Widely Adopted Products (3+ Distinct Buyers)",
        "level": "MEDIUM",
        "category": "SQL_AGGREGATION",
        "category_label": "HAVING COUNT(DISTINCT)",
        "ordered": True,
        "description": (
            "Identify products that have been purchased by at least `3` **distinct** buyers across orders with `quantity >= 1`.\n\n"
            "Return `product_id`, `distinct_buyers`, and `total_units`, ordered by `distinct_buyers` DESC, `total_units` DESC, `product_id` ASC."
        ),
        "constraints": ["Repeat orders by the same buyer only count as 1 distinct buyer", "Filter quantity >= 1"],
        "hints": ["Filter quantity >= 1 in WHERE.", "Use HAVING COUNT(DISTINCT buyer_id) >= 3."],
        "company_tags": ["Amazon", "Meesho", "Cognizant"],
        "explanation": "Distinguishes between total purchase count and distinct buyer count using HAVING COUNT(DISTINCT buyer_id) >= 3.",
        "solution_sql": "SELECT product_id,\n       COUNT(DISTINCT buyer_id) AS distinct_buyers,\n       SUM(quantity) AS total_units\nFROM sales_items\nWHERE quantity >= 1\nGROUP BY product_id\nHAVING COUNT(DISTINCT buyer_id) >= 3\nORDER BY distinct_buyers DESC, total_units DESC, product_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE sales_items (sale_id INT, product_id INT, buyer_id INT, quantity INT);\n"
                "INSERT INTO sales_items VALUES (1,100,1,2),(2,100,2,1),(3,100,3,5),(4,200,1,10),(5,200,1,5),(6,200,2,3);",
                "Product 200 has 3 orders but only 2 distinct buyers -> excluded."
            ),
            (
                "CREATE TABLE sales_items (sale_id INT, product_id INT, buyer_id INT, quantity INT);\n"
                "INSERT INTO sales_items VALUES (1,10,1,1),(2,10,2,1),(3,10,3,1),(4,10,4,1),(5,20,1,2),(6,20,2,2),(7,20,3,2);",
                "Product 10 leads with 4 buyers."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE sales_items (sale_id INT, product_id INT, buyer_id INT, quantity INT);\n"
                "INSERT INTO sales_items VALUES (1,5,1,1),(2,5,2,1),(3,5,3,0);",
                "Zero-quantity row cannot count as a purchase."
            ),
            (
                "CREATE TABLE sales_items (sale_id INT, product_id INT, buyer_id INT, quantity INT);\n"
                "INSERT INTO sales_items VALUES (1,2,1,2),(2,2,2,2),(3,2,3,2),(4,1,1,2),(5,1,2,2),(6,1,3,2);",
                "Tie on buyers & units broken by product_id ASC."
            ),
            (
                "CREATE TABLE sales_items (sale_id INT, product_id INT, buyer_id INT, quantity INT);\n"
                "INSERT INTO sales_items VALUES (1,7,1,3),(2,7,2,3);",
                "Only 2 buyers -> empty."
            ),
        ],
    },
    {
        "id": "sql-agg-8",
        "topic_id": "sql-aggregations-groupby",
        "title": "All-Rounder Students Passing Every Subject Taken",
        "level": "MEDIUM",
        "category": "SQL_AGGREGATION",
        "category_label": "Universal Quantification via HAVING",
        "ordered": True,
        "description": (
            "Write a query to find students who sat at least `3` exams AND scored `>= 40` in **every** exam they took "
            "(i.e., zero failing attempts).\n\n"
            "Return `student_id`, `exams_taken`, and `avg_score` (rounded to 2 decimals), ordered by `avg_score` DESC, `student_id` ASC."
        ),
        "constraints": ["Minimum 3 exams taken", "Every exam score >= 40 (no NULL scores allowed as passing)"],
        "hints": ["Use MIN(COALESCE(score, -1)) >= 40 AND COUNT(*) >= 3 in HAVING."],
        "company_tags": ["TCS Digital", "Infosys", "Oracle"],
        "explanation": "Checking MIN(COALESCE(score, -1)) >= 40 cleanly enforces that every row for that student meets the threshold.",
        "solution_sql": "SELECT student_id,\n       COUNT(*) AS exams_taken,\n       ROUND(AVG(score), 2) AS avg_score\nFROM exam_scores\nGROUP BY student_id\nHAVING COUNT(*) >= 3 AND MIN(COALESCE(score, -1)) >= 40\nORDER BY avg_score DESC, student_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE exam_scores (student_id INT, subject TEXT, score INT);\n"
                "INSERT INTO exam_scores VALUES (1,'Math',80),(1,'DBMS',70),(1,'OS',90),(2,'Math',95),(2,'DBMS',38),(2,'OS',85),(3,'Math',99),(3,'DBMS',99);",
                "Student 2 failed DBMS (38); Student 3 took only 2 exams."
            ),
            (
                "CREATE TABLE exam_scores (student_id INT, subject TEXT, score INT);\n"
                "INSERT INTO exam_scores VALUES (5,'A',40),(5,'B',40),(5,'C',40);",
                "Exact pass mark 40 on all 3 qualifies."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE exam_scores (student_id INT, subject TEXT, score INT);\n"
                "INSERT INTO exam_scores VALUES (1,'A',90),(1,'B',90),(1,'C',NULL);",
                "Absent (NULL score) fails all-pass condition."
            ),
            (
                "CREATE TABLE exam_scores (student_id INT, subject TEXT, score INT);\n"
                "INSERT INTO exam_scores VALUES (2,'A',75),(2,'B',75),(2,'C',75),(1,'A',75),(1,'B',75),(1,'C',75);",
                "Tie on avg_score broken by student_id ASC."
            ),
            (
                "CREATE TABLE exam_scores (student_id INT, subject TEXT, score INT);\n"
                "INSERT INTO exam_scores VALUES (4,'A',61),(4,'B',72),(4,'C',85),(4,'D',91);",
                "Four qualifying exams."
            ),
        ],
    },
    {
        "id": "sql-agg-9",
        "topic_id": "sql-aggregations-groupby",
        "title": "Weighted Average Selling Price Per Product",
        "level": "HARD",
        "category": "SQL_AGGREGATION",
        "category_label": "Date-Range Join + Weighted Aggregation",
        "ordered": True,
        "description": (
            "Given `price_periods(product_id, start_date, end_date, price)` and `units_sold(product_id, purchase_date, units)`, "
            "find the weighted `average_price` (`ROUND(..., 2)`) for EVERY product in `price_periods`.\n\n"
            "If a product has `0` units sold across all periods, return `0`.\n"
            "Return `product_id`, `average_price` ordered by `product_id` ASC."
        ),
        "constraints": ["Match purchase_date BETWEEN start_date AND end_date", "Include products with zero units sold (average_price = 0)"],
        "hints": ["LEFT JOIN units_sold ON p.product_id = u.product_id AND u.purchase_date BETWEEN p.start_date AND p.end_date.", "Wrap division in COALESCE(ROUND(SUM(p.price * u.units) * 1.0 / NULLIF(SUM(u.units), 0), 2), 0)."],
        "company_tags": ["Amazon", "Walmart", "Adobe"],
        "explanation": "LEFT JOIN with date range inside ON preserves zero-sale products while NULLIF prevents division by zero.",
        "solution_sql": "SELECT p.product_id,\n       COALESCE(ROUND(SUM(p.price * u.units) * 1.0 / NULLIF(SUM(u.units), 0), 2), 0) AS average_price\nFROM price_periods p\nLEFT JOIN units_sold u\n  ON p.product_id = u.product_id\n AND u.purchase_date BETWEEN p.start_date AND p.end_date\nGROUP BY p.product_id\nORDER BY p.product_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE price_periods (product_id INT, start_date TEXT, end_date TEXT, price INT);\n"
                "CREATE TABLE units_sold (product_id INT, purchase_date TEXT, units INT);\n"
                "INSERT INTO price_periods VALUES (1,'2026-01-01','2026-01-10',100),(1,'2026-01-11','2026-01-20',200),(2,'2026-01-01','2026-01-31',500);\n"
                "INSERT INTO units_sold VALUES (1,'2026-01-05',3),(1,'2026-01-15',1);",
                "Product 1 weighted avg = (300+200)/4 = 125.0; Product 2 has 0 sales -> 0."
            ),
            (
                "CREATE TABLE price_periods (product_id INT, start_date TEXT, end_date TEXT, price INT);\n"
                "CREATE TABLE units_sold (product_id INT, purchase_date TEXT, units INT);\n"
                "INSERT INTO price_periods VALUES (10,'2026-02-01','2026-02-05',15),(10,'2026-02-06','2026-02-10',30);\n"
                "INSERT INTO units_sold VALUES (10,'2026-02-01',10),(10,'2026-02-10',20);",
                "Boundary start_date and end_date matches inclusive BETWEEN."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE price_periods (product_id INT, start_date TEXT, end_date TEXT, price INT);\n"
                "CREATE TABLE units_sold (product_id INT, purchase_date TEXT, units INT);\n"
                "INSERT INTO price_periods VALUES (3,'2026-03-01','2026-03-10',99);",
                "No rows in units_sold at all -> returns 0."
            ),
            (
                "CREATE TABLE price_periods (product_id INT, start_date TEXT, end_date TEXT, price INT);\n"
                "CREATE TABLE units_sold (product_id INT, purchase_date TEXT, units INT);\n"
                "INSERT INTO price_periods VALUES (1,'2026-04-01','2026-04-10',10);\n"
                "INSERT INTO units_sold VALUES (1,'2026-04-15',5);",
                "Purchase outside active window ignored -> returns 0."
            ),
            (
                "CREATE TABLE price_periods (product_id INT, start_date TEXT, end_date TEXT, price INT);\n"
                "CREATE TABLE units_sold (product_id INT, purchase_date TEXT, units INT);\n"
                "INSERT INTO price_periods VALUES (1,'2026-05-01','2026-05-10',10),(1,'2026-05-11','2026-05-20',15);\n"
                "INSERT INTO units_sold VALUES (1,'2026-05-02',2),(1,'2026-05-12',1);",
                "Non-integer average (35/3 = 11.67)."
            ),
        ],
    },
    {
        "id": "sql-agg-10",
        "topic_id": "sql-aggregations-groupby",
        "title": "Category Revenue & Share Percentage",
        "level": "HARD",
        "category": "SQL_AGGREGATION",
        "category_label": "Aggregate Share of Total",
        "ordered": True,
        "description": (
            "Compute each `category`'s `category_revenue` and percentage share (`share_pct`, rounded to 2 decimal places) "
            "out of the total revenue across all rows in `store_sales`.\n\n"
            "Return `category`, `category_revenue`, `share_pct` ordered by `category_revenue` DESC, `category` ASC."
        ),
        "constraints": ["share_pct = ROUND(100.0 * category_revenue / grand_total, 2)", "Exclude NULL/negative returns if revenue <= 0? Include all positive rows; grand total is sum of store_sales.revenue."],
        "hints": ["Use SUM(SUM(revenue)) OVER () or a scalar subquery (SELECT SUM(revenue) FROM store_sales) for grand total."],
        "company_tags": ["Flipkart", "Meesho", "PayPal"],
        "explanation": "Using SUM(SUM(revenue)) OVER () or a scalar total subquery computes each category's percentage of overall company revenue in one clean pass.",
        "solution_sql": "SELECT category,\n       SUM(revenue) AS category_revenue,\n       ROUND(100.0 * SUM(revenue) / SUM(SUM(revenue)) OVER (), 2) AS share_pct\nFROM store_sales\nGROUP BY category\nORDER BY category_revenue DESC, category ASC;",
        "sample_cases": [
            (
                "CREATE TABLE store_sales (id INT, category TEXT, revenue INT);\n"
                "INSERT INTO store_sales VALUES (1,'Electronics',500),(2,'Electronics',500),(3,'Apparel',600),(4,'Home',400);",
                "Grand total = 2000 -> Electronics 50.0%, Apparel 30.0%, Home 20.0%."
            ),
            (
                "CREATE TABLE store_sales (id INT, category TEXT, revenue INT);\n"
                "INSERT INTO store_sales VALUES (1,'Books',100),(2,'Music',200);",
                "Repeating decimals 33.33% and 66.67%."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE store_sales (id INT, category TEXT, revenue INT);\n"
                "INSERT INTO store_sales VALUES (1,'Solo',750);",
                "Single category holds 100.0%."
            ),
            (
                "CREATE TABLE store_sales (id INT, category TEXT, revenue INT);\n"
                "INSERT INTO store_sales VALUES (1,'B',300),(2,'A',300),(3,'C',300);",
                "Three-way tie sorted alphabetically."
            ),
            (
                "CREATE TABLE store_sales (id INT, category TEXT, revenue INT);\n"
                "INSERT INTO store_sales VALUES (1,'Tech',999),(2,'Misc',1);",
                "Small percentage share 0.1%."
            ),
        ],
    },
]
