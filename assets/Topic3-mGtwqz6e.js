import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{P as t}from"./PythonQuestionPaperTemplate-CCvw-Yj0.js";import"./PrintButton-BtVxHLzj.js";import"./PythonCodeBlock-BVznkqXS.js";import"./vendor-prism-DAn--oov.js";const i="CBSE-XII-CS083-PRAC-SET-04",r="CBSE Class XII CS (083) Practical Sample Paper – Set 4: Text Line Filter, Book Dictionary Stack & SQL GROUP BY / HAVING",s="2 Hours",o=30,a="Text Line Copying, Stack of Dictionaries, SQL Aggregates",c=["This CBSE Class XII Computer Science (083) Practical Sample Question Paper carries 30 Marks (Time: 2 Hours).","Section A contains 6 Objective & Viva Concept questions (1 mark each = 6 marks).","Section B contains 2 Python Practical Programming questions on File Handling and Stack (4 marks each = 8 marks).","Section C contains 2 Database Lab questions: SQL Queries & Python–MySQL Connectivity (5 marks each = 10 marks).","Section D contains 3 External Examiner Viva Voce & Output/Debugging sample questions (2 marks each = 6 marks).","Click 'Show Answer' beside any question to inspect the verified Python/SQL solution and CBSE Marking Scheme."],l=[{section:"A",type:"Objective & Viva Voce Concepts",marksPerQuestion:1,totalQuestions:6,description:"All questions are compulsory. (6 × 1 = 6 Marks)",questions:[{q:"What is the difference between f.readline() and f.readlines()?",marks:1,answer:`Answer:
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

Marking Scheme: 1M explaining why pop() empties stack, 1M reverse index traversal.`,hint:"Displaying a stack should never mutate it."}]}],p={paperId:i,title:r,duration:s,totalMarks:o,prerequisites:a,instructions:c,sections:l},g=()=>{const n={name:"Coder & AccoTax",address:"25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8 px-4 max-w-5xl",children:e.jsx(t,{data:p,isLoggedIn:!0,organizationDetails:n})})};export{g as default};
