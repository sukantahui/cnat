import{b as s,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{F as x}from"./FAQTemplate-16IfroqC.js";import{P as M}from"./PlainTextPrint-C6NaUtnE.js";import{dl as g,u as w,af as b,an as T,ab as I,A,aD as C,h as N,b as R,F as P,a9 as D}from"./vendor-icons-C-6Ij7BC.js";const d=[{setId:1,title:"Set 1: Practical Lab Test: Text Files, Stack Operations & SQL DDL",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"1A1",marks:1,text:"In the 30-mark CBSE practical examination, how many marks are allocated to the Python programming lab test problem?",solution:`8 Marks.
[Marking Scheme: 1 mark for 8 Marks.]`},{qId:"1A2",marks:1,text:"Which Python file handling method returns the current byte position of the file pointer?",solution:`f.tell()
[Marking Scheme: 1 mark for f.tell().]`},{qId:"1A3",marks:1,text:"What condition indicates 'Stack Underflow' in a Python list-based stack implementation?",solution:`len(stk) == 0 (or not stk).
[Marking Scheme: 1 mark for len(stk) == 0.]`},{qId:"1A4",marks:1,text:"Which SQL constraint establishes a relationship between a child table column and a parent table primary key?",solution:`FOREIGN KEY (REFERENCES parent_table(key)).
[Marking Scheme: 1 mark for FOREIGN KEY.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"1B1",marks:2,text:`Viva Voce: Why is 'newline=""' specified when opening a CSV file for writing with csv.writer in Python 3 on Windows?`,solution:`In Python 3 on Windows, open() in text mode translates '\\n' to '\\r\\n'. By default, csv.writer also terminates rows with '\\r\\n', producing redundant carriage returns that appear as empty lines. Passing newline='' disables this translation.
[Marking Scheme: 2 marks for explaining \\r\\n translation and empty line prevention.]`},{qId:"1B2",marks:2,text:"Write a Python function to test whether an open MySQL connection 'con' is currently active and authenticated.",solution:`if con.is_connected():
    print("Connection active!")
else:
    print("Connection closed!")
[Marking Scheme: 2 marks for is_connected() check.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"1C1",marks:3,text:"Write a Python practical program 'analyze_vowels()' that reads 'passage.txt' and displays the frequency of each vowel (A, E, I, O, U) case-insensitively.",solution:`def analyze_vowels():
    vowels = {'a': 0, 'e': 0, 'i': 0, 'o': 0, 'u': 0}
    with open('passage.txt', 'r') as f:
        text = f.read().lower()
        for ch in text:
            if ch in vowels:
                vowels[ch] += 1
    for v, count in vowels.items():
        print(f"{v.upper()}: {count}")
[Marking Scheme: 1 mark for file open & read, 1 mark for vowel counting, 1 mark for output.]`},{qId:"1C2",marks:3,text:"Write a Python function 'Push_Even_Numbers(stk, num_list)' to push all even integers from 'num_list' onto the stack 'stk', and 'Pop_Number(stk)' to pop and display the topmost number.",solution:`def Push_Even_Numbers(stk, num_list):
    for num in num_list:
        if num % 2 == 0:
            stk.append(num)

def Pop_Number(stk):
    if len(stk) == 0:
        print("Stack Underflow")
    else:
        print("Popped:", stk.pop())
[Marking Scheme: 1.5 marks for Push with even condition, 1.5 marks for Pop with underflow check.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"1D1",marks:6,text:`Table: PRODUCT (PCode INT PRIMARY KEY, PName VARCHAR(30) NOT NULL, Category VARCHAR(20), Price DECIMAL(8,2), Stock INT)
(a) Write SQL query to create the above table with primary key.
(b) Insert a record: (101, 'Optical Mouse', 'Hardware', 450.00, 30).
(c) Display PName and Price of products with Price between 200 and 1000.
(d) Increase Price by 15% for all products in 'Hardware' category.
(e) Display Category and total stock value (SUM(Price * Stock)) for each category.
(f) What is the output of: SELECT Category, COUNT(*) FROM PRODUCT GROUP BY Category HAVING COUNT(*) >= 2;`,solution:`(a) CREATE TABLE PRODUCT (
    PCode INT PRIMARY KEY,
    PName VARCHAR(30) NOT NULL,
    Category VARCHAR(20),
    Price DECIMAL(8,2),
    Stock INT
);
(b) INSERT INTO PRODUCT VALUES (101, 'Optical Mouse', 'Hardware', 450.00, 30);
(c) SELECT PName, Price FROM PRODUCT WHERE Price BETWEEN 200 AND 1000;
(d) UPDATE PRODUCT SET Price = Price * 1.15 WHERE Category = 'Hardware';
(e) SELECT Category, SUM(Price * Stock) FROM PRODUCT GROUP BY Category;
(f) Displays Category and count of products for categories containing at least 2 distinct products.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:2,title:"Set 2: Practical Lab Test: Binary Files, CSV Processing & SQL Joins",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"2A1",marks:1,text:"Which function in the pickle module serializes an object and writes it to an open binary file?",solution:`pickle.dump(object, file_handle)
[Marking Scheme: 1 mark for pickle.dump().]`},{qId:"2A2",marks:1,text:"What exception is raised when reading past the end of a binary file using pickle.load()?",solution:`EOFError (End of File Error).
[Marking Scheme: 1 mark for EOFError.]`},{qId:"2A3",marks:1,text:"How many marks are allocated to the Viva Voce section of the CBSE Class 12 CS practical exam?",solution:`3 Marks.
[Marking Scheme: 1 mark for 3 Marks.]`},{qId:"2A4",marks:1,text:"What does the cursor.rowcount property contain after executing an UPDATE statement?",solution:`The number of rows modified by the UPDATE statement.
[Marking Scheme: 1 mark for number of modified rows.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"2B1",marks:2,text:"Viva Voce: Differentiate between f.seek() and f.tell() in Python file handling.",solution:`1. f.tell(): Returns the current byte position of the file read/write pointer as an integer.
2. f.seek(offset, whence): Repositions the file pointer to the specified byte offset from the reference point whence.
[Marking Scheme: 1 mark for tell(), 1 mark for seek().]`},{qId:"2B2",marks:2,text:"Write a Python code snippet to iterate directly over a MySQL cursor without calling fetchall().",solution:`cur.execute("SELECT * FROM Student;")
for row in cur:
    print(row)
[Marking Scheme: 2 marks for direct cursor iteration.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"2C1",marks:3,text:"Write a Python function 'search_binary_student(roll)' that searches for a student in 'student.dat' containing [RollNo, SName, Marks] and displays their details, or 'Not Found'.",solution:`import pickle

def search_binary_student(roll):
    found = False
    with open('student.dat', 'rb') as f:
        try:
            while True:
                rec = pickle.load(f)
                if rec[0] == roll:
                    print(f"Found: Name={rec[1]}, Marks={rec[2]}")
                    found = True
                    break
        except EOFError:
            pass
    if not found:
        print("Student Not Found")
[Marking Scheme: 1 mark for file open & loop, 1 mark for roll matching & print, 1 mark for not found.]`},{qId:"2C2",marks:3,text:"Write a Python function 'filter_csv_stream(target_stream)' that reads 'students.csv' and prints RollNo and Name of students in target_stream.",solution:`import csv

def filter_csv_stream(target_stream):
    with open('students.csv', 'r') as f:
        reader = csv.reader(f)
        header = next(reader)
        for r in reader:
            if r[2].upper() == target_stream.upper():
                print(f"{r[0]:<10}{r[1]}")
[Marking Scheme: 1 mark for open & next(reader), 1 mark for stream matching, 1 mark for output.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"2D1",marks:6,text:`Tables: EMPLOYEE (EmpId INT PRIMARY KEY, EName VARCHAR(30), DeptId INT, Salary INT)
and DEPARTMENT (DeptId INT PRIMARY KEY, DeptName VARCHAR(20), Location VARCHAR(20))
Write SQL queries for (a) to (e) and explain output for (f):
(a) Display EName and Salary of employees whose Salary > 50000.
(b) Display all employees whose name starts with 'S'.
(c) Display DeptId and average Salary in each department.
(d) Display EName, DeptName, and Location using an equi-join.
(e) Delete employees whose Salary IS NULL.
(f) What is the output of: SELECT DeptName, COUNT(*) FROM EMPLOYEE E, DEPARTMENT D WHERE E.DeptId = D.DeptId GROUP BY D.DeptId, D.DeptName HAVING COUNT(*) >= 2;`,solution:`(a) SELECT EName, Salary FROM EMPLOYEE WHERE Salary > 50000;
(b) SELECT * FROM EMPLOYEE WHERE EName LIKE 'S%';
(c) SELECT DeptId, AVG(Salary) FROM EMPLOYEE GROUP BY DeptId;
(d) SELECT E.EName, D.DeptName, D.Location FROM EMPLOYEE E, DEPARTMENT D WHERE E.DeptId = D.DeptId;
(e) DELETE FROM EMPLOYEE WHERE Salary IS NULL;
(f) Displays each DeptName and count of employees for departments with at least 2 staff members.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:3,title:"Set 3: Practical Lab Test: In-Place Binary Update & Parameterized SQL",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"3A1",marks:1,text:"In file handling, which mode opens a binary file for both reading and writing?",solution:`'rb+' (or 'wb+', 'ab+').
[Marking Scheme: 1 mark for 'rb+'.]`},{qId:"3A2",marks:1,text:"Which Python function in the os module is used to delete an existing file from disk?",solution:`os.remove(path)
[Marking Scheme: 1 mark for os.remove().]`},{qId:"3A3",marks:1,text:"Why must con.commit() be called after executing an INSERT query in Python-MySQL connectivity?",solution:`To permanently write transactional modifications to disk (transactions are not autocommitted by default).
[Marking Scheme: 1 mark for saving changes permanently.]`},{qId:"3A4",marks:1,text:"What is the degree of a relation having 5 columns and 12 rows?",solution:`Degree = 5.
[Marking Scheme: 1 mark for 5.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"3B1",marks:2,text:"Viva Voce: Why is using '%s' placeholders in mysql.connector better than using Python f-strings?",solution:`Parameterized queries with '%s' separate SQL instructions from user data, preventing SQL Injection attacks and ensuring automatic quoting and data escaping by the driver.
[Marking Scheme: 2 marks for SQL injection prevention and auto-escaping.]`},{qId:"3B2",marks:2,text:"Write a Python snippet to demonstrate the PEEK operation on a stack 'stk'.",solution:`def peek(stk):
    if len(stk) == 0:
        return None
    return stk[-1]
[Marking Scheme: 2 marks for stk[-1] with empty check.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"3C1",marks:3,text:"Write a Python function 'update_marks_binary(roll, new_marks)' to locate a student by RollNo in 'student.dat' and update their marks in-place using seek() and tell().",solution:`import pickle

def update_marks_binary(roll, new_marks):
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
                    print("Updated!")
                    break
        except EOFError:
            pass
    if not found:
        print("Not found!")
[Marking Scheme: 1 mark for open & tell(), 1 mark for seek(pos) and pickle.dump, 1 mark for feedback.]`},{qId:"3C2",marks:3,text:"Write a Python function 'add_student_mysql(roll, name, marks)' that inserts a new student into MySQL table 'Student' using parameterized placeholders and commits the transaction.",solution:`import mysql.connector

def add_student_mysql(roll, name, marks):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='SchoolDB')
    cur = con.cursor()
    query = "INSERT INTO Student VALUES (%s, %s, %s);"
    cur.execute(query, (roll, name, marks))
    con.commit()
    print(f"Enrolled! Rows affected: {cur.rowcount}")
    cur.close(); con.close()
[Marking Scheme: 1 mark for connection, 1 mark for execute with parameters & commit, 1 mark for closing.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"3D1",marks:6,text:`Table: BOOK (BookId INT PRIMARY KEY, Title VARCHAR(40), Author VARCHAR(30), Price DECIMAL(6,2), Status VARCHAR(15))
Write SQL queries for (a) to (e) and explain output for (f):
(a) Create the table BOOK with BookId as PRIMARY KEY.
(b) Display all books whose Price is between 300 and 800.
(c) Display Title and Price of books whose Author's name contains 'Sharma'.
(d) Update Status to 'Issued' for BookId 105.
(e) Delete all books whose Status is 'Discarded'.
(f) What is the output of: SELECT Status, COUNT(*) FROM BOOK GROUP BY Status;`,solution:`(a) CREATE TABLE BOOK (
    BookId INT PRIMARY KEY,
    Title VARCHAR(40),
    Author VARCHAR(30),
    Price DECIMAL(6,2),
    Status VARCHAR(15)
);
(b) SELECT * FROM BOOK WHERE Price BETWEEN 300 AND 800;
(c) SELECT Title, Price FROM BOOK WHERE Author LIKE '%Sharma%';
(d) UPDATE BOOK SET Status = 'Issued' WHERE BookId = 105;
(e) DELETE FROM BOOK WHERE Status = 'Discarded';
(f) Displays each Status and count of books in that status category.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:4,title:"Set 4: Practical Lab Test: Line Filter, Record Stack & SQL Aggregates",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"4A1",marks:1,text:"What does the method cursor.fetchall() return if the query matched 0 rows?",solution:`An empty list: []
[Marking Scheme: 1 mark for empty list [].]`},{qId:"4A2",marks:1,text:"Which SQL clause is used to filter records prior to grouping?",solution:`WHERE clause.
[Marking Scheme: 1 mark for WHERE.]`},{qId:"4A3",marks:1,text:"How many marks are allocated to the Practical Report File (Notebook) in the CBSE CS practical exam?",solution:`7 Marks.
[Marking Scheme: 1 mark for 7 Marks.]`},{qId:"4A4",marks:1,text:"What is the return type of cursor.fetchone() when data is retrieved?",solution:`A tuple (containing column values).
[Marking Scheme: 1 mark for tuple.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"4B1",marks:2,text:"Viva Voce: What is the difference between a Hub and a Switch in computer networking?",solution:`1. Hub: Broadcasts data packets to all ports blindly (Layer 1 physical device, shares bandwidth).
2. Switch: Unicasts data packets specifically to the destination port using hardware MAC addresses (Layer 2 intelligent device).
[Marking Scheme: 1 mark for Hub, 1 mark for Switch.]`},{qId:"4B2",marks:2,text:"Write a Python function to check if a stack 'stk' is empty and return True or False.",solution:`def is_empty(stk):
    return len(stk) == 0
[Marking Scheme: 2 marks for len(stk) == 0.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"4C1",marks:3,text:"Write a Python program 'copy_lines_starting_with_a()' that reads 'input.txt' and copies all lines starting with 'A' or 'a' into 'output.txt'.",solution:`def copy_lines_starting_with_a():
    count = 0
    with open('input.txt', 'r') as fin, open('output.txt', 'w') as fout:
        for line in fin:
            if line.strip().lower().startswith('a'):
                fout.write(line)
                count += 1
    print(f"Copied {count} lines!")
[Marking Scheme: 1 mark for open fin/fout, 1 mark for startswith('a') check, 1 mark for write & print.]`},{qId:"4C2",marks:3,text:`Write functions in Python to implement a stack of Book records [BookNo, Title, Price]:
(i) Push_Book(stk, book)
(ii) Pop_Book(stk)`,solution:`def Push_Book(stk, book):
    stk.append(book)

def Pop_Book(stk):
    if len(stk) == 0:
        print("Stack Underflow")
        return None
    return stk.pop()
[Marking Scheme: 1.5 marks for Push, 1.5 marks for Pop with underflow check.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"4D1",marks:6,text:`Table: FLIGHT (FlightNo VARCHAR(10) PRIMARY KEY, Origin VARCHAR(20), Dest VARCHAR(20), Fare INT, Seats INT)
Write SQL queries for (a) to (e) and explain output for (f):
(a) Display FlightNo and Fare for flights flying from 'Kolkata' to 'Bengaluru'.
(b) Display all flights with Seats > 0 ordered by Fare ascending.
(c) Display Origin and average Fare for each origin.
(d) Increase Fare by 8% for flights departing from 'Mumbai'.
(e) Delete flights where Seats = 0.
(f) What is the output of: SELECT Dest, COUNT(*) FROM FLIGHT GROUP BY Dest HAVING COUNT(*) > 1;`,solution:`(a) SELECT FlightNo, Fare FROM FLIGHT WHERE Origin = 'Kolkata' AND Dest = 'Bengaluru';
(b) SELECT * FROM FLIGHT WHERE Seats > 0 ORDER BY Fare ASC;
(c) SELECT Origin, AVG(Fare) FROM FLIGHT GROUP BY Origin;
(d) UPDATE FLIGHT SET Fare = Fare * 1.08 WHERE Origin = 'Mumbai';
(e) DELETE FROM FLIGHT WHERE Seats = 0;
(f) Displays Dest and count of arriving flights for destinations serviced by more than 1 flight.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:5,title:"Set 5: Practical Lab Test: Word Counter, Temp Deletion & MySQL Display",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"5A1",marks:1,text:"What does the expression 'text.split()' do in Python?",solution:`Splits a string into a list of words using whitespace as delimiter.
[Marking Scheme: 1 mark for splitting into list of words.]`},{qId:"5A2",marks:1,text:"Which SQL operator checks if an attribute value matches an item in a given list?",solution:`The IN operator.
[Marking Scheme: 1 mark for IN.]`},{qId:"5A3",marks:1,text:"How many marks are allocated to the Capstone Project in the CBSE practical exam?",solution:`8 Marks.
[Marking Scheme: 1 mark for 8 Marks.]`},{qId:"5A4",marks:1,text:"What does connection.rollback() do?",solution:`Cancels all uncommitted changes in the current database transaction.
[Marking Scheme: 1 mark for cancelling uncommitted changes.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"5B1",marks:2,text:"Viva Voce: Explain the difference between mutable and immutable data types in Python with examples.",solution:`1. Mutable: Value can be modified in-place without changing object identity (e.g. list, dict, set).
2. Immutable: Value cannot be altered in-place; modifications create new objects (e.g. int, float, str, tuple).
[Marking Scheme: 1 mark for mutable, 1 mark for immutable.]`},{qId:"5B2",marks:2,text:"Write a Python snippet to format and print table headers with width specification.",solution:`print(f"{'Roll':<10}{'Name':<25}{'Marks':>8}")
print("-" * 45)
[Marking Scheme: 2 marks for formatted string with width specifiers.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"5C1",marks:3,text:"Write a Python function 'delete_student_binary(target_roll)' that removes a record from 'student.dat' using a temporary file strategy.",solution:`import pickle, os

def delete_student_binary(target_roll):
    found = False
    with open('student.dat', 'rb') as fin, open('temp.dat', 'wb') as fout:
        try:
            while True:
                rec = pickle.load(fin)
                if rec[0] == target_roll:
                    found = True
                else:
                    pickle.dump(rec, fout)
        except EOFError:
            pass
    os.remove('student.dat')
    os.rename('temp.dat', 'student.dat')
    print("Deleted!" if found else "Not found!")
[Marking Scheme: 1 mark for open fin/fout, 1 mark for copying non-target records, 1 mark for remove/rename.]`},{qId:"5C2",marks:3,text:"Write a Python function 'display_students_mysql()' that connects to 'SchoolDB' and prints all students in tabular form.",solution:`import mysql.connector

def display_students_mysql():
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='SchoolDB')
    cur = con.cursor()
    cur.execute("SELECT RollNo, SName, Marks FROM Student;")
    for r in cur.fetchall():
        print(f"{r[0]:<10}{r[1]:<25}{r[2]:>8.2f}")
    cur.close(); con.close()
[Marking Scheme: 1 mark for connect, 1 mark for query & fetchall(), 1 mark for formatted print & close.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"5D1",marks:6,text:`Table: ACCOUNT (AccNo INT PRIMARY KEY, CustName VARCHAR(30), AccType VARCHAR(15), Balance DECIMAL(12,2))
Write SQL statements for (a) to (e) and explain output for (f):
(a) Display CustName and Balance of accounts where AccType is 'Savings'.
(b) Display all accounts having Balance between 50000 and 200000.
(c) Display AccType and total balance held in each account type.
(d) Credit 5% interest to Balance for all 'Savings' accounts.
(e) Delete accounts having Balance = 0.
(f) What is the output of: SELECT AccType, AVG(Balance) FROM ACCOUNT GROUP BY AccType HAVING AVG(Balance) > 60000;`,solution:`(a) SELECT CustName, Balance FROM ACCOUNT WHERE AccType = 'Savings';
(b) SELECT * FROM ACCOUNT WHERE Balance BETWEEN 50000 AND 200000;
(c) SELECT AccType, SUM(Balance) FROM ACCOUNT GROUP BY AccType;
(d) UPDATE ACCOUNT SET Balance = Balance * 1.05 WHERE AccType = 'Savings';
(e) DELETE FROM ACCOUNT WHERE Balance = 0;
(f) Displays AccType and average balance for account types where average balance exceeds 60000.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:6,title:"Set 6: Practical Lab Test: CSV Aggregation, Custom Stack & Equi-Joins",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"6A1",marks:1,text:"Which parameter in csv.writer determines the column separator character?",solution:`delimiter (e.g. delimiter=';')
[Marking Scheme: 1 mark for delimiter.]`},{qId:"6A2",marks:1,text:"What does the expression 'stk[-1]' evaluate to on a non-empty list stack?",solution:`The topmost element of the stack (without removing it).
[Marking Scheme: 1 mark for topmost element.]`},{qId:"6A3",marks:1,text:"Table A has Degree 4, Table B has Degree 3. What is the Degree of their Cartesian product?",solution:`Degree = 4 + 3 = 7 columns.
[Marking Scheme: 1 mark for 7.]`},{qId:"6A4",marks:1,text:"What does cur.lastrowid contain in mysql.connector?",solution:`The AUTO_INCREMENT ID of the last inserted record.
[Marking Scheme: 1 mark for last AUTO_INCREMENT ID.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"6B1",marks:2,text:"Viva Voce: What is the difference between WHERE and HAVING in SQL?",solution:`1. WHERE filters individual rows before grouping and cannot contain aggregate functions.
2. HAVING filters groups after GROUP BY and can contain aggregate functions.
[Marking Scheme: 1 mark for WHERE, 1 mark for HAVING.]`},{qId:"6B2",marks:2,text:"Write a Python snippet to skip the header line when reading a CSV file.",solution:`reader = csv.reader(f)
header = next(reader)
[Marking Scheme: 2 marks for next(reader).]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"6C1",marks:3,text:"Write a Python function 'aggregate_csv_department(dept_name)' that reads 'emp.csv' and computes the total salary of employees in dept_name.",solution:`import csv

def aggregate_csv_department(dept_name):
    total = 0.0
    with open('emp.csv', 'r') as f:
        reader = csv.reader(f)
        header = next(reader)
        for row in reader:
            if row[2].upper() == dept_name.upper():
                total += float(row[3])
    print(f"Total salary in {dept_name}: Rs. {total}")
[Marking Scheme: 1 mark for open & next(), 1 mark for float casting & sum, 1 mark for print.]`},{qId:"6C2",marks:3,text:`Write functions in Python to implement a stack of City names:
(i) Push_City(stk, city): pushes city onto stack.
(ii) Pop_City(stk): pops and displays city or 'Underflow'.`,solution:`def Push_City(stk, city):
    stk.append(city)

def Pop_City(stk):
    if not stk:
        print("Underflow")
    else:
        print("Popped:", stk.pop())
[Marking Scheme: 1.5 marks for Push, 1.5 marks for Pop with underflow check.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"6D1",marks:6,text:`Tables: PATIENT (PId INT PRIMARY KEY, PName VARCHAR(30), DeptId INT, Bill DECIMAL(8,2))
and WARD (DeptId INT PRIMARY KEY, DeptName VARCHAR(20), Floor INT)
Write SQL queries for (a) to (e) and explain output for (f):
(a) Display PName and Bill of patients with Bill > 15000.
(b) Display all patients admitted in DeptId 101 or 102.
(c) Display DeptId and average Bill in each department.
(d) Display PName, DeptName, and Floor using an equi-join.
(e) Delete patients whose Bill IS NULL.
(f) What is the output of: SELECT DeptName, COUNT(*) FROM PATIENT P, WARD W WHERE P.DeptId = W.DeptId GROUP BY W.DeptId, W.DeptName HAVING COUNT(*) >= 2;`,solution:`(a) SELECT PName, Bill FROM PATIENT WHERE Bill > 15000;
(b) SELECT * FROM PATIENT WHERE DeptId IN (101, 102);
(c) SELECT DeptId, AVG(Bill) FROM PATIENT GROUP BY DeptId;
(d) SELECT P.PName, W.DeptName, W.Floor FROM PATIENT P, WARD W WHERE P.DeptId = W.DeptId;
(e) DELETE FROM PATIENT WHERE Bill IS NULL;
(f) Displays DeptName and count of patients for wards having at least 2 patients.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:7,title:"Set 7: Practical Lab Test: Word Replacer, Binary Key Search & MySQL Parameterized",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"7A1",marks:1,text:"Which placeholder character is used in mysql.connector for parameterized queries?",solution:`'%s'
[Marking Scheme: 1 mark for '%s'.]`},{qId:"7A2",marks:1,text:"What does the expression 'f.read()' return?",solution:`The entire file contents as a single string.
[Marking Scheme: 1 mark for single string of entire file contents.]`},{qId:"7A3",marks:1,text:"Which SQL clause sorts query results in ascending order by default?",solution:`ORDER BY
[Marking Scheme: 1 mark for ORDER BY.]`},{qId:"7A4",marks:1,text:"What exception is raised when popping from an empty Python list?",solution:`IndexError (pop from empty list).
[Marking Scheme: 1 mark for IndexError.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"7B1",marks:2,text:"Viva Voce: What is the difference between a Candidate Key and a Primary Key?",solution:`1. Candidate Key: Any attribute (or set of attributes) capable of uniquely identifying a record in a relation.
2. Primary Key: The single chosen candidate key used by the database system as the primary unique identifier.
[Marking Scheme: 1 mark for Candidate Key, 1 mark for Primary Key.]`},{qId:"7B2",marks:2,text:"Write a Python snippet to open a binary file 'data.dat' and serialize a dictionary {'id': 101, 'name': 'Raj'} into it.",solution:`import pickle
with open('data.dat', 'wb') as f:
    pickle.dump({'id': 101, 'name': 'Raj'}, f)
[Marking Scheme: 2 marks for pickle.dump with 'wb'.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"7C1",marks:3,text:"Write a Python program 'replace_word_in_file(filename, old_w, new_w)' that replaces all occurrences of old_w with new_w and saves into 'updated_' + filename.",solution:`def replace_word_in_file(filename, old_w, new_w):
    with open(filename, 'r') as f:
        content = f.read()
    modified = content.replace(old_w, new_w)
    with open('updated_' + filename, 'w') as f:
        f.write(modified)
    print("File updated!")
[Marking Scheme: 1 mark for read, 1 mark for replace, 1 mark for write.]`},{qId:"7C2",marks:3,text:"Write a Python function 'delete_member_mysql(mid)' that deletes a member record from table 'Member' in MySQL and confirms rowcount.",solution:`import mysql.connector

def delete_member_mysql(mid):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='ClubDB')
    cur = con.cursor()
    cur.execute("DELETE FROM Member WHERE MemId = %s;", (mid,))
    con.commit()
    print(f"{cur.rowcount} member(s) removed!")
    cur.close(); con.close()
[Marking Scheme: 1 mark for connect, 1 mark for DELETE with parameter & commit, 1 mark for rowcount & close.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"7D1",marks:6,text:`Table: ITEM (ItemCode INT PRIMARY KEY, ItemName VARCHAR(30), Price DECIMAL(8,2), Stock INT)
Write SQL statements for (a) to (e) and explain output for (f):
(a) Display ItemName and Price of items where Price > 500.
(b) Display all items whose ItemName ends with 's'.
(c) Display total inventory value: SUM(Price * Stock).
(d) Increase Price by 10 for all items having Stock < 15.
(e) Delete items where Stock = 0.
(f) What is the output of: SELECT MIN(Price), MAX(Price) FROM ITEM;`,solution:`(a) SELECT ItemName, Price FROM ITEM WHERE Price > 500;
(b) SELECT * FROM ITEM WHERE ItemName LIKE '%s';
(c) SELECT SUM(Price * Stock) FROM ITEM;
(d) UPDATE ITEM SET Price = Price + 10 WHERE Stock < 15;
(e) DELETE FROM ITEM WHERE Stock = 0;
(f) Displays the lowest price and highest price among all items.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:8,title:"Set 8: Practical Lab Test: Vowel Lines, Binary Modification & Group Queries",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"8A1",marks:1,text:"What does the method f.seek(0, 0) do?",solution:`Rewinds the file pointer to the beginning of the file.
[Marking Scheme: 1 mark for rewinding to beginning.]`},{qId:"8A2",marks:1,text:"What does COUNT(column_name) do when encountering NULL values?",solution:`It ignores NULL values and counts only non-null entries.
[Marking Scheme: 1 mark for ignoring NULL values.]`},{qId:"8A3",marks:1,text:"In Python, which function converts an object to a string representation?",solution:`str()
[Marking Scheme: 1 mark for str().]`},{qId:"8A4",marks:1,text:"What is the primary characteristic of a Stack data structure?",solution:`Last-In-First-Out (LIFO).
[Marking Scheme: 1 mark for LIFO.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"8B1",marks:2,text:"Viva Voce: What is the difference between COUNT(*) and COUNT(DISTINCT column)?",solution:`1. COUNT(*): Counts all rows in the table including duplicates and NULLs.
2. COUNT(DISTINCT column): Counts only unique, non-duplicate, non-null values in that column.
[Marking Scheme: 1 mark for COUNT(*), 1 mark for COUNT(DISTINCT).]`},{qId:"8B2",marks:2,text:"Write a Python snippet to catch a database exception in mysql.connector.",solution:`try:
    cur.execute("SELECT * FROM NonExistentTable;")
except mysql.connector.Error as err:
    print(f"Database Error [{err.errno}]: {err.msg}")
[Marking Scheme: 2 marks for try-except catching mysql.connector.Error.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"8C1",marks:3,text:"Write a Python function 'count_vowel_lines()' that reads 'lines.txt' and counts all lines starting with a vowel.",solution:`def count_vowel_lines():
    vowels = ('a', 'e', 'i', 'o', 'u')
    count = 0
    with open('lines.txt', 'r') as f:
        for line in f:
            stripped = line.strip()
            if stripped and stripped[0].lower() in vowels:
                count += 1
    print("Lines starting with vowel:", count)
[Marking Scheme: 1 mark for open & loop, 1 mark for vowel check, 1 mark for count & print.]`},{qId:"8C2",marks:3,text:"Write a Python function 'Push_Multiples_Of_5(stk, nums)' to push all multiples of 5 onto stack 'stk', and 'Pop_Item(stk)' to pop with Underflow check.",solution:`def Push_Multiples_Of_5(stk, nums):
    for n in nums:
        if n % 5 == 0:
            stk.append(n)

def Pop_Item(stk):
    if len(stk) == 0:
        print("Stack Underflow")
    else:
        return stk.pop()
[Marking Scheme: 1.5 marks for Push, 1.5 marks for Pop with underflow check.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"8D1",marks:6,text:`Table: FACULTY (FacId INT PRIMARY KEY, FName VARCHAR(30), Dept VARCHAR(20), Salary INT, Experience INT)
Write SQL statements for (a) to (e) and explain output for (f):
(a) Display FName and Salary of faculty with Experience > 10.
(b) Display all faculty in 'Computer Science' or 'Physics'.
(c) Display Dept and average Experience of faculty in each department.
(d) Increase Salary by 10% for faculty with Experience >= 15.
(e) Delete faculty whose Salary IS NULL.
(f) What is the output of: SELECT Dept, MAX(Salary) FROM FACULTY GROUP BY Dept HAVING MAX(Salary) > 70000;`,solution:`(a) SELECT FName, Salary FROM FACULTY WHERE Experience > 10;
(b) SELECT * FROM FACULTY WHERE Dept IN ('Computer Science', 'Physics');
(c) SELECT Dept, AVG(Experience) FROM FACULTY GROUP BY Dept;
(d) UPDATE FACULTY SET Salary = Salary * 1.10 WHERE Experience >= 15;
(e) DELETE FROM FACULTY WHERE Salary IS NULL;
(f) Displays Dept and maximum salary for departments where maximum salary exceeds 70000.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:9,title:"Set 9: Practical Lab Test: Character Filter, Binary Search & SQL Subqueries",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"9A1",marks:1,text:"What does the expression 'f.readline()' return in Python?",solution:`A single line from the file as a string, including the trailing newline character '\\n'.
[Marking Scheme: 1 mark for single line as string.]`},{qId:"9A2",marks:1,text:"What does the method 'csv.reader()' return in Python?",solution:`A reader object which iterates over lines in the given CSV file.
[Marking Scheme: 1 mark for reader object.]`},{qId:"9A3",marks:1,text:"Table R has 5 rows and Table S has 3 rows. What is the Cardinality of R × S?",solution:`Cardinality = 5 * 3 = 15 rows.
[Marking Scheme: 1 mark for 15.]`},{qId:"9A4",marks:1,text:"What is the return type of connection.cursor() in mysql.connector?",solution:`A Cursor object.
[Marking Scheme: 1 mark for Cursor object.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"9B1",marks:2,text:"Viva Voce: Why must both cursor and connection be closed in Python database scripts?",solution:`Closing cursors and connections frees database server memory buffers, releases client operating system sockets, and prevents connection exhaustion on the MySQL server daemon.
[Marking Scheme: 2 marks for resource release and connection pool explanation.]`},{qId:"9B2",marks:2,text:"Write a Python snippet to read and print all records from 'student.dat' using pickle.load().",solution:`import pickle
with open('student.dat', 'rb') as f:
    try:
        while True:
            print(pickle.load(f))
    except EOFError:
        pass
[Marking Scheme: 2 marks for pickle.load with while True & EOFError.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"9C1",marks:3,text:"Write a Python function 'count_alphabets_digits()' that reads 'sample.txt' and displays total count of alphabets and total count of digits.",solution:`def count_alphabets_digits():
    alpha, digit = 0, 0
    with open('sample.txt', 'r') as f:
        content = f.read()
        for ch in content:
            if ch.isalpha(): alpha += 1
            elif ch.isdigit(): digit += 1
    print(f"Alphabets: {alpha}, Digits: {digit}")
[Marking Scheme: 1 mark for open & read, 1 mark for isalpha/isdigit counters, 1 mark for print.]`},{qId:"9C2",marks:3,text:"Write a Python function 'update_salary_mysql(eid, hike_percent)' that updates employee salary in MySQL table 'Employee' and commits.",solution:`import mysql.connector

def update_salary_mysql(eid, hike_percent):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='CompanyDB')
    cur = con.cursor()
    factor = 1 + (hike_percent / 100)
    cur.execute("UPDATE Employee SET Salary = Salary * %s WHERE EmpId = %s;", (factor, eid))
    con.commit()
    print("Salary updated!")
    cur.close(); con.close()
[Marking Scheme: 1 mark for connect, 1 mark for UPDATE with parameters & commit, 1 mark for close.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"9D1",marks:6,text:`Tables: ORDERS (OrderId INT PRIMARY KEY, CustId INT, Amount DECIMAL(10,2), OrderDate DATE)
and CUSTOMER (CustId INT PRIMARY KEY, CustName VARCHAR(30), City VARCHAR(20))
Write SQL statements for (a) to (e) and explain output for (f):
(a) Display CustName, OrderId, and Amount using an equi-join.
(b) Display all orders with Amount > 5000 placed in 2023.
(c) Display City and count of customers residing in that city.
(d) Display highest and lowest order Amount in ORDERS table.
(e) Delete orders placed before '2022-01-01'.
(f) What is the output of: SELECT CustId, SUM(Amount) FROM ORDERS GROUP BY CustId HAVING COUNT(*) >= 2;`,solution:`(a) SELECT C.CustName, O.OrderId, O.Amount FROM CUSTOMER C, ORDERS O WHERE C.CustId = O.CustId;
(b) SELECT * FROM ORDERS WHERE Amount > 5000 AND OrderDate BETWEEN '2023-01-01' AND '2023-12-31';
(c) SELECT City, COUNT(*) FROM CUSTOMER GROUP BY City;
(d) SELECT MAX(Amount), MIN(Amount) FROM ORDERS;
(e) DELETE FROM ORDERS WHERE OrderDate < '2022-01-01';
(f) Displays CustId and total order spend for customers who placed 2 or more orders.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:10,title:"Set 10: Grand Practical Lab & Capstone Viva Voce Simulation",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"10A1",marks:1,text:"What does the expression 'pickle.load(f)' return when reading a serialized list?",solution:`The deserialized Python list object.
[Marking Scheme: 1 mark for deserialized Python list object.]`},{qId:"10A2",marks:1,text:"Which SQL command is used to add a new column to an existing database table?",solution:`ALTER TABLE table_name ADD column_name data_type;
[Marking Scheme: 1 mark for ALTER TABLE ... ADD.]`},{qId:"10A3",marks:1,text:"In Python-MySQL connectivity, what is the default host value for connecting to a local database server?",solution:`'localhost' (or '127.0.0.1').
[Marking Scheme: 1 mark for 'localhost'.]`},{qId:"10A4",marks:1,text:"What is the purpose of the Capstone Project in the CBSE Class 12 practical exam?",solution:`To assess students' ability to design and build a complete real-world database-driven application.
[Marking Scheme: 1 mark for real-world database-driven application development.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"10B1",marks:2,text:"Viva Voce: Explain the difference between DDL and DML commands in SQL with 2 examples of each.",solution:`1. DDL (Data Definition Language): Defines and modifies the database schema (e.g. CREATE TABLE, ALTER TABLE, DROP TABLE).
2. DML (Data Manipulation Language): Modifies and manipulates records within the schema (e.g. INSERT, UPDATE, DELETE).
[Marking Scheme: 1 mark for DDL with examples, 1 mark for DML with examples.]`},{qId:"10B2",marks:2,text:"Write a complete Python function to display the version of the connected MySQL server.",solution:`def print_server_version(con):
    print("MySQL Server Version:", con.get_server_info())
[Marking Scheme: 2 marks for con.get_server_info().]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"10C1",marks:3,text:"Write a complete Python script to implement a Linear Stack storing Employee IDs [EmpId] with functions: Push_Emp(stk, eid), Pop_Emp(stk), and Display_Emp(stk).",solution:`def Push_Emp(stk, eid):
    stk.append(eid)

def Pop_Emp(stk):
    if len(stk) == 0:
        print("Stack Underflow")
    else:
        print("Popped ID:", stk.pop())

def Display_Emp(stk):
    if not stk:
        print("Stack Empty")
    else:
        for i in range(len(stk) - 1, -1, -1):
            print(stk[i])
[Marking Scheme: 1 mark for Push, 1 mark for Pop with underflow check, 1 mark for backwards Display.]`},{qId:"10C2",marks:3,text:"Write a Python function 'write_employee_csv()' that prompts user for EmpId, Name, Salary and writes to 'emp.csv' with newline=''.",solution:`import csv

def write_employee_csv():
    with open('emp.csv', 'w', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['EmpId', 'Name', 'Salary'])
        while True:
            eid = int(input("EmpId: "))
            name = input("Name: ")
            sal = float(input("Salary: "))
            writer.writerow([eid, name, sal])
            if input("More? (y/n): ").lower() != 'y':
                break
    print("Saved to emp.csv!")
[Marking Scheme: 1 mark for open with newline='', 1 mark for writerow header and loop, 1 mark for exit condition.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"10D1",marks:6,text:`Capstone Student Management System Project:
Write a complete menu-driven Python script that connects to 'SchoolDB' and implements:
(a) Option 1: 'enroll_student()': accepts RollNo, Name, Stream, Marks and inserts with commit.
(b) Option 2: 'display_toppers()': displays students with Marks >= 90.
(c) Option 3: 'delete_student()': deletes student by RollNo.
(d) Option 4: 'exit()': closes connections.
Include error handling with try-except catching mysql.connector.Error.`,solution:`import mysql.connector

def get_con():
    return mysql.connector.connect(host='localhost', user='root', password='password', database='SchoolDB')

def enroll_student():
    try:
        con = get_con(); cur = con.cursor()
        r = int(input("Roll: "))
        n = input("Name: ")
        s = input("Stream: ")
        m = float(input("Marks: "))
        cur.execute("INSERT INTO Student VALUES (%s, %s, %s, %s);", (r, n, s, m))
        con.commit()
        print("Enrolled!")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)

def display_toppers():
    try:
        con = get_con(); cur = con.cursor()
        cur.execute("SELECT RollNo, SName, Marks FROM Student WHERE Marks >= 90.0;")
        for r in cur.fetchall():
            print(f"{r[0]} | {r[1]} | {r[2]}")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)

def delete_student():
    try:
        con = get_con(); cur = con.cursor()
        r = int(input("Roll to delete: "))
        cur.execute("DELETE FROM Student WHERE RollNo = %s;", (r,))
        con.commit()
        print("Deleted!")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)

def main():
    while True:
        print("\\n1. Enroll  2. View Toppers  3. Delete  4. Exit")
        ch = input("Choice (1-4): ")
        if ch == '1': enroll_student()
        elif ch == '2': display_toppers()
        elif ch == '3': delete_student()
        elif ch == '4': break
        else: print("Invalid!")
[Marking Scheme: 1.5 marks for enroll with commit, 1.5 marks for display_toppers, 1.5 marks for delete, 1.5 marks for menu loop.]`}]}]}],L=[{id:1,question:"What is the total mark allocation for the CBSE Class 12 Computer Science practical examination?",options:["20 Marks","30 Marks","40 Marks","50 Marks"],correctAnswer:1,explanation:"The practical examination carries 30 marks towards the 100-mark subject aggregate."},{id:2,question:"How are the 12 marks of the lab test divided in the practical exam?",options:["Python program (8 Marks) + SQL queries (4 Marks)","Python program (6 Marks) + SQL queries (6 Marks)","Viva (6 Marks) + Python (6 Marks)","HTML (6 Marks) + SQL (6 Marks)"],correctAnswer:0,explanation:"Lab test = 8 Marks for Python program + 4 Marks for SQL queries = 12 Marks."},{id:3,question:"How many marks are assigned to the Practical Report File (Lab Notebook)?",options:["3 Marks","7 Marks","8 Marks","10 Marks"],correctAnswer:1,explanation:"The Practical Report File carries 7 marks."},{id:4,question:"How many marks are assigned to the Capstone Project work?",options:["5 Marks","8 Marks","10 Marks","12 Marks"],correctAnswer:1,explanation:"The Capstone Project carries 8 marks in the practical evaluation rubric."},{id:5,question:"How many marks are allocated to the Viva Voce examination?",options:["2 Marks","3 Marks","5 Marks","7 Marks"],correctAnswer:1,explanation:"Viva Voce is assessed for 3 marks by the external examiner."},{id:6,question:"What is the minimum number of Python programs required in the practical report file?",options:["5","10","15","20"],correctAnswer:2,explanation:"CBSE mandates a minimum of 15 Python programs covering files and stacks."},{id:7,question:"What is the minimum number of SQL query sets required in the practical report file?",options:["2","5","10","15"],correctAnswer:1,explanation:"CBSE mandates a minimum of 5 SQL query sets based on related tables."},{id:8,question:"Which Python module is used for object serialization into binary files?",options:["json","csv","pickle","os"],correctAnswer:2,explanation:"The pickle module serializes and deserializes Python object hierarchies."},{id:9,question:"What exception is raised when reading past the end of a binary file using pickle.load()?",options:["EOFError","FileNotFoundError","IndexError","ValueError"],correctAnswer:0,explanation:"EOFError is raised when trying to read beyond the end of a binary file."},{id:10,question:"Why should CSV files be opened with newline='' on Windows?",options:["To prevent extra blank lines from being written between records","To speed up disk write operations","To encrypt data","It is not required"],correctAnswer:0,explanation:"newline='' prevents duplicate carriage return translation on Windows."},{id:11,question:"Which method reposition the file pointer to a specific byte offset?",options:["f.seek()","f.tell()","f.move()","f.goto()"],correctAnswer:0,explanation:"f.seek(offset) repositions the file pointer."},{id:12,question:"Which method returns the current byte position of the file pointer?",options:["f.tell()","f.seek()","f.pos()","f.loc()"],correctAnswer:0,explanation:"f.tell() returns the current file pointer offset as an integer."},{id:13,question:"In Python stack implementation using a list, which end serves as the TOP?",options:["The end of the list (append and pop)","The beginning of the list (index 0)","The middle","Arbitrary"],correctAnswer:0,explanation:"Using append() and pop() on the end of the list ensures O(1) time complexity."},{id:14,question:"What condition indicates Stack Underflow in Python?",options:["len(stk) == 0","len(stk) > 100","stk is None","stk.pop() == 0"],correctAnswer:0,explanation:"Attempting to pop when len(stk) == 0 causes Underflow."},{id:15,question:"Why must con.commit() be called after executing an INSERT statement in mysql.connector?",options:["To permanently write transactional modifications to disk","To close the cursor","To clear buffer memory","To display output"],correctAnswer:0,explanation:"mysql.connector does not autocommit; con.commit() saves DML changes to disk."},{id:16,question:"What placeholder is universally used for parameterized queries in mysql.connector?",options:["'?'","'%s'","':val'","'$'"],correctAnswer:1,explanation:"mysql.connector universally uses '%s' as the parameter placeholder."},{id:17,question:"What does cursor.fetchone() return when no more records remain to fetch?",options:["None","Empty list []","Empty tuple ()","StopIteration"],correctAnswer:0,explanation:"fetchone() returns None when the result set is exhausted."},{id:18,question:"What does cursor.fetchall() return if zero records match the query?",options:["Empty list []","None","Empty tuple ()","False"],correctAnswer:0,explanation:"fetchall() returns an empty list [] when no rows match."},{id:19,question:"Which SQL clause eliminates duplicate tuples from query output?",options:["DISTINCT","UNIQUE","PRIMARY","DIFFERENT"],correctAnswer:0,explanation:"DISTINCT collapses duplicate rows in projected output."},{id:20,question:"Which clause filters summary groups AFTER GROUP BY in SQL?",options:["HAVING","WHERE","ORDER BY","FILTER"],correctAnswer:0,explanation:"HAVING filters groups created by GROUP BY."},{id:21,question:"If Table A has 4 rows and Table B has 5 rows, what is the cardinality of A × B?",options:["9","20","1","12"],correctAnswer:1,explanation:"Cardinality = 4 * 5 = 20 rows."},{id:22,question:"If Table A has 3 columns and Table B has 4 columns, what is the degree of A × B?",options:["12","7","1","4"],correctAnswer:1,explanation:"Degree = 3 + 4 = 7 columns."},{id:23,question:"How many join conditions are required to join 3 tables in an equi-join?",options:["1","2","3","4"],correctAnswer:1,explanation:"Joining N tables requires at least (N - 1) join conditions. 3 - 1 = 2."},{id:24,question:"What is the primary role of the external examiner in the practical exam?",options:["To supervise the lab test, evaluate notebooks and projects, and conduct viva voce","To write the programs","To grade only theory papers","To install MySQL"],correctAnswer:0,explanation:"The external examiner assesses the lab programs, notebooks, projects, and viva voce."},{id:25,question:"Why should students solve all 10 sets of this Practical Lab Sample Question Paper?",options:["To build speed and muscle memory for writing working Python scripts and SQL queries under lab test pressure","To memorize code line numbers","To skip the practical exam","Because CBSE repeats the exact same questions"],correctAnswer:0,explanation:"Timed practice ensures students write clean, error-free code and answer viva voce questions with confidence."}],q=`================================================================================\r
CBSE CLASS 12 COMPUTER SCIENCE (SUBJECT CODE 083)\r
SEGMENT 7: 30-MARK PRACTICAL LAB BANK (MODULE 2)\r
TOPIC 24: SAMPLE QUESTION PAPER (10 SETS · 20 MARKS EACH)\r
GUIDANCE BY: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
EXAMINATION BLUEPRINT & STRUCTURE (45 MINUTES PER SET · 20 MARKS TOTAL):\r
- Section A: 4 Questions × 1 Mark = 4 Marks (Practical rules, method returns, constraints, modes)\r
- Section B: 2 Questions × 2 Marks = 4 Marks (Viva Voce questions & 2-line practical code snippets)\r
- Section C: 2 Questions × 3 Marks = 6 Marks (Python practical programming functions: Files, Stack, MySQL)\r
- Section D: 1 Question × 6 Marks = 6 Marks (Comprehensive Practical Case Study: Full SQL Lab Set or Capstone Project)\r
\r
SCOPE OF SYLLABUS FOR THIS MODULE (TOPICS 0 TO 23 ONLY):\r
- CBSE Practical Exam Structure: 30 Marks Total (Lab Test 12M, Report File 7M, Project 8M, Viva 3M)\r
- Practicals 1-3: Text file processing (character/word/line count, line filtering, search & replace)\r
- Practicals 4-7: Binary file handling (pickle.dump, pickle.load with EOFError, update with seek/tell, deletion via temp file)\r
- Practicals 8-9: CSV file processing (csv.writer with newline='', csv.reader with aggregation)\r
- Practicals 10-11: Linear Stack implementations (numeric stack, book record stack with Underflow check)\r
- Practicals 12-15: Python-MySQL connectivity (database setup, parameterized insert with commit, fetchall formatted display, update & delete with rollback)\r
- Practicals 16-19: SQL lab sets (DDL with primary/foreign keys, DML with WHERE/LIKE/BETWEEN/ORDER BY, aggregate queries with GROUP BY/HAVING, two-table equi-joins)\r
- Practical 20: Capstone Project (Python front-end with MySQL back-end)\r
- Practical Examination Viva Voce: Top 50 questions & model answers\r
\r
MASTER TEACHER SUKANTA HUI'S GOLDEN RULES FOR 30/30 IN PRACTICAL EXAM:\r
1. PRACTICAL NOTEBOOK: Ensure all 15 Python programs and 5 SQL sets are neatly printed, certified, and signed.\r
2. LIVE CODE EXECUTION: Always test code on Python IDLE and MySQL terminal before presenting to the examiner.\r
3. VIVA CONFIDENCE: Speak clearly and concisely; explain your project's architecture, table structures, and commit logic.\r
4. ERROR HANDLING: Always include try-except for EOFError in binary files and underflow check in stacks.\r
5. CLEAN PRESENTATION: Format output with clear headers and record counters.\r
\r
================================================================================\r
END OF REVISION SHEET · 10 SAMPLE SETS · CODER & ACCOTAX BARRACKPORE\r
================================================================================`;function _(){const[m,k]=s.useState(1),[E,p]=s.useState({}),[o,u]=s.useState(2700),[c,i]=s.useState(!1);s.useEffect(()=>{let t=null;return c&&o>0?t=setInterval(()=>{u(n=>n-1)},1e3):o===0&&i(!1),()=>clearInterval(t)},[c,o]);const r=d.find(t=>t.setId===m)||d[0],S=t=>{p(n=>({...n,[t]:!n[t]}))},h=()=>{i(!1),u(2700)},y=t=>{const n=Math.floor(t/60),a=t%60;return`${n.toString().padStart(2,"0")}:${a.toString().padStart(2,"0")}`};return e.jsxs("div",{className:"dark bg-slate-900 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:[e.jsxs("header",{className:"border-b border-slate-700/60 pb-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-sky-400 mb-2",children:[e.jsx(g,{className:"w-7 h-7"}),e.jsx("span",{className:"text-xs font-bold tracking-widest uppercase bg-sky-950/80 px-2.5 py-1 rounded-md border border-sky-800/60",children:"Segment 7: Practical Lab Bank · Module Assessment"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold text-white tracking-tight",children:"Sample Question Paper (10 Sets · 20 Marks Each)"}),e.jsx("p",{className:"mt-2 text-base text-slate-400 max-w-4xl leading-relaxed",children:"Class XII CS (083) 30-Mark Practical Examination Lab Bank: 20+ Program Practical Repository. Complete each timed 45-minute practical examination paper under rigorous exam conditions with collapsible CBSE model marking schemes."})]}),e.jsx("section",{className:"bg-gradient-to-r from-sky-950/60 via-indigo-950/40 to-slate-900 border border-sky-800/50 rounded-xl p-6",children:e.jsxs("div",{className:"flex items-start space-x-4",children:[e.jsx("div",{className:"w-12 h-12 rounded-full bg-sky-600/30 border border-sky-400/40 flex items-center justify-center flex-shrink-0 text-sky-300 font-bold text-lg",children:"SH"}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx("h2",{className:"text-lg font-bold text-white",children:"Master Teacher Guidance · Sukanta Hui"}),e.jsx("span",{className:"text-xs bg-sky-900/80 text-sky-300 px-2.5 py-0.5 rounded-full border border-sky-700/60",children:"Coder & AccoTax, Barrackpore"})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:'"The 30-mark practical examination is your launchpad for achieving a perfect 100/100 aggregate in CBSE Class 12 Computer Science (083). These 10 practical simulation sets test your mastery over Python file handling, stack implementations, MySQL queries, and oral viva voce questions. Time yourself strictly for 45 minutes per set and verify your solutions against the model marking schemes."'})]})]})}),e.jsxs("section",{className:"bg-slate-800/80 border border-slate-700 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-lg",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx(w,{className:"w-6 h-6 text-amber-400 animate-pulse"}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs uppercase tracking-wider text-slate-400 font-semibold",children:"Timed Mock Test"}),e.jsx("div",{className:"text-3xl font-mono font-bold text-amber-300",children:y(o)})]})]}),e.jsxs("div",{className:"flex items-center space-x-3",children:[c?e.jsxs("button",{onClick:()=>i(!1),className:"flex items-center space-x-2 bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-md shadow-amber-950",children:[e.jsx(T,{className:"w-4 h-4"}),e.jsx("span",{children:"Pause"})]}):e.jsxs("button",{onClick:()=>i(!0),className:"flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-md shadow-emerald-950",children:[e.jsx(b,{className:"w-4 h-4"}),e.jsx("span",{children:"Start Timer"})]}),e.jsxs("button",{onClick:h,className:"flex items-center space-x-2 bg-slate-700 hover:bg-slate-600 text-slate-200 px-4 py-2 rounded-lg font-semibold text-sm transition-all",children:[e.jsx(I,{className:"w-4 h-4"}),e.jsx("span",{children:"Reset (45 min)"})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center space-x-2",children:[e.jsx(A,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Select Question Paper Set (10 Sets · 20 Marks Each)"})]}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:["Current: ",r.title]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-2",children:d.map(t=>e.jsxs("button",{onClick:()=>{k(t.setId),p({}),h()},className:`py-2.5 px-3 rounded-lg text-xs font-bold transition-all text-center border ${m===t.setId?"bg-sky-600 text-white border-sky-400 shadow-lg shadow-sky-900/50":"bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700/80 hover:text-white"}`,children:["Set ",t.setId]},t.setId))})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-6",children:[e.jsxs("div",{className:"border-b border-slate-700/80 pb-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("h2",{className:"text-2xl font-extrabold text-white",children:r.title}),e.jsxs("div",{className:"flex items-center space-x-3 text-sm",children:[e.jsxs("span",{className:"bg-sky-950/80 text-sky-300 border border-sky-800 px-3 py-1 rounded-full font-semibold",children:["Time: ",r.timeLimit," Mins"]}),e.jsxs("span",{className:"bg-emerald-950/80 text-emerald-300 border border-emerald-800 px-3 py-1 rounded-full font-semibold",children:["Max Marks: ",r.maxMarks]})]})]}),e.jsxs("p",{className:"mt-2 text-xs text-slate-400 italic",children:["General Instructions: ",r.instructions]})]}),e.jsx("div",{className:"space-y-8",children:r.sections.map((t,n)=>e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-base font-bold text-sky-400 bg-slate-900/80 px-4 py-2 rounded-lg border border-slate-700/80",children:t.sectionName}),e.jsx("div",{className:"space-y-4 pl-1 sm:pl-2",children:t.questions.map(a=>{const f=`${r.setId}_${a.qId}`,l=!!E[f];return e.jsxs("div",{className:"bg-slate-900/90 border border-slate-700/90 rounded-lg p-4 space-y-3 shadow-sm hover:border-slate-600 transition-colors",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"flex items-start space-x-3",children:[e.jsxs("span",{className:"text-xs font-bold font-mono bg-sky-950 text-sky-400 border border-sky-800/60 px-2 py-0.5 rounded mt-0.5",children:["Q",a.qId]}),e.jsx("div",{className:"text-sm text-slate-200 font-medium whitespace-pre-line leading-relaxed",children:a.text})]}),e.jsxs("span",{className:"text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded flex-shrink-0",children:[a.marks,"M"]})]}),e.jsx("div",{className:"pt-2 border-t border-slate-800 flex justify-end",children:e.jsxs("button",{onClick:()=>S(f),className:"flex items-center space-x-1.5 text-xs text-sky-400 hover:text-sky-300 font-semibold py-1 px-2.5 rounded bg-sky-950/40 hover:bg-sky-900/60 border border-sky-800/40 transition-colors",children:[e.jsx("span",{children:l?"Hide Model Solution":"View Model Solution"}),l?e.jsx(C,{className:"w-3.5 h-3.5"}):e.jsx(N,{className:"w-3.5 h-3.5"})]})}),l&&e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded p-4 text-xs font-mono text-emerald-300 whitespace-pre-line leading-relaxed",children:[e.jsxs("div",{className:"text-amber-400 font-bold mb-1 font-sans flex items-center space-x-1",children:[e.jsx(R,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"CBSE Marking Scheme & Solution:"})]}),a.solution]})]},a.qId)})})]},n))})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(P,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Download All 10 Practical Sets in Printable Format"})]})}),e.jsx(M,{content:q,filename:"CBSE_Class12_CS_Practical_Lab_Sample_Paper_10_Sets.txt"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-white",children:[e.jsx(D,{className:"w-6 h-6 text-indigo-400"}),e.jsx("h2",{className:"text-2xl font-bold",children:"Practical Lab & Viva Voce Exam Readiness (25 Questions)"})]}),e.jsx(x,{questions:L,title:"Practical Examination Lab Bank & Viva Voce Strategy"})]})]})}export{_ as default};
