import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{P as t}from"./PythonQuestionPaperTemplate-CCvw-Yj0.js";import"./PrintButton-BtVxHLzj.js";import"./PythonCodeBlock-BVznkqXS.js";import"./vendor-prism-DAn--oov.js";const i="CBSE-XII-CS083-PRAC-SET-08",r="CBSE Class XII CS (083) Practical Sample Paper – Set 8: Case & Digit Text Analytics, Conditional Binary Update & SQL Pattern Queries",a="2 Hours",s=30,o="Character Classification, Conditional pickle Updates, SQL LIKE/BETWEEN",c=["This CBSE Class XII Computer Science (083) Practical Sample Question Paper carries 30 Marks (Time: 2 Hours).","Section A contains 6 Objective & Viva Concept questions (1 mark each = 6 marks).","Section B contains 2 Python Practical Programming questions on File Handling and Stack (4 marks each = 8 marks).","Section C contains 2 Database Lab questions: SQL Queries & Python–MySQL Connectivity (5 marks each = 10 marks).","Section D contains 3 External Examiner Viva Voce & Output/Debugging sample questions (2 marks each = 6 marks).","Click 'Show Answer' beside any question to inspect the verified Python/SQL solution and CBSE Marking Scheme."],l=[{section:"A",type:"Objective & Viva Voce Concepts",marksPerQuestion:1,totalQuestions:6,description:"All questions are compulsory. (6 × 1 = 6 Marks)",questions:[{q:"What do isupper(), islower(), and isdigit() return when called on a space character ' '?",marks:1,answer:`Answer:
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

Marking Scheme: 1M each for fixing wildcard/GROUP BY/DESC.`,hint:"SQL wildcards use % and _, and descending sort uses DESC."}]}],p={paperId:i,title:r,duration:a,totalMarks:s,prerequisites:o,instructions:c,sections:l},f=()=>{const n={name:"Coder & AccoTax",address:"25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8 px-4 max-w-5xl",children:e.jsx(t,{data:p,isLoggedIn:!0,organizationDetails:n})})};export{f as default};
