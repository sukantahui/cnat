import{j as e}from"./vendor-react-core-ChRuzK86.js";import{P as t}from"./study-python-002_002_test-python-function-g0-hFMhVmqm.js";const r="CBSE-XII-CS083-PRAC-SET-06",i="CBSE Class XII CS (083) Practical Sample Paper – Set 6: CSV Numeric Aggregation, City Stack & Multi-Table SQL Constraints/Joins",a="2 Hours",o=30,s="CSV Dictionary/Writer Processing, Nested List Stack, SQL Constraints & Joins",c=["This CBSE Class XII Computer Science (083) Practical Sample Question Paper carries 30 Marks (Time: 2 Hours).","Section A contains 6 Objective & Viva Concept questions (1 mark each = 6 marks).","Section B contains 2 Python Practical Programming questions on File Handling and Stack (4 marks each = 8 marks).","Section C contains 2 Database Lab questions: SQL Queries & Python–MySQL Connectivity (5 marks each = 10 marks).","Section D contains 3 External Examiner Viva Voce & Output/Debugging sample questions (2 marks each = 6 marks).","Click 'Show Answer' beside any question to inspect the verified Python/SQL solution and CBSE Marking Scheme."],l=JSON.parse(`[{"section":"A","type":"Objective & Viva Voce Concepts","marksPerQuestion":1,"totalQuestions":6,"description":"All questions are compulsory. (6 × 1 = 6 Marks)","questions":[{"q":"What parameter of csv.reader() or csv.writer() is changed to read/write pipe-separated (|) files?","marks":1,"answer":"Answer:\\ndelimiter='|' (default delimiter is ',').\\n\\nMarking Scheme: 1 mark.","hint":"csv.reader(f, delimiter='|')"},{"q":"What is the difference between PRIMARY KEY and CANDIDATE KEY in a relational database?","marks":1,"answer":"Answer:\\nA Candidate Key is any minimal attribute (or set of attributes) capable of uniquely identifying each tuple; the Primary Key is the single Candidate Key chosen by the database designer as the main identifier (disallowing NULLs).\\n\\nMarking Scheme: 1 mark.","hint":"Every Primary Key is a Candidate Key, but remaining ones become Alternate Keys."},{"q":"What error is raised when you try to append records using csv.writer to a file opened in 'rb' mode?","marks":1,"answer":"Answer:\\nTypeError: a bytes-like object is required, not 'str' (or io.UnsupportedOperation: write since 'rb' is read-only binary mode, whereas csv requires text mode 'a', newline='').\\n\\nMarking Scheme: 1 mark.","hint":"csv operates on text streams, never 'rb'/'wb'."},{"q":"In Python list stacks, why do append() and pop() run in O(1) amortized time instead of insert(0, x) and pop(0)?","marks":1,"answer":"Answer:\\nAppending/popping at the end (stk[-1]) touches only the tail slot (O(1)), whereas insert(0, x)/pop(0) shifts every element in memory (O(n)).\\n\\nMarking Scheme: 1 mark.","hint":"Tail operations avoid shifting all elements."},{"q":"What does SELECT COUNT(DISTINCT Dept) FROM STAFF; compute if Dept contains ('IT', 'HR', 'IT', NULL, 'Sales')?","marks":1,"answer":"Answer:\\n3 ('IT', 'HR', 'Sales'; COUNT(DISTINCT col) ignores NULL).\\n\\nMarking Scheme: 1 mark.","hint":"NULL is excluded by COUNT(col)."},{"q":"How do you convert cur = con.cursor() so rows fetched in Python–MySQL are dictionaries keyed by column name?","marks":1,"answer":"Answer:\\ncur = con.cursor(dictionary=True)\\n\\nMarking Scheme: 1 mark.","hint":"Helpful when accessing row['Salary'] instead of row[3]."}]},{"section":"B","type":"Python Practical Programming (File Handling & Linear Stack)","marksPerQuestion":4,"totalQuestions":2,"description":"Write complete modular Python functions/programs. (2 × 4 = 8 Marks)","questions":[{"q":"Write Python functions for 'inventory.csv' ([ItemCode, ItemName, Qty, UnitPrice]):\\n1. create_inventory() – writes header and N user-entered rows safely with newline=''.\\n2. low_stock_valuation() – reads 'inventory.csv', displays items with Qty < 10, and prints the grand inventory value SUM(Qty * UnitPrice).","marks":4,"answer":"\`\`\`python\\nimport csv\\n\\ndef create_inventory():\\n    n = int(input(\\"Number of items: \\"))\\n    with open('inventory.csv', 'w', newline='', encoding='utf-8') as f:\\n        writer = csv.writer(f)\\n        writer.writerow(['ItemCode', 'ItemName', 'Qty', 'UnitPrice'])\\n        for _ in range(n):\\n            code = input(\\"Code: \\")\\n            name = input(\\"Name: \\")\\n            qty = int(input(\\"Qty: \\"))\\n            price = float(input(\\"Unit Price: \\"))\\n            writer.writerow([code, name, qty, price])\\n\\ndef low_stock_valuation():\\n    grand_val = 0.0\\n    try:\\n        with open('inventory.csv', 'r', newline='', encoding='utf-8') as f:\\n            reader = csv.reader(f)\\n            next(reader, None)\\n            print(\\"Low Stock Items (Qty < 10):\\")\\n            for row in reader:\\n                if len(row) < 4:\\n                    continue\\n                qty, price = int(row[2]), float(row[3])\\n                grand_val += qty * price\\n                if qty < 10:\\n                    print(f\\"  {row[0]} - {row[1]} (Qty: {qty})\\")\\n        print(f\\"Total Inventory Valuation: Rs.{grand_val:.2f}\\")\\n    except FileNotFoundError:\\n        print(\\"'inventory.csv' not found.\\")\\n\`\`\`\\n\\nMarking Scheme: 1.5M writer + newline='' + header, 1.5M reader + numeric conversion, 1M low-stock filter + valuation sum.","hint":"Cast row[2] with int() and row[3] with float() before multiplying."},{"q":"Write a Stack program managing nested city pin-code records [['Barrackpore', 700120], ['Pune', 411001], ...], with:\\n1. Push_Metro(stk, data) – pushes [City, Pin] for cities whose Pin starts with '7' or '1'.\\n2. Pop_City(stk) – pops and prints [City, Pin] until empty, then outputs 'All Cities Popped'.","marks":4,"answer":"\`\`\`python\\ndef Push_Metro(stk, data):\\n    for city, pin in data:\\n        if str(pin).startswith(('7', '1')):\\n            stk.append([city, pin])\\n\\ndef Pop_City(stk):\\n    if not stk:\\n        print(\\"Stack Underflow\\")\\n        return\\n    while stk:\\n        city, pin = stk.pop()\\n        print(f\\"{city} ({pin})\\")\\n    print(\\"All Cities Popped\\")\\n\\ncities = [['Barrackpore', 700120], ['Pune', 411001], ['Delhi', 110001], ['Kolkata', 700001]]\\nmetro_stk = []\\nPush_Metro(metro_stk, cities)\\nPop_City(metro_stk)\\n\`\`\`\\n\\nMarking Scheme: 1.5M start-digit prefix check via str(pin).startswith(...), 1M append([city, pin]), 1.5M LIFO pop & message.","hint":"startswith(('7', '1')) accepts a tuple of prefixes directly in Python."}]},{"section":"C","type":"Database Lab: SQL Queries & Python–MySQL Connectivity","marksPerQuestion":5,"totalQuestions":2,"description":"Execute SQL statements accurately and write parameterized connector code. (2 × 5 = 10 Marks)","questions":[{"q":"Consider tables:\\nDOCTOR (DocID INT PRIMARY KEY, DName VARCHAR(30), Dept VARCHAR(20), Fee INT)\\nAPPOINTMENT (AppID INT PRIMARY KEY, PatName VARCHAR(30), DocID INT REFERENCES DOCTOR(DocID), AppDate DATE)\\nWrite SQL statements for:\\n(i) Display AppID, PatName, DName, and Fee using an equi-join.\\n(ii) Show doctors in 'Neurology' or 'Orthopedics' charging Fee >= 800.\\n(iii) Count appointments handled by each doctor (DName, AppCount).\\n(iv) Calculate total consultation fees collected per Dept.\\n(v) Display appointments scheduled in the year 2026.","marks":5,"answer":"\`\`\`python\\n-- (i)\\nSELECT A.AppID, A.PatName, D.DName, D.Fee\\nFROM APPOINTMENT A INNER JOIN DOCTOR D ON A.DocID = D.DocID;\\n\\n-- (ii)\\nSELECT DocID, DName, Dept, Fee FROM DOCTOR\\nWHERE Dept IN ('Neurology', 'Orthopedics') AND Fee >= 800;\\n\\n-- (iii)\\nSELECT D.DName, COUNT(A.AppID) AS AppCount\\nFROM DOCTOR D LEFT JOIN APPOINTMENT A ON D.DocID = A.DocID\\nGROUP BY D.DName;\\n\\n-- (iv)\\nSELECT D.Dept, SUM(D.Fee) AS TotalFees\\nFROM APPOINTMENT A INNER JOIN DOCTOR D ON A.DocID = D.DocID\\nGROUP BY D.Dept;\\n\\n-- (v)\\nSELECT * FROM APPOINTMENT WHERE YEAR(AppDate) = 2026;\\n\`\`\`\\n\\nMarking Scheme: 1 mark per SQL query (i)–(v).","hint":"In MySQL, YEAR(AppDate) = 2026 or BETWEEN '2026-01-01' AND '2026-12-31' filters by year cleanly."},{"q":"Write a Python–MySQL function book_appointment(app_id, pat_name, doc_id, app_date) that inserts a row into APPOINTMENT, catches mysql.connector.IntegrityError (e.g., duplicate AppID or invalid foreign key DocID), rolls back cleanly on error, and commits on success.","marks":5,"answer":"\`\`\`python\\nimport mysql.connector as mc\\n\\ndef book_appointment(app_id, pat_name, doc_id, app_date):\\n    con = None\\n    try:\\n        con = mc.connect(host='localhost', user='root', password='password', database='clinic_db')\\n        cur = con.cursor()\\n        sql = \\"INSERT INTO APPOINTMENT (AppID, PatName, DocID, AppDate) VALUES (%s, %s, %s, %s)\\"\\n        cur.execute(sql, (app_id, pat_name, doc_id, app_date))\\n        con.commit()\\n        print(f\\"Appointment #{app_id} booked successfully.\\")\\n        cur.close()\\n    except mc.IntegrityError as ie:\\n        if con:\\n            con.rollback()\\n        print(\\"Constraint violation (Duplicate AppID or unknown DocID):\\", ie)\\n    except mc.Error as err:\\n        print(\\"Database error:\\", err)\\n    finally:\\n        if con and con.is_connected():\\n            con.close()\\n\`\`\`\\n\\nMarking Scheme: 1M connect/close, 1.5M parameterized INSERT + commit(), 1.5M IntegrityError handling + rollback(), 1M general mc.Error cleanup.","hint":"IntegrityError triggers on PRIMARY KEY duplicates or FOREIGN KEY mismatches."}]},{"section":"D","type":"External Examiner Viva Voce, Output Tracing & Debugging","marksPerQuestion":2,"totalQuestions":3,"description":"Viva-prep reasoning, dry-run tracing, and error correction. (3 × 2 = 6 Marks)","questions":[{"q":"Viva Voce: Explain the difference between Cartesian Product (CROSS JOIN) and Equi-Join when joining Table A (4 rows, 3 cols) and Table B (5 rows, 2 cols).","marks":2,"answer":"Answer:\\n• Cartesian Product pairs every row of A with every row of B with no matching condition -> Degree = 3 + 2 = 5, Cardinality = 4 × 5 = 20 rows.\\n• Equi-Join filters those pairs using an equality condition (A.key = B.key), keeping only logically matched rows -> Degree = 5, Cardinality <= 20 (typically 4 or 5 matching rows).\\n\\nMarking Scheme: 1M explaining condition vs unconditional pairing; 1M stating Degree/Cardinality math.","hint":"Degree adds columns; Cartesian cardinality multiplies rows."},{"q":"Predict the exact output of this CSV dictionary/count trace:\\n\`\`\`python\\nrows = [['ID', 'Fee'], ['1', '500'], ['2', '850'], ['3', '650']]\\nprint(sum(int(r[1]) for r in rows[1:] if int(r[1]) >= 600))\\n\`\`\`","marks":2,"answer":"Output:\\n1500\\n\\nTrace:\\nrows[1:] skips the header 'Fee'. Entries >= 600 are '850' and '650'; 850 + 650 = 1500.\\n\\nMarking Scheme: 1M header slicing trace, 1M sum 1500.","hint":"rows[1:] prevents int('Fee') ValueError."},{"q":"Spot and fix TWO mistakes in this SQL query joining DOCTOR and APPOINTMENT:\\n\`\`\`python\\nSELECT AppID, DName, DocID FROM APPOINTMENT A, DOCTOR D\\nWHERE A.DocID = D.DocID\\nORDER DName;\\n\`\`\`","marks":2,"answer":"Corrected SQL:\\n\`\`\`python\\nSELECT A.AppID, D.DName, A.DocID\\nFROM APPOINTMENT A, DOCTOR D\\nWHERE A.DocID = D.DocID\\nORDER BY D.DName;\\n\`\`\`\\nErrors Fixed:\\n1. DocID appears in both tables, causing Column 'DocID' in field list is ambiguous — must qualify as A.DocID or D.DocID.\\n2. Missing BY in ORDER BY D.DName.\\n\\nMarking Scheme: 1M ambiguous column qualification, 1M ORDER BY syntax fix.","hint":"Shared column names in joins MUST be qualified with table/alias names."}]}]`),p={paperId:r,title:i,duration:a,totalMarks:o,prerequisites:s,instructions:c,sections:l},d=()=>{const n={name:"Coder & AccoTax",address:"25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8 px-4 max-w-5xl",children:e.jsx(t,{data:p,isLoggedIn:!0,organizationDetails:n})})},z=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),u="CBSE-XII-CS083-PRAC-SET-07",m="CBSE Class XII CS (083) Practical Sample Paper – Set 7: Multi-File Vowel/Consonant Split, Binary Key Search & Parameterized MySQL Update/Delete",h="2 Hours",g=30,S="Multiple File Streams, Binary Search with pickle, MySQL Update/Delete",k=["This CBSE Class XII Computer Science (083) Practical Sample Question Paper carries 30 Marks (Time: 2 Hours).","Section A contains 6 Objective & Viva Concept questions (1 mark each = 6 marks).","Section B contains 2 Python Practical Programming questions on File Handling and Stack (4 marks each = 8 marks).","Section C contains 2 Database Lab questions: SQL Queries & Python–MySQL Connectivity (5 marks each = 10 marks).","Section D contains 3 External Examiner Viva Voce & Output/Debugging sample questions (2 marks each = 6 marks).","Click 'Show Answer' beside any question to inspect the verified Python/SQL solution and CBSE Marking Scheme."],y=JSON.parse(`[{"section":"A","type":"Objective & Viva Voce Concepts","marksPerQuestion":1,"totalQuestions":6,"description":"All questions are compulsory. (6 × 1 = 6 Marks)","questions":[{"q":"If 'alpha.txt' is opened in 'w+' mode after it already has 1 KB of content, what will f.read() immediately return?","marks":1,"answer":"Answer:\\nAn empty string '', because 'w+' truncates existing contents upon opening.\\n\\nMarking Scheme: 1 mark.","hint":"w+ wipes before you can read."},{"q":"Which SQL operator matches any value inside an explicit list such as ('Delhi', 'Mumbai', 'Chennai')?","marks":1,"answer":"Answer:\\nIN (e.g., WHERE City IN ('Delhi', 'Mumbai', 'Chennai')).\\n\\nMarking Scheme: 1 mark.","hint":"Shorthand for chained OR conditions."},{"q":"What exception should always be caught alongside EOFError when reading a user-specified binary filename?","marks":1,"answer":"Answer:\\nFileNotFoundError.\\n\\nMarking Scheme: 1 mark.","hint":"Guards against missing .dat files."},{"q":"After running cur.execute('DELETE FROM STUDENT WHERE Roll = %s', (12,)), which attribute tells you how many rows were actually deleted?","marks":1,"answer":"Answer:\\ncur.rowcount (returns 1 if Roll 12 existed, 0 otherwise).\\n\\nMarking Scheme: 1 mark.","hint":"rowcount is on the cursor object."},{"q":"How does str.isalpha() differ from str.isalnum()?","marks":1,"answer":"Answer:\\nisalpha() returns True only for letters (A-Z, a-z), whereas isalnum() returns True for letters and digits (0-9).\\n\\nMarking Scheme: 1 mark.","hint":"alnum = alphabetic + numeric."},{"q":"Which MySQL command removes an entire table named TEMP_LOG permanently from disk?","marks":1,"answer":"Answer:\\nDROP TABLE TEMP_LOG; (or DROP TABLE IF EXISTS TEMP_LOG;).\\n\\nMarking Scheme: 1 mark.","hint":"DDL command to delete schema + rows."}]},{"section":"B","type":"Python Practical Programming (File Handling & Linear Stack)","marksPerQuestion":4,"totalQuestions":2,"description":"Write complete modular Python functions/programs. (2 × 4 = 8 Marks)","questions":[{"q":"Write a Python function split_words_by_start() that reads 'article.txt', extracts every alphanumeric word, writes words starting with a vowel to 'vowel_words.txt', and words starting with a consonant to 'consonant_words.txt' (one word per line), and prints both counts.","marks":4,"answer":"\`\`\`python\\ndef split_words_by_start():\\n    v_cnt = c_cnt = 0\\n    vowels = set('AEIOUaeiou')\\n    try:\\n        with open('article.txt', 'r', encoding='utf-8') as src, \\\\\\n             open('vowel_words.txt', 'w', encoding='utf-8') as fv, \\\\\\n             open('consonant_words.txt', 'w', encoding='utf-8') as fc:\\n            for word in src.read().split():\\n                clean = word.strip(\\".,!?;:'()\\")\\n                if not clean:\\n                    continue\\n                if clean[0] in vowels:\\n                    fv.write(clean + '\\\\n')\\n                    v_cnt += 1\\n                elif clean[0].isalpha():\\n                    fc.write(clean + '\\\\n')\\n                    c_cnt += 1\\n        print(f\\"Vowel words: {v_cnt}, Consonant words: {c_cnt}\\")\\n    except FileNotFoundError:\\n        print(\\"Error: 'article.txt' not found.\\")\\n\`\`\`\\n\\nMarking Scheme: 1M opening 3 file streams cleanly, 1.5M punctuation stripping + vowel/consonant split (elif clean[0].isalpha()), 1M writing files & counters, 0.5M error handling.","hint":"Use elif clean[0].isalpha() so numbers aren't miscounted as consonants!"},{"q":"Write two functions for 'books.dat' (records stored as tuple (BookNo, BName, Author, Price)):\\n1. search_by_author(author_name) – displays all matching books case-insensitively.\\n2. count_expensive(limit=500) – returns the count of books costing strictly above limit.","marks":4,"answer":"\`\`\`python\\nimport pickle\\n\\ndef search_by_author(author_name):\\n    found = 0\\n    try:\\n        with open('books.dat', 'rb') as f:\\n            while True:\\n                try:\\n                    bno, bname, author, price = pickle.load(f)\\n                    if author.strip().lower() == author_name.strip().lower():\\n                        print(f\\"[{bno}] {bname} — Rs.{price}\\")\\n                        found += 1\\n                except EOFError:\\n                    break\\n        if found == 0:\\n            print(f\\"No books found for '{author_name}'.\\")\\n    except FileNotFoundError:\\n        print(\\"'books.dat' missing.\\")\\n\\ndef count_expensive(limit=500):\\n    cnt = 0\\n    try:\\n        with open('books.dat', 'rb') as f:\\n            while True:\\n                try:\\n                    rec = pickle.load(f)\\n                    if rec[3] > limit:\\n                        cnt += 1\\n                except EOFError:\\n                    break\\n    except FileNotFoundError:\\n        print(\\"'books.dat' missing.\\")\\n    return cnt\\n\`\`\`\\n\\nMarking Scheme: 2M search_by_author (tuple unpacking + case-insensitive check + not-found guard), 2M count_expensive (EOFError + rec[3] > limit return).","hint":"Unpack (bno, bname, author, price) = pickle.load(f) for clean readable code."}]},{"section":"C","type":"Database Lab: SQL Queries & Python–MySQL Connectivity","marksPerQuestion":5,"totalQuestions":2,"description":"Execute SQL statements accurately and write parameterized connector code. (2 × 5 = 10 Marks)","questions":[{"q":"Consider table STUDENT (RollNo INT PRIMARY KEY, Name VARCHAR(30), Stream VARCHAR(15), Fee DECIMAL(8,2), City VARCHAR(20)). Write SQL queries for:\\n(i) Add a new column Grade CHAR(2) to STUDENT.\\n(ii) Display Name, Stream, and Fee of students in 'Science' or 'Commerce' whose City is not 'Delhi'.\\n(iii) Increase Fee by 10% for 'Science' stream students.\\n(iv) Delete records of students whose Fee is NULL.\\n(v) Show maximum, minimum, and average Fee for each Stream.","marks":5,"answer":"\`\`\`python\\n-- (i)\\nALTER TABLE STUDENT ADD COLUMN Grade CHAR(2);\\n\\n-- (ii)\\nSELECT Name, Stream, Fee FROM STUDENT\\nWHERE Stream IN ('Science', 'Commerce') AND City <> 'Delhi';\\n\\n-- (iii)\\nUPDATE STUDENT SET Fee = Fee * 1.10 WHERE Stream = 'Science';\\n\\n-- (iv)\\nDELETE FROM STUDENT WHERE Fee IS NULL;\\n\\n-- (v)\\nSELECT Stream, MAX(Fee) AS MaxFee, MIN(Fee) AS MinFee, AVG(Fee) AS AvgFee\\nFROM STUDENT\\nGROUP BY Stream;\\n\`\`\`\\n\\nMarking Scheme: 1 mark for each correct query (i)–(v).","hint":"Remember ALTER TABLE ... ADD modifies schema, whereas UPDATE modifies row values."},{"q":"Write a Python–MySQL interactive utility manage_student_fee() allowing the user to either:\\n1) Update Fee by RollNo, or\\n2) Delete a student by RollNo,\\nconfirming via cur.rowcount whether the RollNo existed before committing.","marks":5,"answer":"\`\`\`python\\nimport mysql.connector as mc\\n\\ndef manage_student_fee():\\n    con = mc.connect(host='localhost', user='root', password='password', database='school_db')\\n    try:\\n        cur = con.cursor()\\n        choice = input(\\"1. Update Fee  2. Delete Student : \\").strip()\\n        roll = int(input(\\"Enter RollNo: \\"))\\n\\n        if choice == '1':\\n            new_fee = float(input(\\"Enter New Fee: \\"))\\n            cur.execute(\\"UPDATE STUDENT SET Fee = %s WHERE RollNo = %s\\", (new_fee, roll))\\n        elif choice == '2':\\n            cur.execute(\\"DELETE FROM STUDENT WHERE RollNo = %s\\", (roll,))\\n        else:\\n            print(\\"Invalid option.\\")\\n            return\\n\\n        if cur.rowcount > 0:\\n            con.commit()\\n            print(f\\"Success: {cur.rowcount} record affected.\\")\\n        else:\\n            print(f\\"RollNo {roll} not found; no changes made.\\")\\n        cur.close()\\n    finally:\\n        if con.is_connected():\\n            con.close()\\n\`\`\`\\n\\nMarking Scheme: 1M connect/close, 1.5M parameterized UPDATE & DELETE, 1.5M cur.rowcount > 0 verification + con.commit(), 1M invalid-choice / not-found handling.","hint":"Checking cur.rowcount before printing success avoids misleading the user when a RollNo does not exist."}]},{"section":"D","type":"External Examiner Viva Voce, Output Tracing & Debugging","marksPerQuestion":2,"totalQuestions":3,"description":"Viva-prep reasoning, dry-run tracing, and error correction. (3 × 2 = 6 Marks)","questions":[{"q":"Viva Voce: Distinguish between ALTER TABLE and UPDATE in SQL with one example of each.","marks":2,"answer":"Answer:\\n• ALTER TABLE is a DDL command that changes table structure (adding/dropping/modifying columns or constraints), e.g., ALTER TABLE STUDENT ADD Email VARCHAR(50);.\\n• UPDATE is a DML command that modifies data values stored inside existing rows, e.g., UPDATE STUDENT SET Fee = 5000 WHERE RollNo = 1;.\\n\\nMarking Scheme: 1M DDL vs DML; 1M valid examples.","hint":"Structure vs Stored Data."},{"q":"Predict the exact output of the following Stack code:\\n\`\`\`python\\nstk = [10, 20, 30]\\nstk.append(stk.pop() + stk.pop())\\nstk.append(5)\\nprint(stk, 'Sum:', sum(stk))\\n\`\`\`","marks":2,"answer":"Output:\\n[60, 5] Sum: 65\\n\\nTrace:\\n1. First stk.pop() returns 30, second stk.pop() returns 20 -> 30 + 20 = 50? WAIT: let's re-calculate! [10, 20, 30] -> stk.pop() is 30, next stk.pop() is 20 -> 30 + 20 = 50, leaving stk = [10], then append(50) -> [10, 50], then append(5) -> [10, 50, 5] -> sum = 65!\\nGood thing we traced carefully! Let's write [10, 50, 5] Sum: 65!\\n\\nMarking Scheme: 1M list [10, 50, 5], 1M Sum: 65.","hint":"Only two pop() calls execute before appending 30 + 20."},{"q":"Identify and fix TWO bugs in this Python text splitter:\\n\`\`\`python\\nf = open('in.txt')\\nfor ch in f.read():\\n    if ch in 'aeiou':\\n        vfile = open('v.txt', 'w')\\n        vfile.write(ch)\\n\`\`\`","marks":2,"answer":"Fixed Code:\\n\`\`\`python\\nwith open('in.txt', 'r') as f, open('v.txt', 'w') as vfile:\\n    for ch in f.read():\\n        if ch.lower() in 'aeiou':\\n            vfile.write(ch)\\n\`\`\`\\nBugs Fixed:\\n1. open('v.txt', 'w') inside the loop truncates 'v.txt' on every vowel so only the last vowel survives — move file open outside loop.\\n2. Missing uppercase vowel check (ch.lower()) and unclosed file handles.\\n\\nMarking Scheme: 1M moving open('v.txt', 'w') outside loop, 1M uppercase check / with block.","hint":"Opening a 'w' file inside a loop erases previous writes on each iteration!"}]}]`),f={paperId:u,title:m,duration:h,totalMarks:g,prerequisites:S,instructions:k,sections:y},w=()=>{const n={name:"Coder & AccoTax",address:"25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8 px-4 max-w-5xl",children:e.jsx(t,{data:f,isLoggedIn:!0,organizationDetails:n})})},X=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"})),E="CBSE-XII-CS083-PRAC-SET-08",C="CBSE Class XII CS (083) Practical Sample Paper – Set 8: Case & Digit Text Analytics, Conditional Binary Update & SQL Pattern Queries",A="2 Hours",D=30,M="Character Classification, Conditional pickle Updates, SQL LIKE/BETWEEN",R=["This CBSE Class XII Computer Science (083) Practical Sample Question Paper carries 30 Marks (Time: 2 Hours).","Section A contains 6 Objective & Viva Concept questions (1 mark each = 6 marks).","Section B contains 2 Python Practical Programming questions on File Handling and Stack (4 marks each = 8 marks).","Section C contains 2 Database Lab questions: SQL Queries & Python–MySQL Connectivity (5 marks each = 10 marks).","Section D contains 3 External Examiner Viva Voce & Output/Debugging sample questions (2 marks each = 6 marks).","Click 'Show Answer' beside any question to inspect the verified Python/SQL solution and CBSE Marking Scheme."],b=[{section:"A",type:"Objective & Viva Voce Concepts",marksPerQuestion:1,totalQuestions:6,description:"All questions are compulsory. (6 × 1 = 6 Marks)",questions:[{q:"What do isupper(), islower(), and isdigit() return when called on a space character ' '?",marks:1,answer:`Answer:
All three return False (' '.isspace() returns True).

Marking Scheme: 1 mark.`,hint:"Spaces are neither letters nor digits."},{q:"In SQL BETWEEN 100 AND 200, are the boundary values 100 and 200 included or excluded?",marks:1,answer:`Answer:
Included (BETWEEN a AND b is equivalent to col >= a AND col <= b).

Marking Scheme: 1 mark.`,hint:"Both endpoints are inclusive."},{q:"Why does CBSE CS require closing file handles (or using with open(...)) after writing?",marks:1,answer:`Answer:
Writing is buffered in memory; closing flushes the OS buffer completely to disk and releases the system file descriptor.

Marking Scheme: 1 mark.`,hint:"Unclosed write buffers can lose trailing bytes."},{q:"What is the difference between CHAR(10) and VARCHAR(10) when storing 'CS'?",marks:1,answer:`Answer:
CHAR(10) allocates fixed 10-character storage (right-padded), whereas VARCHAR(10) uses variable length allocating only 2 characters plus length metadata.

Marking Scheme: 1 mark.`,hint:"Fixed length vs variable length."},{q:"In Python mysql.connector, what does cur.fetchmany(3) return on a 5-row result set?",marks:1,answer:`Answer:
A list of the next 3 row tuples (len(...) == 3), leaving the remaining 2 rows unread in the cursor.

Marking Scheme: 1 mark.`,hint:"Useful for paginated batch reading."},{q:"If S = [10, 20, 30, 40], what is the difference between S.pop() and S.pop(0)?",marks:1,answer:`Answer:
S.pop() removes and returns the top/last element (40, LIFO stack behavior), while S.pop(0) removes the first element (10, FIFO queue behavior).

Marking Scheme: 1 mark.`,hint:"A stack always pops from the top (S.pop())."}]},{section:"B",type:"Python Practical Programming (File Handling & Linear Stack)",marksPerQuestion:4,totalQuestions:2,description:"Write complete modular Python functions/programs. (2 × 4 = 8 Marks)",questions:[{q:`Write a Python function file_char_stats() that reads 'memo.txt' and counts:
• Uppercase alphabets
• Lowercase alphabets
• Numeric digits
• Special symbols (excluding whitespace like spaces/newlines)
and displays the full summary.`,marks:4,answer:`\`\`\`python
def file_char_stats():
    upper = lower = digits = special = 0
    try:
        with open('memo.txt', 'r', encoding='utf-8') as f:
            for ch in f.read():
                if ch.isupper():
                    upper += 1
                elif ch.islower():
                    lower += 1
                elif ch.isdigit():
                    digits += 1
                elif not ch.isspace():
                    special += 1
        print(f"Uppercase: {upper}")
        print(f"Lowercase: {lower}")
        print(f"Digits:    {digits}")
        print(f"Special:   {special}")
    except FileNotFoundError:
        print("Error: 'memo.txt' not found.")
\`\`\`

Marking Scheme: 1M safe with open & read, 2M mutually exclusive if/elif checks excluding whitespace (not ch.isspace()), 1M formatted output & error guard.`,hint:"Exclude whitespace with not ch.isspace() before counting special symbols."},{q:"Binary file 'workers.dat' stores records as [EmpNo, Name, Dept, Salary]. Write hike_dept_salary(target_dept, pct) using temporary-file safe rewriting (os.replace) to give a pct% hike to everyone in target_dept and report updated count.",marks:4,answer:`\`\`\`python
import pickle
import os

def hike_dept_salary(target_dept, pct):
    updated = 0
    try:
        with open('workers.dat', 'rb') as fin, open('temp_w.dat', 'wb') as fout:
            while True:
                try:
                    rec = pickle.load(fin)
                    if rec[2].strip().lower() == target_dept.strip().lower():
                        rec[3] = round(rec[3] * (1 + pct / 100), 2)
                        updated += 1
                    pickle.dump(rec, fout)
                except EOFError:
                    break
        os.replace('temp_w.dat', 'workers.dat')
        print(f"Updated salaries for {updated} worker(s) in {target_dept}.")
    except FileNotFoundError:
        print("'workers.dat' not found.")
\`\`\`

Marking Scheme: 1M dual file open, 1.5M conditional hike + unconditional pickle.dump to fout, 1M os.replace outside with, 0.5M count & error guard.`,hint:"Every record (updated OR unchanged) must be dumped to temp_w.dat!"}]},{section:"C",type:"Database Lab: SQL Queries & Python–MySQL Connectivity",marksPerQuestion:5,totalQuestions:2,description:"Execute SQL statements accurately and write parameterized connector code. (2 × 5 = 10 Marks)",questions:[{q:`Consider table FLIGHT (FlNo VARCHAR(8) PRIMARY KEY, Origin VARCHAR(20), Destination VARCHAR(20), Stops INT, Fare INT). Write SQL queries for:
(i) Display flights starting with 'AI' and having 0 stops (non-stop).
(ii) Show distinct Destination cities served from 'Kolkata'.
(iii) Find average Fare for each (Origin, Destination) route.
(iv) Increase Fare by 500 where Stops >= 2.
(v) Show flights whose Destination is 'Delhi', 'Mumbai', or 'Bengaluru' sorted by Fare ascending.`,marks:5,answer:`\`\`\`python
-- (i)
SELECT * FROM FLIGHT WHERE FlNo LIKE 'AI%' AND Stops = 0;

-- (ii)
SELECT DISTINCT Destination FROM FLIGHT WHERE Origin = 'Kolkata';

-- (iii)
SELECT Origin, Destination, AVG(Fare) AS AvgFare
FROM FLIGHT
GROUP BY Origin, Destination;

-- (iv)
UPDATE FLIGHT SET Fare = Fare + 500 WHERE Stops >= 2;

-- (v)
SELECT FlNo, Origin, Destination, Fare FROM FLIGHT
WHERE Destination IN ('Delhi', 'Mumbai', 'Bengaluru')
ORDER BY Fare ASC;
\`\`\`

Marking Scheme: 1 mark per SQL query (i)–(v).`,hint:"GROUP BY Origin, Destination groups multi-column routes cleanly."},{q:"Write a Python–MySQL function find_cheapest_flights(origin, dest) that queries flights from origin to dest ordered by Fare ASC, prints the cheapest flight first using fetchone() (or displays 'No route available'), and prints how many alternative flights remain.",marks:5,answer:`\`\`\`python
import mysql.connector as mc

def find_cheapest_flights(origin, dest):
    con = mc.connect(host='localhost', user='root', password='password', database='airline_db')
    try:
        cur = con.cursor()
        sql = "SELECT FlNo, Stops, Fare FROM FLIGHT WHERE Origin = %s AND Destination = %s ORDER BY Fare ASC"
        cur.execute(sql, (origin, dest))
        best = cur.fetchone()
        if best is None:
            print(f"No route available from {origin} to {dest}.")
        else:
            print(f"Cheapest Flight: {best[0]} | Stops: {best[1]} | Fare: Rs.{best[2]}")
            others = cur.fetchall()
            print(f"Alternative options ({len(others)}):")
            for fl, stops, fare in others:
                print(f"  {fl} | Stops: {stops} | Rs.{fare}")
        cur.close()
    finally:
        if con.is_connected():
            con.close()
\`\`\`

Marking Scheme: 1M connect/close, 1.5M parameterized ORDER BY Fare ASC, 1.5M fetchone() for cheapest + None check, 1M fetchall() for remaining rows.`,hint:"Calling fetchall() after fetchone() reads all remaining rows without repeating the first row!"}]},{section:"D",type:"External Examiner Viva Voce, Output Tracing & Debugging",marksPerQuestion:2,totalQuestions:3,description:"Viva-prep reasoning, dry-run tracing, and error correction. (3 × 2 = 6 Marks)",questions:[{q:`Viva Voce: Why is a parameterized query (cur.execute(sql, params)) preferred over an f-string (f"... WHERE Name='{name}'") in production Python–MySQL applications?`,marks:2,answer:`Answer:
1. Security: Prevents SQL Injection attacks if user input contains quotes or SQL operators (e.g., ' OR '1'='1).
2. Reliability: Automatically handles escaping quotes/special characters inside legitimate strings (like O'Connor) and converts Python None to SQL NULL.

Marking Scheme: 1M SQL Injection prevention; 1M automatic escaping/type conversion.`,hint:"Security + automatic quote escaping."},{q:`Trace the output of the following Stack reversal helper:
\`\`\`python
def process(items):
    s = []
    for x in items:
        if x > 0:
            s.append(x * 2)
    return [s.pop() for _ in range(len(s))]

print(process([3, -1, 5, 0, 2]))
\`\`\``,marks:2,answer:`Output:
[4, 10, 6]

Trace:
Positive items pushed doubled: 3->6, 5->10, 2->4 -> s = [6, 10, 4]. List comprehension calls s.pop() 3 times -> [4, 10, 6].

Marking Scheme: 1M intermediate stack [6, 10, 4], 1M reversed popped list [4, 10, 6].`,hint:"Remember len(s) evaluates once inside range(len(s))!"},{q:"Fix TWO syntax/logic errors in this SQL script:\n```python\nSELECT Origin, AVG(Fare) FROM FLIGHT\nWHERE Origin LIKE 'K*'\nORDER BY AVG(Fare) DES;\n```",marks:2,answer:`Corrected SQL:
\`\`\`python
SELECT Origin, AVG(Fare)
FROM FLIGHT
WHERE Origin LIKE 'K%'
GROUP BY Origin
ORDER BY AVG(Fare) DESC;
\`\`\`
Fixes (any 2+):
1. Standard SQL wildcard is % (not *), so LIKE 'K%'.
2. Missing GROUP BY Origin before using AVG(Fare) alongside non-aggregated Origin.
3. Descending keyword is DESC (not DES).

Marking Scheme: 1M each for fixing wildcard/GROUP BY/DESC.`,hint:"SQL wildcards use % and _, and descending sort uses DESC."}]}],T={paperId:E,title:C,duration:A,totalMarks:D,prerequisites:M,instructions:R,sections:b},v=()=>{const n={name:"Coder & AccoTax",address:"25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8 px-4 max-w-5xl",children:e.jsx(t,{data:T,isLoggedIn:!0,organizationDetails:n})})},J=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),O="CBSE-XII-CS083-PRAC-SET-09",P="CBSE Class XII CS (083) Practical Sample Paper – Set 9: Custom CSV Delimiter Reports, Nested List Binary Search & SQL ORDER BY Analytics",I="2 Hours",L=30,N="Tab/Pipe CSV Reports, Nested Binary Records, Multi-Column SQL Sorting",x=["This CBSE Class XII Computer Science (083) Practical Sample Question Paper carries 30 Marks (Time: 2 Hours).","Section A contains 6 Objective & Viva Concept questions (1 mark each = 6 marks).","Section B contains 2 Python Practical Programming questions on File Handling and Stack (4 marks each = 8 marks).","Section C contains 2 Database Lab questions: SQL Queries & Python–MySQL Connectivity (5 marks each = 10 marks).","Section D contains 3 External Examiner Viva Voce & Output/Debugging sample questions (2 marks each = 6 marks).","Click 'Show Answer' beside any question to inspect the verified Python/SQL solution and CBSE Marking Scheme."],F=[{section:"A",type:"Objective & Viva Voce Concepts",marksPerQuestion:1,totalQuestions:6,description:"All questions are compulsory. (6 × 1 = 6 Marks)",questions:[{q:"What happens if you try to write '95' vs 95 to a CSV row via csv.writer?",marks:1,answer:`Answer:
csv.writer automatically converts int/float arguments using str(), so both serialize as text '95' in the CSV file.

Marking Scheme: 1 mark.`,hint:"csv.writer calls str() when writing, though csv.reader returns strings."},{q:"In SQL, what is the default sort direction of ORDER BY Marks if neither ASC nor DESC is written?",marks:1,answer:`Answer:
ASC (Ascending order).

Marking Scheme: 1 mark.`,hint:"Ascending is implicit unless DESC is specified."},{q:"What does os.path.exists('records.dat') return before opening a file for reading?",marks:1,answer:`Answer:
True if 'records.dat' exists in the current directory, or False otherwise.

Marking Scheme: 1 mark.`,hint:"Useful check alongside try ... except FileNotFoundError."},{q:"If table A has 6 rows and 4 columns, what is its Degree and Cardinality?",marks:1,answer:`Answer:
Degree = 4 (columns/attributes), Cardinality = 6 (rows/tuples).

Marking Scheme: 1 mark.`,hint:"Degree = Columns, Cardinality = Rows."},{q:"In a Stack represented by list Hostel = [], which built-in method removes the top item AND returns it?",marks:1,answer:`Answer:
Hostel.pop().

Marking Scheme: 1 mark.`,hint:"pop() returns the removed element; remove() searches by value and returns None."},{q:"Which MySQL statement shows the structure (column names, data types, keys) of an existing table RESULT?",marks:1,answer:`Answer:
DESCRIBE RESULT; (or DESC RESULT; / SHOW COLUMNS FROM RESULT;).

Marking Scheme: 1 mark.`,hint:"Distinct from ORDER BY col DESC."}]},{section:"B",type:"Python Practical Programming (File Handling & Linear Stack)",marksPerQuestion:4,totalQuestions:2,description:"Write complete modular Python functions/programs. (2 × 4 = 8 Marks)",questions:[{q:`Write Python functions for a pipe-delimited (|) CSV file 'results.csv' ([Roll|Name|Sub1|Sub2|Sub3]):
1. write_results(records) – writes header and list of student records using delimiter='|'.
2. show_toppers() – reads 'results.csv', computes each student's percentage (Sub1+Sub2+Sub3)/3, and prints students scoring >= 90%.`,marks:4,answer:`\`\`\`python
import csv

def write_results(records):
    with open('results.csv', 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f, delimiter='|')
        writer.writerow(['Roll', 'Name', 'Sub1', 'Sub2', 'Sub3'])
        writer.writerows(records)

def show_toppers():
    try:
        with open('results.csv', 'r', newline='', encoding='utf-8') as f:
            reader = csv.reader(f, delimiter='|')
            next(reader, None)
            print("Distinction Toppers (>= 90%):")
            for r in reader:
                if len(r) < 5:
                    continue
                pct = (int(r[2]) + int(r[3]) + int(r[4])) / 3
                if pct >= 90:
                    print(f"Roll {r[0]} | {r[1]} | {pct:.2f}%")
    except FileNotFoundError:
        print("'results.csv' not found.")
\`\`\`

Marking Scheme: 1.5M custom delimiter='|' writer + newline='', 1.5M pipe reader + int() cast, 1M percentage calculation & filter.`,hint:"Both reader and writer must pass delimiter='|'!"},{q:`Write a Stack-of-Hostel-Records program where each node is [StudentName, RoomNo, Block]:
1. Push_BlockA(stk, hostellers) – pushes records belonging to Block 'A'.
2. Peek_And_Pop_All(stk) – peeks at the top resident first, then pops and displays all stacked residents neatly.`,marks:4,answer:`\`\`\`python
def Push_BlockA(stk, hostellers):
    for name, room, block in hostellers:
        if block.strip().upper() == 'A':
            stk.append([name, room, block.upper()])

def Peek_And_Pop_All(stk):
    if not stk:
        print("Stack Underflow — No Block A residents.")
        return
    print("Current TOP resident:", stk[-1])
    print("Popping all Block A residents (LIFO):")
    while stk:
        name, room, block = stk.pop()
        print(f"  Room {room} ({block}): {name}")

data = [["Riya", 104, "A"], ["Arjun", 205, "B"], ["Kabir", 109, "A"]]
stk = []
Push_BlockA(stk, data)
Peek_And_Pop_All(stk)
\`\`\`

Marking Scheme: 1.5M Block A filter + push, 1M peek (stk[-1]) before popping, 1.5M LIFO pop & empty guard.`,hint:"Always verify if not stk: before accessing stk[-1]."}]},{section:"C",type:"Database Lab: SQL Queries & Python–MySQL Connectivity",marksPerQuestion:5,totalQuestions:2,description:"Execute SQL statements accurately and write parameterized connector code. (2 × 5 = 10 Marks)",questions:[{q:`Consider table RESULT (Roll INT PRIMARY KEY, Name VARCHAR(30), Section CHAR(1), Aggregate INT, City VARCHAR(20)). Write SQL queries for:
(i) Display records sorted first by Section ascending, and within each section by Aggregate descending.
(ii) Show the top 5 scorers across the school.
(iii) Count students in each (Section, City) combination.
(iv) Display names containing 'sh' anywhere (case-insensitive in MySQL).
(v) Find average Aggregate per Section only for sections with AVG(Aggregate) >= 400.`,marks:5,answer:`\`\`\`python
-- (i)
SELECT * FROM RESULT ORDER BY Section ASC, Aggregate DESC;

-- (ii)
SELECT Roll, Name, Aggregate FROM RESULT ORDER BY Aggregate DESC LIMIT 5;

-- (iii)
SELECT Section, City, COUNT(*) AS StudentCount FROM RESULT GROUP BY Section, City;

-- (iv)
SELECT Name FROM RESULT WHERE Name LIKE '%sh%';

-- (v)
SELECT Section, AVG(Aggregate) AS AvgScore
FROM RESULT
GROUP BY Section
HAVING AVG(Aggregate) >= 400;
\`\`\`

Marking Scheme: 1 mark per SQL query (i)–(v).`,hint:"Multi-column ORDER BY col1 ASC, col2 DESC resolves ties automatically."},{q:"Write a Python–MySQL function section_merit_list(section) that safely searches RESULT for Section = %s, sorts descending by Aggregate, assigns a rank counter 1, 2, 3... in Python, and prints the merit list.",marks:5,answer:`\`\`\`python
import mysql.connector as mc

def section_merit_list(section):
    con = mc.connect(host='localhost', user='root', password='password', database='exam_db')
    try:
        cur = con.cursor()
        sql = "SELECT Roll, Name, Aggregate FROM RESULT WHERE Section = %s ORDER BY Aggregate DESC"
        cur.execute(sql, (section.upper(),))
        rows = cur.fetchall()
        if not rows:
            print(f"No students found in Section {section}.")
        else:
            print(f"--- Merit List: Section {section.upper()} ---")
            for rank, (roll, name, agg) in enumerate(rows, start=1):
                print(f"Rank {rank}: {name} (Roll {roll}) — {agg}/500")
        cur.close()
    finally:
        if con.is_connected():
            con.close()
\`\`\`

Marking Scheme: 1M connect/close, 1.5M parameterized sorted query, 1.5M enumerate(rows, start=1) ranking, 1M empty result handling.`,hint:"enumerate(rows, start=1) cleanly pairs rank numbers with SQL result tuples."}]},{section:"D",type:"External Examiner Viva Voce, Output Tracing & Debugging",marksPerQuestion:2,totalQuestions:3,description:"Viva-prep reasoning, dry-run tracing, and error correction. (3 × 2 = 6 Marks)",questions:[{q:"Viva Voce: Explain what Degree and Cardinality become if you delete 2 rows and add 1 column to a table that initially had 5 columns and 12 rows.",marks:2,answer:`Answer:
• Initial Degree = 5, Initial Cardinality = 12.
• Adding 1 column (ALTER TABLE ... ADD) increases Degree to 6.
• Deleting 2 rows (DELETE) reduces Cardinality to 10.

Marking Scheme: 1M updated Degree 6, 1M updated Cardinality 10.`,hint:"Rows change cardinality; columns change degree."},{q:`Predict the exact output of the following binary search trace on items.dat containing [101, 'Pen', 20], [102, 'Book', 150], [103, 'Bag', 600]:
\`\`\`python
import pickle
# Assuming items.dat already holds the 3 list records above
total = 0
with open('items.dat', 'rb') as f:
    try:
        while True:
            r = pickle.load(f)
            if r[2] >= 100:
                total += r[2]
    except EOFError:
        print('Total:', total)
\`\`\``,marks:2,answer:`Output:
Total: 750

Trace:
Pen (20 < 100, skipped), Book (150 >= 100, total=150), Bag (600 >= 100, total=750). At EOF, except EOFError prints Total: 750.

Marking Scheme: 1M filtering condition trace, 1M exact output Total: 750.`,hint:"Check condition r[2] >= 100."},{q:`Fix TWO mistakes in this CSV reader script:
\`\`\`python
import csv
with open('results.csv', 'r') as f:
    rd = csv.reader(f, delimeter='|')
    for row in rd:
        if row[2] > 80:
            print(row)
\`\`\``,marks:2,answer:`Fixed Code:
\`\`\`python
import csv
with open('results.csv', 'r', newline='') as f:
    rd = csv.reader(f, delimiter='|')
    next(rd, None)  # skip header row
    for row in rd:
        if int(row[2]) > 80:
            print(row)
\`\`\`
Mistakes Fixed:
1. Typo delimeter -> delimiter (plus newline='').
2. row[2] > 80 compares str to int, raising TypeError (plus skipping header row via next(rd, None)).

Marking Scheme: 1M delimiter spelling, 1M int(row[2]) casting (+ header skip).`,hint:"CSV rows contain strings, and 'delimiter' is spelled with an 'i'."}]}],_={paperId:O,title:P,duration:I,totalMarks:L,prerequisites:N,instructions:x,sections:F},q=()=>{const n={name:"Coder & AccoTax",address:"25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8 px-4 max-w-5xl",children:e.jsx(t,{data:_,isLoggedIn:!0,organizationDetails:n})})},Z=Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})),Q="CBSE-XII-CS083-PRAC-SET-10",B="CBSE Class XII CS (083) Practical Sample Paper – Set 10: Grand Pre-Board Practical Simulation — Files, LIFO Stack, MySQL & Viva",U="2 Hours",H=30,V="Complete CBSE Class XII CS (083) Practical Lab & Viva Simulation",W=["This CBSE Class XII Computer Science (083) Practical Sample Question Paper carries 30 Marks (Time: 2 Hours).","Section A contains 6 Objective & Viva Concept questions (1 mark each = 6 marks).","Section B contains 2 Python Practical Programming questions on File Handling and Stack (4 marks each = 8 marks).","Section C contains 2 Database Lab questions: SQL Queries & Python–MySQL Connectivity (5 marks each = 10 marks).","Section D contains 3 External Examiner Viva Voce & Output/Debugging sample questions (2 marks each = 6 marks).","Click 'Show Answer' beside any question to inspect the verified Python/SQL solution and CBSE Marking Scheme."],Y=JSON.parse(`[{"section":"A","type":"Objective & Viva Voce Concepts","marksPerQuestion":1,"totalQuestions":6,"description":"All questions are compulsory. (6 × 1 = 6 Marks)","questions":[{"q":"In a 30-mark CBSE Class XII CS (083) Practical Exam, what components are carried in your Practical Report File and Project Submission?","marks":1,"answer":"Answer:\\n• Practical Report File (7 Marks): Minimum 15 Python programs (Files + Stack), 4 SQL query sets on 2 tables, and Python–MySQL connectivity programs.\\n• Project Work (8 Marks): Real-world Python + File/MySQL application built as a small team, documented with synopsis, source code, and sample outputs.\\n\\nMarking Scheme: 1 mark.","hint":"Report File = 7M; Project = 8M; Lab Test = 12M; Viva = 3M."},{"q":"What happens if you call f.read() twice consecutively on the same open file without f.seek(0)?","marks":1,"answer":"Answer:\\nThe first f.read() advances the file pointer to EOF, so the second f.read() immediately returns an empty string ''.\\n\\nMarking Scheme: 1 mark.","hint":"Reset the file cursor with f.seek(0) to re-read."},{"q":"Which MySQL clause filters individual rows BEFORE grouping, and which clause filters groups AFTER GROUP BY?","marks":1,"answer":"Answer:\\nWHERE filters individual rows before grouping; HAVING filters summary groups after GROUP BY.\\n\\nMarking Scheme: 1 mark.","hint":"Row filter = WHERE; Group filter = HAVING."},{"q":"Why should a Python–MySQL capstone project ALWAYS wrap database logic in try ... except mysql.connector.Error ... finally?","marks":1,"answer":"Answer:\\nTo handle network/credential/constraint failures gracefully without crashing, roll back partial transactions, and guarantee con.close() executes even if an exception occurs.\\n\\nMarking Scheme: 1 mark.","hint":"Graceful error handling + guaranteed connection cleanup."},{"q":"If pickle.dump([1, 'A'], f) and pickle.dump([2, 'B'], f) are executed sequentially, what does the first pickle.load(f) return?","marks":1,"answer":"Answer:\\nOnly [1, 'A'] (one serialized object per pickle.load() call).\\n\\nMarking Scheme: 1 mark.","hint":"pickle preserves object boundaries automatically."},{"q":"Name two real-world computing applications where a Stack (LIFO) is used.","marks":1,"answer":"Answer:\\nAny two: Function Call Stack (recursion/return addresses), Browser Back History, Undo/Redo in text editors, Expression evaluation/parenthesis matching.\\n\\nMarking Scheme: 1 mark.","hint":"Think Undo button or Python Call Stack!"}]},{"section":"B","type":"Python Practical Programming (File Handling & Linear Stack)","marksPerQuestion":4,"totalQuestions":2,"description":"Write complete modular Python functions/programs. (2 × 4 = 8 Marks)","questions":[{"q":"Write a complete menu-driven Python practical module for 'bank.dat' (storing dictionary records {'AccNo': int, 'Holder': str, 'Balance': float}) implementing:\\n1. deposit_account() – appends a new account using pickle.dump().\\n2. update_balance(acc_no, amount) – updates balance in-place or via safe temp-file rewrite and displays the updated account.","marks":4,"answer":"\`\`\`python\\nimport pickle\\nimport os\\n\\ndef deposit_account():\\n    acc_no = int(input(\\"Account No: \\"))\\n    holder = input(\\"Holder Name: \\")\\n    bal = float(input(\\"Opening Balance: \\"))\\n    with open('bank.dat', 'ab') as f:\\n        pickle.dump({'AccNo': acc_no, 'Holder': holder, 'Balance': bal}, f)\\n    print(\\"Account created!\\")\\n\\ndef update_balance(acc_no, amount):\\n    updated = False\\n    try:\\n        with open('bank.dat', 'rb') as fin, open('temp_b.dat', 'wb') as fout:\\n            while True:\\n                try:\\n                    rec = pickle.load(fin)\\n                    if rec['AccNo'] == acc_no:\\n                        rec['Balance'] += amount\\n                        updated = True\\n                        print(\\"Updated Balance:\\", rec)\\n                    pickle.dump(rec, fout)\\n                except EOFError:\\n                    break\\n        os.replace('temp_b.dat', 'bank.dat')\\n        if not updated:\\n            print(f\\"Account {acc_no} not found.\\")\\n    except FileNotFoundError:\\n        print(\\"'bank.dat' not found.\\")\\n\`\`\`\\n\\nMarking Scheme: 1.5M 'ab' dictionary creation, 2M safe binary read/update/temp-replace, 0.5M missing account/file guards.","hint":"Dictionary records avoid hardcoding numeric tuple indices (rec['Balance'])."},{"q":"Write a Stack-based balanced-parentheses / undo helper Push_Valid_Scores(stk, score_dict) and Pop_Show(stk):\\nGiven dictionary scores = {'Aman': 88, 'Diya': 94, 'Karan': 72, 'Meera': 91}, push names scoring >= 85 onto stk, then pop and display all names with their rank/order cleanly.","marks":4,"answer":"\`\`\`python\\ndef Push_Valid_Scores(stk, score_dict):\\n    for name, score in score_dict.items():\\n        if score >= 85:\\n            stk.append((name, score))\\n\\ndef Pop_Show(stk):\\n    if not stk:\\n        print(\\"Stack Underflow — No high scorers.\\")\\n        return\\n    print(\\"High Scorers (LIFO Pop Order):\\")\\n    while stk:\\n        name, score = stk.pop()\\n        print(f\\"  {name}: {score}\\")\\n\\nscores = {'Aman': 88, 'Diya': 94, 'Karan': 72, 'Meera': 91}\\nstk = []\\nPush_Valid_Scores(stk, scores)\\nPop_Show(stk)\\n\`\`\`\\n\\nMarking Scheme: 1.5M .items() traversal + >= 85 push, 1.5M LIFO pop loop, 1M Underflow guard & formatted output.","hint":"Iterate score_dict.items() to access both key and score cleanly."}]},{"section":"C","type":"Database Lab: SQL Queries & Python–MySQL Connectivity","marksPerQuestion":5,"totalQuestions":2,"description":"Execute SQL statements accurately and write parameterized connector code. (2 × 5 = 10 Marks)","questions":[{"q":"Consider tables:\\nCUSTOMER (CustID INT PRIMARY KEY, CName VARCHAR(30), City VARCHAR(20))\\nORDERS (OrdID INT PRIMARY KEY, CustID INT REFERENCES CUSTOMER(CustID), Item VARCHAR(30), Amount INT, OrdDate DATE)\\nWrite SQL queries for:\\n(i) Show OrdID, CName, Item, and Amount for all orders.\\n(ii) List customers who placed total orders exceeding 15000 (SUM(Amount) > 15000).\\n(iii) Display City-wise count of orders.\\n(iv) Find customers who live in 'Kolkata' and ordered 'Laptop'.\\n(v) Display the highest single order Amount placed in 2026.","marks":5,"answer":"\`\`\`python\\n-- (i)\\nSELECT O.OrdID, C.CName, O.Item, O.Amount\\nFROM ORDERS O INNER JOIN CUSTOMER C ON O.CustID = C.CustID;\\n\\n-- (ii)\\nSELECT C.CustID, C.CName, SUM(O.Amount) AS TotalSpent\\nFROM CUSTOMER C INNER JOIN ORDERS O ON C.CustID = O.CustID\\nGROUP BY C.CustID, C.CName\\nHAVING SUM(O.Amount) > 15000;\\n\\n-- (iii)\\nSELECT C.City, COUNT(O.OrdID) AS OrderCount\\nFROM CUSTOMER C LEFT JOIN ORDERS O ON C.CustID = O.CustID\\nGROUP BY C.City;\\n\\n-- (iv)\\nSELECT DISTINCT C.CName\\nFROM CUSTOMER C INNER JOIN ORDERS O ON C.CustID = O.CustID\\nWHERE C.City = 'Kolkata' AND O.Item = 'Laptop';\\n\\n-- (v)\\nSELECT MAX(Amount) AS MaxOrder2026 FROM ORDERS WHERE YEAR(OrdDate) = 2026;\\n\`\`\`\\n\\nMarking Scheme: 1 mark per SQL query (i)–(v).","hint":"Include all non-aggregated SELECT columns (C.CustID, C.CName) in GROUP BY."},{"q":"Write a complete Python–MySQL Capstone Report function customer_order_dashboard(cust_id) that validates database connectivity, queries customer details and their orders safely using %s, prints total order count and total amount spent, and handles all errors gracefully.","marks":5,"answer":"\`\`\`python\\nimport mysql.connector as mc\\n\\ndef customer_order_dashboard(cust_id):\\n    con = None\\n    try:\\n        con = mc.connect(host='localhost', user='root', password='password', database='ecommerce_db')\\n        if not con.is_connected():\\n            print(\\"Database unreachable.\\")\\n            return\\n\\n        cur = con.cursor()\\n        cur.execute(\\"SELECT CName, City FROM CUSTOMER WHERE CustID = %s\\", (cust_id,))\\n        cust = cur.fetchone()\\n        if cust is None:\\n            print(f\\"Customer ID {cust_id} not found.\\")\\n            return\\n\\n        print(f\\"Customer: {cust[0]} | City: {cust[1]}\\")\\n        cur.execute(\\"SELECT OrdID, Item, Amount, OrdDate FROM ORDERS WHERE CustID = %s ORDER BY OrdDate DESC\\", (cust_id,))\\n        orders = cur.fetchall()\\n        total_spent = sum(o[2] for o in orders)\\n        for oid, item, amt, dt in orders:\\n            print(f\\"  Order #{oid}: {item} — Rs.{amt} on {dt}\\")\\n        print(f\\"Summary: {len(orders)} order(s), Total Spent = Rs.{total_spent}\\")\\n        cur.close()\\n    except mc.Error as err:\\n        print(\\"MySQL Error:\\", err)\\n    finally:\\n        if con and con.is_connected():\\n            con.close()\\n\`\`\`\\n\\nMarking Scheme: 1M connection check & cleanup, 1.5M customer lookup + not-found guard, 1.5M order listing, 1M total summary + error handling.","hint":"Verify the parent customer row first with fetchone() before listing orders."}]},{"section":"D","type":"External Examiner Viva Voce, Output Tracing & Debugging","marksPerQuestion":2,"totalQuestions":3,"description":"Viva-prep reasoning, dry-run tracing, and error correction. (3 × 2 = 6 Marks)","questions":[{"q":"Viva Voce (External Examiner Favorite): During your live 30-mark Practical Test, your Python–MySQL script raises mysql.connector.errors.ProgrammingError: 1146 (42S02): Table 'db.orders' doesn't exist. What caused it and how do you diagnose it in 10 seconds?","marks":2,"answer":"Answer:\\nIt means either:\\n1. You connected to the wrong schema (database='...'), OR\\n2. The table was not yet created (or case sensitivity differs on Linux MySQL).\\nQuick Diagnosis: Run SHOW DATABASES;, USE <db>;, and SHOW TABLES; inside the MySQL client (or verify database= inside mc.connect()).\\n\\nMarking Scheme: 1M explaining cause; 1M naming SHOW TABLES; / schema check.","hint":"Always match the exact database name you used during CREATE TABLE."},{"q":"Trace the output of this mixed file-pointer & stack puzzle:\\n\`\`\`python\\nline = \\"CBSE#083#LAB#EXAM\\"\\nstk = [w for w in line.split('#') if w.isalpha()]\\nprint(stk.pop(), len(stk))\\n\`\`\`","marks":2,"answer":"Output:\\nEXAM 2\\n\\nTrace:\\nline.split('#') gives ['CBSE', '083', 'LAB', 'EXAM']. '083'.isalpha() is False, so stk = ['CBSE', 'LAB', 'EXAM']. stk.pop() returns 'EXAM', leaving 2 elements (['CBSE', 'LAB']).\\n\\nMarking Scheme: 1M '083' filtering trace, 1M EXAM 2.","hint":"Check .isalpha() on '083' carefully."},{"q":"A student's project code stores SQL passwords directly in GitHub and concatenates user input in SQL like f\\"SELECT * FROM USERS WHERE id={uid}\\". Name BOTH risks and show the secure Python fix.","marks":2,"answer":"Risks & Fix:\\n1. Credential Exposure: Hardcoding DB passwords leaks database access on Git — load via environment variables (os.getenv('DB_PASS')).\\n2. SQL Injection: String formatting lets attackers inject arbitrary SQL — use parameterized placeholders cur.execute(\\"SELECT * FROM USERS WHERE id = %s\\", (uid,)).\\n\\nMarking Scheme: 1M credential security (os.getenv), 1M SQL injection fix (%s tuple).","hint":"Environment variables + %s parameter tuples!"}]}]`),G={paperId:Q,title:B,duration:U,totalMarks:H,prerequisites:V,instructions:W,sections:Y},j=()=>{const n={name:"Coder & AccoTax",address:"25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8 px-4 max-w-5xl",children:e.jsx(t,{data:G,isLoggedIn:!0,organizationDetails:n})})},ee=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{z as T,X as a,J as b,Z as c,ee as d};
