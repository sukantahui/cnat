import{j as e,b as i}from"./vendor-react-core-B-R9HE-Z.js";import{L as E}from"./vendor-router-ucIMXqhS.js";import{y as Y,ab as K,af as X,a1 as G,f as z,g as Z}from"./vendor-icons-JkhsCBm6.js";const g="006_004_python-mysql-database-connectivity",y=["Need for Database Connectivity","mysql.connector Setup & Driver","connect() Parameters","connection.is_connected()","The Cursor Object","Executing Queries: execute()","fetchall(), fetchone(), fetchmany()","Iterating Cursor Result Sets","INSERT, UPDATE, DELETE & commit()","Parameterized Queries (%s & format)","Exception Handling (try-except)","Complete CRUD App (Student/Bank)","Downloadable Cheatsheet","Output & Coding Practice Lab","10 Sample Papers (20 Marks Each)"],v=[{id:"ex1",category:"Setup & Connect",examWeight:"2 Marks · CBSE Basic",title:"1. Connect Python to MySQL & Verify with is_connected()",syllabusTag:"mysql.connector.connect() + is_connected()",code:`import mysql.connector as mc

con = mc.connect(
    host="localhost",
    user="root",
    password="tiger",
    database="SchoolDB"
)

if con.is_connected():
    print("Successfully connected to MySQL Server!")
    print("Server Version:", con.get_server_info())
else:
    print("Connection failed!")

con.close()`,output:`Successfully connected to MySQL Server!
Server Version: 8.0.36`,boardTip:"CBSE accepts either 'passwd' or 'password' as the keyword parameter in mysql.connector.connect()."},{id:"ex2",category:"Setup & Connect",examWeight:"3 Marks · DDL via Python",title:"2. Create Database & Table Dynamically via Python",syllabusTag:"CREATE DATABASE & CREATE TABLE IF NOT EXISTS",code:`import mysql.connector as mc

# Step 1: Connect without specifying database first
con = mc.connect(host="localhost", user="root", password="tiger")
cur = con.cursor()

cur.execute("CREATE DATABASE IF NOT EXISTS SchoolDB;")
cur.execute("USE SchoolDB;")

cur.execute("""
    CREATE TABLE IF NOT EXISTS STUDENT (
        RollNo INT PRIMARY KEY,
        SName VARCHAR(35) NOT NULL,
        Stream VARCHAR(20),
        Marks FLOAT
    );
""")

print("Database SchoolDB and Table STUDENT are ready!")
cur.close()
con.close()`,output:"Database SchoolDB and Table STUDENT are ready!",boardTip:"DDL statements like CREATE DATABASE and CREATE TABLE auto-commit in MySQL, though calling con.commit() afterward is harmless."},{id:"ex3",category:"INSERT & Parameters",examWeight:"3 Marks · Board Favorite",title:"3. Insert User-Input Student Record & Commit Changes",syllabusTag:"INSERT INTO + input() + %s + con.commit()",code:`import mysql.connector as mc

con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
cur = con.cursor()

rno = int(input("Enter Roll No: "))
name = input("Enter Student Name: ")
stream = input("Enter Stream (Science/Commerce/Humanities): ")
marks = float(input("Enter Marks: "))

query = "INSERT INTO STUDENT (RollNo, SName, Stream, Marks) VALUES (%s, %s, %s, %s);"
cur.execute(query, (rno, name, stream, marks))
con.commit()   # MANDATORY to save INSERT permanently!

print(cur.rowcount, "record inserted into STUDENT table.")
cur.close()
con.close()`,output:`Enter Roll No: 105
Enter Student Name: Ananya Sen
Enter Stream (Science/Commerce/Humanities): Science
Enter Marks: 94.5
1 record inserted into STUDENT table.`,boardTip:"CRITICAL CBSE RULE: Never put quotes around '%s' in SQL (write VALUES (%s, %s), NOT VALUES ('%s', '%s')). The connector quotes strings automatically!"},{id:"ex4",category:"INSERT & Parameters",examWeight:"3–4 Marks · Bulk & .format()",title:"4. Bulk Insert Using executemany() & .format() Comparison",syllabusTag:"cur.executemany() + multiple rows",code:`import mysql.connector as mc

con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
cur = con.cursor()

students = [
    (101, "Aarav Das", "Science", 95.0),
    (102, "RiyaRoy", "Commerce", 88.5),
    (103, "Kabir Bose", "Science", 91.0),
    (104, "Meera Nair", "Humanities", 84.0)
]

sql = "INSERT INTO STUDENT VALUES (%s, %s, %s, %s);"
cur.executemany(sql, students)
con.commit()

print("Total rows inserted in batch:", cur.rowcount)
cur.close()
con.close()`,output:"Total rows inserted in batch: 4",boardTip:"executemany() runs a single prepared SQL template over a list of tuples, making multi-row imports clean and fast."},{id:"ex5",category:"SELECT & Fetch",examWeight:"3–4 Marks · Most Frequent",title:"5. Display All Records Using fetchall() & Tuple Unpacking",syllabusTag:"cur.fetchall() + cur.rowcount",code:`import mysql.connector as mc

con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
cur = con.cursor()

cur.execute("SELECT RollNo, SName, Stream, Marks FROM STUDENT ORDER BY Marks DESC;")
records = cur.fetchall()   # Returns a list of tuples

print("Total Students Found:", cur.rowcount)
print("-" * 46)
for rno, name, stream, marks in records:
    print(f"{rno:<6} | {name:<14} | {stream:<12} | {marks:>5.1f}")

cur.close()
con.close()`,output:`Total Students Found: 4
----------------------------------------------
101    | Aarav Das      | Science      |  95.0
103    | Kabir Bose     | Science      |  91.0
102    | Riya Roy       | Commerce     |  88.5
104    | Meera Nair     | Humanities   |  84.0`,boardTip:"Do NOT call con.commit() after a SELECT statement. Also remember fetchall() returns an empty list [] when zero rows match."},{id:"ex6",category:"SELECT & Fetch",examWeight:"3 Marks · Output Question",title:"6. Cursor State: fetchone() vs fetchmany(n) Sequential Consumption",syllabusTag:"cur.fetchone() + cur.fetchmany(size)",code:`import mysql.connector as mc

con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
cur = con.cursor()

cur.execute("SELECT RollNo, SName, Marks FROM STUDENT ORDER BY RollNo;")

row1 = cur.fetchone()       # Reads 1st tuple (None if empty)
print("Row 1 (fetchone):", row1)

next2 = cur.fetchmany(2)    # Reads NEXT 2 tuples as list
print("Rows 2-3 (fetchmany(2)):", next2)

rest = cur.fetchall()       # Reads only REMAINING unread tuples!
print("Remaining (fetchall):", rest)
print("Total rows fetched so far:", cur.rowcount)

cur.close()
con.close()`,output:`Row 1 (fetchone): (101, 'Aarav Das', 95.0)
Rows 2-3 (fetchmany(2)): [(102, 'Riya Roy', 88.5), (103, 'Kabir Bose', 91.0)]
Remaining (fetchall): [(104, 'Meera Nair', 84.0)]
Total rows fetched so far: 4`,boardTip:"CBSE Output Trap: fetchone() and fetchmany() advance an internal cursor pointer! Calling fetchall() afterwards ONLY gets remaining unread rows, NOT the whole table again!"},{id:"ex7",category:"SELECT & Fetch",examWeight:"3–4 Marks · Search Query",title:"7. Search & Filter Students by Stream and Minimum Marks",syllabusTag:"SELECT ... WHERE Stream = %s AND Marks >= %s",code:`import mysql.connector as mc

def search_toppers(stream_name, min_marks):
    con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
    cur = con.cursor()
    query = "SELECT RollNo, SName, Marks FROM STUDENT WHERE Stream = %s AND Marks >= %s;"
    cur.execute(query, (stream_name, min_marks))
    rows = cur.fetchall()
    if cur.rowcount == 0:
        print(f"No students in {stream_name} with Marks >= {min_marks}.")
    else:
        for row in rows:
            print("Matched:", row)
    cur.close()
    con.close()

search_toppers("Science", 90.0)`,output:`Matched: (101, 'Aarav Das', 95.0)
Matched: (103, 'Kabir Bose', 91.0)`,boardTip:"Notice if you pass only 1 parameter in a tuple, you MUST include a trailing comma: cur.execute(sql, (roll_no,)) — otherwise Python treats (roll_no) as a plain int and throws TypeError!"},{id:"ex8",category:"UPDATE & DELETE",examWeight:"3–4 Marks · Board Coding",title:"8. Update Student Marks & Verify Affected Row Count",syllabusTag:"UPDATE ... SET + con.commit() + cur.rowcount",code:`import mysql.connector as mc

con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
cur = con.cursor()

target_roll = int(input("Enter RollNo to grant 5 bonus marks: "))
cur.execute("UPDATE STUDENT SET Marks = Marks + 5 WHERE RollNo = %s;", (target_roll,))
con.commit()

if cur.rowcount > 0:
    print(f"Updated marks for {cur.rowcount} student successfully.")
else:
    print("RollNo not found; 0 rows updated.")

cur.close()
con.close()`,output:`Enter RollNo to grant 5 bonus marks: 102
Updated marks for 1 student successfully.`,boardTip:"Without con.commit(), SELECT inside the same Python connection sees temporary changes, but once con.close() runs all uncommitted INSERT/UPDATE/DELETE changes vanish!"},{id:"ex9",category:"UPDATE & DELETE",examWeight:"3–4 Marks · Transaction Safety",title:"9. Safe Delete with User Confirmation & rollback()",syllabusTag:"DELETE FROM + con.commit() vs con.rollback()",code:`import mysql.connector as mc

con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
cur = con.cursor()

cur.execute("DELETE FROM STUDENT WHERE Marks < 40.0;")
print(cur.rowcount, "row(s) marked for deletion.")

confirm = input("Permanently save deletion? (Y/N): ")
if confirm.upper() == "Y":
    con.commit()
    print("Changes permanently committed to MySQL.")
else:
    con.rollback()
    print("Transaction rolled back! Zero records lost.")

cur.close()
con.close()`,output:`1 row(s) marked for deletion.
Permanently save deletion? (Y/N): N
Transaction rolled back! Zero records lost.`,boardTip:"rollback() undoes all pending DML operations since the last commit() (provided InnoDB / transactional storage engine is active, which is default in MySQL 8+)."},{id:"ex10",category:"Setup & Connect",examWeight:"3 Marks · Error Handling",title:"10. Production try-except-finally Block with mysql.connector.Error",syllabusTag:"try / except mc.Error / finally close()",code:`import mysql.connector as mc

con = None
cur = None
try:
    con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
    cur = con.cursor()
    cur.execute("SELECT * FROM STUDENT;")
    for row in cur:
        print(row)
except mc.Error as err:
    print("MySQL Error Code:", err.errno)
    print("Error Details:", err.msg)
finally:
    if cur is not None:
        cur.close()
    if con is not None and con.is_connected():
        con.close()
    print("Database resources cleaned up safely.")`,output:`(101, 'Aarav Das', 'Science', 95.0)
(102, 'Riya Roy', 'Commerce', 93.5)
(103, 'Kabir Bose', 'Science', 91.0)
Database resources cleaned up safely.`,boardTip:"Checking 'con is not None and con.is_connected()' inside finally prevents AttributeError if connect() itself threw an authentication exception."},{id:"ex11",category:"CBSE 5-Mark Board Programs",examWeight:"5 Marks · Classic Exam Pattern",title:"11. CBSE Question: EMPLOYEE Table Functions (AddEmp & ShowHighPay)",syllabusTag:"Table EMPLOYEE(EmpID, EName, Dept, Salary)",code:`import mysql.connector as mc

def AddEmp():
    con = mc.connect(host="localhost", user="root", password="tiger", database="CompanyDB")
    cur = con.cursor()
    eid = int(input("EmpID: "))
    ename = input("Name: ")
    dept = input("Dept: ")
    sal = float(input("Salary: "))
    cur.execute("INSERT INTO EMPLOYEE VALUES (%s, %s, %s, %s);", (eid, ename, dept, sal))
    con.commit()
    print("Employee added!")
    cur.close()
    con.close()

def ShowHighPay():
    con = mc.connect(host="localhost", user="root", password="tiger", database="CompanyDB")
    cur = con.cursor()
    # Display employees in IT dept earning > 50000
    cur.execute("SELECT EmpID, EName, Salary FROM EMPLOYEE WHERE Dept=%s AND Salary > %s;", ("IT", 50000))
    for emp in cur.fetchall():
        print(f"ID={emp[0]}, Name={emp[1]}, Salary={emp[2]}")
    cur.close()
    con.close()`,output:`EmpID: 204
Name: Sayan Mitra
Dept: IT
Salary: 68500
Employee added!
ID=204, Name=Sayan Mitra, Salary=68500.0`,boardTip:"CBSE Section D 5-mark questions almost always ask you to write TWO separate Python functions operating on a given table schema!"},{id:"ex12",category:"CBSE 5-Mark Board Programs",examWeight:"5 Marks · Practical File Program",title:"12. CBSE Practical: Complete Menu-Driven BOOK / Library CRUD System",syllabusTag:"Menu Loop: Add, Display, Search, Update Price, Delete",code:`import mysql.connector as mc

con = mc.connect(host="localhost", user="root", password="tiger", database="LibraryDB")
cur = con.cursor()

while True:
    print("\\n1. Add Book  2. Show All  3. Update Price  4. Delete Book  5. Exit")
    ch = int(input("Choice: "))
    if ch == 1:
        bid = int(input("BookID: "))
        title = input("Title: ")
        price = float(input("Price: "))
        cur.execute("INSERT INTO BOOK VALUES (%s, %s, %s);", (bid, title, price))
        con.commit()
    elif ch == 2:
        cur.execute("SELECT * FROM BOOK;")
        for b in cur.fetchall():
            print(b)
    elif ch == 3:
        bid = int(input("BookID to revise price: "))
        new_p = float(input("New Price: "))
        cur.execute("UPDATE BOOK SET Price = %s WHERE BookID = %s;", (new_p, bid))
        con.commit()
    elif ch == 4:
        bid = int(input("BookID to delete: "))
        cur.execute("DELETE FROM BOOK WHERE BookID = %s;", (bid,))
        con.commit()
    elif ch == 5:
        break

cur.close()
con.close()`,output:`1. Add Book  2. Show All  3. Update Price  4. Delete Book  5. Exit
Choice: 2
(501, 'Computer Science Class XII', 495.0)
(502, 'Python Data Connectivity', 380.0)`,boardTip:"This exact menu-driven CRUD pattern is the gold-standard CBSE Class 12 Practical Examination project & viva program!"}],J={1:[{title:"Verifying mysql.connector Installation & Version",code:`import mysql.connector
print("Connector Version:", mysql.connector.__version__)`,output:"Connector Version: 8.3.0"},{title:"Using Short Alias 'import mysql.connector as mc'",code:`import mysql.connector as mc
con = mc.connect(host="localhost", user="root", password="tiger")
print("Connected:", con.is_connected())
con.close()`,output:"Connected: True"}],2:[{title:"Using 'passwd' vs 'password' & Custom Port 3306",code:`import mysql.connector as mc
con = mc.connect(
    host="127.0.0.1",
    port=3306,
    user="root",
    passwd="tiger",
    database="SchoolDB"
)
print("Connected to DB:", con.database)
con.close()`,output:"Connected to DB: SchoolDB"},{title:"Connecting Without a Database First (Server-Level Admin)",code:`import mysql.connector as mc
con = mc.connect(host="localhost", user="root", password="tiger")
cur = con.cursor()
cur.execute("SHOW DATABASES;")
for db in cur.fetchall():
    print(db[0])
con.close()`,output:`information_schema
mysql
performance_schema
schooldb`}],3:[{title:"Guard Queries with is_connected() Before Cursor Creation",code:`import mysql.connector as mc
con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
if con.is_connected():
    cur = con.cursor()
    print("Connection ID:", con.connection_id)
    cur.close()
    con.close()
print("After close -> is_connected():", con.is_connected())`,output:`Connection ID: 42
After close -> is_connected(): False`},{title:"Reconnecting Automatically with con.ping(reconnect=True)",code:`if not con.is_connected():
    con.ping(reconnect=True, attempts=3, delay=1)
print("Alive:", con.is_connected())`,output:"Alive: True"}],4:[{title:"Checking cursor.description (Column Names) & rowcount",code:`cur = con.cursor()
cur.execute("SELECT RollNo, SName, Marks FROM STUDENT;")
cols = [col[0] for col in cur.description]
print("Columns:", cols)
rows = cur.fetchall()
print("Row count:", cur.rowcount)`,output:`Columns: ['RollNo', 'SName', 'Marks']
Row count: 4`},{title:"Dictionary Cursor: Accessing Fields by Column Name",code:`cur = con.cursor(dictionary=True)
cur.execute("SELECT RollNo, SName FROM STUDENT LIMIT 2;")
for rec in cur.fetchall():
    print(rec["RollNo"], "->", rec["SName"])`,output:`101 -> Aarav Das
102 -> Riya Roy`}],5:[{title:"Executing Aggregate SELECT Queries (COUNT, AVG, MAX)",code:`cur.execute("SELECT Stream, COUNT(*), AVG(Marks) FROM STUDENT GROUP BY Stream;")
for stream, total, avg_m in cur.fetchall():
    print(f"{stream}: count={total}, avg={avg_m:.2f}")`,output:`Science: count=2, avg=93.00
Commerce: count=1, avg=88.50
Humanities: count=1, avg=84.00`},{title:"Executing ALTER TABLE & DESC Commands via Python",code:`cur.execute("ALTER TABLE STUDENT ADD COLUMN IF NOT EXISTS Grade CHAR(2);")
cur.execute("DESC STUDENT;")
for field in cur.fetchall():
    print(field[0], "-", field[1])`,output:`RollNo - int
SName - varchar(35)
Stream - varchar(20)
Marks - float
Grade - char(2)`}],6:[{title:"Pagination Loop Using fetchmany(2) Until Exhausted",code:`cur.execute("SELECT RollNo, SName FROM STUDENT ORDER BY RollNo;")
batch_no = 1
while True:
    batch = cur.fetchmany(2)
    if not batch:
        break
    print(f"Batch {batch_no}:", batch)
    batch_no += 1`,output:`Batch 1: [(101, 'Aarav Das'), (102, 'Riya Roy')]
Batch 2: [(103, 'Kabir Bose'), (104, 'Meera Nair')]`},{title:"Exhaustion Behavior: Calling fetchone() After fetchall()",code:`cur.execute("SELECT SName FROM STUDENT;")
all_rows = cur.fetchall()
extra = cur.fetchone()   # Cursor already at EOF!
print("Fetched all:", len(all_rows))
print("Extra fetchone:", extra)`,output:`Fetched all: 4
Extra fetchone: None`}],7:[{title:"Tuple Unpacking Directly Over cur After execute()",code:`cur.execute("SELECT RollNo, SName, Marks FROM STUDENT WHERE Marks >= 90;")
for rno, name, marks in cur:
    print(f"Merit Holder -> Roll {rno}: {name} ({marks}%)")`,output:`Merit Holder -> Roll 101: Aarav Das (95.0%)
Merit Holder -> Roll 103: Kabir Bose (91.0%)`},{title:"CBSE Board Question: Count Students Scoring Above Average",code:`cur.execute("SELECT RollNo, SName, Marks FROM STUDENT WHERE Marks > (SELECT AVG(Marks) FROM STUDENT);")
cnt = 0
for row in cur.fetchall():
    print(row)
    cnt += 1
print("Total above average:", cnt)`,output:`(101, 'Aarav Das', 95.0)
(103, 'Kabir Bose', 91.0)
Total above average: 2`}],8:[{title:"Updating Multiple Rows Based on Stream Condition",code:`cur.execute("UPDATE STUDENT SET Marks = Marks + 2 WHERE Stream = 'Science' AND Marks < 98;")
con.commit()
print("Bonus applied to", cur.rowcount, "Science student(s).")`,output:"Bonus applied to 2 Science student(s)."},{title:"Deleting Record by Primary Key & Printing Remaining Table",code:`cur.execute("DELETE FROM STUDENT WHERE RollNo = %s;", (104,))
con.commit()
print("Deleted rows:", cur.rowcount)`,output:"Deleted rows: 1"}],9:[{title:"Parameterized '%s' Tuple vs Single-Element Trailing Comma Rule",code:`roll = int(input("Search RollNo: "))
# CORRECT: (roll,) is a 1-element tuple!
# WRONG:   (roll)  is an integer -> TypeError!
cur.execute("SELECT SName, Marks FROM STUDENT WHERE RollNo = %s;", (roll,))
print(cur.fetchone())`,output:`Search RollNo: 101
('Aarav Das', 95.0)`},{title:"Using str.format() Style Frequently Seen in NCERT Examples",code:`stream = "Science"
min_m = 90
# Note: CBSE NCERT shows .format() too, though %s tuple is safer against SQL Injection
q = "SELECT RollNo, SName FROM STUDENT WHERE Stream='{}' AND Marks>{}".format(stream, min_m)
cur.execute(q)
print(cur.fetchall())`,output:"[(101, 'Aarav Das'), (103, 'Kabir Bose')]"}],10:[{title:"Handling Duplicate Primary Key (Error 1062) Gracefully",code:`import mysql.connector as mc
try:
    cur.execute("INSERT INTO STUDENT VALUES (101, 'Test', 'Science', 80);")
    con.commit()
except mc.IntegrityError as e:
    print("Duplicate RollNo rejected! Code:", e.errno)
    con.rollback()`,output:"Duplicate RollNo rejected! Code: 1062"},{title:"Handling Wrong Password / Missing Database (Error 1045 / 1049)",code:`import mysql.connector as mc
try:
    con = mc.connect(host="localhost", user="root", password="wrong", database="MissingDB")
except mc.Error as err:
    print("Login / DB failure:", err.msg)`,output:"Login / DB failure: Access denied for user 'root'@'localhost' (using password: YES)"}],11:[{title:"CBSE 5-Mark Banking Account App: Deposit & Withdraw Functions",code:`def update_balance(acc_no, amount):
    con = mc.connect(host="localhost", user="root", password="tiger", database="BankDB")
    cur = con.cursor()
    cur.execute("UPDATE ACCOUNT SET Balance = Balance + %s WHERE AccNo = %s;", (amount, acc_no))
    con.commit()
    print("Updated rows:", cur.rowcount)
    cur.close()
    con.close()

update_balance(9001, 2500.0)`,output:"Updated rows: 1"}]};function w({text:r}){const[c,o]=i.useState(!1),s=async()=>{try{await navigator.clipboard?.writeText(r)}catch{}o(!0),setTimeout(()=>o(!1),1800)};return e.jsx("button",{type:"button",onClick:s,className:"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 hover:border-sky-500 text-xs font-mono text-slate-300 hover:text-white transition cursor-pointer",children:c?e.jsxs(e.Fragment,{children:[e.jsx(z,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-300",children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(Z,{className:"w-3.5 h-3.5 text-slate-400"}),e.jsx("span",{children:"Copy"})]})})}function se({currentIndex:r}){return e.jsxs("nav",{className:"bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-lg",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[e.jsx(E,{to:`/cbse-class-12-computer-science-083/module/${g}`,className:"text-sky-400 hover:text-sky-300 font-semibold transition",children:"← Back to Python-MySQL Module Overview"}),e.jsxs("span",{className:"text-slate-400",children:["Topic ",r+1," of ",y.length," · CBSE Class XII CS (083)"]})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5",children:y.map((c,o)=>e.jsxs(E,{to:`/cbse-class-12-computer-science-083/topic/${g}/${o}`,className:`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition ${o===r?"bg-sky-500/20 border-sky-400 text-sky-200 font-bold":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200"}`,children:[o,". ",c]},c))})]})}function ae({currentIndex:r}){const c=r>0,o=r<y.length-1;return e.jsxs("section",{className:"flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-950/80 border border-slate-800 p-4 mt-4",children:[c?e.jsxs(E,{to:`/cbse-class-12-computer-science-083/topic/${g}/${r-1}`,className:"px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs sm:text-sm font-semibold text-sky-300 hover:border-sky-400 transition",children:["← Topic ",r-1,": ",y[r-1]]}):e.jsx("span",{className:"text-xs font-mono text-slate-500",children:"Module Start · Topic 0"}),o?e.jsxs(E,{to:`/cbse-class-12-computer-science-083/topic/${g}/${r+1}`,className:"px-4 py-2 rounded-xl bg-sky-500/20 border border-sky-400/50 text-xs sm:text-sm font-semibold text-sky-200 hover:bg-sky-500/30 transition",children:["Topic ",r+1,": ",y[r+1]," →"]}):e.jsx(E,{to:`/cbse-class-12-computer-science-083/module/${g}`,className:"px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-xs sm:text-sm font-semibold text-emerald-200 hover:bg-emerald-500/30 transition",children:"Completed All 15 Topics · Back to Module →"})]})}const S=[{roll:101,name:"Aarav Das",stream:"Science",marks:95},{roll:102,name:"Riya Roy",stream:"Commerce",marks:88.5},{roll:103,name:"Kabir Bose",stream:"Science",marks:91},{roll:104,name:"Meera Nair",stream:"Humanities",marks:84}];function ne(){const[r,c]=i.useState(S),[o,s]=i.useState(S),[f,h]=i.useState(0),[C,M]=i.useState("105"),[R,j]=i.useState("Ananya Sen"),[N,A]=i.useState("Science"),[D,B]=i.useState("94.5"),[T,L]=i.useState("102"),[p,b]=i.useState(0),[k,u]=i.useState(`import mysql.connector as mc
con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
cur = con.cursor()
print("Connected:", con.is_connected())`),[U,l]=i.useState(`Connected: True
Server Ready: MySQL 8.0 (SchoolDB.STUDENT)`),[O,m]=i.useState(0),P=()=>{u(`import mysql.connector as mc
con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
if con.is_connected():
    print("Connected to SchoolDB successfully!")
cur = con.cursor()`),l(`Connected to SchoolDB successfully!
con.is_connected() -> True`),m(0)},I=()=>{u(`cur.execute("SELECT RollNo, SName, Stream, Marks FROM STUDENT;")
rows = cur.fetchall()
print("cur.rowcount =", cur.rowcount)
for row in rows:
    print(row)`);const t=o.map(n=>`(${n.roll}, '${n.name}', '${n.stream}', ${n.marks.toFixed(1)})`);l(`cur.rowcount = ${o.length}
${t.join(`
`)||"[]"}`),b(o.length),m(o.length)},_=()=>{if(u(`cur.execute("SELECT * FROM STUDENT;")
row = cur.fetchone()   # Reads next unread tuple or None at EOF
print(row)`),p<o.length){const t=o[p];l(`fetchone() [Row #${p+1} of ${o.length}]:
(${t.roll}, '${t.name}', '${t.stream}', ${t.marks.toFixed(1)})`),b(n=>n+1)}else l("fetchone() returned: None   # Cursor exhausted! Click SELECT * or Reset Pointer to start from Row 1.");m(o.length)},F=()=>{u(`cur.execute("SELECT * FROM STUDENT;")
batch = cur.fetchmany(2)
print(batch)`);const t=o.slice(p,p+2);if(t.length>0){const n=t.map(a=>`(${a.roll}, '${a.name}', '${a.stream}', ${a.marks.toFixed(1)})`).join(", ");l(`fetchmany(2) returned ${t.length} row(s):
[${n}]`),b(a=>a+t.length)}else l("fetchmany(2) returned: []   # End of result set");m(o.length)},q=()=>{const t=parseInt(C,10)||105,n=parseFloat(D)||90,a=R.trim()||"Student";if(u(`sql = "INSERT INTO STUDENT (RollNo, SName, Stream, Marks) VALUES (%s, %s, %s, %s);"
cur.execute(sql, (${t}, '${a}', '${N}', ${n}))
# Note: Changes remain pending in session until con.commit()!`),o.some(x=>x.roll===t)){l(`mysql.connector.IntegrityError: Duplicate entry '${t}' for key 'PRIMARY'`),m(-1);return}const d=[...o,{roll:t,name:a,stream:N,marks:n}];s(d),h(x=>x+1),m(1),l(`1 row inserted into transaction buffer.
WARNING: Pending commit! Click con.commit() to save permanently.`)},$=()=>{const t=parseInt(T,10)||102;if(u(`cur.execute("UPDATE STUDENT SET Marks = Marks + 5 WHERE RollNo = %s;", (${t},))
print("Modified rows:", cur.rowcount)`),!o.some(a=>a.roll===t)){m(0),l(`Modified rows: 0  (RollNo ${t} not found)`);return}s(a=>a.map(d=>d.roll===t?{...d,marks:Math.min(100,d.marks+5)}:d)),h(a=>a+1),m(1),l(`Modified rows: 1
RollNo ${t} marks +5 in buffer. Call con.commit() to persist!`)},W=()=>{const t=parseInt(T,10)||102;u(`cur.execute("DELETE FROM STUDENT WHERE RollNo = %s;", (${t},))
print("Deleted rows:", cur.rowcount)`);const n=o.length,a=o.filter(x=>x.roll!==t),d=n-a.length;s(a),d>0&&h(x=>x+1),m(d),l(d>0?`Deleted rows: ${d}
Pending con.commit() — you can still undo via con.rollback()!`:`Deleted rows: 0 (RollNo ${t} not found)`)},H=()=>{u("con.commit()   # Saves all pending INSERT / UPDATE / DELETE changes to disk"),c(o),h(0),l(`con.commit() executed.
All ${o.length} rows are now permanently saved to MySQL!`)},Q=()=>{u("con.rollback() # Cancels all uncommitted changes since last commit()"),s(r),h(0),l(`con.rollback() executed.
Reverted table cleanly back to last committed snapshot (${r.length} rows).`)},V=()=>{c(S),s(S),h(0),b(0),m(0),l("Lab Reset -> 4 committed sample rows ready.")};return e.jsxs("section",{className:"rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/35 border border-sky-500/40 p-6 sm:p-8 space-y-6 shadow-2xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"text-xs font-mono font-bold uppercase text-sky-400 flex items-center gap-1.5",children:[e.jsx(Y,{className:"w-4 h-4"}),e.jsx("span",{children:"Interactive CBSE Class XII Sandbox · Python + MySQL Simulator"})]}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white mt-1",children:"Execute Python Connectivity Commands & Watch Cursor, Table & Commit State Live"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:`px-3 py-1 rounded-full text-xs font-mono font-bold border ${f>0?"bg-amber-500/15 border-amber-400/60 text-amber-300":"bg-emerald-500/15 border-emerald-400/60 text-emerald-300"}`,children:f>0?`${f} Uncommitted Change(s)`:"All Changes Committed"}),e.jsxs("button",{type:"button",onClick:V,className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs font-mono text-slate-300 hover:border-sky-400 cursor-pointer",children:[e.jsx(K,{className:"w-3.5 h-3.5"}),"Reset DB"]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap gap-2 text-xs font-mono",children:[e.jsx("button",{onClick:P,className:"px-3 py-1.5 rounded-lg bg-sky-500/20 border border-sky-400/50 text-sky-200 hover:bg-sky-500/30 cursor-pointer font-semibold",children:"1. connect() & is_connected()"}),e.jsx("button",{onClick:I,className:"px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/30 cursor-pointer font-semibold",children:"2. SELECT * + fetchall()"}),e.jsx("button",{onClick:_,className:"px-3 py-1.5 rounded-lg bg-indigo-500/20 border border-indigo-400/50 text-indigo-200 hover:bg-indigo-500/30 cursor-pointer font-semibold",children:"3. Next row: fetchone()"}),e.jsx("button",{onClick:F,className:"px-3 py-1.5 rounded-lg bg-purple-500/20 border border-purple-400/50 text-purple-200 hover:bg-purple-500/30 cursor-pointer font-semibold",children:"4. Batch: fetchmany(2)"}),e.jsx("button",{onClick:()=>{b(0),l("Cursor pointer reset to Row #0 (execute SELECT again).")},className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-slate-300 hover:border-slate-500 cursor-pointer",children:"↻ Reset Cursor Pointer"})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-3 rounded-xl bg-slate-950/90 border border-slate-800 p-4 text-xs font-mono",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-slate-400 font-bold",children:"INSERT (%s):"}),e.jsx("input",{value:C,onChange:t=>M(t.target.value),className:"w-16 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white",placeholder:"Roll"}),e.jsx("input",{value:R,onChange:t=>j(t.target.value),className:"w-28 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white",placeholder:"Name"}),e.jsxs("select",{value:N,onChange:t=>A(t.target.value),className:"px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white",children:[e.jsx("option",{children:"Science"}),e.jsx("option",{children:"Commerce"}),e.jsx("option",{children:"Humanities"})]}),e.jsx("input",{value:D,onChange:t=>B(t.target.value),className:"w-16 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white",placeholder:"Marks"}),e.jsxs("button",{onClick:q,className:"inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold cursor-pointer",children:[e.jsx(X,{className:"w-3 h-3"})," INSERT"]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("span",{className:"text-slate-400 font-bold",children:"Target RollNo:"}),e.jsx("input",{value:T,onChange:t=>L(t.target.value),className:"w-16 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white"}),e.jsx("button",{onClick:$,className:"px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold cursor-pointer",children:"UPDATE (+5 Marks)"}),e.jsx("button",{onClick:W,className:"px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold cursor-pointer",children:"DELETE"}),e.jsx("button",{onClick:H,className:"px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer",children:"con.commit()"}),e.jsx("button",{onClick:Q,className:"px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-600 hover:bg-slate-700 text-amber-200 font-bold cursor-pointer",children:"con.rollback()"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono uppercase text-sky-400 font-bold",children:[e.jsx("span",{children:"Executed Python Code"}),e.jsx(w,{text:k})]}),e.jsx("pre",{className:"text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed whitespace-pre-wrap",children:k})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono uppercase text-amber-400 font-bold",children:[e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx(G,{className:"w-3.5 h-3.5"}),"Python Console Output"]}),e.jsxs("span",{className:"text-slate-400",children:["rowcount: ",O]})]}),e.jsx("pre",{className:"text-xs font-mono text-amber-200 overflow-x-auto leading-relaxed whitespace-pre-wrap",children:U})]}),e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2 overflow-x-auto",children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono uppercase text-emerald-400 font-bold",children:[e.jsxs("span",{children:["SchoolDB.STUDENT (",o.length," rows)"]}),e.jsxs("span",{className:"text-slate-400",children:["ptr: ",p]})]}),e.jsxs("table",{className:"w-full text-[11px] font-mono text-left border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-slate-800 text-slate-400",children:[e.jsx("th",{className:"py-1.5 pr-2",children:"RollNo"}),e.jsx("th",{className:"py-1.5 pr-2",children:"SName"}),e.jsx("th",{className:"py-1.5 pr-2",children:"Stream"}),e.jsx("th",{className:"py-1.5",children:"Marks"})]})}),e.jsx("tbody",{className:"divide-y divide-slate-800/70",children:o.map((t,n)=>e.jsxs("tr",{className:n===p-1?"bg-sky-500/15 text-sky-200":"text-slate-200",children:[e.jsx("td",{className:"py-1.5 pr-2 font-bold text-cyan-300",children:t.roll}),e.jsx("td",{className:"py-1.5 pr-2",children:t.name}),e.jsx("td",{className:"py-1.5 pr-2 text-slate-400",children:t.stream}),e.jsx("td",{className:"py-1.5 font-semibold text-emerald-300",children:t.marks.toFixed(1)})]},t.roll))})]})]})]})]})}const ee=["All (12)","Setup & Connect","INSERT & Parameters","SELECT & Fetch","UPDATE & DELETE","CBSE 5-Mark Board Programs"];function ce(){const[r,c]=i.useState("All (12)"),o=i.useMemo(()=>r==="All (12)"?v:v.filter(s=>s.category===r),[r]);return e.jsxs("section",{className:"rounded-2xl bg-slate-900/90 border border-slate-700/80 p-6 sm:p-8 space-y-6 shadow-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-mono font-bold uppercase text-emerald-400",children:"CBSE Class XII (Code 083) Complete Worked Examples Bank"}),e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-white mt-1",children:"12 Exam-Ready Python-MySQL Programs with Outputs & Marking Rules"})]}),e.jsx("div",{className:"flex flex-wrap gap-1.5 text-xs font-mono",children:ee.map(s=>e.jsx("button",{type:"button",onClick:()=>c(s),className:`px-3 py-1.5 rounded-lg border cursor-pointer transition ${r===s?"bg-sky-500/20 border-sky-400 text-sky-200 font-bold":"bg-slate-950 border-slate-800 text-slate-400 hover:text-white"}`,children:s},s))})]}),e.jsx("div",{className:"grid grid-cols-1 gap-5",children:o.map(s=>e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-[11px] font-mono mb-1",children:[e.jsx("span",{className:"px-2 py-0.5 rounded bg-sky-950 border border-sky-700/60 text-sky-300 font-bold",children:s.category}),e.jsx("span",{className:"px-2 py-0.5 rounded bg-emerald-950 border border-emerald-700/60 text-emerald-300",children:s.examWeight}),e.jsx("span",{className:"text-slate-400",children:s.syllabusTag})]}),e.jsx("h3",{className:"text-base sm:text-lg font-bold text-white",children:s.title})]}),e.jsx(w,{text:s.code})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-5 gap-4",children:[e.jsx("pre",{className:"lg:col-span-3 rounded-xl bg-slate-900/90 border border-slate-800 p-4 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed",children:s.code}),e.jsxs("div",{className:"lg:col-span-2 flex flex-col justify-between gap-3",children:[e.jsxs("div",{className:"rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-1.5",children:[e.jsx("div",{className:"text-[10px] font-mono uppercase text-amber-400 font-bold",children:"Sample Console Output"}),e.jsx("pre",{className:"font-mono text-xs text-amber-200 overflow-x-auto leading-relaxed whitespace-pre-wrap",children:s.output})]}),e.jsxs("div",{className:"rounded-xl bg-sky-950/35 border border-sky-700/40 p-3 text-xs text-sky-200 leading-relaxed",children:[e.jsx("strong",{className:"text-sky-300",children:"CBSE Examiner Tip:"})," ",s.boardTip]})]})]})]},s.id))})]})}function le({topicIndex:r}){const c=J[r];return!c||c.length===0?null:e.jsxs("section",{className:"bg-slate-800/60 border border-sky-500/35 rounded-xl p-6 space-y-5",children:[e.jsx("div",{className:"flex items-center justify-between flex-wrap gap-2",children:e.jsxs("div",{children:[e.jsxs("span",{className:"text-[11px] font-mono uppercase font-bold text-sky-400",children:["CBSE Class XII Practical Examples · Topic ",r]}),e.jsx("h2",{className:"text-xl font-bold text-white",children:"Additional Solved Python-MySQL Examples & Outputs"})]})}),e.jsx("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-4",children:c.map(o=>e.jsxs("div",{className:"rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-3 flex flex-col justify-between",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsx("h3",{className:"text-sm font-bold text-cyan-300",children:o.title}),e.jsx(w,{text:o.code})]}),e.jsx("pre",{className:"rounded-lg bg-slate-900 border border-slate-800 p-3 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed",children:o.code}),e.jsxs("div",{className:"rounded-lg bg-slate-900/70 border border-slate-800 p-2.5",children:[e.jsx("div",{className:"text-[10px] font-mono uppercase text-amber-400 mb-1",children:"Expected Output"}),e.jsx("pre",{className:"font-mono text-xs text-amber-200 whitespace-pre-wrap leading-relaxed",children:o.output})]})]},o.title))})]})}export{ce as C,ne as L,se as M,le as T,ae as a};
