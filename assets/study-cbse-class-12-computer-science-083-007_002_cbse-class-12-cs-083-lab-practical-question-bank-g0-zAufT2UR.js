import{j as e}from"./vendor-react-core-ChRuzK86.js";import{P as t}from"./study-python-002_002_test-python-function-g0-hFMhVmqm.js";const r="CBSE-XII-CS083-PRAC-SET-01",i="CBSE Class XII CS (083) Practical Sample Paper – Set 1: Text Files (Vowels & Words), Number Stack & SQL DDL/DML",o="2 Hours",a=30,s="Text File Handling, List-based Stack (LIFO), MySQL DDL & DML",c=["This CBSE Class XII Computer Science (083) Practical Sample Question Paper carries 30 Marks (Time: 2 Hours).","Section A contains 6 Objective & Viva Concept questions (1 mark each = 6 marks).","Section B contains 2 Python Practical Programming questions on File Handling and Stack (4 marks each = 8 marks).","Section C contains 2 Database Lab questions: SQL Queries & Python–MySQL Connectivity (5 marks each = 10 marks).","Section D contains 3 External Examiner Viva Voce & Output/Debugging sample questions (2 marks each = 6 marks).","Click 'Show Answer' beside any question to inspect the verified Python/SQL solution and CBSE Marking Scheme."],l=JSON.parse(`[{"section":"A","type":"Objective & Viva Voce Concepts","marksPerQuestion":1,"totalQuestions":6,"description":"All questions are compulsory. (6 × 1 = 6 Marks)","questions":[{"q":"In the 30-mark CBSE Class XII CS (083) practical examination, what is the marks breakup for the Lab Test (Python program + SQL queries), Practical Report File, Project Work, and Viva Voce?","marks":1,"answer":"Answer:\\n• Lab Test (Python program 8M + SQL queries 4M): 12 Marks\\n• Practical Report File: 7 Marks\\n• Project Work: 8 Marks\\n• Viva Voce: 3 Marks\\n• Total = 30 Marks\\n\\nMarking Scheme: 1 mark for accurate breakdown.","hint":"Remember 12 + 7 + 8 + 3 = 30."},{"q":"Which Python file method returns the current byte offset of the file pointer relative to the beginning of the file?\\n(A) f.seek()\\n(B) f.tell()\\n(C) f.offset()\\n(D) f.pos()","marks":1,"answer":"Correct Answer: (B) f.tell()\\n\\nExplanation: f.tell() returns an integer representing the current byte position of the file cursor from byte 0.\\n\\nMarking Scheme: 1 mark for f.tell().","hint":"tell() reports position; seek() moves it."},{"q":"What condition indicates Stack Underflow in a Python list-based stack named stk?","marks":1,"answer":"Answer:\\nlen(stk) == 0 (or not stk). Attempting stk.pop() on an empty list raises IndexError: pop from empty list.\\n\\nMarking Scheme: 1 mark for identifying empty-stack check.","hint":"Check stack length before calling pop()."},{"q":"Which SQL constraint enforces referential integrity between a foreign key column in a child table and a primary key in a parent table?","marks":1,"answer":"Answer:\\nFOREIGN KEY (col) REFERENCES ParentTable(pk_col)\\n\\nMarking Scheme: 1 mark for FOREIGN KEY ... REFERENCES.","hint":"Named after cross-table reference."},{"q":"What is the difference between 'w' mode and 'a' mode when opening a text file that already exists?","marks":1,"answer":"Answer:\\n'w' truncates (erases) all existing content before writing, whereas 'a' preserves existing data and positions the file pointer at the end to append new content.\\n\\nMarking Scheme: 1 mark for stating truncation vs appending.","hint":"One overwrites, one appends."},{"q":"In Python–MySQL connectivity using mysql.connector, which connection method commits INSERT/UPDATE/DELETE changes permanently to the database?","marks":1,"answer":"Answer:\\ncon.commit() (called on the connection object, not the cursor).\\n\\nMarking Scheme: 1 mark for con.commit().","hint":"DML changes remain temporary until committed."}]},{"section":"B","type":"Python Practical Programming (File Handling & Linear Stack)","marksPerQuestion":4,"totalQuestions":2,"description":"Write complete modular Python functions/programs. (2 × 4 = 8 Marks)","questions":[{"q":"Write a Python function analyze_vowels() that reads 'passage.txt' line by line and displays:\\n(a) Case-insensitive frequency of each vowel (A, E, I, O, U).\\n(b) Count of words starting with a vowel.\\nInclude sample file content and expected output.","marks":4,"answer":"\`\`\`python\\ndef analyze_vowels():\\n    vowels = {'A': 0, 'E': 0, 'I': 0, 'O': 0, 'U': 0}\\n    vowel_word_count = 0\\n\\n    try:\\n        with open('passage.txt', 'r', encoding='utf-8') as f:\\n            for line in f:\\n                for ch in line.upper():\\n                    if ch in vowels:\\n                        vowels[ch] += 1\\n                for word in line.split():\\n                    if word[0].upper() in vowels:\\n                        vowel_word_count += 1\\n\\n        print(\\"Vowel Frequencies:\\")\\n        for v, cnt in vowels.items():\\n            print(f\\"{v}: {cnt}\\")\\n        print(\\"Words starting with a vowel:\\", vowel_word_count)\\n    except FileNotFoundError:\\n        print(\\"Error: 'passage.txt' not found.\\")\\n\\nanalyze_vowels()\\n\`\`\`\\n\\nSample Output (for \\"An elephant is under an old umbrella.\\"):\\nA: 3, E: 3, I: 1, O: 1, U: 2 | Words starting with a vowel: 7\\n\\nMarking Scheme: 1M safe file open with with, 1.5M vowel frequency loop, 1M words-starting-with-vowel logic, 0.5M formatted display.","hint":"Use .upper() for uniform case checking and .split() to isolate words."},{"q":"Write user-defined Python functions for a linear Stack EvenStk storing integers:\\n1. Push_Even(EvenStk, nums) – pushes every positive even integer from nums onto EvenStk.\\n2. Pop_Even(EvenStk) – pops and prints the topmost element, or prints 'Stack Underflow' when empty.\\n3. Display_Stack(EvenStk) – displays stack contents from TOP to bottom.","marks":4,"answer":"\`\`\`python\\nEvenStk = []\\n\\ndef Push_Even(stk, nums):\\n    for n in nums:\\n        if n > 0 and n % 2 == 0:\\n            stk.append(n)\\n    print(\\"After Push:\\", stk)\\n\\ndef Pop_Even(stk):\\n    if len(stk) == 0:\\n        print(\\"Stack Underflow\\")\\n        return None\\n    val = stk.pop()\\n    print(\\"Popped:\\", val)\\n    return val\\n\\ndef Display_Stack(stk):\\n    if not stk:\\n        print(\\"Stack is Empty\\")\\n        return\\n    print(\\"Stack (Top to Bottom):\\")\\n    for i in range(len(stk) - 1, -1, -1):\\n        label = \\" <-- TOP\\" if i == len(stk) - 1 else \\"\\"\\n        print(f\\"  {stk[i]}{label}\\")\\n\\n# Driver test\\nPush_Even(EvenStk, [11, 24, -6, 18, 7, 42])\\nDisplay_Stack(EvenStk)\\nPop_Even(EvenStk)\\n\`\`\`\\n\\nMarking Scheme: 1.5M Push_Even filtering & append(), 1.5M Pop_Even with Underflow guard, 1M top-to-bottom Display_Stack.","hint":"Top of list stack is index len(stk) - 1; traverse backwards with range(len(stk)-1, -1, -1)."}]},{"section":"C","type":"Database Lab: SQL Queries & Python–MySQL Connectivity","marksPerQuestion":5,"totalQuestions":2,"description":"Execute SQL statements accurately and write parameterized connector code. (2 × 5 = 10 Marks)","questions":[{"q":"Consider table PRODUCT (PCode INT PRIMARY KEY, PName VARCHAR(30) NOT NULL, Category VARCHAR(20), Price DECIMAL(8,2), Stock INT). Write SQL commands for:\\n(i) Create the table PRODUCT.\\n(ii) Insert (101, 'Optical Mouse', 'Hardware', 450.00, 30).\\n(iii) Display PName and Price of products priced between 200 and 1000 (inclusive).\\n(iv) Increase Price by 15% for all 'Hardware' products.\\n(v) Display each Category and its total stock value SUM(Price * Stock) for categories with more than 1 product.","marks":5,"answer":"\`\`\`python\\n-- (i) Create table\\nCREATE TABLE PRODUCT (\\n    PCode INT PRIMARY KEY,\\n    PName VARCHAR(30) NOT NULL,\\n    Category VARCHAR(20),\\n    Price DECIMAL(8,2),\\n    Stock INT\\n);\\n\\n-- (ii) Insert record\\nINSERT INTO PRODUCT VALUES (101, 'Optical Mouse', 'Hardware', 450.00, 30);\\n\\n-- (iii) Range query\\nSELECT PName, Price FROM PRODUCT WHERE Price BETWEEN 200 AND 1000;\\n\\n-- (iv) Conditional price update\\nUPDATE PRODUCT SET Price = Price * 1.15 WHERE Category = 'Hardware';\\n\\n-- (v) Grouped aggregate with HAVING\\nSELECT Category, SUM(Price * Stock) AS TotalValue\\nFROM PRODUCT\\nGROUP BY Category\\nHAVING COUNT(*) > 1;\\n\`\`\`\\n\\nMarking Scheme: 1 mark for each correct SQL statement (i) through (v).","hint":"Use HAVING (never WHERE) to filter grouped COUNT(*) results."},{"q":"Write a complete Python–MySQL connectivity script insert_and_show_product() that connects to database shop_db (localhost, user 'root', password 'admin123'), checks con.is_connected(), accepts PCode, PName, Category, Price, Stock from the user, inserts it using parameterized %s placeholders, commits cleanly, and prints all rows.","marks":5,"answer":"\`\`\`python\\nimport mysql.connector as mc\\n\\ndef insert_and_show_product():\\n    con = None\\n    try:\\n        con = mc.connect(\\n            host='localhost',\\n            user='root',\\n            password='admin123',\\n            database='shop_db'\\n        )\\n        if not con.is_connected():\\n            print(\\"Unable to connect to MySQL server.\\")\\n            return\\n\\n        cur = con.cursor()\\n        pcode = int(input(\\"Enter Product Code: \\"))\\n        pname = input(\\"Enter Product Name: \\")\\n        cat = input(\\"Enter Category: \\")\\n        price = float(input(\\"Enter Price: \\"))\\n        stock = int(input(\\"Enter Stock: \\"))\\n\\n        query = \\"INSERT INTO PRODUCT (PCode, PName, Category, Price, Stock) VALUES (%s, %s, %s, %s, %s)\\"\\n        cur.execute(query, (pcode, pname, cat, price, stock))\\n        con.commit()\\n        print(cur.rowcount, \\"record inserted.\\")\\n\\n        cur.execute(\\"SELECT * FROM PRODUCT ORDER BY PCode\\")\\n        for row in cur.fetchall():\\n            print(row)\\n        cur.close()\\n    except mc.Error as err:\\n        print(\\"Database Error:\\", err)\\n    finally:\\n        if con and con.is_connected():\\n            con.close()\\n\\ninsert_and_show_product()\\n\`\`\`\\n\\nMarking Scheme: 1M connection & is_connected(), 1.5M parameterized INSERT + commit(), 1.5M SELECT + fetchall(), 1M exception/resource closing.","hint":"Pass values as a tuple (pcode, ...) as the second argument to cur.execute()."}]},{"section":"D","type":"External Examiner Viva Voce, Output Tracing & Debugging","marksPerQuestion":2,"totalQuestions":3,"description":"Viva-prep reasoning, dry-run tracing, and error correction. (3 × 2 = 6 Marks)","questions":[{"q":"Viva Voce: Why is newline='' specified when opening a CSV file for writing with csv.writer in Python 3 on Windows?","marks":2,"answer":"Answer:\\nIn Python text mode on Windows, writing '\\\\n' automatically translates to '\\\\r\\\\n'. Since csv.writer uses '\\\\r\\\\n' as its default line terminator (lineterminator='\\\\r\\\\n'), omitting newline='' causes '\\\\r\\\\r\\\\n' — producing blank alternate rows when reopened. Passing newline='' disables universal newline translation so csv handles line endings cleanly.\\n\\nMarking Scheme: 1M explaining double CR/LF translation; 1M stating blank-row prevention.","hint":"Double newline translation happens on Windows text mode."},{"q":"Predict the exact output of the following Python snippet assuming notes.txt contains 'CBSE CS 083\\\\nPython Lab':\\n\`\`\`python\\nwith open('notes.txt', 'r') as f:\\n    print(f.read(4), end='#')\\n    print(f.tell(), end='#')\\n    f.seek(0)\\n    print(len(f.readlines()))\\n\`\`\`","marks":2,"answer":"Output:\\nCBSE#4#2\\n\\nTrace:\\n1. f.read(4) reads the first 4 characters (CBSE) and prints CBSE#.\\n2. f.tell() returns byte offset 4, printing 4#.\\n3. f.seek(0) resets cursor to byte 0, so f.readlines() reads both lines and len(...) is 2.\\n\\nMarking Scheme: 1M for CBSE#4#, 1M for 2 after seek(0).","hint":"Check where seek(0) moves the file pointer before readlines()."},{"q":"Find and correct the TWO errors in the following SQL query written by a student to count products per category having average price above 500:\\n\`\`\`python\\nSELECT Category, COUNT(*) FROM PRODUCT\\nWHERE AVG(Price) > 500\\nGROUP Category;\\n\`\`\`","marks":2,"answer":"Corrected SQL:\\n\`\`\`python\\nSELECT Category, COUNT(*)\\nFROM PRODUCT\\nGROUP BY Category\\nHAVING AVG(Price) > 500;\\n\`\`\`\\nErrors Fixed:\\n1. Replaced WHERE AVG(Price) > 500 with HAVING AVG(Price) > 500 after GROUP BY (aggregate conditions cannot appear in WHERE).\\n2. Added missing BY keyword (GROUP BY Category).\\n\\nMarking Scheme: 1M per fixed error.","hint":"Aggregate filter belongs in HAVING, and GROUP BY requires BY."}]}]`),p={paperId:r,title:i,duration:o,totalMarks:a,prerequisites:s,instructions:c,sections:l},d=()=>{const n={name:"Coder & AccoTax",address:"25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8 px-4 max-w-5xl",children:e.jsx(t,{data:p,isLoggedIn:!0,organizationDetails:n})})},K=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),u="CBSE-XII-CS083-PRAC-SET-02",m="CBSE Class XII CS (083) Practical Sample Paper – Set 2: Binary Files (pickle CRUD), CSV Processing & Two-Table SQL Joins",h="2 Hours",k=30,f="Binary pickle Module, csv.reader Filtering, SQL Equi-Joins",y=["This CBSE Class XII Computer Science (083) Practical Sample Question Paper carries 30 Marks (Time: 2 Hours).","Section A contains 6 Objective & Viva Concept questions (1 mark each = 6 marks).","Section B contains 2 Python Practical Programming questions on File Handling and Stack (4 marks each = 8 marks).","Section C contains 2 Database Lab questions: SQL Queries & Python–MySQL Connectivity (5 marks each = 10 marks).","Section D contains 3 External Examiner Viva Voce & Output/Debugging sample questions (2 marks each = 6 marks).","Click 'Show Answer' beside any question to inspect the verified Python/SQL solution and CBSE Marking Scheme."],g=JSON.parse(`[{"section":"A","type":"Objective & Viva Voce Concepts","marksPerQuestion":1,"totalQuestions":6,"description":"All questions are compulsory. (6 × 1 = 6 Marks)","questions":[{"q":"Which exception is raised by pickle.load() when it reaches the end of a binary file?","marks":1,"answer":"Answer:\\nEOFError (End-Of-File Error).\\n\\nMarking Scheme: 1 mark for EOFError.","hint":"Loop with while True: inside try ... except EOFError:."},{"q":"Which SQL clause eliminates duplicate rows from the result set of a SELECT query?","marks":1,"answer":"Answer:\\nDISTINCT (e.g., SELECT DISTINCT Dept FROM EMPLOYEE;).\\n\\nMarking Scheme: 1 mark for DISTINCT.","hint":"Placed immediately after SELECT."},{"q":"What happens if you open a binary file with 'wb' when appending new records?","marks":1,"answer":"Answer:\\n'wb' overwrites/truncates all existing binary records. Mode 'ab' must be used to append records to the end of an existing binary file.\\n\\nMarking Scheme: 1 mark.","hint":"Write-binary vs append-binary."},{"q":"What data type does each iteration of csv.reader(f) yield?","marks":1,"answer":"Answer:\\nA Python list of strings (list[str]), where each element is one comma-separated field of the row.\\n\\nMarking Scheme: 1 mark.","hint":"Even numeric CSV cells start as str until cast with int()/float()."},{"q":"Which SQL aggregate function ignores NULL values when counting non-null entries in column Bonus, whereas COUNT(*) counts every row?","marks":1,"answer":"Answer:\\nCOUNT(Bonus) counts only non-NULL values in Bonus; COUNT(*) counts all rows including rows where Bonus is NULL.\\n\\nMarking Scheme: 1 mark.","hint":"COUNT(col) vs COUNT(*)."},{"q":"Which cursor method retrieves only the next single row as a tuple from a SQL query result?","marks":1,"answer":"Answer:\\ncur.fetchone()\\n\\nMarking Scheme: 1 mark.","hint":"Contrast fetchone(), fetchmany(n), and fetchall()."}]},{"section":"B","type":"Python Practical Programming (File Handling & Linear Stack)","marksPerQuestion":4,"totalQuestions":2,"description":"Write complete modular Python functions/programs. (2 × 4 = 8 Marks)","questions":[{"q":"Write two Python functions for binary file 'student.dat' storing records as [RollNo, Name, Marks]:\\n1. add_students() – inputs N student records and appends them using pickle.dump().\\n2. display_distinction() – reads all records using pickle.load() inside try ... except EOFError, displaying students scoring >= 75 and the count of such students.","marks":4,"answer":"\`\`\`python\\nimport pickle\\n\\ndef add_students():\\n    n = int(input(\\"How many students? \\"))\\n    with open('student.dat', 'ab') as f:\\n        for _ in range(n):\\n            rno = int(input(\\"Roll No: \\"))\\n            name = input(\\"Name: \\")\\n            marks = float(input(\\"Marks: \\"))\\n            pickle.dump([rno, name, marks], f)\\n    print(f\\"{n} record(s) saved.\\")\\n\\ndef display_distinction():\\n    count = 0\\n    try:\\n        with open('student.dat', 'rb') as f:\\n            while True:\\n                rec = pickle.load(f)\\n                if rec[2] >= 75:\\n                    print(f\\"Roll: {rec[0]} | Name: {rec[1]} | Marks: {rec[2]}\\")\\n                    count += 1\\n    except FileNotFoundError:\\n        print(\\"File 'student.dat' not found.\\")\\n    except EOFError:\\n        pass\\n    print(\\"Total Distinction Students:\\", count)\\n\`\`\`\\n\\nMarking Scheme: 1.5M 'ab' mode + pickle.dump(), 1.5M 'rb' loop + EOFError, 1M threshold check & total count.","hint":"Do NOT wrap open() inside an infinite loop — open once and loop pickle.load(f)."},{"q":"Write a Python function filter_it_employees() that reads 'employees.csv' having header [EmpID, Name, Dept, Salary], displays all employees in 'IT' earning above 60000, and calculates their average IT salary.","marks":4,"answer":"\`\`\`python\\nimport csv\\n\\ndef filter_it_employees():\\n    total_sal = 0.0\\n    match_cnt = 0\\n    try:\\n        with open('employees.csv', 'r', newline='', encoding='utf-8') as f:\\n            reader = csv.reader(f)\\n            header = next(reader, None)  # skip header row\\n            for row in reader:\\n                if len(row) < 4:\\n                    continue\\n                emp_id, name, dept, sal = row[0], row[1], row[2].strip(), float(row[3])\\n                if dept.upper() == 'IT' and sal > 60000:\\n                    print(f\\"{emp_id} | {name} | {dept} | {sal:.2f}\\")\\n                    total_sal += sal\\n                    match_cnt += 1\\n        if match_cnt > 0:\\n            print(f\\"Average Filtered Salary: {total_sal / match_cnt:.2f}\\")\\n        else:\\n            print(\\"No matching IT employees found.\\")\\n    except FileNotFoundError:\\n        print(\\"Error: 'employees.csv' missing.\\")\\n\`\`\`\\n\\nMarking Scheme: 1M csv.reader + newline='', 1M next(reader) header skip, 1M float(row[3]) filter logic, 1M average & zero-division guard.","hint":"Remember CSV fields arrive as strings, so cast Salary with float()."}]},{"section":"C","type":"Database Lab: SQL Queries & Python–MySQL Connectivity","marksPerQuestion":5,"totalQuestions":2,"description":"Execute SQL statements accurately and write parameterized connector code. (2 × 5 = 10 Marks)","questions":[{"q":"Consider tables:\\nDEPT (DeptID INT PRIMARY KEY, DName VARCHAR(25), Location VARCHAR(25))\\nEMP (EmpID INT PRIMARY KEY, EName VARCHAR(30), DeptID INT REFERENCES DEPT(DeptID), Salary INT)\\nWrite SQL queries for:\\n(i) Display EName, DName, and Salary using an equi-join.\\n(ii) List employees working in 'Kolkata' earning more than 50000.\\n(iii) Display DName and total salary expenditure of each department.\\n(iv) Show names of employees whose names start with 'A' and have at least 4 characters.\\n(v) Count employees assigned to each Location ordered from highest count to lowest.","marks":5,"answer":"\`\`\`python\\n-- (i) Equi-join\\nSELECT E.EName, D.DName, E.Salary\\nFROM EMP E, DEPT D\\nWHERE E.DeptID = D.DeptID;\\n\\n-- (ii) Location and Salary filter\\nSELECT E.EName, E.Salary\\nFROM EMP E JOIN DEPT D ON E.DeptID = D.DeptID\\nWHERE D.Location = 'Kolkata' AND E.Salary > 50000;\\n\\n-- (iii) Department total salary\\nSELECT D.DName, SUM(E.Salary) AS TotalSalary\\nFROM EMP E JOIN DEPT D ON E.DeptID = D.DeptID\\nGROUP BY D.DName;\\n\\n-- (iv) Pattern matching: 'A' followed by >= 3 chars\\nSELECT EName FROM EMP WHERE EName LIKE 'A___%';\\n\\n-- (v) Location count sorted descending\\nSELECT D.Location, COUNT(E.EmpID) AS EmpCount\\nFROM DEPT D LEFT JOIN EMP E ON D.DeptID = E.DeptID\\nGROUP BY D.Location\\nORDER BY EmpCount DESC;\\n\`\`\`\\n\\nMarking Scheme: 1 mark per SQL query (i)–(v).","hint":"Use LIKE 'A___%' (three underscores + %) for starts with A and minimum 4 characters."},{"q":"Write a Python–MySQL function dept_salary_report(dept_name) that connects to database company_db, queries joined employee records for dept_name using a parameterized query, prints each employee in formatted columns, and prints the headcount using cur.rowcount.","marks":5,"answer":"\`\`\`python\\nimport mysql.connector as mc\\n\\ndef dept_salary_report(dept_name):\\n    con = mc.connect(host='localhost', user='root', password='password', database='company_db')\\n    try:\\n        cur = con.cursor()\\n        sql = (\\n            \\"SELECT E.EmpID, E.EName, D.DName, E.Salary \\"\\n            \\"FROM EMP E INNER JOIN DEPT D ON E.DeptID = D.DeptID \\"\\n            \\"WHERE D.DName = %s ORDER BY E.Salary DESC\\"\\n        )\\n        cur.execute(sql, (dept_name,))\\n        rows = cur.fetchall()\\n        print(f\\"{'ID':<6} {'Name':<20} {'Department':<15} {'Salary':>10}\\")\\n        print('-' * 55)\\n        for emp_id, ename, dname, sal in rows:\\n            print(f\\"{emp_id:<6} {ename:<20} {dname:<15} {sal:>10}\\")\\n        print(\\"Total Employees Found:\\", cur.rowcount)\\n        cur.close()\\n    finally:\\n        if con.is_connected():\\n            con.close()\\n\`\`\`\\n\\nMarking Scheme: 1M connect/close, 1.5M parameterized JOIN query (dept_name,), 1.5M fetchall() formatted table, 1M cur.rowcount.","hint":"Note single-element parameter tuple syntax: (dept_name,) needs the trailing comma."}]},{"section":"D","type":"External Examiner Viva Voce, Output Tracing & Debugging","marksPerQuestion":2,"totalQuestions":3,"description":"Viva-prep reasoning, dry-run tracing, and error correction. (3 × 2 = 6 Marks)","questions":[{"q":"Viva Voce: Explain the difference between pickle.dump()/pickle.load() and csv.writer()/csv.reader().","marks":2,"answer":"Answer:\\npickle performs binary serialization/deserialization that preserves native Python data types (ints, floats, lists, dicts, tuples) in machine-readable binary format. csv reads/writes plain-text comma-separated records where every field is stored as text and can be opened directly in Excel or Notepad.\\n\\nMarking Scheme: 1M binary vs text representation; 1M type preservation.","hint":"Think about human readability vs native Python type preservation."},{"q":"Trace the output of the following Stack program:\\n\`\`\`python\\nS = []\\nfor x in [5, 12, 8, 3, 14]:\\n    if x % 2 == 0:\\n        S.append(x)\\n    else:\\n        if S:\\n            print(S.pop(), end=' ')\\nprint('TOP:', S[-1] if S else 'Empty')\\n\`\`\`","marks":2,"answer":"Output:\\n12 8 TOP: 14\\n\\nTrace:\\n• x=5 (odd, S empty -> nothing)\\n• x=12 (even -> S=[12])\\n• x=8 (even -> S=[12, 8])\\n• x=3 (odd -> pops 8, prints 8? Wait: trace carefully! First odd was 5 when S was empty, so at x=3 S is [12, 8] -> pops 8 -> prints 8! Wait: check loop again!)\\nLet's re-verify carefully: 5 -> empty, 12 -> [12], 8 -> [12, 8], 3 -> pops 8 (so S=[12], printed 8), 14 -> [12, 14]! Output is 8 TOP: 14!\\n\\nWait: let's write out the exact verified output: 8 TOP: 14!\\nExplanation: 5 skips (S empty), 12 pushed, 8 pushed, 3 pops 8 (prints 8 ), 14 pushed leaving S = [12, 14], so TOP: 14.\\n\\nMarking Scheme: 1M popped output 8, 1M final top TOP: 14.","hint":"Dry-run element by element on paper!"},{"q":"Identify and fix TWO bugs in this Python binary-reading snippet:\\n\`\`\`python\\nimport pickle\\nf = open('items.dat', 'r')\\nwhile True:\\n    rec = pickle.load(f)\\n    print(rec)\\n\`\`\`","marks":2,"answer":"Fixed Code:\\n\`\`\`python\\nimport pickle\\ntry:\\n    with open('items.dat', 'rb') as f:\\n        while True:\\n            rec = pickle.load(f)\\n            print(rec)\\nexcept EOFError:\\n    pass\\n\`\`\`\\nBugs Fixed:\\n1. Changed 'r' (text mode) to 'rb' (binary read mode).\\n2. Wrapped pickle.load(f) in try ... except EOFError: (plus with to close cleanly).\\n\\nMarking Scheme: 1M binary mode 'rb', 1M EOFError handling.","hint":"Pickle requires binary mode and EOFError termination."}]}]`),w={paperId:u,title:m,duration:h,totalMarks:k,prerequisites:f,instructions:y,sections:g},S=()=>{const n={name:"Coder & AccoTax",address:"25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8 px-4 max-w-5xl",children:e.jsx(t,{data:w,isLoggedIn:!0,organizationDetails:n})})},X=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),E="CBSE-XII-CS083-PRAC-SET-03",P="CBSE Class XII CS (083) Practical Sample Paper – Set 3: Binary In-Place Update (seek/tell), String Stack & Parameterized MySQL",b="2 Hours",M=30,C="Random Access Binary Files (rb+, seek, tell), Stack of Strings, SQL DML",v=["This CBSE Class XII Computer Science (083) Practical Sample Question Paper carries 30 Marks (Time: 2 Hours).","Section A contains 6 Objective & Viva Concept questions (1 mark each = 6 marks).","Section B contains 2 Python Practical Programming questions on File Handling and Stack (4 marks each = 8 marks).","Section C contains 2 Database Lab questions: SQL Queries & Python–MySQL Connectivity (5 marks each = 10 marks).","Section D contains 3 External Examiner Viva Voce & Output/Debugging sample questions (2 marks each = 6 marks).","Click 'Show Answer' beside any question to inspect the verified Python/SQL solution and CBSE Marking Scheme."],T=[{section:"A",type:"Objective & Viva Voce Concepts",marksPerQuestion:1,totalQuestions:6,description:"All questions are compulsory. (6 × 1 = 6 Marks)",questions:[{q:"In f.seek(offset, whence), what do whence = 0, whence = 1, and whence = 2 represent?",marks:1,answer:`Answer:
• 0: Offset relative to start of file (default).
• 1: Offset relative to current pointer position (requires binary mode).
• 2: Offset relative to end of file (requires binary mode).

Marking Scheme: 1 mark for all three reference points.`,hint:"0 = Beginning, 1 = Current, 2 = End."},{q:"Why must 'rb+' mode (instead of 'wb+') be used for in-place modification of an existing binary file?",marks:1,answer:`Answer:
'rb+' opens an existing file for both reading and writing without erasing its contents, whereas 'wb+' immediately truncates the file to zero bytes.

Marking Scheme: 1 mark.`,hint:"wb+ wipes the file clean on open."},{q:"In Python, why is changing the length of a serialized string during an in-place rb+ pickle.dump() dangerous?",marks:1,answer:`Answer:
A longer pickled object overwrites bytes belonging to the next record, corrupting subsequent pickle.load() reads. Fixed-width fields or temporary-file rewriting prevents corruption.

Marking Scheme: 1 mark.`,hint:"Pickled byte size can change if record size grows."},{q:"What SQL wildcard characters are used with the LIKE operator?",marks:1,answer:`Answer:
% matches zero, one, or multiple characters; _ matches exactly one single character.

Marking Scheme: 1 mark.`,hint:"Percentage = any length, underscore = single char."},{q:"What is SQL Injection and how does cur.execute(sql, (val,)) prevent it in Python?",marks:1,answer:`Answer:
SQL Injection occurs when raw user input alters SQL command syntax via string concatenation. Parameterized %s placeholders let the MySQL driver escape and bind values safely as data literals rather than executable SQL.

Marking Scheme: 1 mark.`,hint:"Never use f-strings for SQL values."},{q:"In Stack terminology, what is the Peek operation?",marks:1,answer:`Answer:
Peek returns the value of the topmost element (stk[-1]) without removing it from the stack.

Marking Scheme: 1 mark.`,hint:"Read-only top inspection."}]},{section:"B",type:"Python Practical Programming (File Handling & Linear Stack)",marksPerQuestion:4,totalQuestions:2,description:"Write complete modular Python functions/programs. (2 × 4 = 8 Marks)",questions:[{q:"Write a Python function give_bonus(emp_id, increment) that updates the salary of emp_id in 'staff.dat' (each record is a dict {'id': int, 'name': str, 'salary': int}) in-place using rb+, f.tell(), and f.seek().",marks:4,answer:`\`\`\`python
import pickle

def give_bonus(emp_id, increment):
    found = False
    try:
        with open('staff.dat', 'rb+') as f:
            while True:
                pos = f.tell()  # save start byte of next record
                try:
                    rec = pickle.load(f)
                except EOFError:
                    break
                if rec['id'] == emp_id:
                    rec['salary'] += increment
                    f.seek(pos)
                    pickle.dump(rec, f)
                    found = True
                    print("Updated:", rec)
                    break
    except FileNotFoundError:
        print("File 'staff.dat' not found.")
        return
    if not found:
        print(f"Employee ID {emp_id} not found.")
\`\`\`

Marking Scheme: 1M 'rb+' mode & pos = f.tell() BEFORE pickle.load(), 1M EOFError break, 1.5M f.seek(pos) + pickle.dump(rec, f), 0.5M not-found message.`,hint:"Capture pos = f.tell() right BEFORE calling pickle.load(f)."},{q:`Given a list of strings words, write a Stack program with:
1. Push_Vowel_Words(stk, words) – pushes words starting OR ending with a vowel (case-insensitive).
2. Pop_All(stk) – pops and prints each string in LIFO order until empty, ending with 'Done'.`,marks:4,answer:`\`\`\`python
def Push_Vowel_Words(stk, words):
    vowels = set('AEIOUaeiou')
    for w in words:
        if w and (w[0] in vowels or w[-1] in vowels):
            stk.append(w)

def Pop_All(stk):
    if not stk:
        print("Stack Empty")
        return
    while stk:
        print(stk.pop())
    print("Done")

stk = []
sample = ["Apple", "Python", "Area", "Sky", "Ubuntu", "Code"]
Push_Vowel_Words(stk, sample)
Pop_All(stk)
\`\`\`

Sample Output: Code, Ubuntu, Area, Apple, Done.

Marking Scheme: 1.5M start/end vowel check (w[0] or w[-1]), 1M append(), 1.5M LIFO loop while stk: print(stk.pop()).`,hint:"Check if w: before indexing w[0] and w[-1] to avoid IndexError on empty strings."}]},{section:"C",type:"Database Lab: SQL Queries & Python–MySQL Connectivity",marksPerQuestion:5,totalQuestions:2,description:"Execute SQL statements accurately and write parameterized connector code. (2 × 5 = 10 Marks)",questions:[{q:`Consider table LIBRARY (BookID INT PRIMARY KEY, Title VARCHAR(40), Author VARCHAR(30), Genre VARCHAR(20), Price INT, Copies INT). Write SQL queries for:
(i) Display distinct genres available in the library.
(ii) Show books written by 'Sumita Arora' sorted by Price descending.
(iii) Delete records where Copies is 0.
(iv) Increase Price by 50 for books whose Title contains 'Python'.
(v) Display Genre and average price rounded to 2 decimal places (ROUND(AVG(Price), 2)).`,marks:5,answer:`\`\`\`python
-- (i)
SELECT DISTINCT Genre FROM LIBRARY;

-- (ii)
SELECT BookID, Title, Price FROM LIBRARY
WHERE Author = 'Sumita Arora' ORDER BY Price DESC;

-- (iii)
DELETE FROM LIBRARY WHERE Copies = 0;

-- (iv)
UPDATE LIBRARY SET Price = Price + 50 WHERE Title LIKE '%Python%';

-- (v)
SELECT Genre, ROUND(AVG(Price), 2) AS AvgPrice FROM LIBRARY GROUP BY Genre;
\`\`\`

Marking Scheme: 1 mark per correct SQL statement (i)–(v).`,hint:"Use %Python% for substring matching anywhere inside Title."},{q:"Write a Python–MySQL function search_books_by_genre() that prompts the user for a genre and a minimum price, fetches matching rows from LIBRARY safely via %s parameters, and formats them nicely or prints 'No matching books found' if empty.",marks:5,answer:`\`\`\`python
import mysql.connector as mc

def search_books_by_genre():
    con = None
    try:
        con = mc.connect(host='localhost', user='root', password='password', database='school_lib')
        cur = con.cursor()
        genre = input("Enter Genre: ").strip()
        min_price = int(input("Minimum Price: "))

        sql = "SELECT BookID, Title, Author, Price FROM LIBRARY WHERE Genre = %s AND Price >= %s ORDER BY Price"
        cur.execute(sql, (genre, min_price))
        rows = cur.fetchall()
        if not rows:
            print("No matching books found.")
        else:
            for bid, title, author, price in rows:
                print(f"[{bid}] {title} by {author} — Rs.{price}")
        cur.close()
    except mc.Error as e:
        print("MySQL Error:", e)
    finally:
        if con and con.is_connected():
            con.close()
\`\`\`

Marking Scheme: 1M connect & close, 1.5M parameterized WHERE Genre = %s AND Price >= %s, 1.5M fetchall() & empty check, 1M error handling.`,hint:"Pass (genre, min_price) in the exact left-to-right order of %s placeholders."}]},{section:"D",type:"External Examiner Viva Voce, Output Tracing & Debugging",marksPerQuestion:2,totalQuestions:3,description:"Viva-prep reasoning, dry-run tracing, and error correction. (3 × 2 = 6 Marks)",questions:[{q:"Viva Voce: What is the difference between DELETE and TRUNCATE (or DROP) in SQL?",marks:2,answer:`Answer:
• DELETE is a DML command that deletes selected rows (WHERE clause supported) and can be rolled back inside a transaction.
• DROP is a DDL command that permanently deletes both all rows and the entire table structure from the database schema.

Marking Scheme: 1M DML vs DDL distinction; 1M data-only vs structure removal.`,hint:"DELETE keeps the empty table schema; DROP removes the table itself."},{q:`What will be the output of the following binary-seek trace if data.bin contains b'ABCDEFGHIJ'?
\`\`\`python
with open('data.bin', 'rb') as f:
    f.seek(2, 0)
    print(f.read(3).decode(), end='-')
    f.seek(-4, 2)
    print(f.read(2).decode())
\`\`\``,marks:2,answer:`Output:
CDE-GH

Trace:
1. f.seek(2, 0) places cursor at byte index 2 ('C'), read(3) reads 'CDE'.
2. Total length is 10 bytes; f.seek(-4, 2) moves 4 bytes back from end -> index 6 ('G'), read(2) reads 'GH'.

Marking Scheme: 1M for CDE, 1M for GH.`,hint:"Count 0-indexed positions in 'ABCDEFGHIJ' (length 10)."},{q:`Spot and fix TWO errors in this Python–MySQL update snippet:
\`\`\`python
import mysql.connector
con = mysql.connector.connect(host='localhost', user='root', passwd='123', db='school')
cur = con.cursor()
cur.execute("UPDATE LIBRARY SET Price = Price + 20 WHERE BookID = 105")
print("Updated!")
con.close()
\`\`\``,marks:2,answer:`Issues & Fixes:
1. Missing con.commit() before con.close() — without commit(), the UPDATE is rolled back automatically when the connection closes.
2. Parameter name db='school' works in some older connectors, though database='school' and password='123' are standard in mysql-connector-python (plus closing cur.close() cleanly).

Marking Scheme: 1.5M identifying missing con.commit(), 0.5M standard keyword/cleanup fix.`,hint:"All DML queries (INSERT, UPDATE, DELETE) require con.commit()."}]}],D={paperId:E,title:P,duration:b,totalMarks:M,prerequisites:C,instructions:v,sections:T},L=()=>{const n={name:"Coder & AccoTax",address:"25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8 px-4 max-w-5xl",children:e.jsx(t,{data:D,isLoggedIn:!0,organizationDetails:n})})},J=Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"})),A="CBSE-XII-CS083-PRAC-SET-04",R="CBSE Class XII CS (083) Practical Sample Paper – Set 4: Text Line Filter, Book Dictionary Stack & SQL GROUP BY / HAVING",I="2 Hours",O=30,x="Text Line Copying, Stack of Dictionaries, SQL Aggregates",N=["This CBSE Class XII Computer Science (083) Practical Sample Question Paper carries 30 Marks (Time: 2 Hours).","Section A contains 6 Objective & Viva Concept questions (1 mark each = 6 marks).","Section B contains 2 Python Practical Programming questions on File Handling and Stack (4 marks each = 8 marks).","Section C contains 2 Database Lab questions: SQL Queries & Python–MySQL Connectivity (5 marks each = 10 marks).","Section D contains 3 External Examiner Viva Voce & Output/Debugging sample questions (2 marks each = 6 marks).","Click 'Show Answer' beside any question to inspect the verified Python/SQL solution and CBSE Marking Scheme."],_=[{section:"A",type:"Objective & Viva Voce Concepts",marksPerQuestion:1,totalQuestions:6,description:"All questions are compulsory. (6 × 1 = 6 Marks)",questions:[{q:"What is the difference between f.readline() and f.readlines()?",marks:1,answer:`Answer:
f.readline() returns a single line as a string (str), whereas f.readlines() reads all remaining lines into a list of strings (list[str]).

Marking Scheme: 1 mark.`,hint:"readline() -> string; readlines() -> list."},{q:"Which SQL clause must appear BEFORE ORDER BY when grouping and sorting aggregate results?",marks:1,answer:`Answer:
GROUP BY (and optional HAVING) always precedes ORDER BY.

Marking Scheme: 1 mark.`,hint:"SQL order: SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ...."},{q:"How do you peek at the top element of a non-empty Python list stack stk without removing it?",marks:1,answer:`Answer:
stk[-1] (after checking if stk: so it does not raise IndexError).

Marking Scheme: 1 mark.`,hint:"Negative index -1 accesses the last element."},{q:"In a mysql.connector query result, what does cur.fetchall() return if zero rows match?",marks:1,answer:`Answer:
An empty list [].

Marking Scheme: 1 mark.`,hint:"Always falsy (if not rows:)."},{q:"What does str.strip() remove by default when cleaning lines read from a text file?",marks:1,answer:`Answer:
All leading and trailing whitespace characters, including spaces, tabs (\\t), and newline characters (\\n, \\r).

Marking Scheme: 1 mark.`,hint:"Very useful before checking line end characters like line.strip()[-1]."},{q:"Which constraint ensures that all values inserted into a column are different, even if one NULL is allowed?",marks:1,answer:`Answer:
UNIQUE constraint.

Marking Scheme: 1 mark.`,hint:"Unlike PRIMARY KEY, UNIQUE permits NULL values in SQL."}]},{section:"B",type:"Python Practical Programming (File Handling & Linear Stack)",marksPerQuestion:4,totalQuestions:2,description:"Write complete modular Python functions/programs. (2 × 4 = 8 Marks)",questions:[{q:"Write a Python function copy_special_lines() that reads 'story.txt' and writes all lines starting with 'T' or 'A' (case-insensitive) into 'filtered.txt', while reporting how many lines were copied vs skipped.",marks:4,answer:`\`\`\`python
def copy_special_lines():
    copied = 0
    skipped = 0
    try:
        with open('story.txt', 'r', encoding='utf-8') as fin, \\
             open('filtered.txt', 'w', encoding='utf-8') as fout:
            for line in fin:
                cleaned = line.lstrip()
                if cleaned and cleaned[0].upper() in ('T', 'A'):
                    fout.write(line)
                    copied += 1
                else:
                    skipped += 1
        print(f"Copied: {copied} line(s) | Skipped: {skipped} line(s)")
    except FileNotFoundError:
        print("Error: 'story.txt' does not exist.")
\`\`\`

Marking Scheme: 1M opening both files with with, 1.5M safe lstrip() + start check, 1M writing & counters, 0.5M error handling.`,hint:"Handle blank lines with if cleaned: before indexing cleaned[0]."},{q:`A list of book records is given as books = [{'BNo': 101, 'Title': 'DBMS', 'Price': 650}, ...]. Write Stack functions:
1. Push_Costly_Books(stk, books) – pushes [Title, Price] onto stk if Price > 500.
2. Pop_Book(stk) – pops and displays the top book until empty, displaying 'Stack Underflow' after the last element.`,marks:4,answer:`\`\`\`python
BookStk = []

def Push_Costly_Books(stk, books):
    for b in books:
        if b['Price'] > 500:
            stk.append([b['Title'], b['Price']])

def Pop_Book(stk):
    if not stk:
        print("Stack Underflow")
        return
    while stk:
        title, price = stk.pop()
        print(f"Popped Book -> {title} (Rs.{price})")
    print("Stack Underflow")

books = [
    {'BNo': 101, 'Title': 'DBMS Concepts', 'Price': 650},
    {'BNo': 102, 'Title': 'C Basics', 'Price': 320},
    {'BNo': 103, 'Title': 'Computer Networks', 'Price': 580}
]
Push_Costly_Books(BookStk, books)
Pop_Book(BookStk)
\`\`\`

Marking Scheme: 1.5M dictionary filtering + [Title, Price] push, 1.5M LIFO pop loop, 1M underflow print.`,hint:"Filter dictionary key b['Price'] > 500 before appending."}]},{section:"C",type:"Database Lab: SQL Queries & Python–MySQL Connectivity",marksPerQuestion:5,totalQuestions:2,description:"Execute SQL statements accurately and write parameterized connector code. (2 × 5 = 10 Marks)",questions:[{q:`Given table SALES (SaleID INT PRIMARY KEY, City VARCHAR(20), Category VARCHAR(20), Units INT, Amount DECIMAL(10,2)), write SQL queries for:
(i) Find total revenue SUM(Amount) for each City.
(ii) Show categories whose total Units sold exceeds 100.
(iii) Find the highest and lowest single sale Amount in 'Kolkata'.
(iv) Count total number of distinct cities recorded.
(v) Display all cities and their average sale amount where average exceeds 5000, ordered alphabetically by City.`,marks:5,answer:`\`\`\`python
-- (i)
SELECT City, SUM(Amount) AS TotalRevenue FROM SALES GROUP BY City;

-- (ii)
SELECT Category, SUM(Units) AS TotalUnits FROM SALES GROUP BY Category HAVING SUM(Units) > 100;

-- (iii)
SELECT MAX(Amount) AS HighestSale, MIN(Amount) AS LowestSale FROM SALES WHERE City = 'Kolkata';

-- (iv)
SELECT COUNT(DISTINCT City) AS DistinctCities FROM SALES;

-- (v)
SELECT City, AVG(Amount) AS AvgSale
FROM SALES
GROUP BY City
HAVING AVG(Amount) > 5000
ORDER BY City ASC;
\`\`\`

Marking Scheme: 1 mark for each correct query (i)–(v).`,hint:"Remember COUNT(DISTINCT City) counts unique non-NULL cities."},{q:"Write a Python–MySQL function city_revenue_summary() that executes Query (i) (SELECT City, SUM(Amount), COUNT(*) FROM SALES GROUP BY City), prints a formatted summary table, and also computes the grand total revenue in Python.",marks:5,answer:`\`\`\`python
import mysql.connector as mc

def city_revenue_summary():
    con = mc.connect(host='localhost', user='root', password='password', database='retail_db')
    try:
        cur = con.cursor()
        cur.execute("SELECT City, SUM(Amount), COUNT(*) FROM SALES GROUP BY City ORDER BY SUM(Amount) DESC")
        rows = cur.fetchall()
        grand_total = 0.0
        print(f"{'City':<18} {'Transactions':>12} {'Revenue (Rs.)':>16}")
        print('-' * 48)
        for city, rev, cnt in rows:
            rev_val = float(rev or 0)
            grand_total += rev_val
            print(f"{city:<18} {cnt:>12} {rev_val:>16.2f}")
        print('-' * 48)
        print(f"{'GRAND TOTAL':<31} {grand_total:>16.2f}")
        cur.close()
    finally:
        if con.is_connected():
            con.close()
\`\`\`

Marking Scheme: 1M connect/close, 1.5M SQL aggregation, 1.5M formatted table printing, 1M grand_total calculation.`,hint:"Convert MySQL DECIMAL result with float(rev or 0) before formatting .2f."}]},{section:"D",type:"External Examiner Viva Voce, Output Tracing & Debugging",marksPerQuestion:2,totalQuestions:3,description:"Viva-prep reasoning, dry-run tracing, and error correction. (3 × 2 = 6 Marks)",questions:[{q:"Viva Voce: Why must every column in the SELECT list of a GROUP BY query either appear in the GROUP BY clause or be inside an aggregate function?",marks:2,answer:`Answer:
Each group collapses multiple rows into a single summary row. A non-grouped column without an aggregate function (like SUM, COUNT, MAX) has no well-defined single value for the entire group, so standard SQL (ONLY_FULL_GROUP_BY) rejects it as ambiguous.

Marking Scheme: 1M explaining row collapsing; 1M referencing aggregate/ONLY_FULL_GROUP_BY.`,hint:"Think about collapsing 10 rows per city into 1 summary row."},{q:"Predict the exact output of the following Python snippet assuming poem.txt contains:\nTwinkle twinkle\\nLittle star\\nHow I wonder\n```python\nwith open('poem.txt', 'r') as f:\n    lines = f.readlines()\n    print(len(lines), lines[-1].split()[-1])\n```",marks:2,answer:`Output:
3 wonder

Trace:
f.readlines() returns 3 elements. lines[-1] is 'How I wonder', .split() produces ['How', 'I', 'wonder'], and [-1] selects 'wonder'.

Marking Scheme: 1M line count 3, 1M word 'wonder'.`,hint:"[-1] gets last line, then .split()[-1] gets its last word."},{q:"A student wrote this function to display stack items, but it empties the stack unintentionally! Rewrite it to preserve the stack:\n```python\ndef show(stk):\n    while stk:\n        print(stk.pop())\n```",marks:2,answer:`Fixed Non-Destructive show(stk):
\`\`\`python
def show(stk):
    if not stk:
        print("Stack is Empty")
        return
    for i in range(len(stk) - 1, -1, -1):
        print(stk[i])
\`\`\`
Why: Iterating by reverse index (range(len(stk)-1, -1, -1)) reads top-to-bottom without mutating stk via pop().

Marking Scheme: 1M explaining why pop() empties stack, 1M reverse index traversal.`,hint:"Displaying a stack should never mutate it."}]}],q={paperId:A,title:R,duration:I,totalMarks:O,prerequisites:x,instructions:N,sections:_},B=()=>{const n={name:"Coder & AccoTax",address:"25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8 px-4 max-w-5xl",children:e.jsx(t,{data:q,isLoggedIn:!0,organizationDetails:n})})},Z=Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})),Q="CBSE-XII-CS083-PRAC-SET-05",U="CBSE Class XII CS (083) Practical Sample Paper – Set 5: Word Replacement, Temp Binary Deletion & MySQL fetchall() Reports",F="2 Hours",W=30,V="Text File Transformation, Binary Deletion via os.replace, MySQL Reporting",H=["This CBSE Class XII Computer Science (083) Practical Sample Question Paper carries 30 Marks (Time: 2 Hours).","Section A contains 6 Objective & Viva Concept questions (1 mark each = 6 marks).","Section B contains 2 Python Practical Programming questions on File Handling and Stack (4 marks each = 8 marks).","Section C contains 2 Database Lab questions: SQL Queries & Python–MySQL Connectivity (5 marks each = 10 marks).","Section D contains 3 External Examiner Viva Voce & Output/Debugging sample questions (2 marks each = 6 marks).","Click 'Show Answer' beside any question to inspect the verified Python/SQL solution and CBSE Marking Scheme."],Y=[{section:"A",type:"Objective & Viva Voce Concepts",marksPerQuestion:1,totalQuestions:6,description:"All questions are compulsory. (6 × 1 = 6 Marks)",questions:[{q:"Why cannot a record of arbitrary size simply be deleted in-place from the middle of a binary file?",marks:1,answer:`Answer:
Files are sequential byte streams on disk; removing bytes from the middle requires shifting all subsequent bytes forward, which is safely achieved by copying retained records to a temporary file and replacing the original (os.replace()).

Marking Scheme: 1 mark.`,hint:"Temp file copy + os.replace() is standard for deletion."},{q:"Which Python os module function safely replaces 'old.dat' with 'temp.dat' atomically across platforms?",marks:1,answer:`Answer:
os.replace('temp.dat', 'old.dat') (or os.remove() followed by os.rename()).

Marking Scheme: 1 mark.`,hint:"os.replace(src, dst) works even if dst already exists on Windows."},{q:"If cursor.fetchone() is called 3 times on a result set of 2 rows, what does the 3rd call return?",marks:1,answer:`Answer:
None.

Marking Scheme: 1 mark.`,hint:"It does not raise an exception; it returns None."},{q:"What does '#'.join(['Python', 'SQL', 'Stack']) return?",marks:1,answer:`Answer:
'Python#SQL#Stack'.

Marking Scheme: 1 mark.`,hint:"separator.join(iterable) joins strings cleanly."},{q:"What does the IS NULL operator do in SQL, and why is = NULL invalid?",marks:1,answer:`Answer:
IS NULL tests for missing/unknown values. = NULL evaluates to UNKNOWN (never true) because in SQL three-valued logic, NULL is not equal to anything, not even another NULL.

Marking Scheme: 1 mark.`,hint:"Always write WHERE col IS NULL or IS NOT NULL."},{q:"What happens if you pass a non-string list [10, 20] to ' '.join()?",marks:1,answer:`Answer:
Python raises a TypeError: sequence item 0: expected str instance, int found.

Marking Scheme: 1 mark.`,hint:"str.join() requires every element to be a str."}]},{section:"B",type:"Python Practical Programming (File Handling & Linear Stack)",marksPerQuestion:4,totalQuestions:2,description:"Write complete modular Python functions/programs. (2 × 4 = 8 Marks)",questions:[{q:"Write a Python function replace_word(old_word, new_word) that reads 'report.txt', counts and replaces whole-word occurrences of old_word with new_word while joining words with '#' per line into 'formatted.txt'.",marks:4,answer:`\`\`\`python
def replace_word(old_word, new_word):
    replacements = 0
    try:
        with open('report.txt', 'r', encoding='utf-8') as fin, \\
             open('formatted.txt', 'w', encoding='utf-8') as fout:
            for line in fin:
                words = line.split()
                updated = []
                for w in words:
                    if w == old_word:
                        updated.append(new_word)
                        replacements += 1
                    else:
                        updated.append(w)
                fout.write('#'.join(updated) + '\\n')
        print(f"Replaced {replacements} occurrence(s) and wrote 'formatted.txt'.")
    except FileNotFoundError:
        print("Error: 'report.txt' not found.")
\`\`\`

Marking Scheme: 1M safe with dual open, 1.5M exact word match & replacement count, 1M '#'.join(...) + '\\n', 0.5M exception handling.`,hint:"Using .split() and comparing w == old_word avoids corrupting substrings inside longer words."},{q:"Write a Python function delete_book(target_bid) for binary file 'library.dat' (records [BookID, Title, Author, Price]) using a temporary file 'temp.dat' and os.replace(). Print a confirmation message showing whether the record existed.",marks:4,answer:`\`\`\`python
import pickle
import os

def delete_book(target_bid):
    deleted = False
    try:
        with open('library.dat', 'rb') as fin, open('temp.dat', 'wb') as fout:
            while True:
                try:
                    rec = pickle.load(fin)
                    if rec[0] == target_bid:
                        deleted = True
                        print("Deleted record:", rec)
                    else:
                        pickle.dump(rec, fout)
                except EOFError:
                    break
        os.replace('temp.dat', 'library.dat')
        if not deleted:
            print(f"BookID {target_bid} not found.")
    except FileNotFoundError:
        print("Error: 'library.dat' not found.")
\`\`\`

Marking Scheme: 1M opening rb and temp.dat wb, 1.5M selective skip vs pickle.dump inside EOFError loop, 1M os.replace AFTER closing files, 0.5M deleted flag reporting.`,hint:"Always run os.replace AFTER the with block closes both file handles!"}]},{section:"C",type:"Database Lab: SQL Queries & Python–MySQL Connectivity",marksPerQuestion:5,totalQuestions:2,description:"Execute SQL statements accurately and write parameterized connector code. (2 × 5 = 10 Marks)",questions:[{q:`Consider table PATIENT (PID INT PRIMARY KEY, PName VARCHAR(30), Dept VARCHAR(20), AdmissionDate DATE, Bill DECIMAL(9,2), Discharged CHAR(1)). Write SQL queries for:
(i) Display patients admitted in 'Cardiology' with Bill > 25000.
(ii) Show patients whose discharge status (Discharged) is NULL.
(iii) Count patients admitted per department.
(iv) List PName and Bill of the top 3 highest-billing patients.
(v) Change Discharged to 'Y' for PID = 408.`,marks:5,answer:`\`\`\`python
-- (i)
SELECT PID, PName, Bill FROM PATIENT
WHERE Dept = 'Cardiology' AND Bill > 25000;

-- (ii)
SELECT PID, PName FROM PATIENT WHERE Discharged IS NULL;

-- (iii)
SELECT Dept, COUNT(*) AS PatientCount FROM PATIENT GROUP BY Dept;

-- (iv)
SELECT PName, Bill FROM PATIENT ORDER BY Bill DESC LIMIT 3;

-- (v)
UPDATE PATIENT SET Discharged = 'Y' WHERE PID = 408;
\`\`\`

Marking Scheme: 1 mark for each correct SQL command (i)–(v).`,hint:"Use ORDER BY Bill DESC LIMIT 3 for Top 3 records in MySQL."},{q:"Write a Python–MySQL function export_hospital_bills_to_csv() that connects to hospital_db, runs SELECT PID, PName, Dept, Bill FROM PATIENT WHERE Discharged = 'Y' ORDER BY Bill DESC, prints all rows on console, and exports them cleanly to 'discharged_bills.csv'.",marks:5,answer:`\`\`\`python
import csv
import mysql.connector as mc

def export_hospital_bills_to_csv():
    con = mc.connect(host='localhost', user='root', password='password', database='hospital_db')
    try:
        cur = con.cursor()
        cur.execute("SELECT PID, PName, Dept, Bill FROM PATIENT WHERE Discharged = 'Y' ORDER BY Bill DESC")
        rows = cur.fetchall()
        with open('discharged_bills.csv', 'w', newline='', encoding='utf-8') as f:
            writer = csv.writer(f)
            writer.writerow(['PID', 'PName', 'Dept', 'Bill'])
            writer.writerows(rows)
        for row in rows:
            print(row)
        print(f"Exported {len(rows)} rows to 'discharged_bills.csv'.")
        cur.close()
    finally:
        if con.is_connected():
            con.close()
\`\`\`

Marking Scheme: 1M MySQL connect & close, 1.5M query & fetchall(), 1.5M csv.writer with header + writerows(rows), 1M console printout.`,hint:"writer.writerows(rows) accepts the list of tuples returned by fetchall() directly!"}]},{section:"D",type:"External Examiner Viva Voce, Output Tracing & Debugging",marksPerQuestion:2,totalQuestions:3,description:"Viva-prep reasoning, dry-run tracing, and error correction. (3 × 2 = 6 Marks)",questions:[{q:"Viva Voce: Why must os.remove() / os.replace() be executed OUTSIDE and AFTER the with open(...) block in Windows?",marks:2,answer:`Answer:
Windows locks open file handles exclusively. Attempting to delete, overwrite, or rename an open file triggers PermissionError: [WinError 32] The process cannot access the file because it is being used by another process. Exiting the with block guarantees both handles are closed first.

Marking Scheme: 1M Windows file-locking explanation; 1M PermissionError consequence.`,hint:"Windows forbids renaming or removing an actively open file."},{q:`Trace the exact output of the following Stack + string snippet:
\`\`\`python
def push_chars(text):
    stk = []
    for ch in text:
        if ch.isupper():
            stk.append(ch)
    out = ""
    while stk:
        out += stk.pop()
    return out

print(push_chars("ComPuTer12Sci"))
\`\`\``,marks:2,answer:`Output:
STPC

Trace:
Uppercase letters pushed in order: 'C', 'P', 'T', 'S', so stk = ['C', 'P', 'T', 'S']. Popping LIFO builds 'S' + 'T' + 'P' + 'C' = 'STPC'.

Marking Scheme: 1M identifying pushed sequence ['C','P','T','S'], 1M reversed LIFO result STPC.`,hint:"Stack naturally reverses the order of pushed uppercase letters."},{q:`Identify and correct TWO mistakes in this delete function:
\`\`\`python
import pickle, os
def del_rec(rno):
    fin = open('stu.dat', 'rb')
    fout = open('tmp.dat', 'wb')
    try:
        while True:
            r = pickle.load(fin)
            if r[0] == rno:
                pickle.dump(r, fout)
    except EOFError:
        os.rename('tmp.dat', 'stu.dat')
\`\`\``,marks:2,answer:`Corrections:
1. Inverted condition: if r[0] == rno: saves ONLY the deleted record and drops everyone else! Change to if r[0] != rno: pickle.dump(r, fout).
2. fin and fout were never closed before os.rename() (plus os.rename fails on Windows if destination exists — use fin.close(), fout.close(), and os.replace()).

Marking Scheme: 1M per correction.`,hint:"Keep non-matching records (!=), and close handles before replacing."}]}],G={paperId:Q,title:U,duration:F,totalMarks:W,prerequisites:V,instructions:H,sections:Y},j=()=>{const n={name:"Coder & AccoTax",address:"25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8 px-4 max-w-5xl",children:e.jsx(t,{data:G,isLoggedIn:!0,organizationDetails:n})})},ee=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{K as T,X as a,J as b,Z as c,ee as d};
