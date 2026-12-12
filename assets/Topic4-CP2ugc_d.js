import{j as e}from"./vendor-react-core-B-R9HE-Z.js";import{P as t}from"./PythonQuestionPaperTemplate-CCvw-Yj0.js";import"./PrintButton-BtVxHLzj.js";import"./PythonCodeBlock-BVznkqXS.js";import"./vendor-prism-DAn--oov.js";const r="CBSE-XII-CS083-PRAC-SET-05",o="CBSE Class XII CS (083) Practical Sample Paper – Set 5: Word Replacement, Temp Binary Deletion & MySQL fetchall() Reports",i="2 Hours",s=30,a="Text File Transformation, Binary Deletion via os.replace, MySQL Reporting",c=["This CBSE Class XII Computer Science (083) Practical Sample Question Paper carries 30 Marks (Time: 2 Hours).","Section A contains 6 Objective & Viva Concept questions (1 mark each = 6 marks).","Section B contains 2 Python Practical Programming questions on File Handling and Stack (4 marks each = 8 marks).","Section C contains 2 Database Lab questions: SQL Queries & Python–MySQL Connectivity (5 marks each = 10 marks).","Section D contains 3 External Examiner Viva Voce & Output/Debugging sample questions (2 marks each = 6 marks).","Click 'Show Answer' beside any question to inspect the verified Python/SQL solution and CBSE Marking Scheme."],l=[{section:"A",type:"Objective & Viva Voce Concepts",marksPerQuestion:1,totalQuestions:6,description:"All questions are compulsory. (6 × 1 = 6 Marks)",questions:[{q:"Why cannot a record of arbitrary size simply be deleted in-place from the middle of a binary file?",marks:1,answer:`Answer:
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

Marking Scheme: 1M per correction.`,hint:"Keep non-matching records (!=), and close handles before replacing."}]}],d={paperId:r,title:o,duration:i,totalMarks:s,prerequisites:a,instructions:c,sections:l},f=()=>{const n={name:"Coder & AccoTax",address:"25(10/A) Shibtala Road, PO – N. C. Pukur, Barrackpore, Kolkata, West Bengal, India",logo:"/logo.png"};return e.jsx("div",{className:"container mx-auto py-8 px-4 max-w-5xl",children:e.jsx(t,{data:d,isLoggedIn:!0,organizationDetails:n})})};export{f as default};
