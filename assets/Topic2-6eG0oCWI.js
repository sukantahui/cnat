import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{P as t}from"./PythonQuestionPaperTemplate-CCvw-Yj0.js";import"./PrintButton-BtVxHLzj.js";import"./PythonCodeBlock-BVznkqXS.js";import"./vendor-prism-DAn--oov.js";const r="CBSE-XII-CS083-PRAC-SET-03",i="CBSE Class XII CS (083) Practical Sample Paper – Set 3: Binary In-Place Update (seek/tell), String Stack & Parameterized MySQL",o="2 Hours",s=30,a="Random Access Binary Files (rb+, seek, tell), Stack of Strings, SQL DML",c=["This CBSE Class XII Computer Science (083) Practical Sample Question Paper carries 30 Marks (Time: 2 Hours).","Section A contains 6 Objective & Viva Concept questions (1 mark each = 6 marks).","Section B contains 2 Python Practical Programming questions on File Handling and Stack (4 marks each = 8 marks).","Section C contains 2 Database Lab questions: SQL Queries & Python–MySQL Connectivity (5 marks each = 10 marks).","Section D contains 3 External Examiner Viva Voce & Output/Debugging sample questions (2 marks each = 6 marks).","Click 'Show Answer' beside any question to inspect the verified Python/SQL solution and CBSE Marking Scheme."],l=[{section:"A",type:"Objective & Viva Voce Concepts",marksPerQuestion:1,totalQuestions:6,description:"All questions are compulsory. (6 × 1 = 6 Marks)",questions:[{q:"In f.seek(offset, whence), what do whence = 0, whence = 1, and whence = 2 represent?",marks:1,answer:`Answer:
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

Marking Scheme: 1.5M identifying missing con.commit(), 0.5M standard keyword/cleanup fix.`,hint:"All DML queries (INSERT, UPDATE, DELETE) require con.commit()."}]}],d={paperId:r,title:i,duration:o,totalMarks:s,prerequisites:a,instructions:c,sections:l},f=()=>{const n={name:"Coder & AccoTax",address:"25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8 px-4 max-w-5xl",children:e.jsx(t,{data:d,isLoggedIn:!0,organizationDetails:n})})};export{f as default};
