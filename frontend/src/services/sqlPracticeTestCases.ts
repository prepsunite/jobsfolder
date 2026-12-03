import type { TestCase } from '@/types/technical';

export interface SqlProblemTestSuite {
  sampleCases: TestCase[];
  hiddenCases: TestCase[];
}

export const SQL_PRACTICE_TEST_CASES: Record<string, SqlProblemTestSuite> = {
  "sql-sel-1": {
    "sampleCases": [
      {
        "input": "CREATE TABLE employees (emp_id INT, full_name TEXT, department TEXT, years_exp INT, salary INT);\nINSERT INTO employees VALUES (101,'Aarav','Engineering',5,95000),(102,'Diya','Engineering',3,92000),(103,'Kabir','HR',6,90000),(104,'Meera','Engineering',6,110000),(105,'Rohan','Engineering',4,85000);",
        "output": "{\"columns\": [\"emp_id\", \"full_name\", \"salary\"], \"rows\": [[104, \"Meera\", 110000], [101, \"Aarav\", 95000]], \"ordered\": true}",
        "explanation": "Standard mix of departments, tenure, and salary boundary.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE employees (emp_id INT, full_name TEXT, department TEXT, years_exp INT, salary INT);\nINSERT INTO employees VALUES (1,'Ananya','Engineering',4,90000),(2,'Vikram','Engineering',7,90000),(3,'Neha','Sales',5,120000);",
        "output": "{\"columns\": [\"emp_id\", \"full_name\", \"salary\"], \"rows\": [[1, \"Ananya\", 90000], [2, \"Vikram\", 90000]], \"ordered\": true}",
        "explanation": "Tie on salary resolved by emp_id ASC.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE employees (emp_id INT, full_name TEXT, department TEXT, years_exp INT, salary INT);\nINSERT INTO employees VALUES (10,'Zoya','Engineering',2,100000),(11,'Aman','Marketing',8,150000);",
        "output": "{\"columns\": [\"emp_id\", \"full_name\", \"salary\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Zero qualifying rows returns empty table.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE employees (emp_id INT, full_name TEXT, department TEXT, years_exp INT, salary INT);\nINSERT INTO employees VALUES (5,'Esha','Engineering',4,85001),(6,'Karan','Engineering',4,85000);",
        "output": "{\"columns\": [\"emp_id\", \"full_name\", \"salary\"], \"rows\": [[5, \"Esha\", 85001]], \"ordered\": true}",
        "explanation": "Strict > 85000 boundary check.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE employees (emp_id INT, full_name TEXT, department TEXT, years_exp INT, salary INT);\nINSERT INTO employees VALUES (20,'Siddharth','Engineering',10,140000),(19,'Priya','Engineering',5,140000),(21,'Tara','Engineering',4,99000);",
        "output": "{\"columns\": [\"emp_id\", \"full_name\", \"salary\"], \"rows\": [[19, \"Priya\", 140000], [20, \"Siddharth\", 140000], [21, \"Tara\", 99000]], \"ordered\": true}",
        "explanation": "Equal top salaries sorted by emp_id ascending.",
        "is_hidden": true
      }
    ]
  },
  "sql-sel-2": {
    "sampleCases": [
      {
        "input": "CREATE TABLE warehouses (wh_id INT, city TEXT, is_active INT, capacity INT);\nINSERT INTO warehouses VALUES (1,'Pune',1,500),(2,'Bengaluru',1,800),(3,'Pune',1,200),(4,'Delhi',0,400),(5,'Chennai',1,0);",
        "output": "{\"columns\": [\"city\"], \"rows\": [[\"Bengaluru\"], [\"Pune\"]], \"ordered\": true}",
        "explanation": "Deduplicates Pune while excluding inactive Delhi and zero-capacity Chennai.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE warehouses (wh_id INT, city TEXT, is_active INT, capacity INT);\nINSERT INTO warehouses VALUES (1,'Mumbai',1,100),(2,'Hyderabad',1,300);",
        "output": "{\"columns\": [\"city\"], \"rows\": [[\"Hyderabad\"], [\"Mumbai\"]], \"ordered\": true}",
        "explanation": "Alphabetical ordering.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE warehouses (wh_id INT, city TEXT, is_active INT, capacity INT);\nINSERT INTO warehouses VALUES (1,'Kolkata',0,900),(2,'Jaipur',1,-5);",
        "output": "{\"columns\": [\"city\"], \"rows\": [], \"ordered\": true}",
        "explanation": "No valid active positive-capacity warehouse.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE warehouses (wh_id INT, city TEXT, is_active INT, capacity INT);\nINSERT INTO warehouses VALUES (1,'Noida',1,10),(2,'Noida',0,50),(3,'Noida',1,20);",
        "output": "{\"columns\": [\"city\"], \"rows\": [[\"Noida\"]], \"ordered\": true}",
        "explanation": "Single distinct city across active and inactive rows.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE warehouses (wh_id INT, city TEXT, is_active INT, capacity INT);\nINSERT INTO warehouses VALUES (1,'Ahmedabad',1,1),(2,'Surat',1,1),(3,'Ahmedabad',1,5);",
        "output": "{\"columns\": [\"city\"], \"rows\": [[\"Ahmedabad\"], [\"Surat\"]], \"ordered\": true}",
        "explanation": "Minimum positive capacity of 1 included.",
        "is_hidden": true
      }
    ]
  },
  "sql-sel-3": {
    "sampleCases": [
      {
        "input": "CREATE TABLE products (product_id INT, product_name TEXT, discount_pct INT, stock INT, discontinued INT);\nINSERT INTO products VALUES (1,'Mouse',NULL,25,0),(2,'Keyboard',10,5,0),(3,'Monitor',15,20,0),(4,'Cable',NULL,3,1);",
        "output": "{\"columns\": [\"product_id\", \"product_name\", \"stock\"], \"rows\": [[1, \"Mouse\", 25], [2, \"Keyboard\", 5]], \"ordered\": true}",
        "explanation": "Product 4 is excluded because discontinued = 1.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE products (product_id INT, product_name TEXT, discount_pct INT, stock INT, discontinued INT);\nINSERT INTO products VALUES (7,'SSD',0,10,0),(8,'RAM',NULL,10,0);",
        "output": "{\"columns\": [\"product_id\", \"product_name\", \"stock\"], \"rows\": [[8, \"RAM\", 10]], \"ordered\": true}",
        "explanation": "Boundary stock = 10 excluded unless discount_pct IS NULL.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE products (product_id INT, product_name TEXT, discount_pct INT, stock INT, discontinued INT);\nINSERT INTO products VALUES (1,'A',0,50,1),(2,'B',5,9,0),(3,'C',0,0,0);",
        "output": "{\"columns\": [\"product_id\", \"product_name\", \"stock\"], \"rows\": [[2, \"B\", 9], [3, \"C\", 0]], \"ordered\": true}",
        "explanation": "Operator precedence trap check: discontinued = 1 row with NULL or low stock.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE products (product_id INT, product_name TEXT, discount_pct INT, stock INT, discontinued INT);\nINSERT INTO products VALUES (1,'X',20,10,0);",
        "output": "{\"columns\": [\"product_id\", \"product_name\", \"stock\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Empty result set.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE products (product_id INT, product_name TEXT, discount_pct INT, stock INT, discontinued INT);\nINSERT INTO products VALUES (5,'Stand',NULL,0,0),(2,'Hub',NULL,9,0);",
        "output": "{\"columns\": [\"product_id\", \"product_name\", \"stock\"], \"rows\": [[2, \"Hub\", 9], [5, \"Stand\", 0]], \"ordered\": true}",
        "explanation": "Sorted ascending by product_id.",
        "is_hidden": true
      }
    ]
  },
  "sql-sel-4": {
    "sampleCases": [
      {
        "input": "CREATE TABLE deliveries (order_id INT, customer_name TEXT, shipping_mode TEXT, status TEXT, delivery_mins INT);\nINSERT INTO deliveries VALUES (10,'Riya','EXPRESS','DELIVERED',22),(11,'Sam','STANDARD','DELIVERED',15),(12,'Adi','EXPRESS','DELIVERED',18),(13,'Kiran','EXPRESS','CANCELLED',10),(14,'Dev','EXPRESS','DELIVERED',22),(15,'Nia','EXPRESS','DELIVERED',30);",
        "output": "{\"columns\": [\"order_id\", \"customer_name\", \"delivery_mins\"], \"rows\": [[12, \"Adi\", 18], [10, \"Riya\", 22], [14, \"Dev\", 22]], \"ordered\": true}",
        "explanation": "Excludes STANDARD and CANCELLED orders; ties at 22 mins broken by order_id.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE deliveries (order_id INT, customer_name TEXT, shipping_mode TEXT, status TEXT, delivery_mins INT);\nINSERT INTO deliveries VALUES (1,'A','EXPRESS','DELIVERED',12),(2,'B','EXPRESS','DELIVERED',14);",
        "output": "{\"columns\": [\"order_id\", \"customer_name\", \"delivery_mins\"], \"rows\": [[1, \"A\", 12], [2, \"B\", 14]], \"ordered\": true}",
        "explanation": "Fewer than 3 qualifying rows returns all available matches.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE deliveries (order_id INT, customer_name TEXT, shipping_mode TEXT, status TEXT, delivery_mins INT);\nINSERT INTO deliveries VALUES (5,'A','EXPRESS','DELIVERED',20),(3,'B','EXPRESS','DELIVERED',20),(4,'C','EXPRESS','DELIVERED',20),(1,'D','EXPRESS','DELIVERED',20);",
        "output": "{\"columns\": [\"order_id\", \"customer_name\", \"delivery_mins\"], \"rows\": [[1, \"D\", 20], [3, \"B\", 20], [4, \"C\", 20]], \"ordered\": true}",
        "explanation": "All four tied on delivery_mins -> smallest 3 order_ids returned.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE deliveries (order_id INT, customer_name TEXT, shipping_mode TEXT, status TEXT, delivery_mins INT);\nINSERT INTO deliveries VALUES (1,'A','STANDARD','DELIVERED',5);",
        "output": "{\"columns\": [\"order_id\", \"customer_name\", \"delivery_mins\"], \"rows\": [], \"ordered\": true}",
        "explanation": "No express orders returns 0 rows.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE deliveries (order_id INT, customer_name TEXT, shipping_mode TEXT, status TEXT, delivery_mins INT);\nINSERT INTO deliveries VALUES (9,'A','EXPRESS','DELIVERED',45),(8,'B','EXPRESS','DELIVERED',19),(7,'C','EXPRESS','DELIVERED',19),(6,'D','EXPRESS','IN_TRANSIT',5);",
        "output": "{\"columns\": [\"order_id\", \"customer_name\", \"delivery_mins\"], \"rows\": [[7, \"C\", 19], [8, \"B\", 19], [9, \"A\", 45]], \"ordered\": true}",
        "explanation": "Ignores IN_TRANSIT.",
        "is_hidden": true
      }
    ]
  },
  "sql-sel-5": {
    "sampleCases": [
      {
        "input": "CREATE TABLE candidates (candidate_id INT, email TEXT);\nINSERT INTO candidates VALUES (1,'riya@gmail.com'),(2,'aman@yahoo.com'),(3,'NEHA@OUTLOOK.COM'),(4,'bad email@gmail.com');",
        "output": "{\"columns\": [\"candidate_id\", \"email\"], \"rows\": [[1, \"riya@gmail.com\"], [3, \"NEHA@OUTLOOK.COM\"]], \"ordered\": true}",
        "explanation": "Row 4 has a space and is excluded; uppercase row 3 matches.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE candidates (candidate_id INT, email TEXT);\nINSERT INTO candidates VALUES (10,'x@gmail.com.fake'),(11,'y@outlook.com');",
        "output": "{\"columns\": [\"candidate_id\", \"email\"], \"rows\": [[11, \"y@outlook.com\"]], \"ordered\": true}",
        "explanation": "Suffix anchor prevents matching '.fake'.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE candidates (candidate_id INT, email TEXT);\nINSERT INTO candidates VALUES (1,'a@gmail.com'),(2,'b@company.in'),(3,'c@Outlook.Com');",
        "output": "{\"columns\": [\"candidate_id\", \"email\"], \"rows\": [[1, \"a@gmail.com\"], [3, \"c@Outlook.Com\"]], \"ordered\": true}",
        "explanation": "Mixed-case domain match.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE candidates (candidate_id INT, email TEXT);\nINSERT INTO candidates VALUES (5,'@gmail.com'),(6,'user@gmail.com ');",
        "output": "{\"columns\": [\"candidate_id\", \"email\"], \"rows\": [[5, \"@gmail.com\"]], \"ordered\": true}",
        "explanation": "Trailing space excluded by NOT LIKE '% %'.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE candidates (candidate_id INT, email TEXT);\nINSERT INTO candidates VALUES (1,'test@proton.me');",
        "output": "{\"columns\": [\"candidate_id\", \"email\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Empty output when no domain matches.",
        "is_hidden": true
      }
    ]
  },
  "sql-sel-6": {
    "sampleCases": [
      {
        "input": "CREATE TABLE books (book_id INT, title TEXT, genre TEXT, price INT, rating REAL);\nINSERT INTO books VALUES (1,'SQL Mastery','SQL',450,4.6),(2,'DSA Core','Algorithms',300,4.6),(3,'OS Internals','Systems',800,4.2),(4,'Fiction Novel','Fiction',400,4.9),(5,'Expensive DSA','Algorithms',850,4.8);",
        "output": "{\"columns\": [\"book_id\", \"title\", \"rating\", \"price\"], \"rows\": [[2, \"DSA Core\", 4.6, 300], [1, \"SQL Mastery\", 4.6, 450], [3, \"OS Internals\", 4.2, 800]], \"ordered\": true}",
        "explanation": "Inclusive 300 and 800 price bounds and 4.2 rating boundary.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE books (book_id INT, title TEXT, genre TEXT, price INT, rating REAL);\nINSERT INTO books VALUES (9,'G1','SQL',500,4.19),(10,'G2','SQL',299,4.5);",
        "output": "{\"columns\": [\"book_id\", \"title\", \"rating\", \"price\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Just below rating and price thresholds.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE books (book_id INT, title TEXT, genre TEXT, price INT, rating REAL);\nINSERT INTO books VALUES (3,'B','SQL',500,4.5),(1,'A','Systems',500,4.5),(2,'C','Algorithms',400,4.5);",
        "output": "{\"columns\": [\"book_id\", \"title\", \"rating\", \"price\"], \"rows\": [[2, \"C\", 4.5, 400], [1, \"A\", 4.5, 500], [3, \"B\", 4.5, 500]], \"ordered\": true}",
        "explanation": "Lower price wins tie on rating; book_id breaks tie on price.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE books (book_id INT, title TEXT, genre TEXT, price INT, rating REAL);\nINSERT INTO books VALUES (1,'Clean SQL','SQL',600,4.8);",
        "output": "{\"columns\": [\"book_id\", \"title\", \"rating\", \"price\"], \"rows\": [[1, \"Clean SQL\", 4.8, 600]], \"ordered\": true}",
        "explanation": "Single match.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE books (book_id INT, title TEXT, genre TEXT, price INT, rating REAL);\nINSERT INTO books VALUES (1,'Art','Design',500,5.0);",
        "output": "{\"columns\": [\"book_id\", \"title\", \"rating\", \"price\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Genre mismatch returns empty.",
        "is_hidden": true
      }
    ]
  },
  "sql-sel-7": {
    "sampleCases": [
      {
        "input": "CREATE TABLE employee_reviews (emp_id INT, emp_name TEXT, salary INT, perf_score INT, is_active INT);\nINSERT INTO employee_reviews VALUES (1,'Anil',100000,92,1),(2,'Bhavna',80000,75,1),(3,'Chetan',60000,60,1),(4,'Deepa',90000,95,0);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"bonus_tier\", \"bonus_amount\"], \"rows\": [[1, \"Anil\", \"PLATINUM\", 20000.0], [2, \"Bhavna\", \"GOLD\", 8000.0], [3, \"Chetan\", \"STANDARD\", 0.0]], \"ordered\": true}",
        "explanation": "Active employees split across tiers; inactive Deepa excluded.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE employee_reviews (emp_id INT, emp_name TEXT, salary INT, perf_score INT, is_active INT);\nINSERT INTO employee_reviews VALUES (10,'Zara',55555,90,1),(11,'Kiran',50000,NULL,1);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"bonus_tier\", \"bonus_amount\"], \"rows\": [[10, \"Zara\", \"PLATINUM\", 11111.0], [11, \"Kiran\", \"STANDARD\", 0.0]], \"ordered\": true}",
        "explanation": "Boundary score 90 and NULL perf_score -> STANDARD.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE employee_reviews (emp_id INT, emp_name TEXT, salary INT, perf_score INT, is_active INT);\nINSERT INTO employee_reviews VALUES (5,'X',120000,89,1),(6,'Y',120000,74,1);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"bonus_tier\", \"bonus_amount\"], \"rows\": [[5, \"X\", \"GOLD\", 12000.0], [6, \"Y\", \"STANDARD\", 0.0]], \"ordered\": true}",
        "explanation": "Exact boundary values 89 (GOLD) and 74 (STANDARD).",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE employee_reviews (emp_id INT, emp_name TEXT, salary INT, perf_score INT, is_active INT);\nINSERT INTO employee_reviews VALUES (1,'Inactive',100000,99,0);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"bonus_tier\", \"bonus_amount\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Empty result if everyone inactive.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE employee_reviews (emp_id INT, emp_name TEXT, salary INT, perf_score INT, is_active INT);\nINSERT INTO employee_reviews VALUES (2,'B',73450,78,1),(1,'A',45123,91,1);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"bonus_tier\", \"bonus_amount\"], \"rows\": [[1, \"A\", \"PLATINUM\", 9024.6], [2, \"B\", \"GOLD\", 7345.0]], \"ordered\": true}",
        "explanation": "Order by emp_id ASC.",
        "is_hidden": true
      }
    ]
  },
  "sql-sel-8": {
    "sampleCases": [
      {
        "input": "CREATE TABLE students (roll_no TEXT, student_name TEXT, branch TEXT, cgpa REAL, active_backlogs INT);\nINSERT INTO students VALUES ('CS01','Aarav','CSE',8.1,0),('EE02','Riya','EEE',8.0,0),('EE03','Karan','EEE',8.4,NULL),('IT04','Meera','IT',7.6,1),('EC05','Dev','ECE',7.5,0);",
        "output": "{\"columns\": [\"roll_no\", \"student_name\", \"branch\", \"cgpa\"], \"rows\": [[\"EE03\", \"Karan\", \"EEE\", 8.4], [\"CS01\", \"Aarav\", \"CSE\", 8.1], [\"EC05\", \"Dev\", \"ECE\", 7.5]], \"ordered\": true}",
        "explanation": "EE02 misses 8.2 EEE cutoff; EE03 NULL backlog counts as 0; IT04 disqualified by backlog.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE students (roll_no TEXT, student_name TEXT, branch TEXT, cgpa REAL, active_backlogs INT);\nINSERT INTO students VALUES ('ME01','Ravi','MECH',9.5,0),('CS02','Nia','CSE',7.49,0);",
        "output": "{\"columns\": [\"roll_no\", \"student_name\", \"branch\", \"cgpa\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Unlisted branch MECH and CGPA 7.49 rejected.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE students (roll_no TEXT, student_name TEXT, branch TEXT, cgpa REAL, active_backlogs INT);\nINSERT INTO students VALUES ('CS10','Z','CSE',8.5,0),('IT02','A','IT',8.5,0),('EE01','E','EEE',8.2,0);",
        "output": "{\"columns\": [\"roll_no\", \"student_name\", \"branch\", \"cgpa\"], \"rows\": [[\"CS10\", \"Z\", \"CSE\", 8.5], [\"IT02\", \"A\", \"IT\", 8.5], [\"EE01\", \"E\", \"EEE\", 8.2]], \"ordered\": true}",
        "explanation": "Tie-breaking via roll_no ASC and exact 8.2 EEE boundary.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE students (roll_no TEXT, student_name TEXT, branch TEXT, cgpa REAL, active_backlogs INT);\nINSERT INTO students VALUES ('EE99','NullCgpa','EEE',NULL,0);",
        "output": "{\"columns\": [\"roll_no\", \"student_name\", \"branch\", \"cgpa\"], \"rows\": [], \"ordered\": true}",
        "explanation": "NULL CGPA safely ignored.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE students (roll_no TEXT, student_name TEXT, branch TEXT, cgpa REAL, active_backlogs INT);\nINSERT INTO students VALUES ('IT05','K','IT',7.5,NULL),('EE05','L','EEE',9.0,2);",
        "output": "{\"columns\": [\"roll_no\", \"student_name\", \"branch\", \"cgpa\"], \"rows\": [[\"IT05\", \"K\", \"IT\", 7.5]], \"ordered\": true}",
        "explanation": "EEE with backlog rejected.",
        "is_hidden": true
      }
    ]
  },
  "sql-sel-9": {
    "sampleCases": [
      {
        "input": "CREATE TABLE contest_board (user_id INT, username TEXT, score INT, penalty_mins INT, is_disqualified INT);\nINSERT INTO contest_board VALUES (1,'u1',400,20,0),(2,'u2',400,10,0),(3,'u3',350,30,0),(4,'u4',300,15,0),(5,'u5',300,25,0),(6,'u6',250,10,0),(7,'u7',200,5,0),(8,'u8',150,40,0),(9,'u9',999,1,1),(10,'u10',100,10,0);",
        "output": "{\"columns\": [\"user_id\", \"username\", \"score\"], \"rows\": [[5, \"u5\", 300], [6, \"u6\", 250], [7, \"u7\", 200], [8, \"u8\", 150]], \"ordered\": true}",
        "explanation": "Disqualified u9 ignored; Page 2 returns ranks 5..8.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE contest_board (user_id INT, username TEXT, score INT, penalty_mins INT, is_disqualified INT);\nINSERT INTO contest_board VALUES (1,'a',100,5,0),(2,'b',90,5,0),(3,'c',80,5,0);",
        "output": "{\"columns\": [\"user_id\", \"username\", \"score\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Fewer than 5 total valid users yields empty Page 2.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE contest_board (user_id INT, username TEXT, score INT, penalty_mins INT, is_disqualified INT);\nINSERT INTO contest_board VALUES (1,'a',100,10,0),(2,'b',100,10,0),(3,'c',100,10,0),(4,'d',100,10,0),(5,'e',100,10,0),(6,'f',100,10,0);",
        "output": "{\"columns\": [\"user_id\", \"username\", \"score\"], \"rows\": [[5, \"e\", 100], [6, \"f\", 100]], \"ordered\": true}",
        "explanation": "Partial Page 2 with 2 rows when 6 exist.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE contest_board (user_id INT, username TEXT, score INT, penalty_mins INT, is_disqualified INT);\nINSERT INTO contest_board VALUES (8,'h',50,1,0),(7,'g',50,1,0),(6,'f',50,1,0),(5,'e',50,1,0),(4,'d',50,2,0),(3,'c',50,2,0),(2,'b',50,2,0),(1,'a',50,2,0);",
        "output": "{\"columns\": [\"user_id\", \"username\", \"score\"], \"rows\": [[1, \"a\", 50], [2, \"b\", 50], [3, \"c\", 50], [4, \"d\", 50]], \"ordered\": true}",
        "explanation": "Secondary tie-breaker penalty_mins ASC before user_id ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE contest_board (user_id INT, username TEXT, score INT, penalty_mins INT, is_disqualified INT);\nINSERT INTO contest_board VALUES (1,'a',10,1,1);",
        "output": "{\"columns\": [\"user_id\", \"username\", \"score\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Only disqualified user present -> empty.",
        "is_hidden": true
      }
    ]
  },
  "sql-sel-10": {
    "sampleCases": [
      {
        "input": "CREATE TABLE flight_legs (flight_id INT, origin TEXT, destination TEXT);\nINSERT INTO flight_legs VALUES (1,'DEL','BLR'),(2,'BLR','DEL'),(3,'BOM','HYD'),(4,'DEL','DEL'),(5,'HYD','BOM');",
        "output": "{\"columns\": [\"city_a\", \"city_b\"], \"rows\": [[\"BLR\", \"DEL\"], [\"BOM\", \"HYD\"]], \"ordered\": true}",
        "explanation": "Collapses DEL-BLR/BLR-DEL and BOM-HYD/HYD-BOM while dropping DEL-DEL.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE flight_legs (flight_id INT, origin TEXT, destination TEXT);\nINSERT INTO flight_legs VALUES (1,'MAA','PNQ'),(2,'MAA','PNQ');",
        "output": "{\"columns\": [\"city_a\", \"city_b\"], \"rows\": [[\"MAA\", \"PNQ\"]], \"ordered\": true}",
        "explanation": "Duplicate unidirectional legs collapse to one row.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE flight_legs (flight_id INT, origin TEXT, destination TEXT);\nINSERT INTO flight_legs VALUES (1,'CCJ','CCJ');",
        "output": "{\"columns\": [\"city_a\", \"city_b\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Only self-loop returns empty.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE flight_legs (flight_id INT, origin TEXT, destination TEXT);\nINSERT INTO flight_legs VALUES (1,'Z','A'),(2,'A','M'),(3,'M','Z'),(4,'Z','M');",
        "output": "{\"columns\": [\"city_a\", \"city_b\"], \"rows\": [[\"A\", \"M\"], [\"A\", \"Z\"], [\"M\", \"Z\"]], \"ordered\": true}",
        "explanation": "Multiple triangles sorted lexicographically.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE flight_legs (flight_id INT, origin TEXT, destination TEXT);\nINSERT INTO flight_legs VALUES (1,'GOI','AMD');",
        "output": "{\"columns\": [\"city_a\", \"city_b\"], \"rows\": [[\"AMD\", \"GOI\"]], \"ordered\": true}",
        "explanation": "Reorders single reverse pair to AMD -> GOI.",
        "is_hidden": true
      }
    ]
  },
  "sql-agg-1": {
    "sampleCases": [
      {
        "input": "CREATE TABLE orders (order_id INT, customer_id INT, status TEXT, amount INT);\nINSERT INTO orders VALUES (1,10,'COMPLETED',500),(2,10,'COMPLETED',300),(3,20,'COMPLETED',800),(4,20,'CANCELLED',900),(5,30,'CANCELLED',400);",
        "output": "{\"columns\": [\"customer_id\", \"order_count\", \"total_spent\"], \"rows\": [[10, 2, 800], [20, 1, 800]], \"ordered\": true}",
        "explanation": "Customer 30 excluded because they have no COMPLETED order; 10 and 20 tie at 800.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE orders (order_id INT, customer_id INT, status TEXT, amount INT);\nINSERT INTO orders VALUES (1,5,'COMPLETED',120),(2,6,'COMPLETED',250);",
        "output": "{\"columns\": [\"customer_id\", \"order_count\", \"total_spent\"], \"rows\": [[6, 1, 250], [5, 1, 120]], \"ordered\": true}",
        "explanation": "Simple two-customer rollup.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE orders (order_id INT, customer_id INT, status TEXT, amount INT);\nINSERT INTO orders VALUES (1,1,'PENDING',500);",
        "output": "{\"columns\": [\"customer_id\", \"order_count\", \"total_spent\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Empty output if all pending.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE orders (order_id INT, customer_id INT, status TEXT, amount INT);\nINSERT INTO orders VALUES (1,3,'COMPLETED',100),(2,1,'COMPLETED',100),(3,2,'COMPLETED',100);",
        "output": "{\"columns\": [\"customer_id\", \"order_count\", \"total_spent\"], \"rows\": [[1, 1, 100], [2, 1, 100], [3, 1, 100]], \"ordered\": true}",
        "explanation": "Tie resolved by customer_id ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE orders (order_id INT, customer_id INT, status TEXT, amount INT);\nINSERT INTO orders VALUES (1,9,'COMPLETED',0),(2,9,'COMPLETED',0);",
        "output": "{\"columns\": [\"customer_id\", \"order_count\", \"total_spent\"], \"rows\": [[9, 2, 0]], \"ordered\": true}",
        "explanation": "Zero-amount completed orders still count.",
        "is_hidden": true
      }
    ]
  },
  "sql-agg-2": {
    "sampleCases": [
      {
        "input": "CREATE TABLE staff (emp_id INT, department TEXT, salary INT);\nINSERT INTO staff VALUES (1,'Engineering',80000),(2,'Engineering',90000),(3,'Engineering',75000),(4,'Design',95000),(5,'Design',95000),(6,'Support',60000),(7,'Support',65000),(8,'Support',70000);",
        "output": "{\"columns\": [\"department\", \"headcount\", \"avg_salary\"], \"rows\": [[\"Engineering\", 3, 81666.67]], \"ordered\": true}",
        "explanation": "Design fails headcount (<3); Support fails avg (>70000); Engineering qualifies.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE staff (emp_id INT, department TEXT, salary INT);\nINSERT INTO staff VALUES (1,'AI',100000),(2,'AI',110000),(3,'AI',120000),(4,'Data',80000),(5,'Data',85000),(6,'Data',90000);",
        "output": "{\"columns\": [\"department\", \"headcount\", \"avg_salary\"], \"rows\": [[\"AI\", 3, 110000.0], [\"Data\", 3, 85000.0]], \"ordered\": true}",
        "explanation": "Multiple qualifying departments sorted DESC.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE staff (emp_id INT, department TEXT, salary INT);\nINSERT INTO staff VALUES (1,'Ops',70000),(2,'Ops',70000),(3,'Ops',70000);",
        "output": "{\"columns\": [\"department\", \"headcount\", \"avg_salary\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Strict > 70000 excludes exact 70000 average.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE staff (emp_id INT, department TEXT, salary INT);\nINSERT INTO staff VALUES (1,'R&D',70001),(2,'R&D',70000),(3,'R&D',70000);",
        "output": "{\"columns\": [\"department\", \"headcount\", \"avg_salary\"], \"rows\": [[\"R&D\", 3, 70000.33]], \"ordered\": true}",
        "explanation": "Fractional average 70000.33 passes.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE staff (emp_id INT, department TEXT, salary INT);\nINSERT INTO staff VALUES (1,'A',90000),(2,'A',90000),(3,'A',90000),(4,'B',90000),(5,'B',90000),(6,'B',90000);",
        "output": "{\"columns\": [\"department\", \"headcount\", \"avg_salary\"], \"rows\": [[\"A\", 3, 90000.0], [\"B\", 3, 90000.0]], \"ordered\": true}",
        "explanation": "Tie broken by department ASC.",
        "is_hidden": true
      }
    ]
  },
  "sql-agg-3": {
    "sampleCases": [
      {
        "input": "CREATE TABLE app_events (event_id INT, user_id INT, event_date TEXT, event_type TEXT);\nINSERT INTO app_events VALUES (1,101,'2026-11-01','OPEN'),(2,101,'2026-11-01','CLICK'),(3,102,'2026-11-01','OPEN'),(4,103,'2026-11-01','CRASH'),(5,101,'2026-11-02','CLICK');",
        "output": "{\"columns\": [\"event_date\", \"dau\"], \"rows\": [[\"2026-11-01\", 2], [\"2026-11-02\", 1]], \"ordered\": true}",
        "explanation": "User 101 clicked twice on Nov 1 (counts once); 103 only had CRASH.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE app_events (event_id INT, user_id INT, event_date TEXT, event_type TEXT);\nINSERT INTO app_events VALUES (1,1,'2026-11-05','OPEN'),(2,2,'2026-11-05','OPEN'),(3,3,'2026-11-05','OPEN');",
        "output": "{\"columns\": [\"event_date\", \"dau\"], \"rows\": [[\"2026-11-05\", 3]], \"ordered\": true}",
        "explanation": "Three distinct users on single date.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE app_events (event_id INT, user_id INT, event_date TEXT, event_type TEXT);\nINSERT INTO app_events VALUES (1,1,'2026-01-01','CRASH'),(2,2,'2026-01-01','CRASH');",
        "output": "{\"columns\": [\"event_date\", \"dau\"], \"rows\": [], \"ordered\": true}",
        "explanation": "All CRASH events produces empty output.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE app_events (event_id INT, user_id INT, event_date TEXT, event_type TEXT);\nINSERT INTO app_events VALUES (1,1,'2026-02-03','VIEW'),(2,1,'2026-02-01','VIEW'),(3,2,'2026-02-02','VIEW');",
        "output": "{\"columns\": [\"event_date\", \"dau\"], \"rows\": [[\"2026-02-01\", 1], [\"2026-02-02\", 1], [\"2026-02-03\", 1]], \"ordered\": true}",
        "explanation": "Chronological sorting check.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE app_events (event_id INT, user_id INT, event_date TEXT, event_type TEXT);\nINSERT INTO app_events VALUES (1,5,'2026-03-10','OPEN'),(2,5,'2026-03-10','CLICK'),(3,5,'2026-03-10','CRASH');",
        "output": "{\"columns\": [\"event_date\", \"dau\"], \"rows\": [[\"2026-03-10\", 1]], \"ordered\": true}",
        "explanation": "User with mixed valid + crash events counts as 1 DAU.",
        "is_hidden": true
      }
    ]
  },
  "sql-agg-4": {
    "sampleCases": [
      {
        "input": "CREATE TABLE payments (tx_id INT, payment_method TEXT, status TEXT, amount INT);\nINSERT INTO payments VALUES (1,'UPI','SUCCESS',200),(2,'UPI','SUCCESS',1500),(3,'CARD','SUCCESS',1700),(4,'CARD','FAILED',5000);",
        "output": "{\"columns\": [\"payment_method\", \"tx_count\", \"min_amount\", \"max_amount\", \"total_volume\"], \"rows\": [[\"CARD\", 1, 1700, 1700, 1700], [\"UPI\", 2, 200, 1500, 1700]], \"ordered\": true}",
        "explanation": "UPI and CARD tie at 1700 total_volume -> CARD sorts first alphabetically.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE payments (tx_id INT, payment_method TEXT, status TEXT, amount INT);\nINSERT INTO payments VALUES (1,'NETBANKING','SUCCESS',4500);",
        "output": "{\"columns\": [\"payment_method\", \"tx_count\", \"min_amount\", \"max_amount\", \"total_volume\"], \"rows\": [[\"NETBANKING\", 1, 4500, 4500, 4500]], \"ordered\": true}",
        "explanation": "Single transaction gives min = max = total = 4500.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE payments (tx_id INT, payment_method TEXT, status TEXT, amount INT);\nINSERT INTO payments VALUES (1,'UPI','FAILED',900);",
        "output": "{\"columns\": [\"payment_method\", \"tx_count\", \"min_amount\", \"max_amount\", \"total_volume\"], \"rows\": [], \"ordered\": true}",
        "explanation": "No successful transactions.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE payments (tx_id INT, payment_method TEXT, status TEXT, amount INT);\nINSERT INTO payments VALUES (1,'UPI','SUCCESS',100),(2,'WALLET','SUCCESS',300),(3,'CARD','SUCCESS',200);",
        "output": "{\"columns\": [\"payment_method\", \"tx_count\", \"min_amount\", \"max_amount\", \"total_volume\"], \"rows\": [[\"WALLET\", 1, 300, 300, 300], [\"CARD\", 1, 200, 200, 200], [\"UPI\", 1, 100, 100, 100]], \"ordered\": true}",
        "explanation": "Ordered strictly by total_volume DESC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE payments (tx_id INT, payment_method TEXT, status TEXT, amount INT);\nINSERT INTO payments VALUES (1,'UPI','SUCCESS',50),(2,'UPI','SUCCESS',50),(3,'UPI','SUCCESS',50);",
        "output": "{\"columns\": [\"payment_method\", \"tx_count\", \"min_amount\", \"max_amount\", \"total_volume\"], \"rows\": [[\"UPI\", 3, 50, 50, 150]], \"ordered\": true}",
        "explanation": "Identical values across rows.",
        "is_hidden": true
      }
    ]
  },
  "sql-agg-5": {
    "sampleCases": [
      {
        "input": "CREATE TABLE shipments (ship_id INT, warehouse_code TEXT, status TEXT);\nINSERT INTO shipments VALUES (1,'BLR-1','CANCELLED'),(2,'BLR-1','SHIPPED'),(3,'BLR-1','SHIPPED'),(4,'DEL-2','CANCELLED'),(5,'DEL-2','CANCELLED'),(6,'MUM-1','SHIPPED');",
        "output": "{\"columns\": [\"warehouse_code\", \"total_orders\", \"cancelled_orders\", \"cancel_rate_pct\"], \"rows\": [[\"DEL-2\", 2, 2, 100.0], [\"BLR-1\", 3, 1, 33.33], [\"MUM-1\", 1, 0, 0.0]], \"ordered\": true}",
        "explanation": "BLR-1 = 33.33%, DEL-2 = 100.0%, MUM-1 = 0.0%.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE shipments (ship_id INT, warehouse_code TEXT, status TEXT);\nINSERT INTO shipments VALUES (1,'PNQ','PENDING'),(2,'PNQ','CANCELLED');",
        "output": "{\"columns\": [\"warehouse_code\", \"total_orders\", \"cancelled_orders\", \"cancel_rate_pct\"], \"rows\": [[\"PNQ\", 2, 1, 50.0]], \"ordered\": true}",
        "explanation": "50.0% rate.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE shipments (ship_id INT, warehouse_code TEXT, status TEXT);\nINSERT INTO shipments VALUES (1,'W1','SHIPPED'),(2,'W2','SHIPPED');",
        "output": "{\"columns\": [\"warehouse_code\", \"total_orders\", \"cancelled_orders\", \"cancel_rate_pct\"], \"rows\": [[\"W1\", 1, 0, 0.0], [\"W2\", 1, 0, 0.0]], \"ordered\": true}",
        "explanation": "Tie at 0.0% broken by warehouse_code ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE shipments (ship_id INT, warehouse_code TEXT, status TEXT);\nINSERT INTO shipments VALUES (1,'W9','CANCELLED'),(2,'W9','SHIPPED'),(3,'W9','SHIPPED'),(4,'W9','SHIPPED'),(5,'W9','SHIPPED'),(6,'W9','SHIPPED'),(7,'W9','SHIPPED');",
        "output": "{\"columns\": [\"warehouse_code\", \"total_orders\", \"cancelled_orders\", \"cancel_rate_pct\"], \"rows\": [[\"W9\", 7, 1, 14.29]], \"ordered\": true}",
        "explanation": "1/7 -> 14.29% precision rounding.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE shipments (ship_id INT, warehouse_code TEXT, status TEXT);\nINSERT INTO shipments VALUES (1,'A','CANCELLED'),(2,'B','CANCELLED');",
        "output": "{\"columns\": [\"warehouse_code\", \"total_orders\", \"cancelled_orders\", \"cancel_rate_pct\"], \"rows\": [[\"A\", 1, 1, 100.0], [\"B\", 1, 1, 100.0]], \"ordered\": true}",
        "explanation": "Both 100% tie broken alphabetically.",
        "is_hidden": true
      }
    ]
  },
  "sql-agg-6": {
    "sampleCases": [
      {
        "input": "CREATE TABLE billing_ledger (tx_id INT, tx_date TEXT, tx_type TEXT, amount INT);\nINSERT INTO billing_ledger VALUES (1,'2026-10-03','PAID',1000),(2,'2026-10-18','REFUND',250),(3,'2026-11-01','PAID',600);",
        "output": "{\"columns\": [\"month\", \"paid_total\", \"refund_total\", \"net_revenue\"], \"rows\": [[\"2026-10\", 1000, 250, 750], [\"2026-11\", 600, 0, 600]], \"ordered\": true}",
        "explanation": "Nov has 0 refunds so refund_total = 0 and net_revenue = 600.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE billing_ledger (tx_id INT, tx_date TEXT, tx_type TEXT, amount INT);\nINSERT INTO billing_ledger VALUES (1,'2026-09-29','REFUND',400),(2,'2026-09-10','PAID',300);",
        "output": "{\"columns\": [\"month\", \"paid_total\", \"refund_total\", \"net_revenue\"], \"rows\": [[\"2026-09\", 300, 400, -100]], \"ordered\": true}",
        "explanation": "Refund exceeding paid produces negative net_revenue (-100).",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE billing_ledger (tx_id INT, tx_date TEXT, tx_type TEXT, amount INT);\nINSERT INTO billing_ledger VALUES (1,'2026-12-01','REFUND',500);",
        "output": "{\"columns\": [\"month\", \"paid_total\", \"refund_total\", \"net_revenue\"], \"rows\": [[\"2026-12\", 0, 500, -500]], \"ordered\": true}",
        "explanation": "Month with only REFUND rows.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE billing_ledger (tx_id INT, tx_date TEXT, tx_type TEXT, amount INT);\nINSERT INTO billing_ledger VALUES (1,'2026-01-31','PAID',100),(2,'2026-02-01','PAID',200),(3,'2026-01-01','PAID',50);",
        "output": "{\"columns\": [\"month\", \"paid_total\", \"refund_total\", \"net_revenue\"], \"rows\": [[\"2026-01\", 150, 0, 150], [\"2026-02\", 200, 0, 200]], \"ordered\": true}",
        "explanation": "Multiple entries per month sorted YYYY-MM ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE billing_ledger (tx_id INT, tx_date TEXT, tx_type TEXT, amount INT);\nINSERT INTO billing_ledger VALUES (1,'2026-05-05','PAID',100),(2,'2026-05-06','REFUND',100);",
        "output": "{\"columns\": [\"month\", \"paid_total\", \"refund_total\", \"net_revenue\"], \"rows\": [[\"2026-05\", 100, 100, 0]], \"ordered\": true}",
        "explanation": "Exact zero net_revenue month.",
        "is_hidden": true
      }
    ]
  },
  "sql-agg-7": {
    "sampleCases": [
      {
        "input": "CREATE TABLE sales_items (sale_id INT, product_id INT, buyer_id INT, quantity INT);\nINSERT INTO sales_items VALUES (1,100,1,2),(2,100,2,1),(3,100,3,5),(4,200,1,10),(5,200,1,5),(6,200,2,3);",
        "output": "{\"columns\": [\"product_id\", \"distinct_buyers\", \"total_units\"], \"rows\": [[100, 3, 8]], \"ordered\": true}",
        "explanation": "Product 200 has 3 orders but only 2 distinct buyers -> excluded.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE sales_items (sale_id INT, product_id INT, buyer_id INT, quantity INT);\nINSERT INTO sales_items VALUES (1,10,1,1),(2,10,2,1),(3,10,3,1),(4,10,4,1),(5,20,1,2),(6,20,2,2),(7,20,3,2);",
        "output": "{\"columns\": [\"product_id\", \"distinct_buyers\", \"total_units\"], \"rows\": [[10, 4, 4], [20, 3, 6]], \"ordered\": true}",
        "explanation": "Product 10 leads with 4 buyers.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE sales_items (sale_id INT, product_id INT, buyer_id INT, quantity INT);\nINSERT INTO sales_items VALUES (1,5,1,1),(2,5,2,1),(3,5,3,0);",
        "output": "{\"columns\": [\"product_id\", \"distinct_buyers\", \"total_units\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Zero-quantity row cannot count as a purchase.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE sales_items (sale_id INT, product_id INT, buyer_id INT, quantity INT);\nINSERT INTO sales_items VALUES (1,2,1,2),(2,2,2,2),(3,2,3,2),(4,1,1,2),(5,1,2,2),(6,1,3,2);",
        "output": "{\"columns\": [\"product_id\", \"distinct_buyers\", \"total_units\"], \"rows\": [[1, 3, 6], [2, 3, 6]], \"ordered\": true}",
        "explanation": "Tie on buyers & units broken by product_id ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE sales_items (sale_id INT, product_id INT, buyer_id INT, quantity INT);\nINSERT INTO sales_items VALUES (1,7,1,3),(2,7,2,3);",
        "output": "{\"columns\": [\"product_id\", \"distinct_buyers\", \"total_units\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Only 2 buyers -> empty.",
        "is_hidden": true
      }
    ]
  },
  "sql-agg-8": {
    "sampleCases": [
      {
        "input": "CREATE TABLE exam_scores (student_id INT, subject TEXT, score INT);\nINSERT INTO exam_scores VALUES (1,'Math',80),(1,'DBMS',70),(1,'OS',90),(2,'Math',95),(2,'DBMS',38),(2,'OS',85),(3,'Math',99),(3,'DBMS',99);",
        "output": "{\"columns\": [\"student_id\", \"exams_taken\", \"avg_score\"], \"rows\": [[1, 3, 80.0]], \"ordered\": true}",
        "explanation": "Student 2 failed DBMS (38); Student 3 took only 2 exams.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE exam_scores (student_id INT, subject TEXT, score INT);\nINSERT INTO exam_scores VALUES (5,'A',40),(5,'B',40),(5,'C',40);",
        "output": "{\"columns\": [\"student_id\", \"exams_taken\", \"avg_score\"], \"rows\": [[5, 3, 40.0]], \"ordered\": true}",
        "explanation": "Exact pass mark 40 on all 3 qualifies.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE exam_scores (student_id INT, subject TEXT, score INT);\nINSERT INTO exam_scores VALUES (1,'A',90),(1,'B',90),(1,'C',NULL);",
        "output": "{\"columns\": [\"student_id\", \"exams_taken\", \"avg_score\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Absent (NULL score) fails all-pass condition.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE exam_scores (student_id INT, subject TEXT, score INT);\nINSERT INTO exam_scores VALUES (2,'A',75),(2,'B',75),(2,'C',75),(1,'A',75),(1,'B',75),(1,'C',75);",
        "output": "{\"columns\": [\"student_id\", \"exams_taken\", \"avg_score\"], \"rows\": [[1, 3, 75.0], [2, 3, 75.0]], \"ordered\": true}",
        "explanation": "Tie on avg_score broken by student_id ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE exam_scores (student_id INT, subject TEXT, score INT);\nINSERT INTO exam_scores VALUES (4,'A',61),(4,'B',72),(4,'C',85),(4,'D',91);",
        "output": "{\"columns\": [\"student_id\", \"exams_taken\", \"avg_score\"], \"rows\": [[4, 4, 77.25]], \"ordered\": true}",
        "explanation": "Four qualifying exams.",
        "is_hidden": true
      }
    ]
  },
  "sql-agg-9": {
    "sampleCases": [
      {
        "input": "CREATE TABLE price_periods (product_id INT, start_date TEXT, end_date TEXT, price INT);\nCREATE TABLE units_sold (product_id INT, purchase_date TEXT, units INT);\nINSERT INTO price_periods VALUES (1,'2026-01-01','2026-01-10',100),(1,'2026-01-11','2026-01-20',200),(2,'2026-01-01','2026-01-31',500);\nINSERT INTO units_sold VALUES (1,'2026-01-05',3),(1,'2026-01-15',1);",
        "output": "{\"columns\": [\"product_id\", \"average_price\"], \"rows\": [[1, 125.0], [2, 0]], \"ordered\": true}",
        "explanation": "Product 1 weighted avg = (300+200)/4 = 125.0; Product 2 has 0 sales -> 0.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE price_periods (product_id INT, start_date TEXT, end_date TEXT, price INT);\nCREATE TABLE units_sold (product_id INT, purchase_date TEXT, units INT);\nINSERT INTO price_periods VALUES (10,'2026-02-01','2026-02-05',15),(10,'2026-02-06','2026-02-10',30);\nINSERT INTO units_sold VALUES (10,'2026-02-01',10),(10,'2026-02-10',20);",
        "output": "{\"columns\": [\"product_id\", \"average_price\"], \"rows\": [[10, 25.0]], \"ordered\": true}",
        "explanation": "Boundary start_date and end_date matches inclusive BETWEEN.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE price_periods (product_id INT, start_date TEXT, end_date TEXT, price INT);\nCREATE TABLE units_sold (product_id INT, purchase_date TEXT, units INT);\nINSERT INTO price_periods VALUES (3,'2026-03-01','2026-03-10',99);",
        "output": "{\"columns\": [\"product_id\", \"average_price\"], \"rows\": [[3, 0]], \"ordered\": true}",
        "explanation": "No rows in units_sold at all -> returns 0.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE price_periods (product_id INT, start_date TEXT, end_date TEXT, price INT);\nCREATE TABLE units_sold (product_id INT, purchase_date TEXT, units INT);\nINSERT INTO price_periods VALUES (1,'2026-04-01','2026-04-10',10);\nINSERT INTO units_sold VALUES (1,'2026-04-15',5);",
        "output": "{\"columns\": [\"product_id\", \"average_price\"], \"rows\": [[1, 0]], \"ordered\": true}",
        "explanation": "Purchase outside active window ignored -> returns 0.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE price_periods (product_id INT, start_date TEXT, end_date TEXT, price INT);\nCREATE TABLE units_sold (product_id INT, purchase_date TEXT, units INT);\nINSERT INTO price_periods VALUES (1,'2026-05-01','2026-05-10',10),(1,'2026-05-11','2026-05-20',15);\nINSERT INTO units_sold VALUES (1,'2026-05-02',2),(1,'2026-05-12',1);",
        "output": "{\"columns\": [\"product_id\", \"average_price\"], \"rows\": [[1, 11.67]], \"ordered\": true}",
        "explanation": "Non-integer average (35/3 = 11.67).",
        "is_hidden": true
      }
    ]
  },
  "sql-agg-10": {
    "sampleCases": [
      {
        "input": "CREATE TABLE store_sales (id INT, category TEXT, revenue INT);\nINSERT INTO store_sales VALUES (1,'Electronics',500),(2,'Electronics',500),(3,'Apparel',600),(4,'Home',400);",
        "output": "{\"columns\": [\"category\", \"category_revenue\", \"share_pct\"], \"rows\": [[\"Electronics\", 1000, 50.0], [\"Apparel\", 600, 30.0], [\"Home\", 400, 20.0]], \"ordered\": true}",
        "explanation": "Grand total = 2000 -> Electronics 50.0%, Apparel 30.0%, Home 20.0%.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE store_sales (id INT, category TEXT, revenue INT);\nINSERT INTO store_sales VALUES (1,'Books',100),(2,'Music',200);",
        "output": "{\"columns\": [\"category\", \"category_revenue\", \"share_pct\"], \"rows\": [[\"Music\", 200, 66.67], [\"Books\", 100, 33.33]], \"ordered\": true}",
        "explanation": "Repeating decimals 33.33% and 66.67%.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE store_sales (id INT, category TEXT, revenue INT);\nINSERT INTO store_sales VALUES (1,'Solo',750);",
        "output": "{\"columns\": [\"category\", \"category_revenue\", \"share_pct\"], \"rows\": [[\"Solo\", 750, 100.0]], \"ordered\": true}",
        "explanation": "Single category holds 100.0%.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE store_sales (id INT, category TEXT, revenue INT);\nINSERT INTO store_sales VALUES (1,'B',300),(2,'A',300),(3,'C',300);",
        "output": "{\"columns\": [\"category\", \"category_revenue\", \"share_pct\"], \"rows\": [[\"A\", 300, 33.33], [\"B\", 300, 33.33], [\"C\", 300, 33.33]], \"ordered\": true}",
        "explanation": "Three-way tie sorted alphabetically.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE store_sales (id INT, category TEXT, revenue INT);\nINSERT INTO store_sales VALUES (1,'Tech',999),(2,'Misc',1);",
        "output": "{\"columns\": [\"category\", \"category_revenue\", \"share_pct\"], \"rows\": [[\"Tech\", 999, 99.9], [\"Misc\", 1, 0.1]], \"ordered\": true}",
        "explanation": "Small percentage share 0.1%.",
        "is_hidden": true
      }
    ]
  },
  "sql-join-1": {
    "sampleCases": [
      {
        "input": "CREATE TABLE departments (dept_id INT, dept_name TEXT, office_city TEXT);\nCREATE TABLE employees (emp_id INT, emp_name TEXT, dept_id INT);\nINSERT INTO departments VALUES (1,'Engineering','Bengaluru'),(2,'Finance','Mumbai');\nINSERT INTO employees VALUES (101,'Aarav',1),(102,'Riya',2),(103,'Unassigned',NULL);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"dept_name\", \"office_city\"], \"rows\": [[101, \"Aarav\", \"Engineering\", \"Bengaluru\"], [102, \"Riya\", \"Finance\", \"Mumbai\"]], \"ordered\": true}",
        "explanation": "Unassigned NULL dept_id excluded by INNER JOIN.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE departments (dept_id INT, dept_name TEXT, office_city TEXT);\nCREATE TABLE employees (emp_id INT, emp_name TEXT, dept_id INT);\nINSERT INTO departments VALUES (10,'AI','Hyderabad');\nINSERT INTO employees VALUES (5,'Dev',10),(2,'Ananya',10);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"dept_name\", \"office_city\"], \"rows\": [[2, \"Ananya\", \"AI\", \"Hyderabad\"], [5, \"Dev\", \"AI\", \"Hyderabad\"]], \"ordered\": true}",
        "explanation": "Sorted ascending by emp_id.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE departments (dept_id INT, dept_name TEXT, office_city TEXT);\nCREATE TABLE employees (emp_id INT, emp_name TEXT, dept_id INT);\nINSERT INTO departments VALUES (1,'HR','Delhi');\nINSERT INTO employees VALUES (1,'Karan',99);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"dept_name\", \"office_city\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Orphan foreign key -> empty.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE departments (dept_id INT, dept_name TEXT, office_city TEXT);\nCREATE TABLE employees (emp_id INT, emp_name TEXT, dept_id INT);\nINSERT INTO departments VALUES (1,'Eng','Pune'),(2,'Sales','Noida'),(3,'Unused','Goa');\nINSERT INTO employees VALUES (3,'C',2),(1,'A',1);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"dept_name\", \"office_city\"], \"rows\": [[1, \"A\", \"Eng\", \"Pune\"], [3, \"C\", \"Sales\", \"Noida\"]], \"ordered\": true}",
        "explanation": "Department 3 with no employees omitted.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE departments (dept_id INT, dept_name TEXT, office_city TEXT);\nCREATE TABLE employees (emp_id INT, emp_name TEXT, dept_id INT);\nINSERT INTO departments VALUES (7,'Security','Chennai');\nINSERT INTO employees VALUES (7,'Zoya',7);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"dept_name\", \"office_city\"], \"rows\": [[7, \"Zoya\", \"Security\", \"Chennai\"]], \"ordered\": true}",
        "explanation": "Matching dept_id and emp_id values.",
        "is_hidden": true
      }
    ]
  },
  "sql-join-2": {
    "sampleCases": [
      {
        "input": "CREATE TABLE customers (customer_id INT, customer_name TEXT);\nCREATE TABLE orders (order_id INT, customer_id INT);\nINSERT INTO customers VALUES (1,'Joe'),(2,'Henry'),(3,'Sam'),(4,'Max');\nINSERT INTO orders VALUES (10,3),(11,1);",
        "output": "{\"columns\": [\"customer_id\", \"customer_name\"], \"rows\": [[2, \"Henry\"], [4, \"Max\"]], \"ordered\": true}",
        "explanation": "Henry and Max have no orders.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE customers (customer_id INT, customer_name TEXT);\nCREATE TABLE orders (order_id INT, customer_id INT);\nINSERT INTO customers VALUES (1,'Riya'),(2,'Karan');\nINSERT INTO orders VALUES (10,1),(11,2);",
        "output": "{\"columns\": [\"customer_id\", \"customer_name\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Everyone ordered -> empty output.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE customers (customer_id INT, customer_name TEXT);\nCREATE TABLE orders (order_id INT, customer_id INT);\nINSERT INTO customers VALUES (5,'B'),(2,'A');",
        "output": "{\"columns\": [\"customer_id\", \"customer_name\"], \"rows\": [[2, \"A\"], [5, \"B\"]], \"ordered\": true}",
        "explanation": "Orders table empty -> all customers returned sorted.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE customers (customer_id INT, customer_name TEXT);\nCREATE TABLE orders (order_id INT, customer_id INT);\nINSERT INTO customers VALUES (1,'Alice'),(2,'Alice');\nINSERT INTO orders VALUES (10,1);",
        "output": "{\"columns\": [\"customer_id\", \"customer_name\"], \"rows\": [[2, \"Alice\"]], \"ordered\": true}",
        "explanation": "Duplicate names tracked accurately by customer_id.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE customers (customer_id INT, customer_name TEXT);\nCREATE TABLE orders (order_id INT, customer_id INT);\nINSERT INTO customers VALUES (1,'Zoya'),(2,'Nia');\nINSERT INTO orders VALUES (1,1),(2,NULL);",
        "output": "{\"columns\": [\"customer_id\", \"customer_name\"], \"rows\": [[2, \"Nia\"]], \"ordered\": true}",
        "explanation": "NULL customer_id in orders does not accidentally drop Zoya/Nia erroneously.",
        "is_hidden": true
      }
    ]
  },
  "sql-join-3": {
    "sampleCases": [
      {
        "input": "CREATE TABLE employees (emp_id INT, emp_name TEXT, salary INT, manager_id INT);\nINSERT INTO employees VALUES (1,'Joe',95000,3),(2,'Henry',80000,4),(3,'Sam',70000,NULL),(4,'Max',90000,NULL);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"emp_salary\", \"manager_name\", \"manager_salary\"], \"rows\": [[1, \"Joe\", 95000, \"Sam\", 70000]], \"ordered\": true}",
        "explanation": "Joe (95k) earns more than manager Sam (70k).",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE employees (emp_id INT, emp_name TEXT, salary INT, manager_id INT);\nINSERT INTO employees VALUES (1,'Boss',100000,NULL),(2,'Lead',100000,1),(3,'Dev',120000,2);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"emp_salary\", \"manager_name\", \"manager_salary\"], \"rows\": [[3, \"Dev\", 120000, \"Lead\", 100000]], \"ordered\": true}",
        "explanation": "Equal salary excluded; Dev (120k) > Lead (100k) included.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE employees (emp_id INT, emp_name TEXT, salary INT, manager_id INT);\nINSERT INTO employees VALUES (1,'CEO',200000,NULL),(2,'VP',150000,1);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"emp_salary\", \"manager_name\", \"manager_salary\"], \"rows\": [], \"ordered\": true}",
        "explanation": "No subordinate earns more -> empty.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE employees (emp_id INT, emp_name TEXT, salary INT, manager_id INT);\nINSERT INTO employees VALUES (10,'A',90000,20),(20,'B',80000,30),(30,'C',70000,NULL);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"emp_salary\", \"manager_name\", \"manager_salary\"], \"rows\": [[10, \"A\", 90000, \"B\", 80000], [20, \"B\", 80000, \"C\", 70000]], \"ordered\": true}",
        "explanation": "Multi-level chain matches both A>B and B>C.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE employees (emp_id INT, emp_name TEXT, salary INT, manager_id INT);\nINSERT INTO employees VALUES (2,'B',60000,999);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"emp_salary\", \"manager_name\", \"manager_salary\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Missing manager_id reference safely ignored by INNER self-join.",
        "is_hidden": true
      }
    ]
  },
  "sql-join-4": {
    "sampleCases": [
      {
        "input": "CREATE TABLE departments (dept_id INT, dept_name TEXT);\nCREATE TABLE employees (emp_id INT, dept_id INT, salary INT);\nINSERT INTO departments VALUES (1,'Engineering'),(2,'HR'),(3,'Support');\nINSERT INTO employees VALUES (10,1,90000),(11,1,80000),(12,2,55000);",
        "output": "{\"columns\": [\"dept_id\", \"dept_name\", \"high_earner_count\"], \"rows\": [[1, \"Engineering\", 2], [2, \"HR\", 0], [3, \"Support\", 0]], \"ordered\": true}",
        "explanation": "HR has employees (<80k) and Support has zero employees; both must show 0.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE departments (dept_id INT, dept_name TEXT);\nCREATE TABLE employees (emp_id INT, dept_id INT, salary INT);\nINSERT INTO departments VALUES (1,'AI'),(2,'Sales');",
        "output": "{\"columns\": [\"dept_id\", \"dept_name\", \"high_earner_count\"], \"rows\": [[1, \"AI\", 0], [2, \"Sales\", 0]], \"ordered\": true}",
        "explanation": "Zero rows in employees -> both show 0.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE departments (dept_id INT, dept_name TEXT);\nCREATE TABLE employees (emp_id INT, dept_id INT, salary INT);\nINSERT INTO departments VALUES (1,'Ops');\nINSERT INTO employees VALUES (1,1,79999),(2,1,80000);",
        "output": "{\"columns\": [\"dept_id\", \"dept_name\", \"high_earner_count\"], \"rows\": [[1, \"Ops\", 1]], \"ordered\": true}",
        "explanation": "Exact boundary 80000 included, 79999 excluded.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE departments (dept_id INT, dept_name TEXT);\nCREATE TABLE employees (emp_id INT, dept_id INT, salary INT);\nINSERT INTO departments VALUES (3,'C'),(1,'A'),(2,'B');\nINSERT INTO employees VALUES (1,2,90000),(2,1,90000);",
        "output": "{\"columns\": [\"dept_id\", \"dept_name\", \"high_earner_count\"], \"rows\": [[1, \"A\", 1], [2, \"B\", 1], [3, \"C\", 0]], \"ordered\": true}",
        "explanation": "Tie at count 1 broken by dept_id ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE departments (dept_id INT, dept_name TEXT);\nCREATE TABLE employees (emp_id INT, dept_id INT, salary INT);\nINSERT INTO departments VALUES (1,'Solo');\nINSERT INTO employees VALUES (5,1,NULL);",
        "output": "{\"columns\": [\"dept_id\", \"dept_name\", \"high_earner_count\"], \"rows\": [[1, \"Solo\", 0]], \"ordered\": true}",
        "explanation": "NULL salary does not increment count.",
        "is_hidden": true
      }
    ]
  },
  "sql-join-5": {
    "sampleCases": [
      {
        "input": "CREATE TABLE instructors (instructor_id INT, instructor_name TEXT);\nCREATE TABLE courses (course_id INT, instructor_id INT, title TEXT, fee INT);\nCREATE TABLE enrollments (enroll_id INT, course_id INT, student_id INT, status TEXT);\nINSERT INTO instructors VALUES (1,'Rohan'),(2,'Neha'),(3,'Vikram');\nINSERT INTO courses VALUES (10,1,'SQL',500),(11,1,'DSA',800),(12,2,'OS',600);\nINSERT INTO enrollments VALUES (1,10,101,'ACTIVE'),(2,11,102,'ACTIVE'),(3,12,103,'CANCELLED');",
        "output": "{\"columns\": [\"instructor_id\", \"instructor_name\", \"paid_enrollments\", \"total_revenue\"], \"rows\": [[1, \"Rohan\", 2, 1300], [2, \"Neha\", 0, 0], [3, \"Vikram\", 0, 0]], \"ordered\": true}",
        "explanation": "Rohan = 1300; Neha has cancelled enrollment -> 0; Vikram has no courses -> 0.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE instructors (instructor_id INT, instructor_name TEXT);\nCREATE TABLE courses (course_id INT, instructor_id INT, title TEXT, fee INT);\nCREATE TABLE enrollments (enroll_id INT, course_id INT, student_id INT, status TEXT);\nINSERT INTO instructors VALUES (1,'A');\nINSERT INTO courses VALUES (10,1,'C1',1000);\nINSERT INTO enrollments VALUES (1,10,5,'ACTIVE'),(2,10,6,'ACTIVE');",
        "output": "{\"columns\": [\"instructor_id\", \"instructor_name\", \"paid_enrollments\", \"total_revenue\"], \"rows\": [[1, \"A\", 2, 2000]], \"ordered\": true}",
        "explanation": "Two active students in 1000 course -> 2000.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE instructors (instructor_id INT, instructor_name TEXT);\nCREATE TABLE courses (course_id INT, instructor_id INT, title TEXT, fee INT);\nCREATE TABLE enrollments (enroll_id INT, course_id INT, student_id INT, status TEXT);\nINSERT INTO instructors VALUES (2,'B'),(1,'A');",
        "output": "{\"columns\": [\"instructor_id\", \"instructor_name\", \"paid_enrollments\", \"total_revenue\"], \"rows\": [[1, \"A\", 0, 0], [2, \"B\", 0, 0]], \"ordered\": true}",
        "explanation": "Zero courses -> both 0 sorted by instructor_id ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE instructors (instructor_id INT, instructor_name TEXT);\nCREATE TABLE courses (course_id INT, instructor_id INT, title TEXT, fee INT);\nCREATE TABLE enrollments (enroll_id INT, course_id INT, student_id INT, status TEXT);\nINSERT INTO instructors VALUES (1,'A');\nINSERT INTO courses VALUES (10,1,'Free',0);\nINSERT INTO enrollments VALUES (1,10,1,'ACTIVE');",
        "output": "{\"columns\": [\"instructor_id\", \"instructor_name\", \"paid_enrollments\", \"total_revenue\"], \"rows\": [[1, \"A\", 1, 0]], \"ordered\": true}",
        "explanation": "Free course counts 1 paid_enrollment with 0 revenue.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE instructors (instructor_id INT, instructor_name TEXT);\nCREATE TABLE courses (course_id INT, instructor_id INT, title TEXT, fee INT);\nCREATE TABLE enrollments (enroll_id INT, course_id INT, student_id INT, status TEXT);\nINSERT INTO instructors VALUES (1,'A'),(2,'B');\nINSERT INTO courses VALUES (1,1,'X',300),(2,2,'Y',300);\nINSERT INTO enrollments VALUES (1,1,9,'ACTIVE'),(2,2,8,'ACTIVE');",
        "output": "{\"columns\": [\"instructor_id\", \"instructor_name\", \"paid_enrollments\", \"total_revenue\"], \"rows\": [[1, \"A\", 1, 300], [2, \"B\", 1, 300]], \"ordered\": true}",
        "explanation": "Tie on revenue resolved by instructor_id ASC.",
        "is_hidden": true
      }
    ]
  },
  "sql-join-6": {
    "sampleCases": [
      {
        "input": "CREATE TABLE students (student_id INT, student_name TEXT);\nCREATE TABLE subjects (subject_name TEXT);\nCREATE TABLE examinations (student_id INT, subject_name TEXT);\nINSERT INTO students VALUES (1,'Alice'),(2,'Bob');\nINSERT INTO subjects VALUES ('Math'),('SQL');\nINSERT INTO examinations VALUES (1,'Math'),(1,'Math'),(2,'SQL');",
        "output": "{\"columns\": [\"student_id\", \"student_name\", \"subject_name\", \"attended_exams\"], \"rows\": [[1, \"Alice\", \"Math\", 2], [1, \"Alice\", \"SQL\", 0], [2, \"Bob\", \"Math\", 0], [2, \"Bob\", \"SQL\", 1]], \"ordered\": true}",
        "explanation": "Alice: Math=2, SQL=0; Bob: Math=0, SQL=1.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE students (student_id INT, student_name TEXT);\nCREATE TABLE subjects (subject_name TEXT);\nCREATE TABLE examinations (student_id INT, subject_name TEXT);\nINSERT INTO students VALUES (10,'Zoya');\nINSERT INTO subjects VALUES ('DBMS'),('OS');",
        "output": "{\"columns\": [\"student_id\", \"student_name\", \"subject_name\", \"attended_exams\"], \"rows\": [[10, \"Zoya\", \"DBMS\", 0], [10, \"Zoya\", \"OS\", 0]], \"ordered\": true}",
        "explanation": "Zero examinations -> all pairs get 0.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE students (student_id INT, student_name TEXT);\nCREATE TABLE subjects (subject_name TEXT);\nCREATE TABLE examinations (student_id INT, subject_name TEXT);\nINSERT INTO students VALUES (2,'B'),(1,'A');\nINSERT INTO subjects VALUES ('C');\nINSERT INTO examinations VALUES (1,'C'),(1,'OtherSubject');",
        "output": "{\"columns\": [\"student_id\", \"student_name\", \"subject_name\", \"attended_exams\"], \"rows\": [[1, \"A\", \"C\", 1], [2, \"B\", \"C\", 0]], \"ordered\": true}",
        "explanation": "Extra unlisted subjects ignored.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE students (student_id INT, student_name TEXT);\nCREATE TABLE subjects (subject_name TEXT);\nCREATE TABLE examinations (student_id INT, subject_name TEXT);\nINSERT INTO students VALUES (1,'S1');\nINSERT INTO subjects VALUES ('B'),('A');\nINSERT INTO examinations VALUES (1,'A'),(1,'B');",
        "output": "{\"columns\": [\"student_id\", \"student_name\", \"subject_name\", \"attended_exams\"], \"rows\": [[1, \"S1\", \"A\", 1], [1, \"S1\", \"B\", 1]], \"ordered\": true}",
        "explanation": "Subject ordering A before B.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE students (student_id INT, student_name TEXT);\nCREATE TABLE subjects (subject_name TEXT);\nCREATE TABLE examinations (student_id INT, subject_name TEXT);\nINSERT INTO subjects VALUES ('Math');",
        "output": "{\"columns\": [\"student_id\", \"student_name\", \"subject_name\", \"attended_exams\"], \"rows\": [], \"ordered\": true}",
        "explanation": "No students -> empty matrix.",
        "is_hidden": true
      }
    ]
  },
  "sql-join-7": {
    "sampleCases": [
      {
        "input": "CREATE TABLE taxpayers (person_id INT, name TEXT, annual_income INT);\nCREATE TABLE tax_brackets (min_income INT, max_income INT, rate_pct INT);\nINSERT INTO tax_brackets VALUES (0,500000,0),(500001,1000000,10),(1000001,NULL,20);\nINSERT INTO taxpayers VALUES (1,'Riya',400000),(2,'Karan',1000000),(3,'Meera',1500000);",
        "output": "{\"columns\": [\"person_id\", \"name\", \"rate_pct\", \"tax_owed\"], \"rows\": [[1, \"Riya\", 0, 0.0], [2, \"Karan\", 10, 100000.0], [3, \"Meera\", 20, 300000.0]], \"ordered\": true}",
        "explanation": "Riya=0%, Karan boundary=10%, Meera open-ended=20%.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE taxpayers (person_id INT, name TEXT, annual_income INT);\nCREATE TABLE tax_brackets (min_income INT, max_income INT, rate_pct INT);\nINSERT INTO tax_brackets VALUES (0,100,5),(101,NULL,15);\nINSERT INTO taxpayers VALUES (10,'Z',100),(11,'A',101);",
        "output": "{\"columns\": [\"person_id\", \"name\", \"rate_pct\", \"tax_owed\"], \"rows\": [[10, \"Z\", 5, 5.0], [11, \"A\", 15, 15.15]], \"ordered\": true}",
        "explanation": "Exact boundary transition 100 -> 101.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE taxpayers (person_id INT, name TEXT, annual_income INT);\nCREATE TABLE tax_brackets (min_income INT, max_income INT, rate_pct INT);\nINSERT INTO tax_brackets VALUES (0,500,0),(501,NULL,30);\nINSERT INTO taxpayers VALUES (1,'Zero',0);",
        "output": "{\"columns\": [\"person_id\", \"name\", \"rate_pct\", \"tax_owed\"], \"rows\": [[1, \"Zero\", 0, 0.0]], \"ordered\": true}",
        "explanation": "Zero income lands in min bracket.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE taxpayers (person_id INT, name TEXT, annual_income INT);\nCREATE TABLE tax_brackets (min_income INT, max_income INT, rate_pct INT);\nINSERT INTO tax_brackets VALUES (0,999,12);\nINSERT INTO taxpayers VALUES (5,'E',555);",
        "output": "{\"columns\": [\"person_id\", \"name\", \"rate_pct\", \"tax_owed\"], \"rows\": [[5, \"E\", 12, 66.6]], \"ordered\": true}",
        "explanation": "Fractional tax rounding check.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE taxpayers (person_id INT, name TEXT, annual_income INT);\nCREATE TABLE tax_brackets (min_income INT, max_income INT, rate_pct INT);\nINSERT INTO tax_brackets VALUES (0,1000,10),(1001,NULL,25);\nINSERT INTO taxpayers VALUES (3,'C',2000),(1,'A',500);",
        "output": "{\"columns\": [\"person_id\", \"name\", \"rate_pct\", \"tax_owed\"], \"rows\": [[1, \"A\", 10, 50.0], [3, \"C\", 25, 500.0]], \"ordered\": true}",
        "explanation": "Ordered by person_id ASC.",
        "is_hidden": true
      }
    ]
  },
  "sql-join-8": {
    "sampleCases": [
      {
        "input": "CREATE TABLE users (user_id INT, username TEXT, referred_by INT);\nINSERT INTO users VALUES (1,'Root',NULL),(2,'Bob',1),(3,'Charlie',2),(4,'Dana',3);",
        "output": "{\"columns\": [\"user_id\", \"username\", \"referrer\", \"grand_referrer\"], \"rows\": [[1, \"Root\", null, null], [2, \"Bob\", \"Root\", null], [3, \"Charlie\", \"Bob\", \"Root\"], [4, \"Dana\", \"Charlie\", \"Bob\"]], \"ordered\": true}",
        "explanation": "Dana -> Charlie -> Bob; Root has NULL, NULL.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE users (user_id INT, username TEXT, referred_by INT);\nINSERT INTO users VALUES (10,'Solo',NULL);",
        "output": "{\"columns\": [\"user_id\", \"username\", \"referrer\", \"grand_referrer\"], \"rows\": [[10, \"Solo\", null, null]], \"ordered\": true}",
        "explanation": "Single root user.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE users (user_id INT, username TEXT, referred_by INT);\nINSERT INTO users VALUES (2,'B',99),(1,'A',2);",
        "output": "{\"columns\": [\"user_id\", \"username\", \"referrer\", \"grand_referrer\"], \"rows\": [[1, \"A\", \"B\", null], [2, \"B\", null, null]], \"ordered\": true}",
        "explanation": "Deleted parent referrer 99 leaves r1 NULL gracefully.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE users (user_id INT, username TEXT, referred_by INT);\nINSERT INTO users VALUES (1,'U1',2),(2,'U2',1);",
        "output": "{\"columns\": [\"user_id\", \"username\", \"referrer\", \"grand_referrer\"], \"rows\": [[1, \"U1\", \"U2\", \"U1\"], [2, \"U2\", \"U1\", \"U2\"]], \"ordered\": true}",
        "explanation": "Mutual cycle handles 2 hops cleanly without infinite recursion.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE users (user_id INT, username TEXT, referred_by INT);\nINSERT INTO users VALUES (3,'C',1),(1,'A',NULL),(2,'B',1);",
        "output": "{\"columns\": [\"user_id\", \"username\", \"referrer\", \"grand_referrer\"], \"rows\": [[1, \"A\", null, null], [2, \"B\", \"A\", null], [3, \"C\", \"A\", null]], \"ordered\": true}",
        "explanation": "Multiple branches from Root 1.",
        "is_hidden": true
      }
    ]
  },
  "sql-join-9": {
    "sampleCases": [
      {
        "input": "CREATE TABLE points (x INT, y INT);\nINSERT INTO points VALUES (20,20),(20,20),(20,21),(23,22),(22,23),(21,20),(5,5);",
        "output": "{\"columns\": [\"x\", \"y\"], \"rows\": [[20, 20], [20, 21], [22, 23]], \"ordered\": true}",
        "explanation": "(20,20) appears twice -> included; (5,5) appears once -> excluded; (20,21)&(21,20) -> outputs (20,21).",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE points (x INT, y INT);\nINSERT INTO points VALUES (1,2),(3,4),(5,5);",
        "output": "{\"columns\": [\"x\", \"y\"], \"rows\": [], \"ordered\": true}",
        "explanation": "No symmetric pairs -> empty.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE points (x INT, y INT);\nINSERT INTO points VALUES (10,10),(10,10),(10,10);",
        "output": "{\"columns\": [\"x\", \"y\"], \"rows\": [[10, 10]], \"ordered\": true}",
        "explanation": "Three copies of (10,10) collapse cleanly to single output row.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE points (x INT, y INT);\nINSERT INTO points VALUES (-2,3),(3,-2),(-5,-1),(-1,-5);",
        "output": "{\"columns\": [\"x\", \"y\"], \"rows\": [[-5, -1], [-2, 3]], \"ordered\": true}",
        "explanation": "Negative coordinate pairs ordered x ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE points (x INT, y INT);\nINSERT INTO points VALUES (2,1),(1,2),(2,1);",
        "output": "{\"columns\": [\"x\", \"y\"], \"rows\": [[1, 2]], \"ordered\": true}",
        "explanation": "Duplicates on asymmetric pair still output once as (1,2).",
        "is_hidden": true
      }
    ]
  },
  "sql-join-10": {
    "sampleCases": [
      {
        "input": "CREATE TABLE accounts (acc_id INT, holder_name TEXT, opening_balance INT, credit_limit INT);\nCREATE TABLE transfers (tx_id INT, sender_id INT, receiver_id INT, amount INT);\nINSERT INTO accounts VALUES (1,'Winston',100,200),(2,'Moustafa',200,100),(3,'Marwan',50,0);\nINSERT INTO transfers VALUES (1,1,3,300),(2,2,1,500);",
        "output": "{\"columns\": [\"acc_id\", \"holder_name\", \"current_balance\", \"over_limit_flag\"], \"rows\": [[1, \"Winston\", 300, \"NO\"], [2, \"Moustafa\", -300, \"YES\"], [3, \"Marwan\", 350, \"NO\"]], \"ordered\": true}",
        "explanation": "Winston: 100 - 300 + 500 = 300 (NO); Moustafa: 200 - 500 = -300 (YES); Marwan: 50 + 300 = 350 (NO).",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE accounts (acc_id INT, holder_name TEXT, opening_balance INT, credit_limit INT);\nCREATE TABLE transfers (tx_id INT, sender_id INT, receiver_id INT, amount INT);\nINSERT INTO accounts VALUES (10,'Solo',500,100);",
        "output": "{\"columns\": [\"acc_id\", \"holder_name\", \"current_balance\", \"over_limit_flag\"], \"rows\": [[10, \"Solo\", 500, \"NO\"]], \"ordered\": true}",
        "explanation": "No transfers -> keeps opening_balance.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE accounts (acc_id INT, holder_name TEXT, opening_balance INT, credit_limit INT);\nCREATE TABLE transfers (tx_id INT, sender_id INT, receiver_id INT, amount INT);\nINSERT INTO accounts VALUES (1,'A',100,50),(2,'B',100,50);\nINSERT INTO transfers VALUES (1,1,2,100),(2,1,2,0),(3,2,1,50);",
        "output": "{\"columns\": [\"acc_id\", \"holder_name\", \"current_balance\", \"over_limit_flag\"], \"rows\": [[1, \"A\", 50, \"NO\"], [2, \"B\", 150, \"NO\"]], \"ordered\": true}",
        "explanation": "Multiple outgoing + incoming transfers without Cartesian multiplication.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE accounts (acc_id INT, holder_name TEXT, opening_balance INT, credit_limit INT);\nCREATE TABLE transfers (tx_id INT, sender_id INT, receiver_id INT, amount INT);\nINSERT INTO accounts VALUES (1,'ExactZero',100,0),(2,'NegOne',0,0);\nINSERT INTO transfers VALUES (1,1,2,100),(2,2,1,101);",
        "output": "{\"columns\": [\"acc_id\", \"holder_name\", \"current_balance\", \"over_limit_flag\"], \"rows\": [[1, \"ExactZero\", 101, \"NO\"], [2, \"NegOne\", -1, \"YES\"]], \"ordered\": true}",
        "explanation": "Exact 0 is NOT over limit (NO); -1 IS over limit (YES).",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE accounts (acc_id INT, holder_name TEXT, opening_balance INT, credit_limit INT);\nCREATE TABLE transfers (tx_id INT, sender_id INT, receiver_id INT, amount INT);\nINSERT INTO accounts VALUES (1,'SelfTx',50,10);\nINSERT INTO transfers VALUES (1,1,1,25);",
        "output": "{\"columns\": [\"acc_id\", \"holder_name\", \"current_balance\", \"over_limit_flag\"], \"rows\": [[1, \"SelfTx\", 50, \"NO\"]], \"ordered\": true}",
        "explanation": "Self-transfer nets to zero change.",
        "is_hidden": true
      }
    ]
  },
  "sql-sub-1": {
    "sampleCases": [
      {
        "input": "CREATE TABLE payroll (emp_id INT, emp_name TEXT, salary INT);\nINSERT INTO payroll VALUES (1,'A',40000),(2,'B',60000),(3,'C',80000),(4,'D',60000);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"salary\"], \"rows\": [[3, \"C\", 80000]], \"ordered\": true}",
        "explanation": "Average = 60000 -> only C (80000) is strictly above average.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE payroll (emp_id INT, emp_name TEXT, salary INT);\nINSERT INTO payroll VALUES (1,'X',100),(2,'Y',100);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"salary\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Equal salaries -> nobody strictly above average.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE payroll (emp_id INT, emp_name TEXT, salary INT);\nINSERT INTO payroll VALUES (3,'Z',90),(1,'A',90),(2,'B',30);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"salary\"], \"rows\": [[1, \"A\", 90], [3, \"Z\", 90]], \"ordered\": true}",
        "explanation": "Average = 70 -> both 90s tie-broken by emp_id ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE payroll (emp_id INT, emp_name TEXT, salary INT);\nINSERT INTO payroll VALUES (1,'A',50000);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"salary\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Single employee -> empty.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE payroll (emp_id INT, emp_name TEXT, salary INT);\nINSERT INTO payroll VALUES (1,'A',10),(2,'B',20),(3,'C',NULL);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"salary\"], \"rows\": [[2, \"B\", 20]], \"ordered\": true}",
        "explanation": "NULL salary skipped properly in average (15).",
        "is_hidden": true
      }
    ]
  },
  "sql-sub-2": {
    "sampleCases": [
      {
        "input": "CREATE TABLE catalog (product_id INT, product_name TEXT, price INT);\nCREATE TABLE order_lines (line_id INT, product_id INT);\nINSERT INTO catalog VALUES (1,'Pen',20),(2,'Book',150),(3,'Bag',900);\nINSERT INTO order_lines VALUES (10,1),(11,NULL);",
        "output": "{\"columns\": [\"product_id\", \"product_name\", \"price\"], \"rows\": [[2, \"Book\", 150], [3, \"Bag\", 900]], \"ordered\": true}",
        "explanation": "Classic NOT IN trap: row 11 has NULL product_id; Book & Bag must still be returned!",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE catalog (product_id INT, product_name TEXT, price INT);\nCREATE TABLE order_lines (line_id INT, product_id INT);\nINSERT INTO catalog VALUES (1,'Item',50);\nINSERT INTO order_lines VALUES (1,1);",
        "output": "{\"columns\": [\"product_id\", \"product_name\", \"price\"], \"rows\": [], \"ordered\": true}",
        "explanation": "All ordered -> empty.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE catalog (product_id INT, product_name TEXT, price INT);\nCREATE TABLE order_lines (line_id INT, product_id INT);\nINSERT INTO catalog VALUES (5,'B',10),(2,'A',20);\nINSERT INTO order_lines VALUES (1,NULL),(2,NULL);",
        "output": "{\"columns\": [\"product_id\", \"product_name\", \"price\"], \"rows\": [[2, \"A\", 20], [5, \"B\", 10]], \"ordered\": true}",
        "explanation": "All order lines NULL -> both catalog items returned.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE catalog (product_id INT, product_name TEXT, price INT);\nCREATE TABLE order_lines (line_id INT, product_id INT);\nINSERT INTO catalog VALUES (1,'X',10),(2,'Y',20);",
        "output": "{\"columns\": [\"product_id\", \"product_name\", \"price\"], \"rows\": [[1, \"X\", 10], [2, \"Y\", 20]], \"ordered\": true}",
        "explanation": "Empty order_lines -> returns everything.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE catalog (product_id INT, product_name TEXT, price INT);\nCREATE TABLE order_lines (line_id INT, product_id INT);\nINSERT INTO catalog VALUES (1,'X',10),(2,'Y',20);\nINSERT INTO order_lines VALUES (1,1),(2,1),(3,2);",
        "output": "{\"columns\": [\"product_id\", \"product_name\", \"price\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Empty.",
        "is_hidden": true
      }
    ]
  },
  "sql-sub-3": {
    "sampleCases": [
      {
        "input": "CREATE TABLE dept_employees (emp_id INT, emp_name TEXT, dept_id INT, salary INT);\nINSERT INTO dept_employees VALUES (1,'A',10,100),(2,'B',10,60),(3,'C',20,50),(4,'D',20,50);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"dept_id\", \"salary\", \"dept_avg\"], \"rows\": [[1, \"A\", 10, 100, 80.0]], \"ordered\": true}",
        "explanation": "Dept 10 avg=80 -> A passes; Dept 20 avg=50 -> nobody strictly exceeds.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE dept_employees (emp_id INT, emp_name TEXT, dept_id INT, salary INT);\nINSERT INTO dept_employees VALUES (1,'X',1,100),(2,'Y',1,150),(3,'Z',1,200);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"dept_id\", \"salary\", \"dept_avg\"], \"rows\": [[3, \"Z\", 1, 200, 150.0]], \"ordered\": true}",
        "explanation": "Dept avg 150 -> only Z (200) exceeds.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE dept_employees (emp_id INT, emp_name TEXT, dept_id INT, salary INT);\nINSERT INTO dept_employees VALUES (1,'Solo',5,90000);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"dept_id\", \"salary\", \"dept_avg\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Single-member dept -> cannot strictly exceed own salary.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE dept_employees (emp_id INT, emp_name TEXT, dept_id INT, salary INT);\nINSERT INTO dept_employees VALUES (4,'D',1,100),(1,'A',1,50),(2,'B',1,60);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"dept_id\", \"salary\", \"dept_avg\"], \"rows\": [[4, \"D\", 1, 100, 70.0]], \"ordered\": true}",
        "explanation": "Non-integer avg 70.0 -> 100 qualifies.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE dept_employees (emp_id INT, emp_name TEXT, dept_id INT, salary INT);\nINSERT INTO dept_employees VALUES (1,'A',1,10),(2,'B',1,20),(3,'C',1,20);",
        "output": "{\"columns\": [\"emp_id\", \"emp_name\", \"dept_id\", \"salary\", \"dept_avg\"], \"rows\": [[2, \"B\", 1, 20, 16.67], [3, \"C\", 1, 20, 16.67]], \"ordered\": true}",
        "explanation": "Avg = 16.67 -> both 20s qualify.",
        "is_hidden": true
      }
    ]
  },
  "sql-sub-4": {
    "sampleCases": [
      {
        "input": "CREATE TABLE salaries (id INT, salary INT);\nINSERT INTO salaries VALUES (1,100),(2,200),(3,300);",
        "output": "{\"columns\": [\"second_highest_salary\"], \"rows\": [[200]], \"ordered\": true}",
        "explanation": "Distinct salaries 300, 200, 100 -> returns 200.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE salaries (id INT, salary INT);\nINSERT INTO salaries VALUES (1,100);",
        "output": "{\"columns\": [\"second_highest_salary\"], \"rows\": [[null]], \"ordered\": true}",
        "explanation": "Only 1 row -> must return 1 row with NULL.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE salaries (id INT, salary INT);\nINSERT INTO salaries VALUES (1,500),(2,500),(3,400);",
        "output": "{\"columns\": [\"second_highest_salary\"], \"rows\": [[400]], \"ordered\": true}",
        "explanation": "Tied top salary 500 -> second distinct is 400.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE salaries (id INT, salary INT);\nINSERT INTO salaries VALUES (1,500),(2,500);",
        "output": "{\"columns\": [\"second_highest_salary\"], \"rows\": [[null]], \"ordered\": true}",
        "explanation": "All identical salaries -> 1 row with NULL.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE salaries (id INT, salary INT);\nINSERT INTO salaries VALUES (1,100),(2,NULL),(3,200);",
        "output": "{\"columns\": [\"second_highest_salary\"], \"rows\": [[100]], \"ordered\": true}",
        "explanation": "Ignores NULL row so second highest distinct is 100.",
        "is_hidden": true
      }
    ]
  },
  "sql-sub-5": {
    "sampleCases": [
      {
        "input": "CREATE TABLE hr_departments (dept_id INT, dept_name TEXT);\nCREATE TABLE hr_roster (emp_id INT, dept_id INT, status TEXT);\nINSERT INTO hr_departments VALUES (1,'Core'),(2,'Ops'),(3,'Empty');\nINSERT INTO hr_roster VALUES (10,1,'ACTIVE'),(11,2,'ACTIVE'),(12,2,'RESIGNED');",
        "output": "{\"columns\": [\"dept_id\", \"dept_name\"], \"rows\": [[1, \"Core\"]], \"ordered\": true}",
        "explanation": "Core has only ACTIVE; Ops had 1 resignation; Empty has zero staff.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE hr_departments (dept_id INT, dept_name TEXT);\nCREATE TABLE hr_roster (emp_id INT, dept_id INT, status TEXT);\nINSERT INTO hr_departments VALUES (1,'A');\nINSERT INTO hr_roster VALUES (1,1,'RESIGNED');",
        "output": "{\"columns\": [\"dept_id\", \"dept_name\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Resigned only -> excluded.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE hr_departments (dept_id INT, dept_name TEXT);\nCREATE TABLE hr_roster (emp_id INT, dept_id INT, status TEXT);\nINSERT INTO hr_departments VALUES (2,'B'),(1,'A');\nINSERT INTO hr_roster VALUES (1,1,'ACTIVE'),(2,2,'ACTIVE'),(3,2,'ON_LEAVE');",
        "output": "{\"columns\": [\"dept_id\", \"dept_name\"], \"rows\": [[1, \"A\"], [2, \"B\"]], \"ordered\": true}",
        "explanation": "ON_LEAVE does not count as RESIGNED.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE hr_departments (dept_id INT, dept_name TEXT);\nCREATE TABLE hr_roster (emp_id INT, dept_id INT, status TEXT);\nINSERT INTO hr_departments VALUES (1,'A');",
        "output": "{\"columns\": [\"dept_id\", \"dept_name\"], \"rows\": [], \"ordered\": true}",
        "explanation": "No roster rows -> empty.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE hr_departments (dept_id INT, dept_name TEXT);\nCREATE TABLE hr_roster (emp_id INT, dept_id INT, status TEXT);\nINSERT INTO hr_departments VALUES (1,'A');\nINSERT INTO hr_roster VALUES (1,1,'ACTIVE'),(2,1,'ACTIVE'),(3,1,'RESIGNED');",
        "output": "{\"columns\": [\"dept_id\", \"dept_name\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Any single resignation disqualifies the department.",
        "is_hidden": true
      }
    ]
  },
  "sql-sub-6": {
    "sampleCases": [
      {
        "input": "CREATE TABLE customers (customer_id INT, customer_name TEXT);\nCREATE TABLE customer_orders (order_id INT, customer_id INT, product_name TEXT);\nINSERT INTO customers VALUES (1,'Aarav'),(2,'Riya'),(3,'Kabir');\nINSERT INTO customer_orders VALUES (1,1,'Laptop'),(2,1,'Mouse'),(3,2,'Laptop'),(4,2,'Mouse'),(5,2,'Extended Warranty'),(6,3,'Laptop');",
        "output": "{\"columns\": [\"customer_id\", \"customer_name\"], \"rows\": [[1, \"Aarav\"]], \"ordered\": true}",
        "explanation": "Only Aarav bought Laptop + Mouse without Extended Warranty.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE customers (customer_id INT, customer_name TEXT);\nCREATE TABLE customer_orders (order_id INT, customer_id INT, product_name TEXT);\nINSERT INTO customers VALUES (5,'Z');\nINSERT INTO customer_orders VALUES (1,5,'Laptop'),(2,5,'Laptop');",
        "output": "{\"columns\": [\"customer_id\", \"customer_name\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Bought Laptop twice without Mouse -> excluded.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE customers (customer_id INT, customer_name TEXT);\nCREATE TABLE customer_orders (order_id INT, customer_id INT, product_name TEXT);\nINSERT INTO customers VALUES (1,'A'),(2,'B');\nINSERT INTO customer_orders VALUES (1,2,'Laptop'),(2,2,'Mouse'),(3,1,'Laptop'),(4,1,'Mouse');",
        "output": "{\"columns\": [\"customer_id\", \"customer_name\"], \"rows\": [[1, \"A\"], [2, \"B\"]], \"ordered\": true}",
        "explanation": "Both qualify ordered by customer_id ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE customers (customer_id INT, customer_name TEXT);\nCREATE TABLE customer_orders (order_id INT, customer_id INT, product_name TEXT);\nINSERT INTO customers VALUES (1,'A');",
        "output": "{\"columns\": [\"customer_id\", \"customer_name\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Zero orders -> empty.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE customers (customer_id INT, customer_name TEXT);\nCREATE TABLE customer_orders (order_id INT, customer_id INT, product_name TEXT);\nINSERT INTO customers VALUES (1,'A');\nINSERT INTO customer_orders VALUES (1,1,'Mouse'),(2,1,'Keyboard'),(3,1,'Laptop'),(4,1,'Bag');",
        "output": "{\"columns\": [\"customer_id\", \"customer_name\"], \"rows\": [[1, \"A\"]], \"ordered\": true}",
        "explanation": "Extra unrelated items allowed.",
        "is_hidden": true
      }
    ]
  },
  "sql-sub-7": {
    "sampleCases": [
      {
        "input": "-- @ordered\nCREATE TABLE movies (movie_id INT, title TEXT);\nCREATE TABLE movie_users (user_id INT, name TEXT);\nCREATE TABLE movie_ratings (movie_id INT, user_id INT, rating INT, created_at TEXT);\nINSERT INTO movies VALUES (1,'Avengers'),(2,'Frozen'),(3,'Joker');\nINSERT INTO movie_users VALUES (1,'Daniel'),(2,'Monica'),(3,'Maria');\nINSERT INTO movie_ratings VALUES (1,1,3,'2026-01-12'),(1,2,4,'2026-02-11'),(1,3,2,'2026-02-12'),(2,1,5,'2026-02-01'),(2,2,2,'2026-02-01'),(3,1,3,'2026-02-22'),(3,2,4,'2026-02-25');",
        "output": "{\"columns\": [\"results\"], \"rows\": [[\"Daniel\"], [\"Frozen\"]], \"ordered\": true}",
        "explanation": "Daniel & Monica both have 3 ratings -> Daniel wins alphabetically; Frozen avg=(5+2)/2=3.5 & Joker avg=(3+4)/2=3.5 -> Frozen wins.",
        "is_hidden": false
      },
      {
        "input": "-- @ordered\nCREATE TABLE movies (movie_id INT, title TEXT);\nCREATE TABLE movie_users (user_id INT, name TEXT);\nCREATE TABLE movie_ratings (movie_id INT, user_id INT, rating INT, created_at TEXT);\nINSERT INTO movies VALUES (1,'Alpha');\nINSERT INTO movie_users VALUES (1,'Alpha');\nINSERT INTO movie_ratings VALUES (1,1,5,'2026-02-10');",
        "output": "{\"columns\": [\"results\"], \"rows\": [[\"Alpha\"], [\"Alpha\"]], \"ordered\": true}",
        "explanation": "Identical string in user & movie preserved by UNION ALL.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "-- @ordered\nCREATE TABLE movies (movie_id INT, title TEXT);\nCREATE TABLE movie_users (user_id INT, name TEXT);\nCREATE TABLE movie_ratings (movie_id INT, user_id INT, rating INT, created_at TEXT);\nINSERT INTO movies VALUES (1,'A'),(2,'B');\nINSERT INTO movie_users VALUES (1,'Z'),(2,'A');\nINSERT INTO movie_ratings VALUES (1,1,1,'2026-02-01'),(2,2,5,'2026-01-01'),(1,2,4,'2026-02-15');",
        "output": "{\"columns\": [\"results\"], \"rows\": [[\"A\"], [\"A\"]], \"ordered\": true}",
        "explanation": "A rated 2 movies; Movie A has Feb 2026 ratings -> (A, A).",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE movies (movie_id INT, title TEXT);\nCREATE TABLE movie_users (user_id INT, name TEXT);\nCREATE TABLE movie_ratings (movie_id INT, user_id INT, rating INT, created_at TEXT);\nINSERT INTO movies VALUES (1,'M1'),(2,'M2');\nINSERT INTO movie_users VALUES (1,'U1');\nINSERT INTO movie_ratings VALUES (1,1,5,'2026-02-28'),(2,1,5,'2026-02-01');",
        "output": "{\"columns\": [\"results\"], \"rows\": [[\"U1\"], [\"M1\"]], \"ordered\": true}",
        "explanation": "Feb boundary dates 01 and 28 included.",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE movies (movie_id INT, title TEXT);\nCREATE TABLE movie_users (user_id INT, name TEXT);\nCREATE TABLE movie_ratings (movie_id INT, user_id INT, rating INT, created_at TEXT);\nINSERT INTO movies VALUES (1,'Beta'),(2,'Gamma');\nINSERT INTO movie_users VALUES (1,'Dev');\nINSERT INTO movie_ratings VALUES (1,1,2,'2026-02-05'),(2,1,5,'2026-02-06');",
        "output": "{\"columns\": [\"results\"], \"rows\": [[\"Dev\"], [\"Gamma\"]], \"ordered\": true}",
        "explanation": "Top user Dev, top movie Gamma.",
        "is_hidden": true
      }
    ]
  },
  "sql-sub-8": {
    "sampleCases": [
      {
        "input": "CREATE TABLE city_orders (order_id INT, city TEXT, amount INT);\nINSERT INTO city_orders VALUES (1,'BLR',500),(2,'BLR',500),(3,'MUM',800),(4,'DEL',600),(5,'PNQ',200),(6,'GOA',100);",
        "output": "{\"columns\": [\"city\", \"orders_count\", \"city_revenue\"], \"rows\": [[\"BLR\", 2, 1000], [\"MUM\", 1, 800], [\"DEL\", 1, 600]], \"ordered\": true}",
        "explanation": "City revenues: BLR=1000, MUM=800, DEL=600, PNQ=200, GOA=100; avg=540 -> BLR, MUM, DEL.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE city_orders (order_id INT, city TEXT, amount INT);\nINSERT INTO city_orders VALUES (1,'A',100),(2,'B',100);",
        "output": "{\"columns\": [\"city\", \"orders_count\", \"city_revenue\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Equal revenues -> nobody strictly above average.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE city_orders (order_id INT, city TEXT, amount INT);\nINSERT INTO city_orders VALUES (1,'C1',1000),(2,'C2',900),(3,'C3',800),(4,'C4',700),(5,'C5',100);",
        "output": "{\"columns\": [\"city\", \"orders_count\", \"city_revenue\"], \"rows\": [[\"C1\", 1, 1000], [\"C2\", 1, 900], [\"C3\", 1, 800]], \"ordered\": true}",
        "explanation": "More than 3 cities beat average -> LIMIT 3 trims to top 3.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE city_orders (order_id INT, city TEXT, amount INT);\nINSERT INTO city_orders VALUES (1,'Z',500),(2,'A',500),(3,'M',100);",
        "output": "{\"columns\": [\"city\", \"orders_count\", \"city_revenue\"], \"rows\": [[\"A\", 1, 500], [\"Z\", 1, 500]], \"ordered\": true}",
        "explanation": "Avg = 366.67 -> A before Z tie-break.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE city_orders (order_id INT, city TEXT, amount INT);\nINSERT INTO city_orders VALUES (1,'Solo',300);",
        "output": "{\"columns\": [\"city\", \"orders_count\", \"city_revenue\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Single city cannot beat its own average.",
        "is_hidden": true
      }
    ]
  },
  "sql-sub-9": {
    "sampleCases": [
      {
        "input": "CREATE TABLE order_products (order_id INT, product_id INT);\nINSERT INTO order_products VALUES (1,10),(1,20),(1,30),(2,10),(2,20),(3,20),(3,30);",
        "output": "{\"columns\": [\"product_a\", \"product_b\", \"co_purchase_orders\"], \"rows\": [[10, 20, 2], [20, 30, 2]], \"ordered\": true}",
        "explanation": "Pair (10,20) appears in orders 1 and 2 -> count 2.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE order_products (order_id INT, product_id INT);\nINSERT INTO order_products VALUES (1,1),(1,1),(1,2);",
        "output": "{\"columns\": [\"product_a\", \"product_b\", \"co_purchase_orders\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Only 1 order -> returns empty (duplicate item line must not count as 2 orders).",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE order_products (order_id INT, product_id INT);\nINSERT INTO order_products VALUES (1,1),(1,2),(2,1),(2,2),(3,2),(3,3),(4,2),(4,3);",
        "output": "{\"columns\": [\"product_a\", \"product_b\", \"co_purchase_orders\"], \"rows\": [[1, 2, 2], [2, 3, 2]], \"ordered\": true}",
        "explanation": "Tie at 2 orders broken by product_a ASC, product_b ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE order_products (order_id INT, product_id INT);\nINSERT INTO order_products VALUES (1,5),(1,6),(1,5),(1,6),(2,5),(2,6);",
        "output": "{\"columns\": [\"product_a\", \"product_b\", \"co_purchase_orders\"], \"rows\": [[5, 6, 2]], \"ordered\": true}",
        "explanation": "Deduplicated orders 1 and 2 yield exact count = 2.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE order_products (order_id INT, product_id INT);\nINSERT INTO order_products VALUES (1,100),(2,200);",
        "output": "{\"columns\": [\"product_a\", \"product_b\", \"co_purchase_orders\"], \"rows\": [], \"ordered\": true}",
        "explanation": "No co-purchased items -> empty.",
        "is_hidden": true
      }
    ]
  },
  "sql-sub-10": {
    "sampleCases": [
      {
        "input": "CREATE TABLE vendors (vendor_id INT, vendor_name TEXT, is_blacklisted INT);\nCREATE TABLE project_bids (project_id INT, vendor_id INT, bid_amount INT, delivery_days INT);\nINSERT INTO vendors VALUES (1,'Alpha',1),(2,'Beta',0),(3,'Gamma',0);\nINSERT INTO project_bids VALUES (100,1,500,5),(100,2,700,10),(100,3,700,4);",
        "output": "{\"columns\": [\"project_id\", \"vendor_id\", \"vendor_name\", \"bid_amount\"], \"rows\": [[100, 3, \"Gamma\", 700]], \"ordered\": true}",
        "explanation": "Alpha blacklisted -> Beta & Gamma tie at 700 -> Gamma wins via 4 delivery_days.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE vendors (vendor_id INT, vendor_name TEXT, is_blacklisted INT);\nCREATE TABLE project_bids (project_id INT, vendor_id INT, bid_amount INT, delivery_days INT);\nINSERT INTO vendors VALUES (5,'V5',0),(2,'V2',0);\nINSERT INTO project_bids VALUES (1,5,300,5),(1,2,300,5);",
        "output": "{\"columns\": [\"project_id\", \"vendor_id\", \"vendor_name\", \"bid_amount\"], \"rows\": [[1, 2, \"V2\", 300]], \"ordered\": true}",
        "explanation": "Full tie broken by vendor_id 2 < 5.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE vendors (vendor_id INT, vendor_name TEXT, is_blacklisted INT);\nCREATE TABLE project_bids (project_id INT, vendor_id INT, bid_amount INT, delivery_days INT);\nINSERT INTO vendors VALUES (1,'B',1);\nINSERT INTO project_bids VALUES (10,1,100,1);",
        "output": "{\"columns\": [\"project_id\", \"vendor_id\", \"vendor_name\", \"bid_amount\"], \"rows\": [], \"ordered\": true}",
        "explanation": "All bidders blacklisted -> project receives no winner.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE vendors (vendor_id INT, vendor_name TEXT, is_blacklisted INT);\nCREATE TABLE project_bids (project_id INT, vendor_id INT, bid_amount INT, delivery_days INT);\nINSERT INTO vendors VALUES (1,'A',0),(2,'B',0);\nINSERT INTO project_bids VALUES (20,2,200,3),(10,1,150,2);",
        "output": "{\"columns\": [\"project_id\", \"vendor_id\", \"vendor_name\", \"bid_amount\"], \"rows\": [[10, 1, \"A\", 150], [20, 2, \"B\", 200]], \"ordered\": true}",
        "explanation": "Multiple projects sorted by project_id ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE vendors (vendor_id INT, vendor_name TEXT, is_blacklisted INT);\nCREATE TABLE project_bids (project_id INT, vendor_id INT, bid_amount INT, delivery_days INT);\nINSERT INTO vendors VALUES (1,'A',0),(2,'B',0);\nINSERT INTO project_bids VALUES (5,1,99,20),(5,2,100,1);",
        "output": "{\"columns\": [\"project_id\", \"vendor_id\", \"vendor_name\", \"bid_amount\"], \"rows\": [[5, 1, \"A\", 99]], \"ordered\": true}",
        "explanation": "Strictly lower bid_amount wins over faster delivery.",
        "is_hidden": true
      }
    ]
  },
  "sql-win-1": {
    "sampleCases": [
      {
        "input": "-- @ordered\nCREATE TABLE emp_salaries (emp_id INT, emp_name TEXT, dept_name TEXT, salary INT);\nINSERT INTO emp_salaries VALUES (1,'Joe', 'IT',85000),(2,'Henry','Sales',80000),(3,'Sam','Sales',60000),(4,'Max','IT',90000),(5,'Janet','IT',69000),(6,'Randy','IT',85000);",
        "output": "{\"columns\": [\"dept_name\", \"emp_name\", \"salary\", \"sal_rank\"], \"rows\": [[\"IT\", \"Max\", 90000, 1], [\"IT\", \"Joe\", 85000, 2], [\"IT\", \"Randy\", 85000, 2], [\"Sales\", \"Henry\", 80000, 1], [\"Sales\", \"Sam\", 60000, 2]], \"ordered\": true}",
        "explanation": "IT top-2 unique salaries = 90000 (Max) and 85000 (Joe, Randy); Janet excluded.",
        "is_hidden": false
      },
      {
        "input": "-- @ordered\nCREATE TABLE emp_salaries (emp_id INT, emp_name TEXT, dept_name TEXT, salary INT);\nINSERT INTO emp_salaries VALUES (1,'Solo','HR',70000);",
        "output": "{\"columns\": [\"dept_name\", \"emp_name\", \"salary\", \"sal_rank\"], \"rows\": [[\"HR\", \"Solo\", 70000, 1]], \"ordered\": true}",
        "explanation": "Single employee gets rank 1.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "-- @ordered\nCREATE TABLE emp_salaries (emp_id INT, emp_name TEXT, dept_name TEXT, salary INT);\nINSERT INTO emp_salaries VALUES (1,'A','Eng',100),(2,'B','Eng',100),(3,'C','Eng',90),(4,'D','Eng',80);",
        "output": "{\"columns\": [\"dept_name\", \"emp_name\", \"salary\", \"sal_rank\"], \"rows\": [[\"Eng\", \"A\", 100, 1], [\"Eng\", \"B\", 100, 1], [\"Eng\", \"C\", 90, 2]], \"ordered\": true}",
        "explanation": "Two employees tied at rank 1 -> rank 2 is 90 (C), NOT skipped as RANK() would!",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE emp_salaries (emp_id INT, emp_name TEXT, dept_name TEXT, salary INT);\nINSERT INTO emp_salaries VALUES (2,'B','A',50),(1,'A','A',50);",
        "output": "{\"columns\": [\"dept_name\", \"emp_name\", \"salary\", \"sal_rank\"], \"rows\": [[\"A\", \"A\", 50, 1], [\"A\", \"B\", 50, 1]], \"ordered\": true}",
        "explanation": "Tie ordering by emp_id ASC.",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE emp_salaries (emp_id INT, emp_name TEXT, dept_name TEXT, salary INT);\nINSERT INTO emp_salaries VALUES (1,'X','Z',10),(2,'Y','A',20);",
        "output": "{\"columns\": [\"dept_name\", \"emp_name\", \"salary\", \"sal_rank\"], \"rows\": [[\"A\", \"Y\", 20, 1], [\"Z\", \"X\", 10, 1]], \"ordered\": true}",
        "explanation": "Departments sorted alphabetically.",
        "is_hidden": true
      }
    ]
  },
  "sql-win-2": {
    "sampleCases": [
      {
        "input": "-- @ordered\nCREATE TABLE daily_revenue (rev_date TEXT, revenue INT);\nINSERT INTO daily_revenue VALUES ('2026-11-01',100),('2026-11-02',250),('2026-11-03',150);",
        "output": "{\"columns\": [\"rev_date\", \"revenue\", \"running_total\"], \"rows\": [[\"2026-11-01\", 100, 100], [\"2026-11-02\", 250, 350], [\"2026-11-03\", 150, 500]], \"ordered\": true}",
        "explanation": "Running totals: 100 -> 350 -> 500.",
        "is_hidden": false
      },
      {
        "input": "-- @ordered\nCREATE TABLE daily_revenue (rev_date TEXT, revenue INT);\nINSERT INTO daily_revenue VALUES ('2026-11-10',500),('2026-11-05',200);",
        "output": "{\"columns\": [\"rev_date\", \"revenue\", \"running_total\"], \"rows\": [[\"2026-11-05\", 200, 200], [\"2026-11-10\", 500, 700]], \"ordered\": true}",
        "explanation": "Input out of date order must be sorted prior to windowing.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "-- @ordered\nCREATE TABLE daily_revenue (rev_date TEXT, revenue INT);\nINSERT INTO daily_revenue VALUES ('2026-01-01',0),('2026-01-02',100),('2026-01-03',0);",
        "output": "{\"columns\": [\"rev_date\", \"revenue\", \"running_total\"], \"rows\": [[\"2026-01-01\", 0, 0], [\"2026-01-02\", 100, 100], [\"2026-01-03\", 0, 100]], \"ordered\": true}",
        "explanation": "Zero-revenue days carry forward running total.",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE daily_revenue (rev_date TEXT, revenue INT);\nINSERT INTO daily_revenue VALUES ('2026-06-01',42);",
        "output": "{\"columns\": [\"rev_date\", \"revenue\", \"running_total\"], \"rows\": [[\"2026-06-01\", 42, 42]], \"ordered\": true}",
        "explanation": "Single day returns 42.",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE daily_revenue (rev_date TEXT, revenue INT);\nINSERT INTO daily_revenue VALUES ('2026-03-01',100),('2026-03-02',-30),('2026-03-03',50);",
        "output": "{\"columns\": [\"rev_date\", \"revenue\", \"running_total\"], \"rows\": [[\"2026-03-01\", 100, 100], [\"2026-03-02\", -30, 70], [\"2026-03-03\", 50, 120]], \"ordered\": true}",
        "explanation": "Negative refund adjustment reduces running total cleanly.",
        "is_hidden": true
      }
    ]
  },
  "sql-win-3": {
    "sampleCases": [
      {
        "input": "CREATE TABLE weather (id INT, record_date TEXT, temperature INT);\nINSERT INTO weather VALUES (1,'2026-01-01',10),(2,'2026-01-02',25),(3,'2026-01-03',20),(4,'2026-01-05',30);",
        "output": "{\"columns\": [\"id\", \"record_date\", \"temperature\"], \"rows\": [[2, \"2026-01-02\", 25]], \"ordered\": true}",
        "explanation": "Jan 2 (25>10) passes; Jan 5 (30>20) FAILS because Jan 4 is missing!",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE weather (id INT, record_date TEXT, temperature INT);\nINSERT INTO weather VALUES (10,'2026-02-28',15),(11,'2026-03-01',18);",
        "output": "{\"columns\": [\"id\", \"record_date\", \"temperature\"], \"rows\": [[11, \"2026-03-01\", 18]], \"ordered\": true}",
        "explanation": "Cross-month boundary Feb 28 -> Mar 1 works properly via julianday.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE weather (id INT, record_date TEXT, temperature INT);\nINSERT INTO weather VALUES (1,'2026-04-01',20),(2,'2026-04-02',20);",
        "output": "{\"columns\": [\"id\", \"record_date\", \"temperature\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Equal temperature excluded.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE weather (id INT, record_date TEXT, temperature INT);\nINSERT INTO weather VALUES (1,'2026-05-01',-10),(2,'2026-05-02',-5);",
        "output": "{\"columns\": [\"id\", \"record_date\", \"temperature\"], \"rows\": [[2, \"2026-05-02\", -5]], \"ordered\": true}",
        "explanation": "Negative temperature improvement (-5 > -10).",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE weather (id INT, record_date TEXT, temperature INT);\nINSERT INTO weather VALUES (1,'2026-07-01',30);",
        "output": "{\"columns\": [\"id\", \"record_date\", \"temperature\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Single row -> empty.",
        "is_hidden": true
      }
    ]
  },
  "sql-win-4": {
    "sampleCases": [
      {
        "input": "CREATE TABLE customer_tx (order_id INT, customer_id INT, order_date TEXT, amount INT);\nINSERT INTO customer_tx VALUES (1,10,'2026-10-01',200),(2,10,'2026-10-05',350),(3,10,'2026-10-05',410),(4,20,'2026-09-12',900);",
        "output": "{\"columns\": [\"order_id\", \"customer_id\", \"order_date\", \"amount\"], \"rows\": [[3, 10, \"2026-10-05\", 410], [4, 20, \"2026-09-12\", 900]], \"ordered\": true}",
        "explanation": "Customer 10 ties on Oct 5 -> order_id 3 wins over 2.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE customer_tx (order_id INT, customer_id INT, order_date TEXT, amount INT);\nINSERT INTO customer_tx VALUES (9,5,'2026-01-01',50);",
        "output": "{\"columns\": [\"order_id\", \"customer_id\", \"order_date\", \"amount\"], \"rows\": [[9, 5, \"2026-01-01\", 50]], \"ordered\": true}",
        "explanation": "Single order.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE customer_tx (order_id INT, customer_id INT, order_date TEXT, amount INT);\nINSERT INTO customer_tx VALUES (1,2,'2026-01-02',10),(2,1,'2026-01-05',20);",
        "output": "{\"columns\": [\"order_id\", \"customer_id\", \"order_date\", \"amount\"], \"rows\": [[2, 1, \"2026-01-05\", 20], [1, 2, \"2026-01-02\", 10]], \"ordered\": true}",
        "explanation": "Ordered by customer_id ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE customer_tx (order_id INT, customer_id INT, order_date TEXT, amount INT);\nINSERT INTO customer_tx VALUES (10,1,'2026-05-01',999),(5,1,'2026-06-01',10);",
        "output": "{\"columns\": [\"order_id\", \"customer_id\", \"order_date\", \"amount\"], \"rows\": [[5, 1, \"2026-06-01\", 10]], \"ordered\": true}",
        "explanation": "Newer date wins even if order_id is smaller.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE customer_tx (order_id INT, customer_id INT, order_date TEXT, amount INT);\nINSERT INTO customer_tx VALUES (1,1,'2026-01-01',0);",
        "output": "{\"columns\": [\"order_id\", \"customer_id\", \"order_date\", \"amount\"], \"rows\": [[1, 1, \"2026-01-01\", 0]], \"ordered\": true}",
        "explanation": "Zero amount allowed.",
        "is_hidden": true
      }
    ]
  },
  "sql-win-5": {
    "sampleCases": [
      {
        "input": "-- @ordered\nCREATE TABLE daily_sales (sale_date TEXT, total_amount INT);\nINSERT INTO daily_sales VALUES ('2026-10-01',100),('2026-10-02',200),('2026-10-03',300),('2026-10-04',400);",
        "output": "{\"columns\": [\"sale_date\", \"total_amount\", \"moving_avg_3d\"], \"rows\": [[\"2026-10-01\", 100, 100.0], [\"2026-10-02\", 200, 150.0], [\"2026-10-03\", 300, 200.0], [\"2026-10-04\", 400, 300.0]], \"ordered\": true}",
        "explanation": "Day1: 100.0, Day2: 150.0, Day3: 200.0, Day4: 300.0.",
        "is_hidden": false
      },
      {
        "input": "-- @ordered\nCREATE TABLE daily_sales (sale_date TEXT, total_amount INT);\nINSERT INTO daily_sales VALUES ('2026-10-01',10),('2026-10-02',20),('2026-10-03',25);",
        "output": "{\"columns\": [\"sale_date\", \"total_amount\", \"moving_avg_3d\"], \"rows\": [[\"2026-10-01\", 10, 10.0], [\"2026-10-02\", 20, 15.0], [\"2026-10-03\", 25, 18.33]], \"ordered\": true}",
        "explanation": "Non-integer average 55/3 = 18.33.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "-- @ordered\nCREATE TABLE daily_sales (sale_date TEXT, total_amount INT);\nINSERT INTO daily_sales VALUES ('2026-01-01',500);",
        "output": "{\"columns\": [\"sale_date\", \"total_amount\", \"moving_avg_3d\"], \"rows\": [[\"2026-01-01\", 500, 500.0]], \"ordered\": true}",
        "explanation": "Single row returns 500.0.",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE daily_sales (sale_date TEXT, total_amount INT);\nINSERT INTO daily_sales VALUES ('2026-02-02',40),('2026-02-01',20);",
        "output": "{\"columns\": [\"sale_date\", \"total_amount\", \"moving_avg_3d\"], \"rows\": [[\"2026-02-01\", 20, 20.0], [\"2026-02-02\", 40, 30.0]], \"ordered\": true}",
        "explanation": "Unordered input sorted before windowing.",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE daily_sales (sale_date TEXT, total_amount INT);\nINSERT INTO daily_sales VALUES ('2026-03-01',0),('2026-03-02',0),('2026-03-03',0);",
        "output": "{\"columns\": [\"sale_date\", \"total_amount\", \"moving_avg_3d\"], \"rows\": [[\"2026-03-01\", 0, 0.0], [\"2026-03-02\", 0, 0.0], [\"2026-03-03\", 0, 0.0]], \"ordered\": true}",
        "explanation": "Zero amounts give 0.0.",
        "is_hidden": true
      }
    ]
  },
  "sql-win-6": {
    "sampleCases": [
      {
        "input": "CREATE TABLE player_logins (player_id INT, device_id INT, event_date TEXT, games_played INT);\nINSERT INTO player_logins VALUES (1,2,'2026-03-01',5),(1,3,'2026-05-02',6),(2,1,'2026-06-25',1),(3,4,'2026-03-02',0);",
        "output": "{\"columns\": [\"player_id\", \"first_login_date\", \"first_device_id\"], \"rows\": [[1, \"2026-03-01\", 2], [2, \"2026-06-25\", 1], [3, \"2026-03-02\", 4]], \"ordered\": true}",
        "explanation": "Player 1 first used device 2 on Mar 1 even if another row existed later.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE player_logins (player_id INT, device_id INT, event_date TEXT, games_played INT);\nINSERT INTO player_logins VALUES (2,9,'2026-01-10',0),(1,5,'2026-02-01',1);",
        "output": "{\"columns\": [\"player_id\", \"first_login_date\", \"first_device_id\"], \"rows\": [[1, \"2026-02-01\", 5], [2, \"2026-01-10\", 9]], \"ordered\": true}",
        "explanation": "Ordered by player_id ASC.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE player_logins (player_id INT, device_id INT, event_date TEXT, games_played INT);\nINSERT INTO player_logins VALUES (1,5,'2026-01-01',0);",
        "output": "{\"columns\": [\"player_id\", \"first_login_date\", \"first_device_id\"], \"rows\": [[1, \"2026-01-01\", 5]], \"ordered\": true}",
        "explanation": "Zero games_played still counts as first login.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE player_logins (player_id INT, device_id INT, event_date TEXT, games_played INT);\nINSERT INTO player_logins VALUES (7,2,'2026-09-05',1),(7,1,'2026-08-05',2);",
        "output": "{\"columns\": [\"player_id\", \"first_login_date\", \"first_device_id\"], \"rows\": [[7, \"2026-08-05\", 1]], \"ordered\": true}",
        "explanation": "Earlier August date wins over Sept even though inserted second.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE player_logins (player_id INT, device_id INT, event_date TEXT, games_played INT);\nINSERT INTO player_logins VALUES (1,1,'2026-10-01',3),(1,2,'2026-10-02',4),(2,5,'2026-10-01',1);",
        "output": "{\"columns\": [\"player_id\", \"first_login_date\", \"first_device_id\"], \"rows\": [[1, \"2026-10-01\", 1], [2, \"2026-10-01\", 5]], \"ordered\": true}",
        "explanation": "Two players sharing Oct 1 start date.",
        "is_hidden": true
      }
    ]
  },
  "sql-win-7": {
    "sampleCases": [
      {
        "input": "CREATE TABLE boarding_queue (person_id INT, person_name TEXT, weight INT, turn INT);\nINSERT INTO boarding_queue VALUES (5,'Alice',250,1),(3,'Alex',350,2),(6,'John Cena',400,3),(2,'Marie',200,4),(4,'Bob',175,5),(1,'Winston',500,6);",
        "output": "{\"columns\": [\"person_name\"], \"rows\": [[\"John Cena\"]], \"ordered\": true}",
        "explanation": "250+350+400 = 1000 exact -> John Cena boards last.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE boarding_queue (person_id INT, person_name TEXT, weight INT, turn INT);\nINSERT INTO boarding_queue VALUES (1,'Solo',1000,1),(2,'Next',1,2);",
        "output": "{\"columns\": [\"person_name\"], \"rows\": [[\"Solo\"]], \"ordered\": true}",
        "explanation": "Turn 1 hits exact 1000 limit.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE boarding_queue (person_id INT, person_name TEXT, weight INT, turn INT);\nINSERT INTO boarding_queue VALUES (1,'First',600,1),(2,'Second',500,2),(3,'Light',100,3);",
        "output": "{\"columns\": [\"person_name\"], \"rows\": [[\"First\"]], \"ordered\": true}",
        "explanation": "Queue stops once Second would push total to 1100; First stays as last boarder (Note: Light cannot skip ahead in strict FIFO turn order).",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE boarding_queue (person_id INT, person_name TEXT, weight INT, turn INT);\nINSERT INTO boarding_queue VALUES (1,'A',100,2),(2,'B',200,1);",
        "output": "{\"columns\": [\"person_name\"], \"rows\": [[\"A\"]], \"ordered\": true}",
        "explanation": "Turn order governs boarding, NOT person_id.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE boarding_queue (person_id INT, person_name TEXT, weight INT, turn INT);\nINSERT INTO boarding_queue VALUES (1,'All1',200,1),(2,'All2',200,2),(3,'All3',200,3);",
        "output": "{\"columns\": [\"person_name\"], \"rows\": [[\"All3\"]], \"ordered\": true}",
        "explanation": "Everyone boards -> All3 is last.",
        "is_hidden": true
      }
    ]
  },
  "sql-win-8": {
    "sampleCases": [
      {
        "input": "CREATE TABLE logs (id INT, num INT);\nINSERT INTO logs VALUES (1,1),(2,1),(3,1),(4,2),(5,1),(6,2),(7,2);",
        "output": "{\"columns\": [\"consecutive_num\"], \"rows\": [[1]], \"ordered\": true}",
        "explanation": "1 appears at ids 1,2,3; 2 only twice consecutively.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE logs (id INT, num INT);\nINSERT INTO logs VALUES (1,5),(2,5),(3,5),(4,5);",
        "output": "{\"columns\": [\"consecutive_num\"], \"rows\": [[5]], \"ordered\": true}",
        "explanation": "Four in a row still outputs 5 once.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE logs (id INT, num INT);\nINSERT INTO logs VALUES (1,1),(2,2),(3,1),(4,2),(5,1);",
        "output": "{\"columns\": [\"consecutive_num\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Alternating values -> empty.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE logs (id INT, num INT);\nINSERT INTO logs VALUES (1,-3),(2,-3),(3,-3),(4,7),(5,7),(6,7);",
        "output": "{\"columns\": [\"consecutive_num\"], \"rows\": [[-3], [7]], \"ordered\": true}",
        "explanation": "Negative and positive streaks sorted ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE logs (id INT, num INT);\nINSERT INTO logs VALUES (1,NULL),(2,NULL),(3,NULL);",
        "output": "{\"columns\": [\"consecutive_num\"], \"rows\": [], \"ordered\": true}",
        "explanation": "NULL = NULL evaluates UNKNOWN in SQL, so NULL triplets do not falsely match.",
        "is_hidden": true
      }
    ]
  },
  "sql-win-9": {
    "sampleCases": [
      {
        "input": "-- @ordered\nCREATE TABLE dept_comp (emp_id INT, dept_id INT, emp_name TEXT, salary INT);\nINSERT INTO dept_comp VALUES (1,10,'A',100),(2,10,'B',85),(3,10,'C',60),(4,20,'D',90);",
        "output": "{\"columns\": [\"dept_id\", \"emp_id\", \"emp_name\", \"salary\", \"diff_from_higher_peer\"], \"rows\": [[10, 1, \"A\", 100, 0], [10, 2, \"B\", 85, 15], [10, 3, \"C\", 60, 25], [20, 4, \"D\", 90, 0]], \"ordered\": true}",
        "explanation": "Dept 10: A=0, B=15, C=25; Dept 20: D=0.",
        "is_hidden": false
      },
      {
        "input": "-- @ordered\nCREATE TABLE dept_comp (emp_id INT, dept_id INT, emp_name TEXT, salary INT);\nINSERT INTO dept_comp VALUES (1,1,'X',100),(2,1,'Y',100);",
        "output": "{\"columns\": [\"dept_id\", \"emp_id\", \"emp_name\", \"salary\", \"diff_from_higher_peer\"], \"rows\": [[1, 1, \"X\", 100, 0], [1, 2, \"Y\", 100, 0]], \"ordered\": true}",
        "explanation": "Tied salaries yield diff 0 for both.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "-- @ordered\nCREATE TABLE dept_comp (emp_id INT, dept_id INT, emp_name TEXT, salary INT);\nINSERT INTO dept_comp VALUES (5,2,'E',500);",
        "output": "{\"columns\": [\"dept_id\", \"emp_id\", \"emp_name\", \"salary\", \"diff_from_higher_peer\"], \"rows\": [[2, 5, \"E\", 500, 0]], \"ordered\": true}",
        "explanation": "Single employee.",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE dept_comp (emp_id INT, dept_id INT, emp_name TEXT, salary INT);\nINSERT INTO dept_comp VALUES (2,1,'B',70),(1,1,'A',70),(3,1,'C',40);",
        "output": "{\"columns\": [\"dept_id\", \"emp_id\", \"emp_name\", \"salary\", \"diff_from_higher_peer\"], \"rows\": [[1, 1, \"A\", 70, 0], [1, 2, \"B\", 70, 0], [1, 3, \"C\", 40, 30]], \"ordered\": true}",
        "explanation": "Ordered deterministically on ties.",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE dept_comp (emp_id INT, dept_id INT, emp_name TEXT, salary INT);\nINSERT INTO dept_comp VALUES (1,1,'A',200),(2,1,'B',199),(3,2,'C',300);",
        "output": "{\"columns\": [\"dept_id\", \"emp_id\", \"emp_name\", \"salary\", \"diff_from_higher_peer\"], \"rows\": [[1, 1, \"A\", 200, 0], [1, 2, \"B\", 199, 1], [2, 3, \"C\", 300, 0]], \"ordered\": true}",
        "explanation": "Multi-department partitions stay isolated.",
        "is_hidden": true
      }
    ]
  },
  "sql-win-10": {
    "sampleCases": [
      {
        "input": "-- @ordered\nCREATE TABLE company_salaries (emp_id INT, company TEXT, salary INT);\nINSERT INTO company_salaries VALUES (1,'A',2341),(2,'A',341),(3,'A',15),(4,'A',15314),(5,'A',451),(6,'A',513),(7,'B',15),(8,'B',13),(9,'B',1154),(10,'B',1345),(11,'B',1221);",
        "output": "{\"columns\": [\"emp_id\", \"company\", \"salary\"], \"rows\": [[5, \"A\", 451], [6, \"A\", 513], [9, \"B\", 1154]], \"ordered\": true}",
        "explanation": "Company A (6 rows) -> positions 3 and 4; Company B (5 rows) -> position 3.",
        "is_hidden": false
      },
      {
        "input": "-- @ordered\nCREATE TABLE company_salaries (emp_id INT, company TEXT, salary INT);\nINSERT INTO company_salaries VALUES (1,'Solo',500);",
        "output": "{\"columns\": [\"emp_id\", \"company\", \"salary\"], \"rows\": [[1, \"Solo\", 500]], \"ordered\": true}",
        "explanation": "1 row -> position 1 returned.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "-- @ordered\nCREATE TABLE company_salaries (emp_id INT, company TEXT, salary INT);\nINSERT INTO company_salaries VALUES (1,'Even',10),(2,'Even',20);",
        "output": "{\"columns\": [\"emp_id\", \"company\", \"salary\"], \"rows\": [[1, \"Even\", 10], [2, \"Even\", 20]], \"ordered\": true}",
        "explanation": "2 rows -> both positions 1 and 2 returned.",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE company_salaries (emp_id INT, company TEXT, salary INT);\nINSERT INTO company_salaries VALUES (3,'Tie',50),(1,'Tie',50),(2,'Tie',50);",
        "output": "{\"columns\": [\"emp_id\", \"company\", \"salary\"], \"rows\": [[2, \"Tie\", 50]], \"ordered\": true}",
        "explanation": "3 equal rows -> middle emp_id 2 returned.",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE company_salaries (emp_id INT, company TEXT, salary INT);\nINSERT INTO company_salaries VALUES (1,'X',100),(2,'X',200),(3,'X',300),(4,'X',400);",
        "output": "{\"columns\": [\"emp_id\", \"company\", \"salary\"], \"rows\": [[2, \"X\", 200], [3, \"X\", 300]], \"ordered\": true}",
        "explanation": "Sorted 4 elements -> 200 and 300.",
        "is_hidden": true
      }
    ]
  },
  "sql-adv-1": {
    "sampleCases": [
      {
        "input": "CREATE TABLE raw_users (user_id INT, full_name TEXT);\nINSERT INTO raw_users VALUES (1,'aLICE'),(2,'  bOB '),(3,'CHARLIE');",
        "output": "{\"columns\": [\"user_id\", \"proper_name\"], \"rows\": [[1, \"Alice\"], [2, \"Bob\"], [3, \"Charlie\"]], \"ordered\": true}",
        "explanation": "Alice, Bob, Charlie.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE raw_users (user_id INT, full_name TEXT);\nINSERT INTO raw_users VALUES (1,'x');",
        "output": "{\"columns\": [\"user_id\", \"proper_name\"], \"rows\": [[1, \"X\"]], \"ordered\": true}",
        "explanation": "Single character edge case -> 'X'.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE raw_users (user_id INT, full_name TEXT);\nINSERT INTO raw_users VALUES (2,'zOYA'),(1,'aARAV');",
        "output": "{\"columns\": [\"user_id\", \"proper_name\"], \"rows\": [[1, \"Aarav\"], [2, \"Zoya\"]], \"ordered\": true}",
        "explanation": "Ordered by user_id ASC.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE raw_users (user_id INT, full_name TEXT);\nINSERT INTO raw_users VALUES (1,'   MEERA   ');",
        "output": "{\"columns\": [\"user_id\", \"proper_name\"], \"rows\": [[1, \"Meera\"]], \"ordered\": true}",
        "explanation": "Whitespace stripped from both sides.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE raw_users (user_id INT, full_name TEXT);\nINSERT INTO raw_users VALUES (1,'Dev');",
        "output": "{\"columns\": [\"user_id\", \"proper_name\"], \"rows\": [[1, \"Dev\"]], \"ordered\": true}",
        "explanation": "Already formatted passes unchanged.",
        "is_hidden": true
      }
    ]
  },
  "sql-adv-2": {
    "sampleCases": [
      {
        "input": "CREATE TABLE patients (patient_id INT, patient_name TEXT, conditions TEXT);\nINSERT INTO patients VALUES (1,'Daniel','YFEV COUGH'),(2,'Alice',''),(3,'Bob','DIAB100 MYOP'),(4,'George','ACNE DIAB100'),(5,'Alain','DIAB201 XDIAB100');",
        "output": "{\"columns\": [\"patient_id\", \"patient_name\", \"conditions\"], \"rows\": [[3, \"Bob\", \"DIAB100 MYOP\"], [4, \"George\", \"ACNE DIAB100\"]], \"ordered\": true}",
        "explanation": "Bob & George match DIAB1; Alain has XDIAB100 (false prefix) -> excluded.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE patients (patient_id INT, patient_name TEXT, conditions TEXT);\nINSERT INTO patients VALUES (1,'S','SADIAB10');",
        "output": "{\"columns\": [\"patient_id\", \"patient_name\", \"conditions\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Suffix inside token must NOT match.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE patients (patient_id INT, patient_name TEXT, conditions TEXT);\nINSERT INTO patients VALUES (1,'NullCond',NULL),(2,'Ok','FLU DIAB1');",
        "output": "{\"columns\": [\"patient_id\", \"patient_name\", \"conditions\"], \"rows\": [[2, \"Ok\", \"FLU DIAB1\"]], \"ordered\": true}",
        "explanation": "NULL safely ignored; exact 'DIAB1' at end matches.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE patients (patient_id INT, patient_name TEXT, conditions TEXT);\nINSERT INTO patients VALUES (5,'B','DIAB1'),(2,'A','ASTHMA DIAB12');",
        "output": "{\"columns\": [\"patient_id\", \"patient_name\", \"conditions\"], \"rows\": [[2, \"A\", \"ASTHMA DIAB12\"], [5, \"B\", \"DIAB1\"]], \"ordered\": true}",
        "explanation": "Sorted ascending.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE patients (patient_id INT, patient_name TEXT, conditions TEXT);\nINSERT INTO patients VALUES (1,'C','COUGH COLD FEVER');",
        "output": "{\"columns\": [\"patient_id\", \"patient_name\", \"conditions\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Zero matches -> empty.",
        "is_hidden": true
      }
    ]
  },
  "sql-adv-3": {
    "sampleCases": [
      {
        "input": "CREATE TABLE candidate_skills (candidate_id INT, skill TEXT);\nINSERT INTO candidate_skills VALUES (1,'SQL'),(1,'Python'),(1,'SQL'),(2,'Java'),(2,'C++');",
        "output": "{\"columns\": [\"candidate_id\", \"num_skills\", \"skills_csv\"], \"rows\": [[1, 2, \"Python,SQL\"], [2, 2, \"C++,Java\"]], \"ordered\": true}",
        "explanation": "Candidate 1 -> 'Python,SQL' (count 2); Candidate 2 -> 'C++,Java' (count 2).",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE candidate_skills (candidate_id INT, skill TEXT);\nINSERT INTO candidate_skills VALUES (5,'React');",
        "output": "{\"columns\": [\"candidate_id\", \"num_skills\", \"skills_csv\"], \"rows\": [[5, 1, \"React\"]], \"ordered\": true}",
        "explanation": "Single skill without trailing comma.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE candidate_skills (candidate_id INT, skill TEXT);\nINSERT INTO candidate_skills VALUES (3,'Z'),(1,'A'),(1,'B'),(1,'A');",
        "output": "{\"columns\": [\"candidate_id\", \"num_skills\", \"skills_csv\"], \"rows\": [[1, 2, \"A,B\"], [3, 1, \"Z\"]], \"ordered\": true}",
        "explanation": "Distinct dedupe on Candidate 1 + sorted candidate_id.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE candidate_skills (candidate_id INT, skill TEXT);\nINSERT INTO candidate_skills VALUES (1,'C'),(1,'B'),(1,'A');",
        "output": "{\"columns\": [\"candidate_id\", \"num_skills\", \"skills_csv\"], \"rows\": [[1, 3, \"A,B,C\"]], \"ordered\": true}",
        "explanation": "Alphabetical order A,B,C.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE candidate_skills (candidate_id INT, skill TEXT);",
        "output": "{\"columns\": [\"candidate_id\", \"num_skills\", \"skills_csv\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Empty table -> 0 rows.",
        "is_hidden": true
      }
    ]
  },
  "sql-adv-4": {
    "sampleCases": [
      {
        "input": "CREATE TABLE store_prices (product_id INT, store TEXT, price INT);\nINSERT INTO store_prices VALUES (0,'store1',95),(0,'store2',100),(0,'store3',105),(1,'store1',70),(1,'store3',80);",
        "output": "{\"columns\": [\"product_id\", \"store1\", \"store2\", \"store3\"], \"rows\": [[0, 95, 100, 105], [1, 70, null, 80]], \"ordered\": true}",
        "explanation": "Product 1 has store2 = NULL.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE store_prices (product_id INT, store TEXT, price INT);\nINSERT INTO store_prices VALUES (5,'store2',50);",
        "output": "{\"columns\": [\"product_id\", \"store1\", \"store2\", \"store3\"], \"rows\": [[5, null, 50, null]], \"ordered\": true}",
        "explanation": "Single store populates store2 only.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE store_prices (product_id INT, store TEXT, price INT);\nINSERT INTO store_prices VALUES (2,'store3',0),(1,'store1',10);",
        "output": "{\"columns\": [\"product_id\", \"store1\", \"store2\", \"store3\"], \"rows\": [[1, 10, null, null], [2, null, null, 0]], \"ordered\": true}",
        "explanation": "Zero price preserved cleanly as 0, not NULL.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE store_prices (product_id INT, store TEXT, price INT);",
        "output": "{\"columns\": [\"product_id\", \"store1\", \"store2\", \"store3\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Empty table -> 0 rows.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE store_prices (product_id INT, store TEXT, price INT);\nINSERT INTO store_prices VALUES (3,'store1',1),(3,'store2',2),(3,'store3',3);",
        "output": "{\"columns\": [\"product_id\", \"store1\", \"store2\", \"store3\"], \"rows\": [[3, 1, 2, 3]], \"ordered\": true}",
        "explanation": "Full row populated.",
        "is_hidden": true
      }
    ]
  },
  "sql-adv-5": {
    "sampleCases": [
      {
        "input": "CREATE TABLE game_activity (player_id INT, event_date TEXT);\nINSERT INTO game_activity VALUES (1,'2026-03-01'),(1,'2026-03-02'),(2,'2026-03-01'),(3,'2026-03-02'),(3,'2026-03-05');",
        "output": "{\"columns\": [\"d1_retention_pct\"], \"rows\": [[33.33]], \"ordered\": true}",
        "explanation": "Players 1,2,3 total (3); only Player 1 returned next day -> 33.33%.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE game_activity (player_id INT, event_date TEXT);\nINSERT INTO game_activity VALUES (1,'2026-01-31'),(1,'2026-02-01');",
        "output": "{\"columns\": [\"d1_retention_pct\"], \"rows\": [[100.0]], \"ordered\": true}",
        "explanation": "Month rollover Jan 31 -> Feb 1 = 100.0%.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE game_activity (player_id INT, event_date TEXT);\nINSERT INTO game_activity VALUES (1,'2026-05-01'),(1,'2026-05-03');",
        "output": "{\"columns\": [\"d1_retention_pct\"], \"rows\": [[0.0]], \"ordered\": true}",
        "explanation": "D2 login without D1 login -> 0.0%.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE game_activity (player_id INT, event_date TEXT);\nINSERT INTO game_activity VALUES (1,'2026-05-01'),(1,'2026-05-02'),(1,'2026-05-02');",
        "output": "{\"columns\": [\"d1_retention_pct\"], \"rows\": [[100.0]], \"ordered\": true}",
        "explanation": "Duplicate D1 rows must not exceed 100.0%.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE game_activity (player_id INT, event_date TEXT);",
        "output": "{\"columns\": [\"d1_retention_pct\"], \"rows\": [[0.0]], \"ordered\": true}",
        "explanation": "Empty table -> returns 0.0 safely.",
        "is_hidden": true
      }
    ]
  },
  "sql-adv-6": {
    "sampleCases": [
      {
        "input": "-- @ordered\nCREATE TABLE match_log (match_id INT, team_id INT, match_date TEXT, outcome TEXT);\nINSERT INTO match_log VALUES (1,1,'2026-01-01','WIN'),(2,1,'2026-01-02','WIN'),(3,1,'2026-01-03','LOSS'),(4,1,'2026-01-04','WIN'),(5,1,'2026-01-05','WIN'),(6,1,'2026-01-06','WIN'),(7,2,'2026-01-01','LOSS');",
        "output": "{\"columns\": [\"team_id\", \"longest_win_streak\"], \"rows\": [[1, 3], [2, 0]], \"ordered\": true}",
        "explanation": "Team 1 streaks: 2 then 3 -> longest = 3; Team 2 -> 0.",
        "is_hidden": false
      },
      {
        "input": "-- @ordered\nCREATE TABLE match_log (match_id INT, team_id INT, match_date TEXT, outcome TEXT);\nINSERT INTO match_log VALUES (1,5,'2026-02-01','WIN');",
        "output": "{\"columns\": [\"team_id\", \"longest_win_streak\"], \"rows\": [[5, 1]], \"ordered\": true}",
        "explanation": "Single win -> 1.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "-- @ordered\nCREATE TABLE match_log (match_id INT, team_id INT, match_date TEXT, outcome TEXT);\nINSERT INTO match_log VALUES (1,2,'2026-03-01','LOSS'),(2,1,'2026-03-01','LOSS');",
        "output": "{\"columns\": [\"team_id\", \"longest_win_streak\"], \"rows\": [[1, 0], [2, 0]], \"ordered\": true}",
        "explanation": "Both 0 sorted by team_id ASC.",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE match_log (match_id INT, team_id INT, match_date TEXT, outcome TEXT);\nINSERT INTO match_log VALUES (1,1,'2026-04-03','WIN'),(2,1,'2026-04-02','LOSS'),(3,1,'2026-04-01','WIN');",
        "output": "{\"columns\": [\"team_id\", \"longest_win_streak\"], \"rows\": [[1, 1]], \"ordered\": true}",
        "explanation": "Out-of-order insertion must still evaluate chronologically.",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE match_log (match_id INT, team_id INT, match_date TEXT, outcome TEXT);\nINSERT INTO match_log VALUES (1,1,'2026-05-01','WIN'),(2,1,'2026-05-10','WIN'),(3,1,'2026-05-20','WIN');",
        "output": "{\"columns\": [\"team_id\", \"longest_win_streak\"], \"rows\": [[1, 3]], \"ordered\": true}",
        "explanation": "Non-contiguous match dates still form streak 3 because no LOSS occurred in between.",
        "is_hidden": true
      }
    ]
  },
  "sql-adv-7": {
    "sampleCases": [
      {
        "input": "CREATE TABLE person_contacts (id INT, email TEXT);\nINSERT INTO person_contacts VALUES (1,'a@b.com'),(2,'c@d.com'),(3,'A@B.COM');",
        "output": "{\"columns\": [\"normalized_email\", \"occurrences\"], \"rows\": [[\"a@b.com\", 2]], \"ordered\": true}",
        "explanation": "'a@b.com' occurs twice.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE person_contacts (id INT, email TEXT);\nINSERT INTO person_contacts VALUES (1,'x@y.com'),(2,'z@y.com');",
        "output": "{\"columns\": [\"normalized_email\", \"occurrences\"], \"rows\": [], \"ordered\": true}",
        "explanation": "All unique -> empty.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE person_contacts (id INT, email TEXT);\nINSERT INTO person_contacts VALUES (1,NULL),(2,NULL);",
        "output": "{\"columns\": [\"normalized_email\", \"occurrences\"], \"rows\": [], \"ordered\": true}",
        "explanation": "NULLs must not group together as duplicate emails.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE person_contacts (id INT, email TEXT);\nINSERT INTO person_contacts VALUES (1,'b@x.com'),(2,'B@x.com'),(3,'a@x.com'),(4,'a@x.com');",
        "output": "{\"columns\": [\"normalized_email\", \"occurrences\"], \"rows\": [[\"a@x.com\", 2], [\"b@x.com\", 2]], \"ordered\": true}",
        "explanation": "Equal counts sorted alphabetically.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE person_contacts (id INT, email TEXT);\nINSERT INTO person_contacts VALUES (1,' user@t.com'),(2,'USER@T.COM');",
        "output": "{\"columns\": [\"normalized_email\", \"occurrences\"], \"rows\": [[\"user@t.com\", 2]], \"ordered\": true}",
        "explanation": "Leading whitespace stripped before comparison.",
        "is_hidden": true
      }
    ]
  },
  "sql-adv-8": {
    "sampleCases": [
      {
        "input": "-- @ordered\nCREATE TABLE stadium (id INT, visit_date TEXT, people INT);\nINSERT INTO stadium VALUES (1,'2026-01-01',10),(2,'2026-01-02',109),(3,'2026-01-03',150),(4,'2026-01-04',99),(5,'2026-01-05',145),(6,'2026-01-06',1455),(7,'2026-01-07',199),(8,'2026-01-09',188);",
        "output": "{\"columns\": [\"id\", \"visit_date\", \"people\"], \"rows\": [[5, \"2026-01-05\", 145], [6, \"2026-01-06\", 1455], [7, \"2026-01-07\", 199], [8, \"2026-01-09\", 188]], \"ordered\": true}",
        "explanation": "IDs 2,3 only length 2 -> excluded; IDs 5,6,7,8 consecutive -> all 4 returned.",
        "is_hidden": false
      },
      {
        "input": "-- @ordered\nCREATE TABLE stadium (id INT, visit_date TEXT, people INT);\nINSERT INTO stadium VALUES (1,'2026-01-01',100),(2,'2026-01-02',100);",
        "output": "{\"columns\": [\"id\", \"visit_date\", \"people\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Length 2 -> empty.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "-- @ordered\nCREATE TABLE stadium (id INT, visit_date TEXT, people INT);\nINSERT INTO stadium VALUES (1,'2026-02-01',100),(2,'2026-02-02',100),(4,'2026-02-04',100);",
        "output": "{\"columns\": [\"id\", \"visit_date\", \"people\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Gap at ID 3 breaks consecutive ID requirement -> empty.",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE stadium (id INT, visit_date TEXT, people INT);\nINSERT INTO stadium VALUES (10,'2026-03-01',200),(11,'2026-03-02',200),(12,'2026-03-03',200);",
        "output": "{\"columns\": [\"id\", \"visit_date\", \"people\"], \"rows\": [[10, \"2026-03-01\", 200], [11, \"2026-03-02\", 200], [12, \"2026-03-03\", 200]], \"ordered\": true}",
        "explanation": "Starts at non-1 ID 10 -> works via id - ROW_NUMBER().",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE stadium (id INT, visit_date TEXT, people INT);\nINSERT INTO stadium VALUES (1,'2026-04-01',100),(2,'2026-04-02',99),(3,'2026-04-03',100),(4,'2026-04-04',100),(5,'2026-04-05',100);",
        "output": "{\"columns\": [\"id\", \"visit_date\", \"people\"], \"rows\": [[3, \"2026-04-03\", 100], [4, \"2026-04-04\", 100], [5, \"2026-04-05\", 100]], \"ordered\": true}",
        "explanation": "Only tail block 3,4,5 qualifies.",
        "is_hidden": true
      }
    ]
  },
  "sql-adv-9": {
    "sampleCases": [
      {
        "input": "-- @ordered\nCREATE TABLE seat (id INT, student TEXT);\nINSERT INTO seat VALUES (1,'Abbot'),(2,'Doris'),(3,'Emerson'),(4,'Green'),(5,'Jeames');",
        "output": "{\"columns\": [\"id\", \"student\"], \"rows\": [[1, \"Doris\"], [2, \"Abbot\"], [3, \"Green\"], [4, \"Emerson\"], [5, \"Jeames\"]], \"ordered\": true}",
        "explanation": "1<->2, 3<->4, 5 stays Jeames.",
        "is_hidden": false
      },
      {
        "input": "-- @ordered\nCREATE TABLE seat (id INT, student TEXT);\nINSERT INTO seat VALUES (1,'Solo');",
        "output": "{\"columns\": [\"id\", \"student\"], \"rows\": [[1, \"Solo\"]], \"ordered\": true}",
        "explanation": "Single odd student stays 1.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "-- @ordered\nCREATE TABLE seat (id INT, student TEXT);\nINSERT INTO seat VALUES (1,'A'),(2,'B'),(3,'C'),(4,'D');",
        "output": "{\"columns\": [\"id\", \"student\"], \"rows\": [[1, \"B\"], [2, \"A\"], [3, \"D\"], [4, \"C\"]], \"ordered\": true}",
        "explanation": "Even total N swaps cleanly into B, A, D, C.",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE seat (id INT, student TEXT);\nINSERT INTO seat VALUES (2,'B'),(1,'A'),(3,'C');",
        "output": "{\"columns\": [\"id\", \"student\"], \"rows\": [[1, \"B\"], [2, \"A\"], [3, \"C\"]], \"ordered\": true}",
        "explanation": "Shuffled insert order still sorts swapped IDs ASC.",
        "is_hidden": true
      },
      {
        "input": "-- @ordered\nCREATE TABLE seat (id INT, student TEXT);",
        "output": "{\"columns\": [\"id\", \"student\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Empty table -> 0 rows.",
        "is_hidden": true
      }
    ]
  },
  "sql-adv-10": {
    "sampleCases": [
      {
        "input": "CREATE TABLE user_plans (user_id INT, start_date TEXT, end_date TEXT);\nINSERT INTO user_plans VALUES (1,'2026-01-01','2026-01-10'),(2,'2026-01-08','2026-01-15'),(3,'2026-01-11','2026-01-20');",
        "output": "{\"columns\": [\"user_a\", \"user_b\", \"overlap_days\"], \"rows\": [[1, 2, 3], [2, 3, 5]], \"ordered\": true}",
        "explanation": "User 1 & 2 overlap 3 days (8,9,10); User 2 & 3 overlap 5 days (11..15); User 1 & 3 disjoint.",
        "is_hidden": false
      },
      {
        "input": "CREATE TABLE user_plans (user_id INT, start_date TEXT, end_date TEXT);\nINSERT INTO user_plans VALUES (1,'2026-02-01','2026-02-05'),(2,'2026-02-05','2026-02-09');",
        "output": "{\"columns\": [\"user_a\", \"user_b\", \"overlap_days\"], \"rows\": [[1, 2, 1]], \"ordered\": true}",
        "explanation": "Touch on single boundary day Feb 5 -> overlap_days = 1.",
        "is_hidden": false
      }
    ],
    "hiddenCases": [
      {
        "input": "CREATE TABLE user_plans (user_id INT, start_date TEXT, end_date TEXT);\nINSERT INTO user_plans VALUES (1,'2026-03-01','2026-03-05'),(2,'2026-03-06','2026-03-10');",
        "output": "{\"columns\": [\"user_a\", \"user_b\", \"overlap_days\"], \"rows\": [], \"ordered\": true}",
        "explanation": "Adjacent disjoint days -> empty.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE user_plans (user_id INT, start_date TEXT, end_date TEXT);\nINSERT INTO user_plans VALUES (1,'2026-01-01',NULL),(2,'2026-06-01','2026-06-10');",
        "output": "{\"columns\": [\"user_a\", \"user_b\", \"overlap_days\"], \"rows\": [[1, 2, 10]], \"ordered\": true}",
        "explanation": "Ongoing NULL end_date covers all 10 days of User 2.",
        "is_hidden": true
      },
      {
        "input": "CREATE TABLE user_plans (user_id INT, start_date TEXT, end_date TEXT);\nINSERT INTO user_plans VALUES (5,'2026-04-01','2026-04-30'),(2,'2026-04-10','2026-04-12');",
        "output": "{\"columns\": [\"user_a\", \"user_b\", \"overlap_days\"], \"rows\": [[2, 5, 3]], \"ordered\": true}",
        "explanation": "Smaller user_id 2 becomes user_a even if inserted second.",
        "is_hidden": true
      }
    ]
  }
};

/**
 * Resolves full sample + hidden SQLite test suites for SQL_PRACTICE problems,
 * preserving client-side evaluation fidelity in practice mode even when Supabase RPC masks hidden cases.
 */
export function getSqlPracticeTestCases(
  problemId: string,
  dbTestCases?: any[]
): SqlProblemTestSuite | null {
  const bundled = SQL_PRACTICE_TEST_CASES[problemId];
  if (bundled) {
    return bundled;
  }
  if (Array.isArray(dbTestCases) && dbTestCases.length > 0) {
    const sample = dbTestCases.filter(tc => !tc?.is_hidden);
    const hidden = dbTestCases.filter(tc => tc?.is_hidden);
    return {
      sampleCases: sample.length > 0 ? sample : dbTestCases.slice(0, 2),
      hiddenCases: hidden.length > 0 ? hidden : dbTestCases.slice(2),
    };
  }
  return null;
}
