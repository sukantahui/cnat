import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{P as t}from"./PythonQuestionPaperTemplate-CCvw-Yj0.js";import"./PrintButton-BtVxHLzj.js";import"./PythonCodeBlock-BVznkqXS.js";import"./vendor-prism-DAn--oov.js";const r="CBSE-XII-CS083-PRAC-SET-09",i="CBSE Class XII CS (083) Practical Sample Paper – Set 9: Custom CSV Delimiter Reports, Nested List Binary Search & SQL ORDER BY Analytics",s="2 Hours",o=30,a="Tab/Pipe CSV Reports, Nested Binary Records, Multi-Column SQL Sorting",c=["This CBSE Class XII Computer Science (083) Practical Sample Question Paper carries 30 Marks (Time: 2 Hours).","Section A contains 6 Objective & Viva Concept questions (1 mark each = 6 marks).","Section B contains 2 Python Practical Programming questions on File Handling and Stack (4 marks each = 8 marks).","Section C contains 2 Database Lab questions: SQL Queries & Python–MySQL Connectivity (5 marks each = 10 marks).","Section D contains 3 External Examiner Viva Voce & Output/Debugging sample questions (2 marks each = 6 marks).","Click 'Show Answer' beside any question to inspect the verified Python/SQL solution and CBSE Marking Scheme."],l=[{section:"A",type:"Objective & Viva Voce Concepts",marksPerQuestion:1,totalQuestions:6,description:"All questions are compulsory. (6 × 1 = 6 Marks)",questions:[{q:"What happens if you try to write '95' vs 95 to a CSV row via csv.writer?",marks:1,answer:`Answer:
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

Marking Scheme: 1M delimiter spelling, 1M int(row[2]) casting (+ header skip).`,hint:"CSV rows contain strings, and 'delimiter' is spelled with an 'i'."}]}],d={paperId:r,title:i,duration:s,totalMarks:o,prerequisites:a,instructions:c,sections:l},S=()=>{const n={name:"Coder & AccoTax",address:"25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8 px-4 max-w-5xl",children:e.jsx(t,{data:d,isLoggedIn:!0,organizationDetails:n})})};export{S as default};
