# Stage 3 (SQL_JOINS) and Stage 4 (SQL_SUBQUERIES) — 20 Placement SQL Problems

STAGE_3_4_PROBLEMS = [
    # ── STAGE 3: JOINS, SELF-JOINS & MULTI-TABLE MODELS ──────────────────────
    {
        "id": "sql-join-1",
        "topic_id": "sql-joins-relationships",
        "title": "Employees With Department & City Names",
        "level": "BASIC",
        "category": "SQL_JOINS",
        "category_label": "INNER JOIN Basics",
        "ordered": True,
        "description": (
            "Write a SQL query joining `employees` and `departments` on `dept_id` to list every employee's "
            "`emp_id`, `emp_name`, `dept_name`, and `office_city`.\n\nOrder by `emp_id` ASC."
        ),
        "constraints": ["Only return employees with a matching department row", "Order by emp_id ASC"],
        "hints": ["Use INNER JOIN departments d ON e.dept_id = d.dept_id."],
        "company_tags": ["TCS", "Infosys", "Wipro"],
        "explanation": "Simple equijoin on dept_id retrieves normalized department metadata for every employee.",
        "solution_sql": "SELECT e.emp_id, e.emp_name, d.dept_name, d.office_city\nFROM employees e\nJOIN departments d ON e.dept_id = d.dept_id\nORDER BY e.emp_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE departments (dept_id INT, dept_name TEXT, office_city TEXT);\n"
                "CREATE TABLE employees (emp_id INT, emp_name TEXT, dept_id INT);\n"
                "INSERT INTO departments VALUES (1,'Engineering','Bengaluru'),(2,'Finance','Mumbai');\n"
                "INSERT INTO employees VALUES (101,'Aarav',1),(102,'Riya',2),(103,'Unassigned',NULL);",
                "Unassigned NULL dept_id excluded by INNER JOIN."
            ),
            (
                "CREATE TABLE departments (dept_id INT, dept_name TEXT, office_city TEXT);\n"
                "CREATE TABLE employees (emp_id INT, emp_name TEXT, dept_id INT);\n"
                "INSERT INTO departments VALUES (10,'AI','Hyderabad');\n"
                "INSERT INTO employees VALUES (5,'Dev',10),(2,'Ananya',10);",
                "Sorted ascending by emp_id."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE departments (dept_id INT, dept_name TEXT, office_city TEXT);\n"
                "CREATE TABLE employees (emp_id INT, emp_name TEXT, dept_id INT);\n"
                "INSERT INTO departments VALUES (1,'HR','Delhi');\n"
                "INSERT INTO employees VALUES (1,'Karan',99);",
                "Orphan foreign key -> empty."
            ),
            (
                "CREATE TABLE departments (dept_id INT, dept_name TEXT, office_city TEXT);\n"
                "CREATE TABLE employees (emp_id INT, emp_name TEXT, dept_id INT);\n"
                "INSERT INTO departments VALUES (1,'Eng','Pune'),(2,'Sales','Noida'),(3,'Unused','Goa');\n"
                "INSERT INTO employees VALUES (3,'C',2),(1,'A',1);",
                "Department 3 with no employees omitted."
            ),
            (
                "CREATE TABLE departments (dept_id INT, dept_name TEXT, office_city TEXT);\n"
                "CREATE TABLE employees (emp_id INT, emp_name TEXT, dept_id INT);\n"
                "INSERT INTO departments VALUES (7,'Security','Chennai');\n"
                "INSERT INTO employees VALUES (7,'Zoya',7);",
                "Matching dept_id and emp_id values."
            ),
        ],
    },
    {
        "id": "sql-join-2",
        "topic_id": "sql-joins-relationships",
        "title": "Customers Who Never Placed Any Order",
        "level": "BASIC",
        "category": "SQL_JOINS",
        "category_label": "LEFT JOIN Anti-Join",
        "ordered": True,
        "description": (
            "Write a SQL query using `LEFT JOIN` to find `customer_id`, `customer_name` of all customers in "
            "`customers` who have **never** placed a single order in `orders`.\n\nOrder by `customer_id` ASC."
        ),
        "constraints": ["Return columns: customer_id, customer_name", "Sort by customer_id ASC"],
        "hints": ["LEFT JOIN orders o ON c.customer_id = o.customer_id WHERE o.order_id IS NULL."],
        "company_tags": ["Amazon", "Accenture", "Capgemini"],
        "explanation": "LEFT JOIN keeps unmatched customer rows with NULL columns on the right; filtering WHERE o.order_id IS NULL isolates buyers with zero orders.",
        "solution_sql": "SELECT c.customer_id, c.customer_name\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id\nWHERE o.order_id IS NULL\nORDER BY c.customer_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE customers (customer_id INT, customer_name TEXT);\n"
                "CREATE TABLE orders (order_id INT, customer_id INT);\n"
                "INSERT INTO customers VALUES (1,'Joe'),(2,'Henry'),(3,'Sam'),(4,'Max');\n"
                "INSERT INTO orders VALUES (10,3),(11,1);",
                "Henry and Max have no orders."
            ),
            (
                "CREATE TABLE customers (customer_id INT, customer_name TEXT);\n"
                "CREATE TABLE orders (order_id INT, customer_id INT);\n"
                "INSERT INTO customers VALUES (1,'Riya'),(2,'Karan');\n"
                "INSERT INTO orders VALUES (10,1),(11,2);",
                "Everyone ordered -> empty output."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE customers (customer_id INT, customer_name TEXT);\n"
                "CREATE TABLE orders (order_id INT, customer_id INT);\n"
                "INSERT INTO customers VALUES (5,'B'),(2,'A');",
                "Orders table empty -> all customers returned sorted."
            ),
            (
                "CREATE TABLE customers (customer_id INT, customer_name TEXT);\n"
                "CREATE TABLE orders (order_id INT, customer_id INT);\n"
                "INSERT INTO customers VALUES (1,'Alice'),(2,'Alice');\n"
                "INSERT INTO orders VALUES (10,1);",
                "Duplicate names tracked accurately by customer_id."
            ),
            (
                "CREATE TABLE customers (customer_id INT, customer_name TEXT);\n"
                "CREATE TABLE orders (order_id INT, customer_id INT);\n"
                "INSERT INTO customers VALUES (1,'Zoya'),(2,'Nia');\n"
                "INSERT INTO orders VALUES (1,1),(2,NULL);",
                "NULL customer_id in orders does not accidentally drop Zoya/Nia erroneously."
            ),
        ],
    },
    {
        "id": "sql-join-3",
        "topic_id": "sql-joins-relationships",
        "title": "Employees Earning More Than Their Direct Manager",
        "level": "BASIC",
        "category": "SQL_JOINS",
        "category_label": "Self-Join Comparison",
        "ordered": True,
        "description": (
            "Write a SQL query to find employees whose `salary` is strictly greater than their direct manager's `salary`.\n\n"
            "Return `emp_id`, `emp_name`, `emp_salary`, `manager_name`, `manager_salary` ordered by `emp_id` ASC."
        ),
        "constraints": ["Employees with manager_id IS NULL have no manager", "Strict > salary comparison"],
        "hints": ["Join employees e with employees m ON e.manager_id = m.emp_id."],
        "company_tags": ["Amazon", "Microsoft", "TCS Prime"],
        "explanation": "Self-joining employees on e.manager_id = m.emp_id aligns each subordinate with their manager's salary.",
        "solution_sql": "SELECT e.emp_id,\n       e.emp_name,\n       e.salary AS emp_salary,\n       m.emp_name AS manager_name,\n       m.salary AS manager_salary\nFROM employees e\nJOIN employees m ON e.manager_id = m.emp_id\nWHERE e.salary > m.salary\nORDER BY e.emp_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE employees (emp_id INT, emp_name TEXT, salary INT, manager_id INT);\n"
                "INSERT INTO employees VALUES (1,'Joe',95000,3),(2,'Henry',80000,4),(3,'Sam',70000,NULL),(4,'Max',90000,NULL);",
                "Joe (95k) earns more than manager Sam (70k)."
            ),
            (
                "CREATE TABLE employees (emp_id INT, emp_name TEXT, salary INT, manager_id INT);\n"
                "INSERT INTO employees VALUES (1,'Boss',100000,NULL),(2,'Lead',100000,1),(3,'Dev',120000,2);",
                "Equal salary excluded; Dev (120k) > Lead (100k) included."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE employees (emp_id INT, emp_name TEXT, salary INT, manager_id INT);\n"
                "INSERT INTO employees VALUES (1,'CEO',200000,NULL),(2,'VP',150000,1);",
                "No subordinate earns more -> empty."
            ),
            (
                "CREATE TABLE employees (emp_id INT, emp_name TEXT, salary INT, manager_id INT);\n"
                "INSERT INTO employees VALUES (10,'A',90000,20),(20,'B',80000,30),(30,'C',70000,NULL);",
                "Multi-level chain matches both A>B and B>C."
            ),
            (
                "CREATE TABLE employees (emp_id INT, emp_name TEXT, salary INT, manager_id INT);\n"
                "INSERT INTO employees VALUES (2,'B',60000,999);",
                "Missing manager_id reference safely ignored by INNER self-join."
            ),
        ],
    },
    {
        "id": "sql-join-4",
        "topic_id": "sql-joins-relationships",
        "title": "All Departments With Count Of High Earners",
        "level": "MEDIUM",
        "category": "SQL_JOINS",
        "category_label": "LEFT JOIN Filtered On Right Clause",
        "ordered": True,
        "description": (
            "List **every** department in `departments` along with the count of employees in that department earning `>= 80000` "
            "(`high_earner_count`). Departments with no qualifying employees MUST still appear with `0`.\n\n"
            "Return `dept_id`, `dept_name`, `high_earner_count` ordered by `high_earner_count` DESC, `dept_id` ASC."
        ),
        "constraints": ["Filter salary >= 80000 in ON clause or conditional COUNT, NOT WHERE", "Count e.emp_id, not *"],
        "hints": ["Putting e.salary >= 80000 in WHERE turns LEFT JOIN into INNER JOIN and drops 0-count departments! Put it inside ON."],
        "company_tags": ["Atlassian", "Salesforce", "Cognizant"],
        "explanation": "Placing e.salary >= 80000 in the LEFT JOIN ON predicate preserves every department row, while COUNT(e.emp_id) counts only non-NULL matches.",
        "solution_sql": "SELECT d.dept_id,\n       d.dept_name,\n       COUNT(e.emp_id) AS high_earner_count\nFROM departments d\nLEFT JOIN employees e\n  ON d.dept_id = e.dept_id AND e.salary >= 80000\nGROUP BY d.dept_id, d.dept_name\nORDER BY high_earner_count DESC, d.dept_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE departments (dept_id INT, dept_name TEXT);\n"
                "CREATE TABLE employees (emp_id INT, dept_id INT, salary INT);\n"
                "INSERT INTO departments VALUES (1,'Engineering'),(2,'HR'),(3,'Support');\n"
                "INSERT INTO employees VALUES (10,1,90000),(11,1,80000),(12,2,55000);",
                "HR has employees (<80k) and Support has zero employees; both must show 0."
            ),
            (
                "CREATE TABLE departments (dept_id INT, dept_name TEXT);\n"
                "CREATE TABLE employees (emp_id INT, dept_id INT, salary INT);\n"
                "INSERT INTO departments VALUES (1,'AI'),(2,'Sales');",
                "Zero rows in employees -> both show 0."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE departments (dept_id INT, dept_name TEXT);\n"
                "CREATE TABLE employees (emp_id INT, dept_id INT, salary INT);\n"
                "INSERT INTO departments VALUES (1,'Ops');\n"
                "INSERT INTO employees VALUES (1,1,79999),(2,1,80000);",
                "Exact boundary 80000 included, 79999 excluded."
            ),
            (
                "CREATE TABLE departments (dept_id INT, dept_name TEXT);\n"
                "CREATE TABLE employees (emp_id INT, dept_id INT, salary INT);\n"
                "INSERT INTO departments VALUES (3,'C'),(1,'A'),(2,'B');\n"
                "INSERT INTO employees VALUES (1,2,90000),(2,1,90000);",
                "Tie at count 1 broken by dept_id ASC."
            ),
            (
                "CREATE TABLE departments (dept_id INT, dept_name TEXT);\n"
                "CREATE TABLE employees (emp_id INT, dept_id INT, salary INT);\n"
                "INSERT INTO departments VALUES (1,'Solo');\n"
                "INSERT INTO employees VALUES (5,1,NULL);",
                "NULL salary does not increment count."
            ),
        ],
    },
    {
        "id": "sql-join-5",
        "topic_id": "sql-joins-relationships",
        "title": "3-Table Course Enrollment & Revenue Report",
        "level": "MEDIUM",
        "category": "SQL_JOINS",
        "category_label": "Multi-Table 3-Way Join",
        "ordered": True,
        "description": (
            "Given `instructors(instructor_id, instructor_name)`, `courses(course_id, instructor_id, title, fee)`, "
            "and `enrollments(enroll_id, course_id, student_id, status)`:\n\n"
            "Calculate each instructor's total enrolled students (`paid_enrollments`) and total revenue (`total_revenue`) "
            "across `status = 'ACTIVE'` enrollments. Include instructors even if they have `0` active enrollments (`total_revenue = 0`).\n\n"
            "Return `instructor_id`, `instructor_name`, `paid_enrollments`, `total_revenue` ordered by `total_revenue` DESC, `instructor_id` ASC."
        ),
        "constraints": ["Multiply active enrollment count by course fee per course", "Include 0-enrollment instructors"],
        "hints": ["LEFT JOIN courses c ON i.instructor_id = c.instructor_id LEFT JOIN enrollments e ON c.course_id = e.course_id AND e.status = 'ACTIVE'.", "Use COALESCE(SUM(CASE WHEN e.enroll_id IS NOT NULL THEN c.fee ELSE 0 END), 0)."],
        "company_tags": ["Infosys", "Unacademy", "Accenture"],
        "explanation": "Chaining two LEFT JOINs while gating enrollment status inside ON preserves instructors with zero courses or zero active enrollments.",
        "solution_sql": "SELECT i.instructor_id,\n       i.instructor_name,\n       COUNT(e.enroll_id) AS paid_enrollments,\n       COALESCE(SUM(CASE WHEN e.enroll_id IS NOT NULL THEN c.fee ELSE 0 END), 0) AS total_revenue\nFROM instructors i\nLEFT JOIN courses c ON i.instructor_id = c.instructor_id\nLEFT JOIN enrollments e ON c.course_id = e.course_id AND e.status = 'ACTIVE'\nGROUP BY i.instructor_id, i.instructor_name\nORDER BY total_revenue DESC, i.instructor_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE instructors (instructor_id INT, instructor_name TEXT);\n"
                "CREATE TABLE courses (course_id INT, instructor_id INT, title TEXT, fee INT);\n"
                "CREATE TABLE enrollments (enroll_id INT, course_id INT, student_id INT, status TEXT);\n"
                "INSERT INTO instructors VALUES (1,'Rohan'),(2,'Neha'),(3,'Vikram');\n"
                "INSERT INTO courses VALUES (10,1,'SQL',500),(11,1,'DSA',800),(12,2,'OS',600);\n"
                "INSERT INTO enrollments VALUES (1,10,101,'ACTIVE'),(2,11,102,'ACTIVE'),(3,12,103,'CANCELLED');",
                "Rohan = 1300; Neha has cancelled enrollment -> 0; Vikram has no courses -> 0."
            ),
            (
                "CREATE TABLE instructors (instructor_id INT, instructor_name TEXT);\n"
                "CREATE TABLE courses (course_id INT, instructor_id INT, title TEXT, fee INT);\n"
                "CREATE TABLE enrollments (enroll_id INT, course_id INT, student_id INT, status TEXT);\n"
                "INSERT INTO instructors VALUES (1,'A');\n"
                "INSERT INTO courses VALUES (10,1,'C1',1000);\n"
                "INSERT INTO enrollments VALUES (1,10,5,'ACTIVE'),(2,10,6,'ACTIVE');",
                "Two active students in 1000 course -> 2000."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE instructors (instructor_id INT, instructor_name TEXT);\n"
                "CREATE TABLE courses (course_id INT, instructor_id INT, title TEXT, fee INT);\n"
                "CREATE TABLE enrollments (enroll_id INT, course_id INT, student_id INT, status TEXT);\n"
                "INSERT INTO instructors VALUES (2,'B'),(1,'A');",
                "Zero courses -> both 0 sorted by instructor_id ASC."
            ),
            (
                "CREATE TABLE instructors (instructor_id INT, instructor_name TEXT);\n"
                "CREATE TABLE courses (course_id INT, instructor_id INT, title TEXT, fee INT);\n"
                "CREATE TABLE enrollments (enroll_id INT, course_id INT, student_id INT, status TEXT);\n"
                "INSERT INTO instructors VALUES (1,'A');\n"
                "INSERT INTO courses VALUES (10,1,'Free',0);\n"
                "INSERT INTO enrollments VALUES (1,10,1,'ACTIVE');",
                "Free course counts 1 paid_enrollment with 0 revenue."
            ),
            (
                "CREATE TABLE instructors (instructor_id INT, instructor_name TEXT);\n"
                "CREATE TABLE courses (course_id INT, instructor_id INT, title TEXT, fee INT);\n"
                "CREATE TABLE enrollments (enroll_id INT, course_id INT, student_id INT, status TEXT);\n"
                "INSERT INTO instructors VALUES (1,'A'),(2,'B');\n"
                "INSERT INTO courses VALUES (1,1,'X',300),(2,2,'Y',300);\n"
                "INSERT INTO enrollments VALUES (1,1,9,'ACTIVE'),(2,2,8,'ACTIVE');",
                "Tie on revenue resolved by instructor_id ASC."
            ),
        ],
    },
    {
        "id": "sql-join-6",
        "topic_id": "sql-joins-relationships",
        "title": "Student Exam Attendance Cross-Matrix",
        "level": "MEDIUM",
        "category": "SQL_JOINS",
        "category_label": "CROSS JOIN + LEFT JOIN",
        "ordered": True,
        "description": (
            "For every `(student, subject)` combination across `students` and `subjects`, find how many times each student "
            "attended each subject's exam (`attended_exams`) in `examinations`.\n\n"
            "Return `student_id`, `student_name`, `subject_name`, `attended_exams` ordered by `student_id` ASC, `subject_name` ASC."
        ),
        "constraints": ["Include 0 for subjects the student never attended", "Duplicate rows in examinations count multiple attempts"],
        "hints": ["Generate all pairs with students s CROSS JOIN subjects sub.", "Then LEFT JOIN examinations e ON s.student_id = e.student_id AND sub.subject_name = e.subject_name."],
        "company_tags": ["Amazon", "Walmart", "TCS Digital"],
        "explanation": "CROSS JOIN builds the complete student-subject grid before LEFT JOINing attendance logs.",
        "solution_sql": "SELECT s.student_id,\n       s.student_name,\n       sub.subject_name,\n       COUNT(e.subject_name) AS attended_exams\nFROM students s\nCROSS JOIN subjects sub\nLEFT JOIN examinations e\n  ON s.student_id = e.student_id AND sub.subject_name = e.subject_name\nGROUP BY s.student_id, s.student_name, sub.subject_name\nORDER BY s.student_id ASC, sub.subject_name ASC;",
        "sample_cases": [
            (
                "CREATE TABLE students (student_id INT, student_name TEXT);\n"
                "CREATE TABLE subjects (subject_name TEXT);\n"
                "CREATE TABLE examinations (student_id INT, subject_name TEXT);\n"
                "INSERT INTO students VALUES (1,'Alice'),(2,'Bob');\n"
                "INSERT INTO subjects VALUES ('Math'),('SQL');\n"
                "INSERT INTO examinations VALUES (1,'Math'),(1,'Math'),(2,'SQL');",
                "Alice: Math=2, SQL=0; Bob: Math=0, SQL=1."
            ),
            (
                "CREATE TABLE students (student_id INT, student_name TEXT);\n"
                "CREATE TABLE subjects (subject_name TEXT);\n"
                "CREATE TABLE examinations (student_id INT, subject_name TEXT);\n"
                "INSERT INTO students VALUES (10,'Zoya');\n"
                "INSERT INTO subjects VALUES ('DBMS'),('OS');",
                "Zero examinations -> all pairs get 0."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE students (student_id INT, student_name TEXT);\n"
                "CREATE TABLE subjects (subject_name TEXT);\n"
                "CREATE TABLE examinations (student_id INT, subject_name TEXT);\n"
                "INSERT INTO students VALUES (2,'B'),(1,'A');\n"
                "INSERT INTO subjects VALUES ('C');\n"
                "INSERT INTO examinations VALUES (1,'C'),(1,'OtherSubject');",
                "Extra unlisted subjects ignored."
            ),
            (
                "CREATE TABLE students (student_id INT, student_name TEXT);\n"
                "CREATE TABLE subjects (subject_name TEXT);\n"
                "CREATE TABLE examinations (student_id INT, subject_name TEXT);\n"
                "INSERT INTO students VALUES (1,'S1');\n"
                "INSERT INTO subjects VALUES ('B'),('A');\n"
                "INSERT INTO examinations VALUES (1,'A'),(1,'B');",
                "Subject ordering A before B."
            ),
            (
                "CREATE TABLE students (student_id INT, student_name TEXT);\n"
                "CREATE TABLE subjects (subject_name TEXT);\n"
                "CREATE TABLE examinations (student_id INT, subject_name TEXT);\n"
                "INSERT INTO subjects VALUES ('Math');",
                "No students -> empty matrix."
            ),
        ],
    },
    {
        "id": "sql-join-7",
        "topic_id": "sql-joins-relationships",
        "title": "Range-Based Tax Bracket Lookup",
        "level": "MEDIUM",
        "category": "SQL_JOINS",
        "category_label": "Non-Equi Range JOIN",
        "ordered": True,
        "description": (
            "Given `taxpayers(person_id, name, annual_income)` and non-overlapping `tax_brackets(min_income, max_income, rate_pct)` "
            "(where `max_income IS NULL` means open-ended top bracket `>= min_income`):\n\n"
            "Compute `tax_owed = ROUND(t.annual_income * b.rate_pct / 100.0, 2)` for each taxpayer.\n"
            "Return `person_id`, `name`, `rate_pct`, `tax_owed` ordered by `person_id` ASC."
        ),
        "constraints": ["Handle open-ended max_income IS NULL cleanly", "Bracket bounds are inclusive"],
        "hints": ["JOIN tax_brackets b ON t.annual_income >= b.min_income AND (b.max_income IS NULL OR t.annual_income <= b.max_income)."],
        "company_tags": ["Deloitte", "Paytm", "Oracle"],
        "explanation": "Non-equi join combines lower bound check with NULL-safe upper bound check.",
        "solution_sql": "SELECT t.person_id,\n       t.name,\n       b.rate_pct,\n       ROUND(t.annual_income * b.rate_pct / 100.0, 2) AS tax_owed\nFROM taxpayers t\nJOIN tax_brackets b\n  ON t.annual_income >= b.min_income\n AND (b.max_income IS NULL OR t.annual_income <= b.max_income)\nORDER BY t.person_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE taxpayers (person_id INT, name TEXT, annual_income INT);\n"
                "CREATE TABLE tax_brackets (min_income INT, max_income INT, rate_pct INT);\n"
                "INSERT INTO tax_brackets VALUES (0,500000,0),(500001,1000000,10),(1000001,NULL,20);\n"
                "INSERT INTO taxpayers VALUES (1,'Riya',400000),(2,'Karan',1000000),(3,'Meera',1500000);",
                "Riya=0%, Karan boundary=10%, Meera open-ended=20%."
            ),
            (
                "CREATE TABLE taxpayers (person_id INT, name TEXT, annual_income INT);\n"
                "CREATE TABLE tax_brackets (min_income INT, max_income INT, rate_pct INT);\n"
                "INSERT INTO tax_brackets VALUES (0,100,5),(101,NULL,15);\n"
                "INSERT INTO taxpayers VALUES (10,'Z',100),(11,'A',101);",
                "Exact boundary transition 100 -> 101."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE taxpayers (person_id INT, name TEXT, annual_income INT);\n"
                "CREATE TABLE tax_brackets (min_income INT, max_income INT, rate_pct INT);\n"
                "INSERT INTO tax_brackets VALUES (0,500,0),(501,NULL,30);\n"
                "INSERT INTO taxpayers VALUES (1,'Zero',0);",
                "Zero income lands in min bracket."
            ),
            (
                "CREATE TABLE taxpayers (person_id INT, name TEXT, annual_income INT);\n"
                "CREATE TABLE tax_brackets (min_income INT, max_income INT, rate_pct INT);\n"
                "INSERT INTO tax_brackets VALUES (0,999,12);\n"
                "INSERT INTO taxpayers VALUES (5,'E',555);",
                "Fractional tax rounding check."
            ),
            (
                "CREATE TABLE taxpayers (person_id INT, name TEXT, annual_income INT);\n"
                "CREATE TABLE tax_brackets (min_income INT, max_income INT, rate_pct INT);\n"
                "INSERT INTO tax_brackets VALUES (0,1000,10),(1001,NULL,25);\n"
                "INSERT INTO taxpayers VALUES (3,'C',2000),(1,'A',500);",
                "Ordered by person_id ASC."
            ),
        ],
    },
    {
        "id": "sql-join-8",
        "topic_id": "sql-joins-relationships",
        "title": "Referral Tree Direct And Grand-Referrer Mapping",
        "level": "MEDIUM",
        "category": "SQL_JOINS",
        "category_label": "Chained Left Self-Joins",
        "ordered": True,
        "description": (
            "Users in `users(user_id, username, referred_by)` may be referred by another user. "
            "Return every user along with their direct referrer's username (`referrer`) and that referrer's own referrer "
            "(`grand_referrer`) — both `NULL` if missing.\n\n"
            "Return `user_id`, `username`, `referrer`, `grand_referrer` ordered by `user_id` ASC."
        ),
        "constraints": ["Return all users regardless of NULL referrers"],
        "hints": ["Chain two LEFT JOINs to users u1 and users u2."],
        "company_tags": ["PhonePe", "Uber", "Zomato"],
        "explanation": "Two chained LEFT self-joins traverse two hops upward in a referral hierarchy without dropping root users.",
        "solution_sql": "SELECT u.user_id,\n       u.username,\n       r1.username AS referrer,\n       r2.username AS grand_referrer\nFROM users u\nLEFT JOIN users r1 ON u.referred_by = r1.user_id\nLEFT JOIN users r2 ON r1.referred_by = r2.user_id\nORDER BY u.user_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE users (user_id INT, username TEXT, referred_by INT);\n"
                "INSERT INTO users VALUES (1,'Root',NULL),(2,'Bob',1),(3,'Charlie',2),(4,'Dana',3);",
                "Dana -> Charlie -> Bob; Root has NULL, NULL."
            ),
            (
                "CREATE TABLE users (user_id INT, username TEXT, referred_by INT);\n"
                "INSERT INTO users VALUES (10,'Solo',NULL);",
                "Single root user."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE users (user_id INT, username TEXT, referred_by INT);\n"
                "INSERT INTO users VALUES (2,'B',99),(1,'A',2);",
                "Deleted parent referrer 99 leaves r1 NULL gracefully."
            ),
            (
                "CREATE TABLE users (user_id INT, username TEXT, referred_by INT);\n"
                "INSERT INTO users VALUES (1,'U1',2),(2,'U2',1);",
                "Mutual cycle handles 2 hops cleanly without infinite recursion."
            ),
            (
                "CREATE TABLE users (user_id INT, username TEXT, referred_by INT);\n"
                "INSERT INTO users VALUES (3,'C',1),(1,'A',NULL),(2,'B',1);",
                "Multiple branches from Root 1."
            ),
        ],
    },
    {
        "id": "sql-join-9",
        "topic_id": "sql-joins-relationships",
        "title": "Matched Symmetric Coordinate Pairs",
        "level": "HARD",
        "category": "SQL_JOINS",
        "category_label": "Self-Join With Multiplicity Edge Case",
        "ordered": True,
        "description": (
            "Two pairs `(x1, y1)` and `(x2, y2)` in `points(x, y)` are **symmetric** if `x1 = y2` AND `y1 = x2`.\n\n"
            "Write a SQL query to return all unique symmetric pairs `(x, y)` with `x <= y`, ordered by `x` ASC, `y` ASC.\n"
            "**Crucial Edge Case:** A pair where `x = y` (like `(20, 20)`) is symmetric ONLY if there are at least **two** identical rows `(20, 20)` in `points`!"
        ),
        "constraints": ["Output columns: x, y with x <= y", "Deduplicate repeated symmetric outputs"],
        "hints": ["Either split x < y (JOIN where p1.x = p2.y AND p1.y = p2.x AND p1.x < p2.y) UNION ALL / OR GROUP BY x, y HAVING COUNT(*) > 1 for x = y, OR use ROW_NUMBER() to give rows distinct IDs!"],
        "company_tags": ["Google", "Microsoft", "HackerRank"],
        "explanation": "Assigning ROW_NUMBER() gives duplicate rows distinct identities for clean self-joining, preventing (20,20) from matching itself alone.",
        "solution_sql": "WITH numbered AS (\n  SELECT x, y, ROW_NUMBER() OVER () AS rn\n  FROM points\n)\nSELECT DISTINCT a.x, a.y\nFROM numbered a\nJOIN numbered b\n  ON a.x = b.y AND a.y = b.x AND a.rn <> b.rn\nWHERE a.x <= a.y\nORDER BY a.x ASC, a.y ASC;",
        "sample_cases": [
            (
                "CREATE TABLE points (x INT, y INT);\n"
                "INSERT INTO points VALUES (20,20),(20,20),(20,21),(23,22),(22,23),(21,20),(5,5);",
                "(20,20) appears twice -> included; (5,5) appears once -> excluded; (20,21)&(21,20) -> outputs (20,21)."
            ),
            (
                "CREATE TABLE points (x INT, y INT);\n"
                "INSERT INTO points VALUES (1,2),(3,4),(5,5);",
                "No symmetric pairs -> empty."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE points (x INT, y INT);\n"
                "INSERT INTO points VALUES (10,10),(10,10),(10,10);",
                "Three copies of (10,10) collapse cleanly to single output row."
            ),
            (
                "CREATE TABLE points (x INT, y INT);\n"
                "INSERT INTO points VALUES (-2,3),(3,-2),(-5,-1),(-1,-5);",
                "Negative coordinate pairs ordered x ASC."
            ),
            (
                "CREATE TABLE points (x INT, y INT);\n"
                "INSERT INTO points VALUES (2,1),(1,2),(2,1);",
                "Duplicates on asymmetric pair still output once as (1,2)."
            ),
        ],
    },
    {
        "id": "sql-join-10",
        "topic_id": "sql-joins-relationships",
        "title": "Net Bank Account Balance & Credit Limit Alert",
        "level": "HARD",
        "category": "SQL_JOINS",
        "category_label": "Multi-Role Transaction Join",
        "ordered": True,
        "description": (
            "Given `accounts(acc_id, holder_name, opening_balance, credit_limit)` and `transfers(tx_id, sender_id, receiver_id, amount)`:\n\n"
            "Compute every account's `current_balance = opening_balance - total_sent + total_received`, and a flag `over_limit_flag` "
            "(`'YES'` if `current_balance < -credit_limit` or `current_balance < 0`? Specifically: `'YES'` if `current_balance < 0`, else `'NO'`).\n\n"
            "Wait carefully: `over_limit_flag` should be `'YES'` when `current_balance < 0`, otherwise `'NO'`. Also include `net_available = current_balance + credit_limit`.\n"
            "Return `acc_id`, `holder_name`, `current_balance`, `over_limit_flag` ordered by `acc_id` ASC."
        ),
        "constraints": ["Include accounts with zero sent and zero received transfers", "Avoid double-counting transfers when joining sender + receiver"],
        "hints": ["Aggregate sent and received sums separately in CTEs (or UNION ALL ledger entries) BEFORE joining to accounts — never join both directly in one FROM without pre-aggregating!"],
        "company_tags": ["PayPal", "Goldman Sachs", "JPMorgan"],
        "explanation": "Expanding transfers into signed debit/credit rows in a UNION ALL CTE eliminates Cartesian fan-out between outgoing and incoming transfers.",
        "solution_sql": "WITH ledger AS (\n  SELECT sender_id AS acc_id, -amount AS delta FROM transfers\n  UNION ALL\n  SELECT receiver_id AS acc_id, amount AS delta FROM transfers\n),\nnet AS (\n  SELECT acc_id, SUM(delta) AS net_delta\n  FROM ledger\n  GROUP BY acc_id\n)\nSELECT a.acc_id,\n       a.holder_name,\n       a.opening_balance + COALESCE(n.net_delta, 0) AS current_balance,\n       CASE WHEN a.opening_balance + COALESCE(n.net_delta, 0) < 0 THEN 'YES' ELSE 'NO' END AS over_limit_flag\nFROM accounts a\nLEFT JOIN net n ON a.acc_id = n.acc_id\nORDER BY a.acc_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE accounts (acc_id INT, holder_name TEXT, opening_balance INT, credit_limit INT);\n"
                "CREATE TABLE transfers (tx_id INT, sender_id INT, receiver_id INT, amount INT);\n"
                "INSERT INTO accounts VALUES (1,'Winston',100,200),(2,'Moustafa',200,100),(3,'Marwan',50,0);\n"
                "INSERT INTO transfers VALUES (1,1,3,300),(2,2,1,500);",
                "Winston: 100 - 300 + 500 = 300 (NO); Moustafa: 200 - 500 = -300 (YES); Marwan: 50 + 300 = 350 (NO)."
            ),
            (
                "CREATE TABLE accounts (acc_id INT, holder_name TEXT, opening_balance INT, credit_limit INT);\n"
                "CREATE TABLE transfers (tx_id INT, sender_id INT, receiver_id INT, amount INT);\n"
                "INSERT INTO accounts VALUES (10,'Solo',500,100);",
                "No transfers -> keeps opening_balance."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE accounts (acc_id INT, holder_name TEXT, opening_balance INT, credit_limit INT);\n"
                "CREATE TABLE transfers (tx_id INT, sender_id INT, receiver_id INT, amount INT);\n"
                "INSERT INTO accounts VALUES (1,'A',100,50),(2,'B',100,50);\n"
                "INSERT INTO transfers VALUES (1,1,2,100),(2,1,2,0),(3,2,1,50);",
                "Multiple outgoing + incoming transfers without Cartesian multiplication."
            ),
            (
                "CREATE TABLE accounts (acc_id INT, holder_name TEXT, opening_balance INT, credit_limit INT);\n"
                "CREATE TABLE transfers (tx_id INT, sender_id INT, receiver_id INT, amount INT);\n"
                "INSERT INTO accounts VALUES (1,'ExactZero',100,0),(2,'NegOne',0,0);\n"
                "INSERT INTO transfers VALUES (1,1,2,100),(2,2,1,101);",
                "Exact 0 is NOT over limit (NO); -1 IS over limit (YES)."
            ),
            (
                "CREATE TABLE accounts (acc_id INT, holder_name TEXT, opening_balance INT, credit_limit INT);\n"
                "CREATE TABLE transfers (tx_id INT, sender_id INT, receiver_id INT, amount INT);\n"
                "INSERT INTO accounts VALUES (1,'SelfTx',50,10);\n"
                "INSERT INTO transfers VALUES (1,1,1,25);",
                "Self-transfer nets to zero change."
            ),
        ],
    },

    # ── STAGE 4: SUBQUERIES, EXISTS & CTES (WITH) ────────────────────────────
    {
        "id": "sql-sub-1",
        "topic_id": "sql-subqueries-ctes",
        "title": "Employees Earning Above Company Average",
        "level": "BASIC",
        "category": "SQL_SUBQUERIES",
        "category_label": "Scalar Subquery",
        "ordered": True,
        "description": (
            "Write a query to find `emp_id`, `emp_name`, `salary` for all employees whose `salary` is strictly greater "
            "than the average salary across the entire `payroll` table.\n\nOrder by `salary` DESC, `emp_id` ASC."
        ),
        "constraints": ["Ignore NULL salaries inside average if any? AVG automatically skips NULLs.", "Sort salary DESC, emp_id ASC"],
        "hints": ["WHERE salary > (SELECT AVG(salary) FROM payroll)."],
        "company_tags": ["TCS", "Wipro", "Infosys"],
        "explanation": "A scalar subquery computes the global mean salary once so WHERE filters employees exceeding it.",
        "solution_sql": "SELECT emp_id, emp_name, salary\nFROM payroll\nWHERE salary > (SELECT AVG(salary) FROM payroll)\nORDER BY salary DESC, emp_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE payroll (emp_id INT, emp_name TEXT, salary INT);\n"
                "INSERT INTO payroll VALUES (1,'A',40000),(2,'B',60000),(3,'C',80000),(4,'D',60000);",
                "Average = 60000 -> only C (80000) is strictly above average."
            ),
            (
                "CREATE TABLE payroll (emp_id INT, emp_name TEXT, salary INT);\n"
                "INSERT INTO payroll VALUES (1,'X',100),(2,'Y',100);",
                "Equal salaries -> nobody strictly above average."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE payroll (emp_id INT, emp_name TEXT, salary INT);\n"
                "INSERT INTO payroll VALUES (3,'Z',90),(1,'A',90),(2,'B',30);",
                "Average = 70 -> both 90s tie-broken by emp_id ASC."
            ),
            (
                "CREATE TABLE payroll (emp_id INT, emp_name TEXT, salary INT);\n"
                "INSERT INTO payroll VALUES (1,'A',50000);",
                "Single employee -> empty."
            ),
            (
                "CREATE TABLE payroll (emp_id INT, emp_name TEXT, salary INT);\n"
                "INSERT INTO payroll VALUES (1,'A',10),(2,'B',20),(3,'C',NULL);",
                "NULL salary skipped properly in average (15)."
            ),
        ],
    },
    {
        "id": "sql-sub-2",
        "topic_id": "sql-subqueries-ctes",
        "title": "Products Never Ordered (NULL-Safe NOT EXISTS)",
        "level": "BASIC",
        "category": "SQL_SUBQUERIES",
        "category_label": "EXISTS / NOT EXISTS Anti-Subquery",
        "ordered": True,
        "description": (
            "Find `product_id`, `product_name`, `price` for every product in `catalog` that has never appeared in "
            "`order_lines` — even when `order_lines.product_id` may contain `NULL` rows.\n\nOrder by `product_id` ASC."
        ),
        "constraints": ["Beware NOT IN when subquery contains NULL!", "Use NOT EXISTS for NULL-safety"],
        "hints": ["WHERE NOT EXISTS (SELECT 1 FROM order_lines ol WHERE ol.product_id = c.product_id)."],
        "company_tags": ["Accenture", "Capgemini", "Oracle"],
        "explanation": "NOT IN fails silently by returning 0 rows if any NULL exists in order_lines.product_id; NOT EXISTS handles NULLs cleanly.",
        "solution_sql": "SELECT c.product_id, c.product_name, c.price\nFROM catalog c\nWHERE NOT EXISTS (\n  SELECT 1 FROM order_lines ol WHERE ol.product_id = c.product_id\n)\nORDER BY c.product_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE catalog (product_id INT, product_name TEXT, price INT);\n"
                "CREATE TABLE order_lines (line_id INT, product_id INT);\n"
                "INSERT INTO catalog VALUES (1,'Pen',20),(2,'Book',150),(3,'Bag',900);\n"
                "INSERT INTO order_lines VALUES (10,1),(11,NULL);",
                "Classic NOT IN trap: row 11 has NULL product_id; Book & Bag must still be returned!"
            ),
            (
                "CREATE TABLE catalog (product_id INT, product_name TEXT, price INT);\n"
                "CREATE TABLE order_lines (line_id INT, product_id INT);\n"
                "INSERT INTO catalog VALUES (1,'Item',50);\n"
                "INSERT INTO order_lines VALUES (1,1);",
                "All ordered -> empty."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE catalog (product_id INT, product_name TEXT, price INT);\n"
                "CREATE TABLE order_lines (line_id INT, product_id INT);\n"
                "INSERT INTO catalog VALUES (5,'B',10),(2,'A',20);\n"
                "INSERT INTO order_lines VALUES (1,NULL),(2,NULL);",
                "All order lines NULL -> both catalog items returned."
            ),
            (
                "CREATE TABLE catalog (product_id INT, product_name TEXT, price INT);\n"
                "CREATE TABLE order_lines (line_id INT, product_id INT);\n"
                "INSERT INTO catalog VALUES (1,'X',10),(2,'Y',20);",
                "Empty order_lines -> returns everything."
            ),
            (
                "CREATE TABLE catalog (product_id INT, product_name TEXT, price INT);\n"
                "CREATE TABLE order_lines (line_id INT, product_id INT);\n"
                "INSERT INTO catalog VALUES (1,'X',10),(2,'Y',20);\n"
                "INSERT INTO order_lines VALUES (1,1),(2,1),(3,2);",
                "Empty."
            ),
        ],
    },
    {
        "id": "sql-sub-3",
        "topic_id": "sql-subqueries-ctes",
        "title": "Employees Exceeding Their Own Department Average",
        "level": "MEDIUM",
        "category": "SQL_SUBQUERIES",
        "category_label": "Correlated Subquery vs CTE",
        "ordered": True,
        "description": (
            "Find employees whose salary is strictly greater than the average salary of **their own department**.\n\n"
            "Return `emp_id`, `emp_name`, `dept_id`, `salary`, `dept_avg` (rounded to 2 decimals) ordered by `emp_id` ASC."
        ),
        "constraints": ["Compare each employee against only their dept_id's mean salary", "Order by emp_id ASC"],
        "hints": ["Build a dept_stats CTE with GROUP BY dept_id, AVG(salary) AS dept_avg, then join it back to employees."],
        "company_tags": ["Amazon", "Flipkart", "TCS Digital"],
        "explanation": "Pre-computing department averages in a CTE avoids repeated per-row correlation and makes returning dept_avg clean.",
        "solution_sql": "WITH dept_stats AS (\n  SELECT dept_id, ROUND(AVG(salary), 2) AS dept_avg, AVG(salary) AS raw_avg\n  FROM dept_employees\n  GROUP BY dept_id\n)\nSELECT e.emp_id, e.emp_name, e.dept_id, e.salary, ds.dept_avg\nFROM dept_employees e\nJOIN dept_stats ds ON e.dept_id = ds.dept_id\nWHERE e.salary > ds.raw_avg\nORDER BY e.emp_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE dept_employees (emp_id INT, emp_name TEXT, dept_id INT, salary INT);\n"
                "INSERT INTO dept_employees VALUES (1,'A',10,100),(2,'B',10,60),(3,'C',20,50),(4,'D',20,50);",
                "Dept 10 avg=80 -> A passes; Dept 20 avg=50 -> nobody strictly exceeds."
            ),
            (
                "CREATE TABLE dept_employees (emp_id INT, emp_name TEXT, dept_id INT, salary INT);\n"
                "INSERT INTO dept_employees VALUES (1,'X',1,100),(2,'Y',1,150),(3,'Z',1,200);",
                "Dept avg 150 -> only Z (200) exceeds."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE dept_employees (emp_id INT, emp_name TEXT, dept_id INT, salary INT);\n"
                "INSERT INTO dept_employees VALUES (1,'Solo',5,90000);",
                "Single-member dept -> cannot strictly exceed own salary."
            ),
            (
                "CREATE TABLE dept_employees (emp_id INT, emp_name TEXT, dept_id INT, salary INT);\n"
                "INSERT INTO dept_employees VALUES (4,'D',1,100),(1,'A',1,50),(2,'B',1,60);",
                "Non-integer avg 70.0 -> 100 qualifies."
            ),
            (
                "CREATE TABLE dept_employees (emp_id INT, emp_name TEXT, dept_id INT, salary INT);\n"
                "INSERT INTO dept_employees VALUES (1,'A',1,10),(2,'B',1,20),(3,'C',1,20);",
                "Avg = 16.67 -> both 20s qualify."
            ),
        ],
    },
    {
        "id": "sql-sub-4",
        "topic_id": "sql-subqueries-ctes",
        "title": "Second Highest Distinct Salary",
        "level": "MEDIUM",
        "category": "SQL_SUBQUERIES",
        "category_label": "NULL Return Edge Case",
        "ordered": True,
        "description": (
            "Write a SQL query to report the **second highest distinct** salary from `salaries` as `second_highest_salary`.\n\n"
            "If there is no second highest distinct salary (fewer than 2 distinct values), return a single row containing `NULL`."
        ),
        "constraints": ["MUST return 1 row with NULL (not 0 rows) when absent", "Column alias: second_highest_salary"],
        "hints": ["Wrap (SELECT DISTINCT salary FROM salaries ORDER BY salary DESC LIMIT 1 OFFSET 1) inside an outer SELECT (...) AS second_highest_salary — scalar subqueries return NULL when empty!"],
        "company_tags": ["Amazon", "Google", "LeetCode Classic"],
        "explanation": "Wrapping LIMIT 1 OFFSET 1 in a scalar SELECT guarantees SQLite returns a 1-row NULL result instead of an empty set when <2 distinct salaries exist.",
        "solution_sql": "SELECT (\n  SELECT DISTINCT salary\n  FROM salaries\n  WHERE salary IS NOT NULL\n  ORDER BY salary DESC\n  LIMIT 1 OFFSET 1\n) AS second_highest_salary;",
        "sample_cases": [
            (
                "CREATE TABLE salaries (id INT, salary INT);\n"
                "INSERT INTO salaries VALUES (1,100),(2,200),(3,300);",
                "Distinct salaries 300, 200, 100 -> returns 200."
            ),
            (
                "CREATE TABLE salaries (id INT, salary INT);\n"
                "INSERT INTO salaries VALUES (1,100);",
                "Only 1 row -> must return 1 row with NULL."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE salaries (id INT, salary INT);\n"
                "INSERT INTO salaries VALUES (1,500),(2,500),(3,400);",
                "Tied top salary 500 -> second distinct is 400."
            ),
            (
                "CREATE TABLE salaries (id INT, salary INT);\n"
                "INSERT INTO salaries VALUES (1,500),(2,500);",
                "All identical salaries -> 1 row with NULL."
            ),
            (
                "CREATE TABLE salaries (id INT, salary INT);\n"
                "INSERT INTO salaries VALUES (1,100),(2,NULL),(3,200);",
                "Ignores NULL row so second highest distinct is 100."
            ),
        ],
    },
    {
        "id": "sql-sub-5",
        "topic_id": "sql-subqueries-ctes",
        "title": "Departments With No Churn (Zero Resignations)",
        "level": "MEDIUM",
        "category": "SQL_SUBQUERIES",
        "category_label": "EXISTS & Conditional Filtering",
        "ordered": True,
        "description": (
            "Return `dept_id`, `dept_name` for departments that currently have **at least 1 active employee** (`status = 'ACTIVE'`) "
            "AND **zero resigned employees** (`status = 'RESIGNED'`) in `hr_roster`.\n\nOrder by `dept_id` ASC."
        ),
        "constraints": ["Exclude completely empty departments", "Use EXISTS + NOT EXISTS cleanly"],
        "hints": ["Check EXISTS (... status = 'ACTIVE') AND NOT EXISTS (... status = 'RESIGNED')."],
        "company_tags": ["Cognizant", "Capgemini", "Zoho"],
        "explanation": "EXISTS requires positive presence of active staff while NOT EXISTS rejects any department with a resignation.",
        "solution_sql": "SELECT d.dept_id, d.dept_name\nFROM hr_departments d\nWHERE EXISTS (\n  SELECT 1 FROM hr_roster r WHERE r.dept_id = d.dept_id AND r.status = 'ACTIVE'\n)\n  AND NOT EXISTS (\n  SELECT 1 FROM hr_roster r WHERE r.dept_id = d.dept_id AND r.status = 'RESIGNED'\n)\nORDER BY d.dept_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE hr_departments (dept_id INT, dept_name TEXT);\n"
                "CREATE TABLE hr_roster (emp_id INT, dept_id INT, status TEXT);\n"
                "INSERT INTO hr_departments VALUES (1,'Core'),(2,'Ops'),(3,'Empty');\n"
                "INSERT INTO hr_roster VALUES (10,1,'ACTIVE'),(11,2,'ACTIVE'),(12,2,'RESIGNED');",
                "Core has only ACTIVE; Ops had 1 resignation; Empty has zero staff."
            ),
            (
                "CREATE TABLE hr_departments (dept_id INT, dept_name TEXT);\n"
                "CREATE TABLE hr_roster (emp_id INT, dept_id INT, status TEXT);\n"
                "INSERT INTO hr_departments VALUES (1,'A');\n"
                "INSERT INTO hr_roster VALUES (1,1,'RESIGNED');",
                "Resigned only -> excluded."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE hr_departments (dept_id INT, dept_name TEXT);\n"
                "CREATE TABLE hr_roster (emp_id INT, dept_id INT, status TEXT);\n"
                "INSERT INTO hr_departments VALUES (2,'B'),(1,'A');\n"
                "INSERT INTO hr_roster VALUES (1,1,'ACTIVE'),(2,2,'ACTIVE'),(3,2,'ON_LEAVE');",
                "ON_LEAVE does not count as RESIGNED."
            ),
            (
                "CREATE TABLE hr_departments (dept_id INT, dept_name TEXT);\n"
                "CREATE TABLE hr_roster (emp_id INT, dept_id INT, status TEXT);\n"
                "INSERT INTO hr_departments VALUES (1,'A');",
                "No roster rows -> empty."
            ),
            (
                "CREATE TABLE hr_departments (dept_id INT, dept_name TEXT);\n"
                "CREATE TABLE hr_roster (emp_id INT, dept_id INT, status TEXT);\n"
                "INSERT INTO hr_departments VALUES (1,'A');\n"
                "INSERT INTO hr_roster VALUES (1,1,'ACTIVE'),(2,1,'ACTIVE'),(3,1,'RESIGNED');",
                "Any single resignation disqualifies the department."
            ),
        ],
    },
    {
        "id": "sql-sub-6",
        "topic_id": "sql-subqueries-ctes",
        "title": "Mutual Friend Recommender (Customers Buying Both A & B)",
        "level": "MEDIUM",
        "category": "SQL_SUBQUERIES",
        "category_label": "Multi-Condition CTE Set Filter",
        "ordered": True,
        "description": (
            "Find `customer_id`, `customer_name` of customers who bought `'Laptop'` AND bought `'Mouse'`, "
            "AND **never** bought `'Extended Warranty'`.\n\nOrder by `customer_id` ASC."
        ),
        "constraints": ["A customer may have multiple orders for the same item", "Exclude customers who bought Extended Warranty"],
        "hints": ["Group orders by customer or combine IN / NOT IN subqueries / HAVING conditional sums."],
        "company_tags": ["Amazon", "Flipkart", "Walmart"],
        "explanation": "Conditional aggregation in HAVING cleanly checks required products (>=1) and excluded product (=0) in one CTE.",
        "solution_sql": "WITH flags AS (\n  SELECT customer_id,\n         SUM(CASE WHEN product_name = 'Laptop' THEN 1 ELSE 0 END) AS has_laptop,\n         SUM(CASE WHEN product_name = 'Mouse' THEN 1 ELSE 0 END) AS has_mouse,\n         SUM(CASE WHEN product_name = 'Extended Warranty' THEN 1 ELSE 0 END) AS has_warranty\n  FROM customer_orders\n  GROUP BY customer_id\n)\nSELECT c.customer_id, c.customer_name\nFROM customers c\nJOIN flags f ON c.customer_id = f.customer_id\nWHERE f.has_laptop > 0 AND f.has_mouse > 0 AND f.has_warranty = 0\nORDER BY c.customer_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE customers (customer_id INT, customer_name TEXT);\n"
                "CREATE TABLE customer_orders (order_id INT, customer_id INT, product_name TEXT);\n"
                "INSERT INTO customers VALUES (1,'Aarav'),(2,'Riya'),(3,'Kabir');\n"
                "INSERT INTO customer_orders VALUES (1,1,'Laptop'),(2,1,'Mouse'),(3,2,'Laptop'),(4,2,'Mouse'),(5,2,'Extended Warranty'),(6,3,'Laptop');",
                "Only Aarav bought Laptop + Mouse without Extended Warranty."
            ),
            (
                "CREATE TABLE customers (customer_id INT, customer_name TEXT);\n"
                "CREATE TABLE customer_orders (order_id INT, customer_id INT, product_name TEXT);\n"
                "INSERT INTO customers VALUES (5,'Z');\n"
                "INSERT INTO customer_orders VALUES (1,5,'Laptop'),(2,5,'Laptop');",
                "Bought Laptop twice without Mouse -> excluded."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE customers (customer_id INT, customer_name TEXT);\n"
                "CREATE TABLE customer_orders (order_id INT, customer_id INT, product_name TEXT);\n"
                "INSERT INTO customers VALUES (1,'A'),(2,'B');\n"
                "INSERT INTO customer_orders VALUES (1,2,'Laptop'),(2,2,'Mouse'),(3,1,'Laptop'),(4,1,'Mouse');",
                "Both qualify ordered by customer_id ASC."
            ),
            (
                "CREATE TABLE customers (customer_id INT, customer_name TEXT);\n"
                "CREATE TABLE customer_orders (order_id INT, customer_id INT, product_name TEXT);\n"
                "INSERT INTO customers VALUES (1,'A');",
                "Zero orders -> empty."
            ),
            (
                "CREATE TABLE customers (customer_id INT, customer_name TEXT);\n"
                "CREATE TABLE customer_orders (order_id INT, customer_id INT, product_name TEXT);\n"
                "INSERT INTO customers VALUES (1,'A');\n"
                "INSERT INTO customer_orders VALUES (1,1,'Mouse'),(2,1,'Keyboard'),(3,1,'Laptop'),(4,1,'Bag');",
                "Extra unrelated items allowed."
            ),
        ],
    },
    {
        "id": "sql-sub-7",
        "topic_id": "sql-subqueries-ctes",
        "title": "Movie Fanatics & Highest-Rated Movie",
        "level": "MEDIUM",
        "category": "SQL_SUBQUERIES",
        "category_label": "Chained CTEs + Tie-Break Union",
        "ordered": True,
        "description": (
            "Write a SQL query that returns exactly 2 rows in one `results` column:\n"
            "1. The `name` of the user who has rated the greatest number of movies (alphabetically smallest name on ties).\n"
            "2. The `title` of the movie with the highest average rating in `'2026-02'` (alphabetically smallest title on ties).\n\n"
            "Keep row 1 (top user) first, followed by row 2 (top movie)."
        ),
        "constraints": ["Return column: results", "Preserve duplicate top names cleanly via UNION ALL"],
        "hints": ["Use two separate CTEs/subqueries with LIMIT 1 wrapped in parentheses, joined by UNION ALL."],
        "company_tags": ["Netflix", "Amazon", "LeetCode"],
        "explanation": "Wrapping each ordered LIMIT 1 query inside a CTE before UNION ALL avoids losing identical names/titles and preserves row order.",
        "solution_sql": "WITH top_user AS (\n  SELECT u.name AS results\n  FROM movie_users u\n  JOIN movie_ratings mr ON u.user_id = mr.user_id\n  GROUP BY u.user_id, u.name\n  ORDER BY COUNT(*) DESC, u.name ASC\n  LIMIT 1\n),\ntop_movie AS (\n  SELECT m.title AS results\n  FROM movies m\n  JOIN movie_ratings mr ON m.movie_id = mr.movie_id\n  WHERE mr.created_at LIKE '2026-02%'\n  GROUP BY m.movie_id, m.title\n  ORDER BY AVG(mr.rating) DESC, m.title ASC\n  LIMIT 1\n)\nSELECT results FROM top_user\nUNION ALL\nSELECT results FROM top_movie;",
        "sample_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE movies (movie_id INT, title TEXT);\n"
                "CREATE TABLE movie_users (user_id INT, name TEXT);\n"
                "CREATE TABLE movie_ratings (movie_id INT, user_id INT, rating INT, created_at TEXT);\n"
                "INSERT INTO movies VALUES (1,'Avengers'),(2,'Frozen'),(3,'Joker');\n"
                "INSERT INTO movie_users VALUES (1,'Daniel'),(2,'Monica'),(3,'Maria');\n"
                "INSERT INTO movie_ratings VALUES (1,1,3,'2026-01-12'),(1,2,4,'2026-02-11'),(1,3,2,'2026-02-12'),(2,1,5,'2026-02-01'),(2,2,2,'2026-02-01'),(3,1,3,'2026-02-22'),(3,2,4,'2026-02-25');",
                "Daniel & Monica both have 3 ratings -> Daniel wins alphabetically; Frozen avg=(5+2)/2=3.5 & Joker avg=(3+4)/2=3.5 -> Frozen wins."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE movies (movie_id INT, title TEXT);\n"
                "CREATE TABLE movie_users (user_id INT, name TEXT);\n"
                "CREATE TABLE movie_ratings (movie_id INT, user_id INT, rating INT, created_at TEXT);\n"
                "INSERT INTO movies VALUES (1,'Alpha');\n"
                "INSERT INTO movie_users VALUES (1,'Alpha');\n"
                "INSERT INTO movie_ratings VALUES (1,1,5,'2026-02-10');",
                "Identical string in user & movie preserved by UNION ALL."
            ),
        ],
        "hidden_cases": [
            (
                "-- @ordered\n"
                "CREATE TABLE movies (movie_id INT, title TEXT);\n"
                "CREATE TABLE movie_users (user_id INT, name TEXT);\n"
                "CREATE TABLE movie_ratings (movie_id INT, user_id INT, rating INT, created_at TEXT);\n"
                "INSERT INTO movies VALUES (1,'A'),(2,'B');\n"
                "INSERT INTO movie_users VALUES (1,'Z'),(2,'A');\n"
                "INSERT INTO movie_ratings VALUES (1,1,1,'2026-02-01'),(2,2,5,'2026-01-01'),(1,2,4,'2026-02-15');",
                "A rated 2 movies; Movie A has Feb 2026 ratings -> (A, A)."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE movies (movie_id INT, title TEXT);\n"
                "CREATE TABLE movie_users (user_id INT, name TEXT);\n"
                "CREATE TABLE movie_ratings (movie_id INT, user_id INT, rating INT, created_at TEXT);\n"
                "INSERT INTO movies VALUES (1,'M1'),(2,'M2');\n"
                "INSERT INTO movie_users VALUES (1,'U1');\n"
                "INSERT INTO movie_ratings VALUES (1,1,5,'2026-02-28'),(2,1,5,'2026-02-01');",
                "Feb boundary dates 01 and 28 included."
            ),
            (
                "-- @ordered\n"
                "CREATE TABLE movies (movie_id INT, title TEXT);\n"
                "CREATE TABLE movie_users (user_id INT, name TEXT);\n"
                "CREATE TABLE movie_ratings (movie_id INT, user_id INT, rating INT, created_at TEXT);\n"
                "INSERT INTO movies VALUES (1,'Beta'),(2,'Gamma');\n"
                "INSERT INTO movie_users VALUES (1,'Dev');\n"
                "INSERT INTO movie_ratings VALUES (1,1,2,'2026-02-05'),(2,1,5,'2026-02-06');",
                "Top user Dev, top movie Gamma."
            ),
        ],
    },
    {
        "id": "sql-sub-8",
        "topic_id": "sql-subqueries-ctes",
        "title": "Restaurant Top 3 Cities By Revenue Above Global Avg",
        "level": "HARD",
        "category": "SQL_SUBQUERIES",
        "category_label": "Multi-Stage CTE Pipeline",
        "ordered": True,
        "description": (
            "Given `city_orders(order_id, city, amount)`:\n"
            "1. Compute total revenue (`city_revenue`) and order count (`orders_count`) per `city`.\n"
            "2. Compute the average `city_revenue` across ALL cities.\n"
            "3. Return the top `3` cities whose `city_revenue` exceeds that cross-city average, ordered by `city_revenue` DESC, `city` ASC."
        ),
        "constraints": ["Columns: city, orders_count, city_revenue", "Max 3 rows"],
        "hints": ["Chain CTE1 (city_totals) -> filter WHERE city_revenue > (SELECT AVG(city_revenue) FROM city_totals) -> ORDER BY ... LIMIT 3."],
        "company_tags": ["Swiggy", "Zomato", "Uber"],
        "explanation": "Decomposing city totals in one CTE lets the second query compare each city against the average city revenue cleanly.",
        "solution_sql": "WITH city_totals AS (\n  SELECT city,\n         COUNT(*) AS orders_count,\n         SUM(amount) AS city_revenue\n  FROM city_orders\n  GROUP BY city\n)\nSELECT city, orders_count, city_revenue\nFROM city_totals\nWHERE city_revenue > (SELECT AVG(city_revenue) FROM city_totals)\nORDER BY city_revenue DESC, city ASC\nLIMIT 3;",
        "sample_cases": [
            (
                "CREATE TABLE city_orders (order_id INT, city TEXT, amount INT);\n"
                "INSERT INTO city_orders VALUES (1,'BLR',500),(2,'BLR',500),(3,'MUM',800),(4,'DEL',600),(5,'PNQ',200),(6,'GOA',100);",
                "City revenues: BLR=1000, MUM=800, DEL=600, PNQ=200, GOA=100; avg=540 -> BLR, MUM, DEL."
            ),
            (
                "CREATE TABLE city_orders (order_id INT, city TEXT, amount INT);\n"
                "INSERT INTO city_orders VALUES (1,'A',100),(2,'B',100);",
                "Equal revenues -> nobody strictly above average."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE city_orders (order_id INT, city TEXT, amount INT);\n"
                "INSERT INTO city_orders VALUES (1,'C1',1000),(2,'C2',900),(3,'C3',800),(4,'C4',700),(5,'C5',100);",
                "More than 3 cities beat average -> LIMIT 3 trims to top 3."
            ),
            (
                "CREATE TABLE city_orders (order_id INT, city TEXT, amount INT);\n"
                "INSERT INTO city_orders VALUES (1,'Z',500),(2,'A',500),(3,'M',100);",
                "Avg = 366.67 -> A before Z tie-break."
            ),
            (
                "CREATE TABLE city_orders (order_id INT, city TEXT, amount INT);\n"
                "INSERT INTO city_orders VALUES (1,'Solo',300);",
                "Single city cannot beat its own average."
            ),
        ],
    },
    {
        "id": "sql-sub-9",
        "topic_id": "sql-subqueries-ctes",
        "title": "Market Basket Co-Purchased Product Pairs",
        "level": "HARD",
        "category": "SQL_SUBQUERIES",
        "category_label": "Order Self-Join + Frequency Filter",
        "ordered": True,
        "description": (
            "Find all unordered product pairs `(product_a, product_b)` (`product_a < product_b`) that were purchased together in "
            "**at least 2 distinct orders**, along with the count `co_purchase_orders`.\n\n"
            "Order by `co_purchase_orders` DESC, `product_a` ASC, `product_b` ASC."
        ),
        "constraints": ["If the same product appears twice in one order_id, still count that order at most once per pair"],
        "hints": ["Deduplicate (order_id, product_id) first in a CTE before self-joining on a.order_id = b.order_id AND a.product_id < b.product_id."],
        "company_tags": ["Amazon", "Flipkart", "Walmart"],
        "explanation": "Deduplicating order items before self-joining guarantees multi-line identical items in a single order cannot inflate co_purchase_orders.",
        "solution_sql": "WITH distinct_items AS (\n  SELECT DISTINCT order_id, product_id\n  FROM order_products\n)\nSELECT a.product_id AS product_a,\n       b.product_id AS product_b,\n       COUNT(*) AS co_purchase_orders\nFROM distinct_items a\nJOIN distinct_items b\n  ON a.order_id = b.order_id AND a.product_id < b.product_id\nGROUP BY a.product_id, b.product_id\nHAVING COUNT(*) >= 2\nORDER BY co_purchase_orders DESC, product_a ASC, product_b ASC;",
        "sample_cases": [
            (
                "CREATE TABLE order_products (order_id INT, product_id INT);\n"
                "INSERT INTO order_products VALUES (1,10),(1,20),(1,30),(2,10),(2,20),(3,20),(3,30);",
                "Pair (10,20) appears in orders 1 and 2 -> count 2."
            ),
            (
                "CREATE TABLE order_products (order_id INT, product_id INT);\n"
                "INSERT INTO order_products VALUES (1,1),(1,1),(1,2);",
                "Only 1 order -> returns empty (duplicate item line must not count as 2 orders)."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE order_products (order_id INT, product_id INT);\n"
                "INSERT INTO order_products VALUES (1,1),(1,2),(2,1),(2,2),(3,2),(3,3),(4,2),(4,3);",
                "Tie at 2 orders broken by product_a ASC, product_b ASC."
            ),
            (
                "CREATE TABLE order_products (order_id INT, product_id INT);\n"
                "INSERT INTO order_products VALUES (1,5),(1,6),(1,5),(1,6),(2,5),(2,6);",
                "Deduplicated orders 1 and 2 yield exact count = 2."
            ),
            (
                "CREATE TABLE order_products (order_id INT, product_id INT);\n"
                "INSERT INTO order_products VALUES (1,100),(2,200);",
                "No co-purchased items -> empty."
            ),
        ],
    },
    {
        "id": "sql-sub-10",
        "topic_id": "sql-subqueries-ctes",
        "title": "Top Freelancer Or Zero-Conflict Bid Winner",
        "level": "HARD",
        "category": "SQL_SUBQUERIES",
        "category_label": "Correlated Minimum + Tie Elimination",
        "ordered": True,
        "description": (
            "In `project_bids(project_id, vendor_id, bid_amount, delivery_days)`, a project is awarded **ONLY** to the unique lowest-bid vendor "
            "(if two or more vendors tie for the lowest `bid_amount`, prefer the one with fewer `delivery_days`; if still tied, prefer the smaller `vendor_id`).\n\n"
            "Ignore vendors marked `is_blacklisted = 1` in `vendors(vendor_id, vendor_name, is_blacklisted)`.\n"
            "Return `project_id`, `vendor_id`, `vendor_name`, `bid_amount` ordered by `project_id` ASC."
        ),
        "constraints": ["Exclude blacklisted vendors BEFORE picking winner", "Deterministic tie-break: bid_amount ASC, delivery_days ASC, vendor_id ASC"],
        "hints": ["Join non-blacklisted vendors and rank bids per project using ROW_NUMBER() OVER (PARTITION BY project_id ORDER BY bid_amount ASC, delivery_days ASC, vendor_id ASC)."],
        "company_tags": ["Uber", "Oracle", "Razorpay"],
        "explanation": "Filtering valid vendors first then applying ROW_NUMBER() per project cleanly resolves multi-key auction winners.",
        "solution_sql": "WITH ranked AS (\n  SELECT b.project_id,\n         b.vendor_id,\n         v.vendor_name,\n         b.bid_amount,\n         ROW_NUMBER() OVER (\n           PARTITION BY b.project_id\n           ORDER BY b.bid_amount ASC, b.delivery_days ASC, b.vendor_id ASC\n         ) AS rn\n  FROM project_bids b\n  JOIN vendors v ON b.vendor_id = v.vendor_id\n  WHERE v.is_blacklisted = 0\n)\nSELECT project_id, vendor_id, vendor_name, bid_amount\nFROM ranked\nWHERE rn = 1\nORDER BY project_id ASC;",
        "sample_cases": [
            (
                "CREATE TABLE vendors (vendor_id INT, vendor_name TEXT, is_blacklisted INT);\n"
                "CREATE TABLE project_bids (project_id INT, vendor_id INT, bid_amount INT, delivery_days INT);\n"
                "INSERT INTO vendors VALUES (1,'Alpha',1),(2,'Beta',0),(3,'Gamma',0);\n"
                "INSERT INTO project_bids VALUES (100,1,500,5),(100,2,700,10),(100,3,700,4);",
                "Alpha blacklisted -> Beta & Gamma tie at 700 -> Gamma wins via 4 delivery_days."
            ),
            (
                "CREATE TABLE vendors (vendor_id INT, vendor_name TEXT, is_blacklisted INT);\n"
                "CREATE TABLE project_bids (project_id INT, vendor_id INT, bid_amount INT, delivery_days INT);\n"
                "INSERT INTO vendors VALUES (5,'V5',0),(2,'V2',0);\n"
                "INSERT INTO project_bids VALUES (1,5,300,5),(1,2,300,5);",
                "Full tie broken by vendor_id 2 < 5."
            ),
        ],
        "hidden_cases": [
            (
                "CREATE TABLE vendors (vendor_id INT, vendor_name TEXT, is_blacklisted INT);\n"
                "CREATE TABLE project_bids (project_id INT, vendor_id INT, bid_amount INT, delivery_days INT);\n"
                "INSERT INTO vendors VALUES (1,'B',1);\n"
                "INSERT INTO project_bids VALUES (10,1,100,1);",
                "All bidders blacklisted -> project receives no winner."
            ),
            (
                "CREATE TABLE vendors (vendor_id INT, vendor_name TEXT, is_blacklisted INT);\n"
                "CREATE TABLE project_bids (project_id INT, vendor_id INT, bid_amount INT, delivery_days INT);\n"
                "INSERT INTO vendors VALUES (1,'A',0),(2,'B',0);\n"
                "INSERT INTO project_bids VALUES (20,2,200,3),(10,1,150,2);",
                "Multiple projects sorted by project_id ASC."
            ),
            (
                "CREATE TABLE vendors (vendor_id INT, vendor_name TEXT, is_blacklisted INT);\n"
                "CREATE TABLE project_bids (project_id INT, vendor_id INT, bid_amount INT, delivery_days INT);\n"
                "INSERT INTO vendors VALUES (1,'A',0),(2,'B',0);\n"
                "INSERT INTO project_bids VALUES (5,1,99,20),(5,2,100,1);",
                "Strictly lower bid_amount wins over faster delivery."
            ),
        ],
    },
]
