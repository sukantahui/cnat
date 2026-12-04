import{b as a,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{F as b}from"./FAQTemplate-16IfroqC.js";import{P as M}from"./PlainTextPrint-C6NaUtnE.js";import{A as k,u as w,af as E,aq as N,ab as C,aF as A,h as I,b as T,F as R,a9 as P}from"./vendor-icons-JkhsCBm6.js";const m=[{setId:1,title:"Set 1: Board Blueprint & Section-Wise Examination Mastery",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"1A1",marks:1,text:"In the CBSE Class 12 CS (083) theory paper, how many marks are allocated to Unit I: Computational Thinking and Programming - 2?",solution:`40 Marks (out of 70 total theory marks).
[Marking Scheme: 1 mark for 40 Marks.]`},{qId:"1A2",marks:1,text:"Identify the valid identifier in Python from the following: 2ndName, _score, for, pass$word",solution:`_score (identifiers can begin with an underscore, cannot begin with a digit, and cannot be keywords or contain special symbols).
[Marking Scheme: 1 mark for _score.]`},{qId:"1A3",marks:1,text:`Assertion (A): Dictionaries in Python are mutable.
Reason (R): Dictionary keys must be of immutable types.
Select the correct option:`,solution:`Both A and R are true, but R is NOT the correct explanation of A.
[Marking Scheme: 1 mark for identifying both true, but R does not explain why the dictionary itself is mutable.]`},{qId:"1A4",marks:1,text:"Which Python module must be imported to serialize and deserialize objects into a binary file?",solution:`pickle module.
[Marking Scheme: 1 mark for pickle.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"1B1",marks:2,text:`Rewrite the following Python code after removing all syntax errors. Underline each correction:
Def Check(Num)
    If Num % 2 = 0
        Print("Even")`,solution:`def Check(Num):               # Error 1: 'Def' -> 'def', missing colon (:)
    if Num % 2 == 0:          # Error 2: 'If' -> 'if', '=' -> '==', missing colon (:)
        print("Even")         # Error 3: 'Print' -> 'print'
[Marking Scheme: 0.5 mark for each corrected error, max 2 marks.]`},{qId:"1B2",marks:2,text:`Find and write the output of the following Python code:
def fun(s):
    k = len(s)
    m = ""
    for i in range(0, k):
        if s[i].isupper():
            m = m + s[i].lower()
        elif s[i].isalpha():
            m = m + s[i].upper()
        else:
            m = m + "#"
    print(m)
fun("School@2026")`,solution:`sCHOOL##2026
[Marking Scheme: 2 marks for exact output. 1 mark if partial case conversion is correct.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"1C1",marks:3,text:"Write a function 'count_vowels_words()' in Python that reads a text file 'story.txt' and counts the number of words that start with a vowel (A, E, I, O, U, a, e, i, o, u).",solution:`def count_vowels_words():
    vowels = ('a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U')
    count = 0
    with open('story.txt', 'r') as f:
        words = f.read().split()
        for w in words:
            if w[0] in vowels:
                count += 1
    print("Total words starting with vowel:", count)
[Marking Scheme: 1 mark for opening file & read, 1 mark for vowel check on w[0], 1 mark for count & print.]`},{qId:"1C2",marks:3,text:`Write functions in Python to implement a Stack containing Student Book details [BookNo, BookTitle]:
(i) Push_Book(Stk, Book): to add a book list to the stack.
(ii) Pop_Book(Stk): to remove and return a book from the stack, or display 'Underflow' if empty.`,solution:`def Push_Book(Stk, Book):
    Stk.append(Book)

def Pop_Book(Stk):
    if len(Stk) == 0:
        print("Underflow")
        return None
    else:
        return Stk.pop()
[Marking Scheme: 1.5 marks for Push_Book, 1.5 marks for Pop_Book with Underflow check.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"1D1",marks:6,text:`A pharmaceutical company 'MediCorp' has 4 blocks on its campus: Admin Block (25m, 120 computers), Lab Block (40m, 40 computers), Accounts Block (90m, 25 computers), and Warehouse (150m, 15 computers).
Distances: Admin-Lab = 40m, Admin-Accounts = 90m, Admin-Warehouse = 150m, Lab-Accounts = 60m, Lab-Warehouse = 110m, Accounts-Warehouse = 80m.
(a) Suggest the most suitable block to install the server and give reason.
(b) Suggest the best cable layout topology to connect all four blocks.
(c) Name the transmission medium that provides the highest data transfer speed between blocks.
(d) Where should repeaters and switches/hubs be installed?
(e) Which network device should be installed to connect the campus LAN to the Internet?
(f) What type of network is formed within this campus (LAN, MAN, WAN)?`,solution:`(a) Admin Block: It has the maximum number of computers (120), following the 80-20 rule to minimize network traffic.
(b) Star Topology: Connect each other block directly to the central Admin Block.
(c) Optical Fiber Cable (Fiber Optic).
(d) Switches/Hubs: Inside EVERY block. Repeater: Between Admin and Warehouse (150m > 70m) and Admin and Accounts (90m > 70m).
(e) Router (or Modem/Gateway).
(f) LAN (Local Area Network).
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:2,title:"Set 2: Pre-Board Simulation: Python Revision & SQL Relational Queries",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"2A1",marks:1,text:"What is the output of 'print([1, 2, 3] * 2)' in Python?",solution:`[1, 2, 3, 1, 2, 3] (list repetition).
[Marking Scheme: 1 mark for [1, 2, 3, 1, 2, 3].]`},{qId:"2A2",marks:1,text:"Which SQL clause is used to sort the result set in descending order?",solution:`ORDER BY column_name DESC;
[Marking Scheme: 1 mark for ORDER BY ... DESC.]`},{qId:"2A3",marks:1,text:"What does the csv.writer() method return in Python?",solution:`A writer object responsible for converting user data into delimited strings on the given file.
[Marking Scheme: 1 mark for writer object.]`},{qId:"2A4",marks:1,text:"What is the degree of a relation having 6 columns and 15 rows?",solution:`Degree = 6 (Degree represents the number of attributes/columns).
[Marking Scheme: 1 mark for 6.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"2B1",marks:2,text:"Differentiate between actual parameters and formal parameters with a Python code example.",solution:`1. Formal parameters: Variables defined in the function header (e.g. def add(a, b):)
2. Actual parameters: Values or variables passed to the function in the call statement (e.g. add(10, 20))
[Marking Scheme: 1 mark for definition/distinction, 1 mark for code example.]`},{qId:"2B2",marks:2,text:`Find the possible outputs of the following code from the given options:
import random
Color = ["RED", "GREEN", "BLUE", "YELLOW"]
BEGIN = random.randint(1, 2)
END = random.randint(BEGIN, 3)
for i in range(BEGIN, END + 1):
    print(Color[i], end="*")
Options: (i) GREEN*BLUE* (ii) RED*GREEN* (iii) GREEN*BLUE*YELLOW* (iv) BLUE*YELLOW*`,solution:`Options (i), (iii), and (iv) are possible.
BEGIN can be 1 or 2. If BEGIN=1, END can be 1, 2, 3 (GREEN*, GREEN*BLUE*, GREEN*BLUE*YELLOW*). If BEGIN=2, END can be 2, 3 (BLUE*, BLUE*YELLOW*).
Option (ii) is NOT possible because BEGIN starts at minimum 1 (GREEN), never 0 (RED).
[Marking Scheme: 2 marks for correct identification of possible outputs.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"2C1",marks:3,text:"Write a function 'update_binary_marks(roll, new_marks)' in Python to update the Marks of a student in a binary file 'student.dat' containing records in format [RollNo, SName, Marks].",solution:`import pickle

def update_binary_marks(roll, new_marks):
    found = False
    with open('student.dat', 'rb+') as f:
        try:
            while True:
                pos = f.tell()
                rec = pickle.load(f)
                if rec[0] == roll:
                    rec[2] = new_marks
                    f.seek(pos)
                    pickle.dump(rec, f)
                    found = True
                    break
        except EOFError:
            pass
    if found:
        print("Record updated!")
    else:
        print("Roll number not found!")
[Marking Scheme: 1 mark for file open & loop, 1 mark for f.tell() and f.seek(pos) update, 1 mark for found feedback.]`},{qId:"2C2",marks:3,text:"Write a function 'filter_csv_salary()' that reads 'employees.csv' and displays the Name and Salary of all employees whose Salary is greater than 60,000.",solution:`import csv

def filter_csv_salary():
    with open('employees.csv', 'r') as f:
        reader = csv.reader(f)
        header = next(reader)  # Skip header
        for row in reader:
            if float(row[2]) > 60000:
                print(f"{row[0]:<20}{row[2]}")
[Marking Scheme: 1 mark for open & csv.reader, 1 mark for condition float(row[2]) > 60000, 1 mark for output.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"2D1",marks:6,text:`Tables: HOSPITAL (PId INT, PName VARCHAR(30), Dept VARCHAR(20), DateOfAdm DATE, Charges DECIMAL(8,2))
and DOCTOR (Dept VARCHAR(20), DocName VARCHAR(30), OPD_Days VARCHAR(20))
Write SQL queries for (a) to (e) and explain output for (f):
(a) Display PName and Charges of all patients in 'ENT' department.
(b) Display all patients admitted after '2023-06-01' sorted by Charges descending.
(c) Display Dept and average Charges in each department.
(d) Display PName, Dept, and DocName using an equi-join.
(e) Increase Charges by 10% for patients in 'ICU'.
(f) What is the output of: SELECT Dept, COUNT(*) FROM HOSPITAL GROUP BY Dept HAVING COUNT(*) >= 2;`,solution:`(a) SELECT PName, Charges FROM HOSPITAL WHERE Dept = 'ENT';
(b) SELECT * FROM HOSPITAL WHERE DateOfAdm > '2023-06-01' ORDER BY Charges DESC;
(c) SELECT Dept, AVG(Charges) FROM HOSPITAL GROUP BY Dept;
(d) SELECT H.PName, H.Dept, D.DocName FROM HOSPITAL H, DOCTOR D WHERE H.Dept = D.Dept;
(e) UPDATE HOSPITAL SET Charges = Charges * 1.10 WHERE Dept = 'ICU';
(f) Displays each Dept and number of patients in that department for departments with at least 2 admitted patients.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:3,title:"Set 3: HOTS Focus: Stack Applications & Network Security",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"3A1",marks:1,text:"What protocol is used to transfer web pages securely using encryption?",solution:`HTTPS (HyperText Transfer Protocol Secure).
[Marking Scheme: 1 mark for HTTPS.]`},{qId:"3A2",marks:1,text:"What is the output of: print('Hello'[-1:-4:-1])?",solution:`oll (string slicing with negative step: index -1='o', -2='l', -3='l').
[Marking Scheme: 1 mark for 'oll'.]`},{qId:"3A3",marks:1,text:"What does the expression 'COUNT(*)' return in SQL?",solution:`Total number of rows in the table/result set including rows with NULL values.
[Marking Scheme: 1 mark for total rows including NULL.]`},{qId:"3A4",marks:1,text:"Which Python function removes and returns the last element of a list?",solution:`list.pop()
[Marking Scheme: 1 mark for pop().]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"3B1",marks:2,text:"Explain the difference between a Worm and a Trojan Horse in cyber security.",solution:`1. Worm: A self-replicating malicious program that spreads across networks without needing a host program or human action.
2. Trojan Horse: Disguises itself as legitimate/useful software but contains hidden malicious payloads; it does NOT self-replicate.
[Marking Scheme: 1 mark for Worm, 1 mark for Trojan Horse.]`},{qId:"3B2",marks:2,text:`Find the output of the following Python code:
d = {'A': 10, 'B': 20, 'C': 30}
for k in d:
    d[k] = d[k] * 2
print(d.get('B', 0), d.get('D', 100))`,solution:`40 100
[Marking Scheme: 1 mark for 40, 1 mark for 100.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"3C1",marks:3,text:"Write a function 'Push_Even(Stk, Nums)' in Python that takes a list of integers 'Nums' and pushes only even numbers onto the stack 'Stk'. Also write 'Pop_Even(Stk)'.",solution:`def Push_Even(Stk, Nums):
    for n in Nums:
        if n % 2 == 0:
            Stk.append(n)

def Pop_Even(Stk):
    if not Stk:
        print("Stack Empty")
    else:
        return Stk.pop()
[Marking Scheme: 1.5 marks for Push_Even, 1.5 marks for Pop_Even with empty check.]`},{qId:"3C2",marks:3,text:"Write a Python function 'copy_lines_without_hash()' that reads 'source.txt' and copies all lines that do NOT start with '#' into 'target.txt'.",solution:`def copy_lines_without_hash():
    with open('source.txt', 'r') as fin, open('target.txt', 'w') as fout:
        for line in fin:
            if not line.strip().startswith('#'):
                fout.write(line)
    print("Lines copied successfully!")
[Marking Scheme: 1 mark for opening both files, 1 mark for startswith('#') check, 1 mark for writing and closing.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"3D1",marks:6,text:`Tables: STORE (ItemCode INT, ItemName VARCHAR(30), Category VARCHAR(20), Price INT, SuppId INT)
and SUPPLIER (SuppId INT, SuppName VARCHAR(30), City VARCHAR(20))
Write SQL queries for (a) to (e) and explain output for (f):
(a) Display ItemName and Price of items in Category 'Stationery' with Price < 100.
(b) Display all items whose ItemName starts with 'P' and has at least 5 letters.
(c) Display Category and total stock value (SUM(Price)) for each category.
(d) Display ItemName, Price, and SuppName using an equi-join.
(e) Delete items whose Price is NULL.
(f) What is the output of: SELECT SuppName, COUNT(ItemCode) FROM STORE S, SUPPLIER P WHERE S.SuppId = P.SuppId GROUP BY P.SuppId, P.SuppName HAVING COUNT(ItemCode) > 1;`,solution:`(a) SELECT ItemName, Price FROM STORE WHERE Category = 'Stationery' AND Price < 100;
(b) SELECT * FROM STORE WHERE ItemName LIKE 'P____%';
(c) SELECT Category, SUM(Price) FROM STORE GROUP BY Category;
(d) SELECT S.ItemName, S.Price, P.SuppName FROM STORE S, SUPPLIER P WHERE S.SuppId = P.SuppId;
(e) DELETE FROM STORE WHERE Price IS NULL;
(f) Displays each supplier name and the count of items supplied by them, only for suppliers supplying more than 1 item.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:4,title:"Set 4: Full Syllabus Simulation: File Handling & Python-MySQL",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"4A1",marks:1,text:"What is the return type of cursor.fetchall() in mysql.connector?",solution:`A list of tuples.
[Marking Scheme: 1 mark for list of tuples.]`},{qId:"4A2",marks:1,text:"Which built-in Python function returns the length of a string, list, or dictionary?",solution:`len()
[Marking Scheme: 1 mark for len().]`},{qId:"4A3",marks:1,text:"In a binary file, what does f.seek(0, 2) do?",solution:`Moves the file pointer to the very end of the file (0 bytes from end).
[Marking Scheme: 1 mark for moving pointer to end of file.]`},{qId:"4A4",marks:1,text:"Which topology connects all nodes to a central device such as a hub or switch?",solution:`Star Topology.
[Marking Scheme: 1 mark for Star Topology.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"4B1",marks:2,text:`What will be the output of the following code?
def change(lst):
    for i in range(len(lst)):
        if lst[i] % 5 == 0:
            lst[i] //= 5
        else:
            lst[i] *= 2
L = [10, 13, 25, 18]
change(L)
print(L)`,solution:`[2, 26, 5, 36]
[Marking Scheme: 2 marks for exact list [2, 26, 5, 36].]`},{qId:"4B2",marks:2,text:"Differentiate between a Candidate Key and a Primary Key in DBMS.",solution:`1. Candidate Key: Any attribute (or set of attributes) capable of uniquely identifying a tuple in a relation.
2. Primary Key: The single candidate key chosen by the database designer to uniquely identify tuples in the table.
[Marking Scheme: 1 mark for Candidate Key, 1 mark for Primary Key.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"4C1",marks:3,text:"Write a Python function 'insert_book(bid, title, price)' that connects to database 'LibraryDB' and inserts a new record into table 'Book' using parameterized '%s' placeholders and commits the transaction.",solution:`import mysql.connector

def insert_book(bid, title, price):
    con = mysql.connector.connect(host='localhost', user='root', password='tiger', database='LibraryDB')
    cur = con.cursor()
    query = "INSERT INTO Book VALUES (%s, %s, %s);"
    cur.execute(query, (bid, title, price))
    con.commit()
    print("Book enrolled!")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connection, 1 mark for execute with parameters & commit, 1 mark for closing.]`},{qId:"4C2",marks:3,text:"Write a function 'search_binary_emp(eid)' that searches for an employee in binary file 'emp.dat' containing [EmpId, EName, Salary] and prints their details if found.",solution:`import pickle

def search_binary_emp(eid):
    found = False
    with open('emp.dat', 'rb') as f:
        try:
            while True:
                rec = pickle.load(f)
                if rec[0] == eid:
                    print(f"EmpId: {rec[0]}, Name: {rec[1]}, Salary: {rec[2]}")
                    found = True
                    break
        except EOFError:
            pass
    if not found:
        print("Employee ID not found!")
[Marking Scheme: 1 mark for open & while loop with EOFError, 1 mark for search match and print, 1 mark for not found.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"4D1",marks:6,text:`Table: EMPLOYEE (EmpId INT, EName VARCHAR(30), Dept VARCHAR(20), Salary INT, Commission INT)
and DEPARTMENT (Dept VARCHAR(20), Manager VARCHAR(30), Location VARCHAR(20))
Write SQL queries for (a) to (e) and explain output for (f):
(a) Display EName and Salary of employees where Commission IS NOT NULL.
(b) Display all employees whose name contains 'an' and Salary >= 50000.
(c) Display Dept and highest Salary paid in each department.
(d) Display EName, Dept, and Location using an equi-join.
(e) Update Commission to 1500 for all employees in 'Sales' whose Commission is NULL.
(f) What is the output of: SELECT Dept, AVG(Salary) FROM EMPLOYEE GROUP BY Dept HAVING AVG(Salary) > 55000;`,solution:`(a) SELECT EName, Salary FROM EMPLOYEE WHERE Commission IS NOT NULL;
(b) SELECT * FROM EMPLOYEE WHERE EName LIKE '%an%' AND Salary >= 50000;
(c) SELECT Dept, MAX(Salary) FROM EMPLOYEE GROUP BY Dept;
(d) SELECT E.EName, E.Dept, D.Location FROM EMPLOYEE E, DEPARTMENT D WHERE E.Dept = D.Dept;
(e) UPDATE EMPLOYEE SET Commission = 1500 WHERE Dept = 'Sales' AND Commission IS NULL;
(f) Displays Dept and average salary only for departments where average salary exceeds 55000.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:5,title:"Set 5: KVS Pre-Board Replica: Functions, Stack & Cyber Safety",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"5A1",marks:1,text:"Which of the following is an immutable data type in Python? (a) list (b) dict (c) tuple (d) set",solution:`(c) tuple.
[Marking Scheme: 1 mark for tuple.]`},{qId:"5A2",marks:1,text:"Which protocol is used for sending emails over the Internet?",solution:`SMTP (Simple Mail Transfer Protocol).
[Marking Scheme: 1 mark for SMTP.]`},{qId:"5A3",marks:1,text:"What does the method cursor.execute() do in Python-MySQL connectivity?",solution:`Compiles and executes the specified SQL statement on the database server.
[Marking Scheme: 1 mark for executing SQL statement.]`},{qId:"5A4",marks:1,text:"What does HTML stand for?",solution:`HyperText Markup Language.
[Marking Scheme: 1 mark for HyperText Markup Language.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"5B1",marks:2,text:"Differentiate between Phishing and Spoofing.",solution:`1. Phishing: Fraudulent attempts to obtain sensitive information (passwords, credit card numbers) by disguising as a trustworthy entity via deceptive emails/links.
2. Spoofing: An attack where an impersonator disguises identity (IP, email header, MAC address) to gain unauthorized access.
[Marking Scheme: 1 mark for Phishing, 1 mark for Spoofing.]`},{qId:"5B2",marks:2,text:`Find the output of the following Python code:
def show(x, y=10):
    x = x + y
    y = x - y
    print(x, y)
show(20)
show(15, 5)`,solution:`30 20
20 15
[Marking Scheme: 1 mark for each line of output.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"5C1",marks:3,text:`Write functions in Python to implement a stack of Customer dictionaries {'CustId': int, 'CustName': str}:
(i) Push_Customer(Stk, Cust)
(ii) Pop_Customer(Stk)`,solution:`def Push_Customer(Stk, Cust):
    Stk.append(Cust)

def Pop_Customer(Stk):
    if len(Stk) == 0:
        print("Stack is Empty (Underflow)")
        return None
    else:
        return Stk.pop()
[Marking Scheme: 1.5 marks for Push, 1.5 marks for Pop with underflow check.]`},{qId:"5C2",marks:3,text:"Write a function 'count_words_containing_ing()' in Python that reads 'notes.txt' and counts all words that end with 'ing' (case-insensitive).",solution:`def count_words_containing_ing():
    count = 0
    with open('notes.txt', 'r') as f:
        words = f.read().split()
        for w in words:
            if w.lower().endswith('ing'):
                count += 1
    print("Words ending with 'ing':", count)
[Marking Scheme: 1 mark for open & split, 1 mark for endswith('ing') check, 1 mark for count & print.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"5D1",marks:6,text:`A school campus consists of 4 blocks: Primary Block (80 computers), Middle Block (30 computers), Senior Block (110 computers), and Admin Office (15 computers).
Distances: Senior-Primary = 50m, Senior-Middle = 75m, Senior-Admin = 120m, Primary-Middle = 40m, Primary-Admin = 95m, Middle-Admin = 60m.
(a) Suggest the block where the server should be installed with reason.
(b) Suggest the cable layout topology to connect all four blocks.
(c) Name the device required inside each block to connect client computers together.
(d) Where should repeaters be installed?
(e) Which wired medium provides broadband connectivity to external branches across town?
(f) What security hardware/software should be installed to protect the school network from unauthorized internet access?`,solution:`(a) Senior Block: Has maximum computers (110), minimizing cross-network traffic (80-20 rule).
(b) Star Topology: Connect Primary, Middle, and Admin directly to Senior Block.
(c) Switch (or Hub).
(d) Repeaters: Between Senior and Admin (120m > 70m).
(e) Optical Fiber Cable (or Leased Line).
(f) Firewall (Hardware / Software firewall).
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:6,title:"Set 6: APS Pre-Board Replica: Output Analysis & Binary File CRUD",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"6A1",marks:1,text:"Which Python function from the pickle module serializes an object hierarchy to a file?",solution:`pickle.dump(object, file)
[Marking Scheme: 1 mark for pickle.dump().]`},{qId:"6A2",marks:1,text:`What is the result of evaluating 'bool("")' in Python?`,solution:`False (empty string evaluates to False in boolean context).
[Marking Scheme: 1 mark for False.]`},{qId:"6A3",marks:1,text:"In SQL, which keyword is used to eliminate duplicate rows from a query result?",solution:`DISTINCT
[Marking Scheme: 1 mark for DISTINCT.]`},{qId:"6A4",marks:1,text:"Which device modulates digital signals into analog signals for telephone line transmission?",solution:`Modem (Modulator-Demodulator).
[Marking Scheme: 1 mark for Modem.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"6B1",marks:2,text:`Find the output of the following Python code:
s = "Exam@2026"
m = ""
for i in range(len(s)):
    if s[i].isdigit():
        m += str((int(s[i]) + 1) % 10)
    elif s[i].isupper():
        m += s[i].lower()
    else:
        m += "*"
print(m)`,solution:`e***3137
[Marking Scheme: 2 marks for exact output.]`},{qId:"6B2",marks:2,text:"Differentiate between text file and binary file in Python.",solution:`1. Text File: Stores data as plain characters/strings with end-of-line translations (e.g. \\n to \\r\\n). Open with 'r', 'w'.
2. Binary File: Stores data in raw bytes exactly as represented in memory (no translations). Open with 'rb', 'wb'.
[Marking Scheme: 1 mark for text file, 1 mark for binary file.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"6C1",marks:3,text:"Write a function 'search_binary_student(roll)' in Python to search for a student by RollNo in 'student.dat' and display Name and Marks. If not found, display 'Student Not Found'.",solution:`import pickle

def search_binary_student(roll):
    found = False
    with open('student.dat', 'rb') as f:
        try:
            while True:
                r = pickle.load(f)
                if r[0] == roll:
                    print(f"Found: Name={r[1]}, Marks={r[2]}")
                    found = True
                    break
        except EOFError:
            pass
    if not found:
        print("Student Not Found")
[Marking Scheme: 1 mark for open & while True with EOFError, 1 mark for roll matching & print, 1 mark for not found.]`},{qId:"6C2",marks:3,text:"Write a function 'count_upper_lines()' in Python to count and display the number of lines in a text file 'data.txt' that begin with an uppercase alphabet.",solution:`def count_upper_lines():
    count = 0
    with open('data.txt', 'r') as f:
        for line in f:
            stripped = line.strip()
            if stripped and stripped[0].isupper():
                count += 1
    print("Lines starting with uppercase:", count)
[Marking Scheme: 1 mark for open & line loop, 1 mark for stripped[0].isupper() check, 1 mark for count & print.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"6D1",marks:6,text:`Table: FLIGHT (FlightNo VARCHAR(10), Airline VARCHAR(20), Origin VARCHAR(20), Dest VARCHAR(20), Fare INT)
and PILOT (FlightNo VARCHAR(10), PilotName VARCHAR(30), Experience INT)
Write SQL queries for (a) to (e) and explain output for (f):
(a) Display FlightNo, Origin, and Dest for flights with Fare between 3000 and 7000.
(b) Display all flights departing from 'Kolkata' operated by 'IndiGo'.
(c) Display Airline and average Fare for each airline.
(d) Display FlightNo, Airline, and PilotName using an equi-join.
(e) Increase Fare by 500 for flights flying to 'Delhi'.
(f) What is the output of: SELECT Origin, COUNT(*) FROM FLIGHT GROUP BY Origin HAVING COUNT(*) >= 2;`,solution:`(a) SELECT FlightNo, Origin, Dest FROM FLIGHT WHERE Fare BETWEEN 3000 AND 7000;
(b) SELECT * FROM FLIGHT WHERE Origin = 'Kolkata' AND Airline = 'IndiGo';
(c) SELECT Airline, AVG(Fare) FROM FLIGHT GROUP BY Airline;
(d) SELECT F.FlightNo, F.Airline, P.PilotName FROM FLIGHT F, PILOT P WHERE F.FlightNo = P.FlightNo;
(e) UPDATE FLIGHT SET Fare = Fare + 500 WHERE Dest = 'Delhi';
(f) Displays each Origin and count of departing flights for origins with 2 or more departing flights.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:7,title:"Set 7: National Board Simulation: CSV Processing & SQL Joins",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"7A1",marks:1,text:"What does the 'with open(...) as f:' construct in Python guarantee?",solution:`Automatic resource management (the file is guaranteed to be closed even if exceptions occur).
[Marking Scheme: 1 mark for automatic file closing.]`},{qId:"7A2",marks:1,text:"What is the cardinality of a relation having 4 columns and 20 rows?",solution:`Cardinality = 20 (Cardinality is the total number of tuples/rows).
[Marking Scheme: 1 mark for 20.]`},{qId:"7A3",marks:1,text:"Which SQL operator checks for pattern matching using wildcard symbols % and _?",solution:`The LIKE operator.
[Marking Scheme: 1 mark for LIKE.]`},{qId:"7A4",marks:1,text:"Which transmission medium uses light pulses to transmit data through thin glass strands?",solution:`Optical Fiber Cable.
[Marking Scheme: 1 mark for Optical Fiber.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"7B1",marks:2,text:"Explain the difference between write() and writelines() methods in Python file handling.",solution:`1. write(string): Writes a single string to the file.
2. writelines(list_of_strings): Writes a list/sequence of strings to the file without adding extra line breaks.
[Marking Scheme: 1 mark for write, 1 mark for writelines.]`},{qId:"7B2",marks:2,text:`Find the output of the following Python code:
def calc(a, b=5):
    return a * 2 + b
print(calc(10))
print(calc(4, 2))`,solution:`25
10
[Marking Scheme: 1 mark for 25, 1 mark for 10.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"7C1",marks:3,text:"Write a function 'add_member_csv(mid, name, plan)' that appends a new member record to a CSV file 'members.csv'. Ensure proper handling of newline.",solution:`import csv

def add_member_csv(mid, name, plan):
    with open('members.csv', 'a', newline='') as f:
        writer = csv.writer(f)
        writer.writerow([mid, name, plan])
    print("Member record appended!")
[Marking Scheme: 1 mark for open with 'a' and newline='', 1 mark for csv.writer & writerow(), 1 mark for clean closing.]`},{qId:"7C2",marks:3,text:"Write a function 'Push_3Multiple(Stk, Arr)' that takes a list of integers 'Arr' and pushes all numbers that are divisible by 3 onto the stack 'Stk'. Also write 'Pop_Element(Stk)'.",solution:`def Push_3Multiple(Stk, Arr):
    for num in Arr:
        if num % 3 == 0:
            Stk.append(num)

def Pop_Element(Stk):
    if not Stk:
        print("Empty Stack")
    else:
        return Stk.pop()
[Marking Scheme: 1.5 marks for Push_3Multiple, 1.5 marks for Pop_Element with empty check.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"7D1",marks:6,text:`Table: STUDENT (RollNo INT, Name VARCHAR(30), StreamId INT, Marks DECIMAL(5,2))
and STREAM (StreamId INT, StreamName VARCHAR(20), TeacherIncharge VARCHAR(30))
Write SQL statements for (a) to (e) and explain output for (f):
(a) Display Name and Marks of students in StreamId 101 with Marks >= 80.
(b) Display all students whose Name ends with 'Roy'.
(c) Display StreamName and count of students enrolled in each stream.
(d) Display Name, StreamName, and TeacherIncharge using an equi-join.
(e) Delete students whose Marks IS NULL.
(f) What is the output of: SELECT StreamId, AVG(Marks) FROM STUDENT GROUP BY StreamId HAVING AVG(Marks) > 75;`,solution:`(a) SELECT Name, Marks FROM STUDENT WHERE StreamId = 101 AND Marks >= 80;
(b) SELECT * FROM STUDENT WHERE Name LIKE '%Roy';
(c) SELECT T.StreamName, COUNT(S.RollNo) FROM STUDENT S, STREAM T WHERE S.StreamId = T.StreamId GROUP BY T.StreamId, T.StreamName;
(d) SELECT S.Name, T.StreamName, T.TeacherIncharge FROM STUDENT S, STREAM T WHERE S.StreamId = T.StreamId;
(e) DELETE FROM STUDENT WHERE Marks IS NULL;
(f) Displays StreamId and average marks for streams having an average score strictly above 75.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:8,title:"Set 8: Full Board Mock: Recursion, Web Protocols & RDBMS Integrity",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"8A1",marks:1,text:"Which SQL constraint ensures that all values in a column are distinct and not empty?",solution:`PRIMARY KEY (combines UNIQUE and NOT NULL).
[Marking Scheme: 1 mark for PRIMARY KEY.]`},{qId:"8A2",marks:1,text:"What is the default mode when opening a file using Python open()?",solution:`'r' (read mode in text format).
[Marking Scheme: 1 mark for 'r'.]`},{qId:"8A3",marks:1,text:"Which network device amplifies and regenerates attenuated signals over long distances?",solution:`Repeater.
[Marking Scheme: 1 mark for Repeater.]`},{qId:"8A4",marks:1,text:"What data structure operates on the Last-In-First-Out (LIFO) principle?",solution:`Stack.
[Marking Scheme: 1 mark for Stack.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"8B1",marks:2,text:"Explain the difference between local scope and global scope in Python with a small example.",solution:`1. Local scope: Variables created inside a function; accessible only within that function.
2. Global scope: Variables created in the main body of the script; accessible throughout the module.
[Marking Scheme: 1 mark for definitions, 1 mark for example.]`},{qId:"8B2",marks:2,text:`Find the output of the following code:
def test(p, q=20):
    p = p + q
    q = p - q
    return p * q
print(test(10))
print(test(5, 5))`,solution:`300
50
[Marking Scheme: 1 mark for 300, 1 mark for 50.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"8C1",marks:3,text:"Write a function 'count_digits_in_file()' in Python that reads 'report.txt' and counts the total number of digits (0-9) present in the file.",solution:`def count_digits_in_file():
    count = 0
    with open('report.txt', 'r') as f:
        content = f.read()
        for ch in content:
            if ch.isdigit():
                count += 1
    print("Total digits:", count)
[Marking Scheme: 1 mark for open & read, 1 mark for ch.isdigit() check, 1 mark for count & print.]`},{qId:"8C2",marks:3,text:"Write a function 'Push_Cities(Stk, Cities)' in Python that takes a list of city names 'Cities' and pushes only those cities having more than 5 characters onto the stack 'Stk'.",solution:`def Push_Cities(Stk, Cities):
    for city in Cities:
        if len(city) > 5:
            Stk.append(city)

def Pop_City(Stk):
    if not Stk:
        print("Stack Empty")
    else:
        return Stk.pop()
[Marking Scheme: 1.5 marks for Push_Cities with len > 5, 1.5 marks for Pop_City with underflow check.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"8D1",marks:6,text:`A business organization has 4 blocks: Main Block (90 computers), Tech Block (45 computers), Finance Block (25 computers), and HR Block (15 computers).
Distances: Main-Tech = 60m, Main-Finance = 110m, Main-HR = 140m, Tech-Finance = 55m, Tech-HR = 85m, Finance-HR = 40m.
(a) In which block should the server be placed and why?
(b) Suggest the best topology for interconnecting all four blocks.
(c) Name the device installed in each block to connect computers locally.
(d) Where should repeaters be installed?
(e) Suggest a communication medium for connecting remote branches across the state.
(f) What service allows employees to access their desktop remotely over the network (e.g. Telnet/SSH)?`,solution:`(a) Main Block: It houses the maximum number of computers (90), reducing overall inter-block network traffic.
(b) Star Topology: Connect Tech, Finance, and HR directly to Main Block.
(c) Switch (or Hub).
(d) Repeaters: Between Main and Finance (110m > 70m) and Main and HR (140m > 70m).
(e) WAN communication medium: Satellite link or Leased Optical Fiber Line.
(f) SSH (Secure Shell) or Telnet / Remote Desktop.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:9,title:"Set 9: Pre-Board Countdown: Tracing Tables & Binary File Deletion",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"9A1",marks:1,text:"What does the expression '10 // 3' evaluate to in Python?",solution:`3 (integer floor division).
[Marking Scheme: 1 mark for 3.]`},{qId:"9A2",marks:1,text:"Which SQL command is used to permanently remove a table and its structure from a database?",solution:`DROP TABLE table_name;
[Marking Scheme: 1 mark for DROP TABLE.]`},{qId:"9A3",marks:1,text:"What exception is raised when trying to pop an item from an empty stack in standard terminology?",solution:`Stack Underflow.
[Marking Scheme: 1 mark for Underflow.]`},{qId:"9A4",marks:1,text:"Which protocol is responsible for resolving domain names into IP addresses?",solution:`DNS (Domain Name System).
[Marking Scheme: 1 mark for DNS.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"9B1",marks:2,text:"What is the difference between TRUNCATE and DELETE in SQL?",solution:`1. DELETE is a DML command that removes tuples row-by-row and can be filtered with a WHERE clause.
2. TRUNCATE is a DDL command that rapidly deallocates all table data pages and cannot take a WHERE clause.
[Marking Scheme: 1 mark for DELETE, 1 mark for TRUNCATE.]`},{qId:"9B2",marks:2,text:`Find the output of the following Python code:
def scramble(text):
    out = ""
    for i in range(len(text)):
        if i % 2 == 0:
            out += text[i].upper()
        else:
            out += text[i].lower()
    print(out)
scramble("python")`,solution:`PyThOn
[Marking Scheme: 2 marks for exact output.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"9C1",marks:3,text:"Write a function 'delete_binary_student(roll)' in Python to delete a student record from 'student.dat' using a temporary file strategy.",solution:`import pickle, os

def delete_binary_student(roll):
    found = False
    with open('student.dat', 'rb') as fin, open('temp.dat', 'wb') as fout:
        try:
            while True:
                rec = pickle.load(fin)
                if rec[0] == roll:
                    found = True
                else:
                    pickle.dump(rec, fout)
        except EOFError:
            pass
    os.remove('student.dat')
    os.rename('temp.dat', 'student.dat')
    if found:
        print("Record deleted!")
    else:
        print("Roll not found!")
[Marking Scheme: 1 mark for open fin and fout, 1 mark for copying non-matching records, 1 mark for remove/rename and feedback.]`},{qId:"9C2",marks:3,text:"Write a function 'count_lines_with_this()' in Python that reads 'content.txt' and displays all lines that contain the word 'this' (case-insensitive) along with total count.",solution:`def count_lines_with_this():
    count = 0
    with open('content.txt', 'r') as f:
        for line in f:
            if 'this' in line.lower():
                print(line.strip())
                count += 1
    print("Total matching lines:", count)
[Marking Scheme: 1 mark for file open & line loop, 1 mark for 'this' in line.lower() check, 1 mark for count & print.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"9D1",marks:6,text:`Tables: PRODUCT (PCode INT, PName VARCHAR(30), Category VARCHAR(20), Price DECIMAL(8,2))
and INVENTORY (PCode INT, Stock INT, ReorderLevel INT)
Write SQL queries for (a) to (e) and explain output for (f):
(a) Display PName and Price of products with Price between 500 and 2000.
(b) Display all products whose Category is either 'Cosmetics' or 'Perfumes'.
(c) Display Category and average Price in each category.
(d) Display PName, Category, and Stock using an equi-join.
(e) Update Price by adding 50 for items with Stock < 10.
(f) What is the output of: SELECT Category, COUNT(*) FROM PRODUCT GROUP BY Category HAVING COUNT(*) >= 2;`,solution:`(a) SELECT PName, Price FROM PRODUCT WHERE Price BETWEEN 500 AND 2000;
(b) SELECT * FROM PRODUCT WHERE Category IN ('Cosmetics', 'Perfumes');
(c) SELECT Category, AVG(Price) FROM PRODUCT GROUP BY Category;
(d) SELECT P.PName, P.Category, I.Stock FROM PRODUCT P, INVENTORY I WHERE P.PCode = I.PCode;
(e) UPDATE PRODUCT P, INVENTORY I SET P.Price = P.Price + 50 WHERE P.PCode = I.PCode AND I.Stock < 10;
(f) Displays Category and count of products for categories that have at least 2 distinct products.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:10,title:"Set 10: Centum Master Mock: Complete 70-Mark Pre-Board Simulation",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"10A1",marks:1,text:"Which of the following creates an empty set in Python? (a) {} (b) set() (c) [] (d) ()",solution:`(b) set() (empty {} creates an empty dictionary).
[Marking Scheme: 1 mark for set().]`},{qId:"10A2",marks:1,text:"What does the SQL command 'ALTER TABLE' do?",solution:`Modifies the structure/schema of an existing table (add column, drop column, modify data type).
[Marking Scheme: 1 mark for altering table structure.]`},{qId:"10A3",marks:1,text:"In Python-MySQL connectivity, which method is used to retrieve the next single row from the cursor?",solution:`cur.fetchone()
[Marking Scheme: 1 mark for fetchone().]`},{qId:"10A4",marks:1,text:"What is the primary function of a Gateway in computer networking?",solution:`Connects two completely different networks that use different communication protocols.
[Marking Scheme: 1 mark for protocol conversion / connecting different networks.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"10B1",marks:2,text:`Find the output of the following Python code:
def update_val(x):
    x[0] = x[0] * 2
    x.append(50)
num = [10, 20, 30]
update_val(num)
print(num)`,solution:`[20, 20, 30, 50] (lists are mutable; modifications reflect in caller).
[Marking Scheme: 2 marks for exact output.]`},{qId:"10B2",marks:2,text:"Differentiate between a Hub and a Switch in computer networking.",solution:`1. Hub: Broadcasts incoming data packets to ALL connected ports indiscriminately (Layer 1 physical device, collision prone).
2. Switch: Unicasts data packets specifically to the destination port using MAC address table (Layer 2 intelligent device).
[Marking Scheme: 1 mark for Hub broadcast, 1 mark for Switch unicast.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"10C1",marks:3,text:`Write functions in Python to implement a stack of Employee IDs [EmpId]:
(i) Push_Id(Stk, Eid): pushes Eid onto Stk.
(ii) Pop_Id(Stk): pops and displays the topmost Eid, or displays 'Underflow' if empty.`,solution:`def Push_Id(Stk, Eid):
    Stk.append(Eid)

def Pop_Id(Stk):
    if len(Stk) == 0:
        print("Underflow")
    else:
        print("Popped ID:", Stk.pop())
[Marking Scheme: 1.5 marks for Push_Id, 1.5 marks for Pop_Id with underflow check.]`},{qId:"10C2",marks:3,text:"Write a function 'display_long_words()' in Python to read a text file 'essay.txt' and display all words that have more than 6 letters.",solution:`def display_long_words():
    with open('essay.txt', 'r') as f:
        words = f.read().split()
        for w in words:
            if len(w) > 6:
                print(w)
[Marking Scheme: 1 mark for open & split, 1 mark for len(w) > 6 check, 1 mark for print.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"10D1",marks:6,text:`University Campus Layout Problem:
Four Blocks: Science Block (140 computers), Arts Block (50 computers), Commerce Block (30 computers), and Admin Block (10 computers).
Distances: Science-Arts = 45m, Science-Commerce = 85m, Science-Admin = 130m, Arts-Commerce = 50m, Arts-Admin = 95m, Commerce-Admin = 60m.
(a) Where should the main campus server be installed and why?
(b) Suggest the most suitable cable layout topology.
(c) What transmission medium should be used to link the blocks for gigabit speeds?
(d) Where should repeaters and switches be placed?
(e) Name the network security measure to prevent unauthorized internet infiltration.
(f) What type of network is created within this 500m campus?`,solution:`(a) Science Block: Has the maximum computers (140), minimizing cross-block network traffic (80-20 rule).
(b) Star Topology: Connect Arts, Commerce, and Admin directly to Science Block.
(c) Optical Fiber Cable (Fiber Optic).
(d) Switches: In EVERY block. Repeaters: Between Science and Commerce (85m > 70m) and Science and Admin (130m > 70m).
(e) Firewall (Hardware / Software firewall).
(f) LAN (Local Area Network).
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]}],q=[{id:1,question:"What is the total time allocated for writing the CBSE Class 12 Computer Science theory paper?",options:["2 Hours (120 Mins)","2.5 Hours (150 Mins)","3 Hours (180 Mins)","3.5 Hours (210 Mins)"],correctAnswer:2,explanation:"The annual board theory examination is scheduled for exactly 3 hours (180 minutes)."},{id:2,question:"How many questions are there in total in the CBSE Class 12 CS 083 theory paper?",options:["25 Questions","30 Questions","35 Questions","40 Questions"],correctAnswer:2,explanation:"The paper contains exactly 35 questions distributed across Sections A to E."},{id:3,question:"How many marks are allocated to Section A (MCQs)?",options:["10 Marks","14 Marks","18 Marks","20 Marks"],correctAnswer:2,explanation:"Section A consists of 18 questions of 1 mark each (Total = 18 Marks)."},{id:4,question:"Which section contains 5-mark Long Answer questions?",options:["Section B","Section C","Section D","Section E"],correctAnswer:2,explanation:"Section D contains 2 questions of 5 marks each (Total = 10 Marks)."},{id:5,question:"Which section contains the 4-mark Case-Based questions?",options:["Section B","Section C","Section D","Section E"],correctAnswer:3,explanation:"Section E contains 3 case-based questions of 4 marks each (Total = 12 Marks)."},{id:6,question:"In Section B (2-mark questions), what type of problems are most common?",options:["Full stack implementation","Output prediction and syntax error correction","Network design case studies","Essay questions"],correctAnswer:1,explanation:"Section B focuses on output tracing, loop dry runs, and syntax debugging."},{id:7,question:"In Section C (3-mark questions), what are the two standard programming topics?",options:["Text file handling and Stack LIFO implementation","HTML web page design and CSS styling","Hardware assembling and BIOS setup","Binary search and sorting algorithms"],correctAnswer:0,explanation:"Section C reliably tests Text file processing and Stack push/pop algorithms."},{id:8,question:"What are the two anchor 5-mark questions in Section D?",options:["Binary file handling (pickle) and Multi-Table SQL queries","Cyber law theory and HTML forms","Python recursion and Networking OSI model","Dictionary algorithms and CSV plots"],correctAnswer:0,explanation:"Section D features Binary File CRUD (5M) and Complex SQL relational queries (5M)."},{id:9,question:"What is the recommended strategy for the initial 15-minute reading time (10:15 - 10:30 AM)?",options:["Start writing code immediately","Analyze Section E campus network layout, select optional choices, and plan section order","Check phone messages","Sleep"],correctAnswer:1,explanation:"Use the reading period to analyze case studies and select preferred internal choice options."},{id:10,question:"What rule should be followed when writing corrected code in Section B syntax debugging?",options:["Write only the line numbers","Rewrite the complete corrected code and underline every correction made","Write only the corrected keywords","Delete the code"],correctAnswer:1,explanation:"CBSE marking schemes require rewriting the complete program with corrections underlined."},{id:11,question:"Does CBSE award partial marks if a program has minor syntax errors but correct overall logic?",options:["Yes, CBSE follows positive step-marking rubrics","No, zero marks are given for any syntax error","Only in practicals","Only for private candidates"],correctAnswer:0,explanation:"CBSE grading strictly follows step-marking, awarding marks for each correct construct."},{id:12,question:"What is the best way to handle dry-run trace tables during the exam?",options:["Write trace tables on the desk","Draw neat trace tables in pencil on the right-hand margin / rough work area","Never draw trace tables","Write them in the main answer space"],correctAnswer:1,explanation:"Keep trace tables neatly in the rough margin so the final answer remains clean."},{id:13,question:"Why should students attempt all 10 sample question paper sets in this module?",options:["To build speed, precision, and confidence under 45-minute timed examination conditions","To memorize answers","Because CBSE repeats the exact same paper","To avoid studying practicals"],correctAnswer:0,explanation:"Timed practice builds exam stamina and eliminates avoidable deduction errors."},{id:14,question:"In Python stack implementation, what condition defines Stack Underflow?",options:["len(Stk) == 0","len(Stk) > 100","Stk is None","Stk.pop() == 0"],correctAnswer:0,explanation:"When len(Stk) == 0, attempting to pop results in an Underflow condition."},{id:15,question:"In text file processing, which method splits an entire file's text into individual words?",options:["f.read().split()","f.readline()","f.splitlines()","f.words()"],correctAnswer:0,explanation:"f.read().split() reads the file content as a single string and splits on whitespace."},{id:16,question:"What exception is handled when reading sequential records from a binary file using pickle.load()?",options:["FileNotFoundError","EOFError","IndexError","ValueError"],correctAnswer:1,explanation:"EOFError signals the end of the binary stream."},{id:17,question:"In Section E network layout problems, which block should house the server?",options:["The block with the maximum computers","The block with the fewest computers","Always the entrance gate","Any random block"],correctAnswer:0,explanation:"Applying the 80-20 rule, placing the server in the block with max computers minimizes cross-traffic."},{id:18,question:"When is a Repeater needed in a campus network layout?",options:["Whenever the distance between buildings exceeds 70 to 80 meters","Only when wireless is used","Whenever distance is less than 10 meters","Never"],correctAnswer:0,explanation:"Signal attenuation over copper cables requires repeaters when distance exceeds 70-80 meters."},{id:19,question:"What device is required inside EVERY block to network computers locally?",options:["Hub or Switch","Repeater","Modem","Firewall"],correctAnswer:0,explanation:"A Hub or Switch connects individual workstation nodes within each block."},{id:20,question:"In SQL equi-joins, what connects the common attributes in the WHERE clause?",options:["Equality operator '='","LIKE operator","IN operator","BETWEEN operator"],correctAnswer:0,explanation:"Equi-joins match common primary/foreign key columns using equality (T1.id = T2.id)."},{id:21,question:"What should you check if an INSERT query in Python-MySQL connectivity executes without errors but leaves the table unchanged?",options:["Check whether con.commit() was called","Check whether the monitor is on","Check whether Python is installed","Check whether table has columns"],correctAnswer:0,explanation:"Without con.commit(), modifications remain in uncommitted buffer memory."},{id:22,question:"What is the recommended buffer time to leave for final revision at the end of the 3-hour exam?",options:["10 to 15 minutes","0 minutes","60 minutes","45 minutes"],correctAnswer:0,explanation:"10-15 minutes allows checking question numbering, variable spelling, and quote closures."},{id:23,question:"How should question sub-parts be labeled in the answer sheet?",options:["Clearly in the left margin with question number and sub-part (e.g. Q31(a))","Hidden inside paragraphs","Without any labels","At the bottom of the last page"],correctAnswer:0,explanation:"Clear labeling in the margin ensures evaluators easily award step marks."},{id:24,question:"What is the total mark contribution of Section C and Section D combined?",options:["15 + 10 = 25 Marks","10 Marks","40 Marks","18 Marks"],correctAnswer:0,explanation:"Section C (15M) + Section D (10M) = 25 Marks of core programming and SQL."},{id:25,question:"What mindset does Master Teacher Sukanta Hui advise for scoring 100/100?",options:["Calm confidence, systematic time allocation, and strict adherence to marking rubrics","Rushing through without checking","Leaving questions blank","Guessing all answers"],correctAnswer:0,explanation:"Disciplined time management, neat presentation, and positive step-marking awareness guarantee centum scores."}],D=`================================================================================\r
CBSE CLASS 12 COMPUTER SCIENCE (SUBJECT CODE 083)\r
SEGMENT 7: EXAMINATION MASTERY (MODULE 1)\r
TOPIC 15: SAMPLE QUESTION PAPER (10 SETS · 20 MARKS EACH)\r
GUIDANCE BY: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
EXAMINATION BLUEPRINT & STRUCTURE (45 MINUTES PER SET · 20 MARKS TOTAL):\r
- Section A: 4 Questions × 1 Mark = 4 Marks (MCQs, Assertion-Reasoning, Token identification)\r
- Section B: 2 Questions × 2 Marks = 4 Marks (Syntax error correction & Output prediction)\r
- Section C: 2 Questions × 3 Marks = 6 Marks (Text File Word/Line Filter & Linear Stack Operations)\r
- Section D: 1 Question × 6 Marks = 6 Marks (Comprehensive Case Study: Campus Network Layout or Relational SQL)\r
\r
SCOPE OF SYLLABUS FOR THIS MODULE (TOPICS 0 TO 14 ONLY):\r
- Official CBSE Examination Pattern: 70 Marks Theory, 35 Questions, 5 Sections (A to E)\r
- Section A Strategies: Rapid MCQ solving, Assertion-Reasoning evaluation method\r
- Section B Strategies: Trace tables for loops, spotting 4 intentional syntax errors\r
- Section C Strategies: Text file handling functions with 'with open()', Stack LIFO append/pop\r
- Section D Strategies: Binary file in-place update with seek/tell, multi-table SQL queries\r
- Section E Strategies: Campus network layout, server block (80-20 rule), switch/repeater criteria\r
- Marking Scheme Nuances: Step-marking rubrics, presentation guidelines, time management plan\r
\r
MASTER TEACHER SUKANTA HUI'S GOLDEN RULES FOR 100/100 IN CBSE COMPUTER SCIENCE:\r
1. TIME MANAGEMENT: Section A (30m), Section B (30m), Section C (45m), Section D (40m), Section E (25m), Revision (10m).\r
2. PRESENTATION: Always rewrite the entire program in code correction and underline corrections.\r
3. DRY-RUN TABLES: Keep pencil trace tables in the rough margin; write only final output in the main space.\r
4. COMMITS & QUOTES: In SQL, enclose strings/dates in quotes; in Python-MySQL, never forget con.commit().\r
5. NEVER LEAVE BLANKS: Step-marking rewards every correct line of code or formula written.\r
\r
================================================================================\r
END OF REVISION SHEET · 10 SAMPLE SETS · CODER & ACCOTAX BARRACKPORE\r
================================================================================`;function W(){const[d,S]=a.useState(1),[g,u]=a.useState({}),[s,h]=a.useState(2700),[c,r]=a.useState(!1);a.useEffect(()=>{let t=null;return c&&s>0?t=setInterval(()=>{h(n=>n-1)},1e3):s===0&&r(!1),()=>clearInterval(t)},[c,s]);const i=m.find(t=>t.setId===d)||m[0],x=t=>{u(n=>({...n,[t]:!n[t]}))},p=()=>{r(!1),h(2700)},y=t=>{const n=Math.floor(t/60),o=t%60;return`${n.toString().padStart(2,"0")}:${o.toString().padStart(2,"0")}`};return e.jsxs("div",{className:"dark bg-slate-900 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:[e.jsxs("header",{className:"border-b border-slate-700/60 pb-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-sky-400 mb-2",children:[e.jsx(k,{className:"w-7 h-7"}),e.jsx("span",{className:"text-xs font-bold tracking-widest uppercase bg-sky-950/80 px-2.5 py-1 rounded-md border border-sky-800/60",children:"Segment 7: Examination Mastery · Module Assessment"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold text-white tracking-tight",children:"Sample Question Paper (10 Sets · 20 Marks Each)"}),e.jsx("p",{className:"mt-2 text-base text-slate-400 max-w-4xl leading-relaxed",children:"CBSE Class XII Computer Science (083) Solved Sample Papers & Suggested Mock Sets. Complete each timed 45-minute examination paper under rigorous exam conditions with collapsible CBSE model marking schemes."})]}),e.jsx("section",{className:"bg-gradient-to-r from-sky-950/60 via-indigo-950/40 to-slate-900 border border-sky-800/50 rounded-xl p-6",children:e.jsxs("div",{className:"flex items-start space-x-4",children:[e.jsx("div",{className:"w-12 h-12 rounded-full bg-sky-600/30 border border-sky-400/40 flex items-center justify-center flex-shrink-0 text-sky-300 font-bold text-lg",children:"SH"}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx("h2",{className:"text-lg font-bold text-white",children:"Master Teacher Guidance · Sukanta Hui"}),e.jsx("span",{className:"text-xs bg-sky-900/80 text-sky-300 px-2.5 py-0.5 rounded-full border border-sky-700/60",children:"Coder & AccoTax, Barrackpore"})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:'"Welcome to the Grand Examination Simulation of Segment 7. These 10 full-board simulation sets test the complete breadth of the CBSE Class 12 Computer Science (083) curriculum. Time yourself strictly for 45 minutes per 20-mark set. Review each step-marking rubric to understand how examiners evaluate syntax, trace tables, and function signatures."'})]})]})}),e.jsxs("section",{className:"bg-slate-800/80 border border-slate-700 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-lg",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx(w,{className:"w-6 h-6 text-amber-400 animate-pulse"}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs uppercase tracking-wider text-slate-400 font-semibold",children:"Timed Mock Test"}),e.jsx("div",{className:"text-3xl font-mono font-bold text-amber-300",children:y(s)})]})]}),e.jsxs("div",{className:"flex items-center space-x-3",children:[c?e.jsxs("button",{onClick:()=>r(!1),className:"flex items-center space-x-2 bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-md shadow-amber-950",children:[e.jsx(N,{className:"w-4 h-4"}),e.jsx("span",{children:"Pause"})]}):e.jsxs("button",{onClick:()=>r(!0),className:"flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-md shadow-emerald-950",children:[e.jsx(E,{className:"w-4 h-4"}),e.jsx("span",{children:"Start Timer"})]}),e.jsxs("button",{onClick:p,className:"flex items-center space-x-2 bg-slate-700 hover:bg-slate-600 text-slate-200 px-4 py-2 rounded-lg font-semibold text-sm transition-all",children:[e.jsx(C,{className:"w-4 h-4"}),e.jsx("span",{children:"Reset (45 min)"})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center space-x-2",children:[e.jsx(k,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Select Question Paper Set (10 Sets · 20 Marks Each)"})]}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:["Current: ",i.title]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-2",children:m.map(t=>e.jsxs("button",{onClick:()=>{S(t.setId),u({}),p()},className:`py-2.5 px-3 rounded-lg text-xs font-bold transition-all text-center border ${d===t.setId?"bg-sky-600 text-white border-sky-400 shadow-lg shadow-sky-900/50":"bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700/80 hover:text-white"}`,children:["Set ",t.setId]},t.setId))})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-6",children:[e.jsxs("div",{className:"border-b border-slate-700/80 pb-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("h2",{className:"text-2xl font-extrabold text-white",children:i.title}),e.jsxs("div",{className:"flex items-center space-x-3 text-sm",children:[e.jsxs("span",{className:"bg-sky-950/80 text-sky-300 border border-sky-800 px-3 py-1 rounded-full font-semibold",children:["Time: ",i.timeLimit," Mins"]}),e.jsxs("span",{className:"bg-emerald-950/80 text-emerald-300 border border-emerald-800 px-3 py-1 rounded-full font-semibold",children:["Max Marks: ",i.maxMarks]})]})]}),e.jsxs("p",{className:"mt-2 text-xs text-slate-400 italic",children:["General Instructions: ",i.instructions]})]}),e.jsx("div",{className:"space-y-8",children:i.sections.map((t,n)=>e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-base font-bold text-sky-400 bg-slate-900/80 px-4 py-2 rounded-lg border border-slate-700/80",children:t.sectionName}),e.jsx("div",{className:"space-y-4 pl-1 sm:pl-2",children:t.questions.map(o=>{const f=`${i.setId}_${o.qId}`,l=!!g[f];return e.jsxs("div",{className:"bg-slate-900/90 border border-slate-700/90 rounded-lg p-4 space-y-3 shadow-sm hover:border-slate-600 transition-colors",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"flex items-start space-x-3",children:[e.jsxs("span",{className:"text-xs font-bold font-mono bg-sky-950 text-sky-400 border border-sky-800/60 px-2 py-0.5 rounded mt-0.5",children:["Q",o.qId]}),e.jsx("div",{className:"text-sm text-slate-200 font-medium whitespace-pre-line leading-relaxed",children:o.text})]}),e.jsxs("span",{className:"text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded flex-shrink-0",children:[o.marks,"M"]})]}),e.jsx("div",{className:"pt-2 border-t border-slate-800 flex justify-end",children:e.jsxs("button",{onClick:()=>x(f),className:"flex items-center space-x-1.5 text-xs text-sky-400 hover:text-sky-300 font-semibold py-1 px-2.5 rounded bg-sky-950/40 hover:bg-sky-900/60 border border-sky-800/40 transition-colors",children:[e.jsx("span",{children:l?"Hide Model Solution":"View Model Solution"}),l?e.jsx(A,{className:"w-3.5 h-3.5"}):e.jsx(I,{className:"w-3.5 h-3.5"})]})}),l&&e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded p-4 text-xs font-mono text-emerald-300 whitespace-pre-line leading-relaxed",children:[e.jsxs("div",{className:"text-amber-400 font-bold mb-1 font-sans flex items-center space-x-1",children:[e.jsx(T,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"CBSE Marking Scheme & Solution:"})]}),o.solution]})]},o.qId)})})]},n))})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(R,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Download All 10 Sets in Printable Format"})]})}),e.jsx(M,{content:D,filename:"CBSE_Class12_CS_Examination_Mastery_Sample_Paper_10_Sets.txt"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-white",children:[e.jsx(P,{className:"w-6 h-6 text-indigo-400"}),e.jsx("h2",{className:"text-2xl font-bold",children:"Exam Readiness & Assessment Questions (25 Questions)"})]}),e.jsx(b,{questions:q,title:"Board Examination Mastery Strategy & Marking Nuances"})]})]})}export{W as default};
