import{j as e,b as a}from"./vendor-react-core-ChRuzK86.js";import{T as p,P as c,F as i}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{M as l,T as q,a as d}from"./study-cbse-class-12-computer-science-083-006_004_python-mysql-database-connectivity-shared-DQKAz4pf.js";import{d as x,h as f,j as n,ad as y,k as b,D as g,u as m,l as P,n as D,P as L,an as j,K as _,z as B,a2 as Q,a1 as O,by as W,s as U}from"./vendor-icons-DglONwLN.js";const H=[{id:1,question:"[Topic 10 Q1] Which Python module is officially used in CBSE Class 12 Computer Science for MySQL database connectivity?",options:["sqlite3","mysql.connector","psycopg2","cx_Oracle"],correctAnswer:1,explanation:"mysql.connector is the standard driver specified in the CBSE Class 12 CS (083) curriculum."},{id:2,question:"[Topic 10 Q2] Which method is used to establish a connection to a MySQL database in mysql.connector?",options:["mysql.connector.open()","mysql.connector.connect()","mysql.connector.start()","mysql.connector.create_connection()"],correctAnswer:1,explanation:"mysql.connector.connect(host, user, password, database) is the connection factory method."},{id:3,question:"[Topic 10 Q3] What is the return type of the method connection.is_connected()?",options:["Integer (1 or 0)","String ('connected')","Boolean (True or False)","None"],correctAnswer:2,explanation:"is_connected() returns True if the connection is active and healthy, otherwise False."},{id:4,question:"[Topic 10 Q4] Which object is used to execute SQL queries and retrieve results in Python-MySQL connectivity?",options:["Connection object","Cursor object","Statement object","RecordSet object"],correctAnswer:1,explanation:"The cursor object (created by con.cursor()) acts as the workhorse for query execution and result handling."},{id:5,question:"[Topic 10 Q5] What does cursor.fetchone() return when there are no more rows left to fetch?",options:["Empty tuple ()","Empty list []","None","Throws StopIteration error"],correctAnswer:2,explanation:"fetchone() returns None when the result set has been exhausted."},{id:6,question:"[Topic 10 Q6] What does cursor.fetchall() return if the query produced zero matching rows?",options:["None","Empty list []","Empty tuple ()","False"],correctAnswer:1,explanation:"fetchall() returns an empty list [] if no rows match the query."},{id:7,question:"[Topic 10 Q7] Why must connection.commit() be called after executing an INSERT or UPDATE statement?",options:["To close the database connection","To permanently save pending transactional changes to disk","To clear the cursor memory buffer","To encrypt the data"],correctAnswer:1,explanation:"By default, transactions are not autocommitted; con.commit() writes DML changes permanently."},{id:8,question:"[Topic 10 Q8] Which placeholder symbol is used for parameterized queries in mysql.connector?",options:["'?'","'%s'","':val'","'$'"],correctAnswer:1,explanation:"mysql.connector strictly uses '%s' as the parameter placeholder for all data types."},{id:9,question:"[Topic 10 Q9] How must parameter values be passed to cursor.execute() when using placeholders?",options:["As a dictionary only","As a tuple or sequence of values","As a comma-separated string","As a single integer"],correctAnswer:1,explanation:"Parameters must be supplied as a tuple (or list) matching the '%s' placeholders in order."},{id:10,question:"[Topic 10 Q10] What is the data structure of a single row returned by cursor.fetchone()?",options:["Dictionary","Tuple","List","Set"],correctAnswer:1,explanation:"By default, mysql.connector returns each row as a Python tuple of attribute values."},{id:11,question:"[Topic 10 Q11] Which method is used to undo uncommitted changes in a database transaction?",options:["con.undo()","con.rollback()","con.revert()","con.abort()"],correctAnswer:1,explanation:"con.rollback() cancels all pending changes in the current transaction block."},{id:12,question:"[Topic 10 Q12] What will happen if you execute an INSERT statement but forget to call con.commit()?",options:["Python throws an unhandled exception","The record appears in MySQL temporarily for 1 hour","The record is NOT saved to the database table permanently","The table is automatically dropped"],correctAnswer:2,explanation:"Without commit(), the transaction is discarded when the connection terminates, leaving table unchanged."},{id:13,question:"[Topic 10 Q13] What does the cursor.rowcount property contain after executing an UPDATE statement?",options:["Total number of rows in the table","Number of rows affected/modified by the UPDATE statement","Always returns 0","Returns None"],correctAnswer:1,explanation:"For DML statements (INSERT, UPDATE, DELETE), rowcount returns the number of rows affected."},{id:14,question:"[Topic 10 Q14] Which exception class in mysql.connector catches all database-related operational errors?",options:["DatabaseError","mysql.connector.Error","SQLError","ConnectionError"],correctAnswer:1,explanation:"mysql.connector.Error is the base exception class for MySQL operational and client errors."},{id:15,question:"[Topic 10 Q15] How can you iterate through records without calling fetchall() into a temporary list?",options:["for row in cur:","while cur.has_next():","for row in con:","for i in range(cur.size):"],correctAnswer:0,explanation:"The cursor object supports direct iteration: 'for row in cur:' fetches tuples one by one."},{id:16,question:"[Topic 10 Q16] Which parameter is NOT a valid argument to mysql.connector.connect()?",options:["host","user","password","tablename"],correctAnswer:3,explanation:"'tablename' is not a connection parameter. Tables are queried in SQL statements, not at connection time."},{id:17,question:"[Topic 10 Q17] What is the purpose of using parameterized queries with '%s' rather than string concatenation?",options:["To make Python code run 10x faster","To prevent SQL Injection vulnerabilities and handle data escaping automatically","To reduce RAM usage","To avoid creating a cursor"],correctAnswer:1,explanation:"Parameterized queries separate SQL logic from user data, preventing SQL injection."},{id:18,question:"[Topic 10 Q18] If you want to fetch the first 3 rows of a 100-row result set, which method call is most appropriate?",options:["cur.fetchone(3)","cur.fetchmany(3)","cur.fetchall()[:3]","cur.get(3)"],correctAnswer:1,explanation:"cur.fetchmany(3) fetches up to 3 rows from the cursor."},{id:19,question:"[Topic 10 Q19] What is the default TCP/IP port used by MySQL Server?",options:["8080","1521","3306","5432"],correctAnswer:2,explanation:"MySQL listens on TCP port 3306 by default."},{id:20,question:"[Topic 10 Q20] In CBSE board exam Python-MySQL scripts, what should always be closed before program termination?",options:["Only the operating system","Both the cursor and connection objects (cur.close(), con.close())","Only the Python interpreter","Nothing needs to be closed"],correctAnswer:1,explanation:"Always close both the cursor and the connection to release server and client resources."},{id:21,question:"[Topic 10 Q21] Given 'res = cur.fetchall()', if 'res' has 4 rows with 3 columns, what is 'len(res)'?",options:["12","4","3","7"],correctAnswer:1,explanation:"res is a list of 4 row tuples, so len(res) is 4."},{id:22,question:"[Topic 10 Q22] If 'row = cur.fetchone()' returns '(101, 'Sunil', 84.5)', what expression gives the student's name?",options:["row['Name']","row[1]","row(1)","row.Name"],correctAnswer:1,explanation:"Rows are tuples, so the second column (Name) is accessed by index 1: 'row[1]'."},{id:23,question:"[Topic 10 Q23] What happens if MySQL server is not running when 'mysql.connector.connect()' is called?",options:["Python hangs indefinitely","mysql.connector.Error (Can't connect to MySQL server) is raised","Python creates a temporary local database in RAM","The function returns False"],correctAnswer:1,explanation:"A connection failure raises a mysql.connector.Error with the connection error code."},{id:24,question:"[Topic 10 Q24] Which clause in a try-except structure is guaranteed to run for resource cleanup?",options:["else","except","finally","catch"],correctAnswer:2,explanation:"The 'finally' block always executes, ensuring connections are closed even on errors."},{id:25,question:"[Topic 10 Q25] Can DDL commands like 'CREATE TABLE' and 'DROP TABLE' be executed using cursor.execute()?",options:["Yes, cursor.execute() can execute any valid SQL DDL statement","No, cursor only works with SELECT","Only in MySQL 8.0+","Only if written in lowercase"],correctAnswer:0,explanation:"cursor.execute() can execute all valid SQL statements including DDL, DML, DQL, and TCL."}],F=`================================================================================\r
CBSE CLASS 12 COMPUTER SCIENCE (SUBJECT CODE 083)\r
UNIT III: DATABASE MANAGEMENT (20 MARKS)\r
TOPIC 10: EXCEPTION HANDLING IN DATABASE OPERATIONS: HANDLING MYSQL.CONNECTOR.ERROR WITH TRY-EXCEPT\r
GUIDANCE BY: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. CORE CONCEPT SUMMARY:\r
Network outages, duplicate keys, invalid passwords, or syntax errors throw mysql.connector.Error exceptions. Try-except blocks ensure graceful handling.\r
\r
2. KEY EXAMINATION POINTS:\r
  (1) Catching Database Errors: 'except mysql.connector.Error as err: print(f"Error: {err}")'\r
  (2) Key Error Attributes: 'err.errno' contains the numerical MySQL error code (e.g. 1062 for Duplicate entry), 'err.msg' contains description.\r
  (3) The finally block ensures database connections and cursors are safely closed even when unhandled exceptions occur.\r
  (4) Safe transaction pattern: try -> execute -> con.commit() -> except -> con.rollback() -> finally -> con.close().\r
\r
3. SYNTAX & CODE SNIPPET:\r
import mysql.connector\r
\r
con = None\r
try:\r
    con = mysql.connector.connect(host="localhost", user="root", password="tiger", database="SchoolDB")\r
    cur = con.cursor()\r
    \r
    # Attempting to insert duplicate primary key\r
    cur.execute("INSERT INTO Student VALUES (101, 'Duplicate', 'Arts', 75.0);")\r
    con.commit()\r
    print("Record saved!")\r
except mysql.connector.Error as err:\r
    print(f"Database Error [{err.errno}]: {err.msg}")\r
    if con:\r
        con.rollback()\r
finally:\r
    if con and con.is_connected():\r
        cur.close()\r
        con.close()\r
        print("Database connection safely closed.")\r
\r
4. CBSE COMMON PITFALLS:\r
Always remember to commit transactions and close both cursor and connection.\r
\r
5. REVISION CHECKLIST:\r
  [ ] Understand connect() parameters: host, user, password, database.\r
  [ ] Know the difference between fetchone(), fetchmany(), and fetchall().\r
  [ ] Remember that fetchone() returns None and fetchall() returns [] when exhausted.\r
  [ ] Master con.commit() for INSERT/UPDATE/DELETE.\r
  [ ] Know that '%s' is the universal placeholder in mysql.connector.\r
\r
================================================================================\r
END OF REVISION SHEET · TOPIC 10 · CODER & ACCOTAX BARRACKPORE\r
================================================================================`;function Y(){return e.jsxs("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:[e.jsxs("header",{className:"border-b border-slate-700/60 pb-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-sky-400 mb-2",children:[e.jsx(x,{className:"w-7 h-7"}),e.jsx("span",{className:"text-xs font-bold tracking-widest uppercase bg-sky-950/80 px-2.5 py-1 rounded-md border border-sky-800/60",children:"Unit III: Database Management (20 Marks) · Topic 10"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold text-white tracking-tight",children:"Exception Handling in Database Operations: Handling mysql.connector.Error with try-except"}),e.jsx("p",{className:"mt-2 text-base text-slate-400 max-w-4xl leading-relaxed",children:"Graceful Recovery · Database Error Codes · Safe Resource Cleanup. Master this essential CBSE examination topic with verified Python-MySQL scripts, fetch methods, transaction control, and board exam question sets."})]}),e.jsx(l,{currentIndex:10}),e.jsx("section",{children:e.jsx(p,{teacherName:"Sukanta Hui",designation:"Master Teacher & CBSE Computer Science Mentor",organization:"Coder & AccoTax, Barrackpore",experienceYears:27,specialization:"Python Programming, Relational DBMS & CBSE Class 12 Board Prep",message:"Python-MySQL Connectivity is the vital bridge connecting Unit I Python Programming with Unit III Relational Databases. In the CBSE board exam, questions on writing a Python function to insert or display database records carry 3 to 5 marks. The number one student error is forgetting con.commit() after an INSERT or UPDATE statement!"})}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(f,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Robust Database Programming with Exception Handling"})]}),e.jsx("p",{className:"text-slate-300 leading-relaxed text-sm sm:text-base",children:"Network outages, duplicate keys, invalid passwords, or syntax errors throw mysql.connector.Error exceptions. Try-except blocks ensure graceful handling."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mt-4",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsxs("span",{className:"text-sm text-slate-300",children:["Catching Database Errors:"," ",e.jsx("code",{children:'except mysql.connector.Error as err: print(f"Error: {err}")'})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-slate-300",children:"Key Error Attributes: 'err.errno' contains the numerical MySQL error code (e.g. 1062 for Duplicate entry), 'err.msg' contains description."})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-slate-300",children:"The finally block ensures database connections and cursors are safely closed even when unhandled exceptions occur."})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-slate-300",children:"Safe transaction pattern: try → execute → con.commit() → except → con.rollback() → finally → con.close()."})]})]})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(y,{className:"w-5 h-5 text-amber-400"}),e.jsx("span",{children:"Python Code & Connectivity Demonstration"})]}),e.jsx("p",{className:"text-slate-300 text-sm",children:"Examine the syntax and authentic Python connectivity patterns tested frequently in CBSE Class 12 examinations:"}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-emerald-400 font-mono text-sm leading-relaxed",children:`import mysql.connector

con = None
try:
    con = mysql.connector.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
    cur = con.cursor()
    
    # Attempting to insert duplicate primary key
    cur.execute("INSERT INTO Student VALUES (101, 'Duplicate', 'Arts', 75.0);")
    con.commit()
    print("Record saved!")
except mysql.connector.Error as err:
    print(f"Database Error [{err.errno}]: {err.msg}")
    if con:
        con.rollback()
finally:
    if con and con.is_connected():
        cur.close()
        con.close()
        print("Database connection safely closed.")`})})]}),e.jsx(q,{topicIndex:10}),e.jsxs("section",{className:"bg-amber-950/30 border border-amber-800/50 rounded-xl p-6 space-y-3",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-amber-400",children:[e.jsx(b,{className:"w-6 h-6"}),e.jsx("h2",{className:"text-lg font-bold",children:"CBSE Board Exam Traps & Common Examiner Pitfalls"})]}),e.jsx("p",{className:"text-sm text-amber-200/90 leading-relaxed",children:"Always remember con.commit() for DML operations (INSERT, UPDATE, DELETE). Without it, MySQL will not write your changes to disk!"})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(g,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Printable Study Notes & Revision Sheet"})]})}),e.jsx(c,{content:F,filename:"CBSE_Class12_CS_Topic10_Revision_Notes.txt"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-white",children:[e.jsx(m,{className:"w-6 h-6 text-indigo-400"}),e.jsx("h2",{className:"text-2xl font-bold",children:"Practice & Self-Assessment (25 Curated Questions)"})]}),e.jsx(i,{questions:H,title:"Topic 10: Self-Evaluation & CBSE Board Pattern MCQ Challenge"})]}),e.jsx(d,{currentIndex:10})]})}const ie=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})),K=[{id:1,question:"[Topic 11 Q1] Which Python module is officially used in CBSE Class 12 Computer Science for MySQL database connectivity?",options:["sqlite3","mysql.connector","psycopg2","cx_Oracle"],correctAnswer:1,explanation:"mysql.connector is the standard driver specified in the CBSE Class 12 CS (083) curriculum."},{id:2,question:"[Topic 11 Q2] Which method is used to establish a connection to a MySQL database in mysql.connector?",options:["mysql.connector.open()","mysql.connector.connect()","mysql.connector.start()","mysql.connector.create_connection()"],correctAnswer:1,explanation:"mysql.connector.connect(host, user, password, database) is the connection factory method."},{id:3,question:"[Topic 11 Q3] What is the return type of the method connection.is_connected()?",options:["Integer (1 or 0)","String ('connected')","Boolean (True or False)","None"],correctAnswer:2,explanation:"is_connected() returns True if the connection is active and healthy, otherwise False."},{id:4,question:"[Topic 11 Q4] Which object is used to execute SQL queries and retrieve results in Python-MySQL connectivity?",options:["Connection object","Cursor object","Statement object","RecordSet object"],correctAnswer:1,explanation:"The cursor object (created by con.cursor()) acts as the workhorse for query execution and result handling."},{id:5,question:"[Topic 11 Q5] What does cursor.fetchone() return when there are no more rows left to fetch?",options:["Empty tuple ()","Empty list []","None","Throws StopIteration error"],correctAnswer:2,explanation:"fetchone() returns None when the result set has been exhausted."},{id:6,question:"[Topic 11 Q6] What does cursor.fetchall() return if the query produced zero matching rows?",options:["None","Empty list []","Empty tuple ()","False"],correctAnswer:1,explanation:"fetchall() returns an empty list [] if no rows match the query."},{id:7,question:"[Topic 11 Q7] Why must connection.commit() be called after executing an INSERT or UPDATE statement?",options:["To close the database connection","To permanently save pending transactional changes to disk","To clear the cursor memory buffer","To encrypt the data"],correctAnswer:1,explanation:"By default, transactions are not autocommitted; con.commit() writes DML changes permanently."},{id:8,question:"[Topic 11 Q8] Which placeholder symbol is used for parameterized queries in mysql.connector?",options:["'?'","'%s'","':val'","'$'"],correctAnswer:1,explanation:"mysql.connector strictly uses '%s' as the parameter placeholder for all data types."},{id:9,question:"[Topic 11 Q9] How must parameter values be passed to cursor.execute() when using placeholders?",options:["As a dictionary only","As a tuple or sequence of values","As a comma-separated string","As a single integer"],correctAnswer:1,explanation:"Parameters must be supplied as a tuple (or list) matching the '%s' placeholders in order."},{id:10,question:"[Topic 11 Q10] What is the data structure of a single row returned by cursor.fetchone()?",options:["Dictionary","Tuple","List","Set"],correctAnswer:1,explanation:"By default, mysql.connector returns each row as a Python tuple of attribute values."},{id:11,question:"[Topic 11 Q11] Which method is used to undo uncommitted changes in a database transaction?",options:["con.undo()","con.rollback()","con.revert()","con.abort()"],correctAnswer:1,explanation:"con.rollback() cancels all pending changes in the current transaction block."},{id:12,question:"[Topic 11 Q12] What will happen if you execute an INSERT statement but forget to call con.commit()?",options:["Python throws an unhandled exception","The record appears in MySQL temporarily for 1 hour","The record is NOT saved to the database table permanently","The table is automatically dropped"],correctAnswer:2,explanation:"Without commit(), the transaction is discarded when the connection terminates, leaving table unchanged."},{id:13,question:"[Topic 11 Q13] What does the cursor.rowcount property contain after executing an UPDATE statement?",options:["Total number of rows in the table","Number of rows affected/modified by the UPDATE statement","Always returns 0","Returns None"],correctAnswer:1,explanation:"For DML statements (INSERT, UPDATE, DELETE), rowcount returns the number of rows affected."},{id:14,question:"[Topic 11 Q14] Which exception class in mysql.connector catches all database-related operational errors?",options:["DatabaseError","mysql.connector.Error","SQLError","ConnectionError"],correctAnswer:1,explanation:"mysql.connector.Error is the base exception class for MySQL operational and client errors."},{id:15,question:"[Topic 11 Q15] How can you iterate through records without calling fetchall() into a temporary list?",options:["for row in cur:","while cur.has_next():","for row in con:","for i in range(cur.size):"],correctAnswer:0,explanation:"The cursor object supports direct iteration: 'for row in cur:' fetches tuples one by one."},{id:16,question:"[Topic 11 Q16] Which parameter is NOT a valid argument to mysql.connector.connect()?",options:["host","user","password","tablename"],correctAnswer:3,explanation:"'tablename' is not a connection parameter. Tables are queried in SQL statements, not at connection time."},{id:17,question:"[Topic 11 Q17] What is the purpose of using parameterized queries with '%s' rather than string concatenation?",options:["To make Python code run 10x faster","To prevent SQL Injection vulnerabilities and handle data escaping automatically","To reduce RAM usage","To avoid creating a cursor"],correctAnswer:1,explanation:"Parameterized queries separate SQL logic from user data, preventing SQL injection."},{id:18,question:"[Topic 11 Q18] If you want to fetch the first 3 rows of a 100-row result set, which method call is most appropriate?",options:["cur.fetchone(3)","cur.fetchmany(3)","cur.fetchall()[:3]","cur.get(3)"],correctAnswer:1,explanation:"cur.fetchmany(3) fetches up to 3 rows from the cursor."},{id:19,question:"[Topic 11 Q19] What is the default TCP/IP port used by MySQL Server?",options:["8080","1521","3306","5432"],correctAnswer:2,explanation:"MySQL listens on TCP port 3306 by default."},{id:20,question:"[Topic 11 Q20] In CBSE board exam Python-MySQL scripts, what should always be closed before program termination?",options:["Only the operating system","Both the cursor and connection objects (cur.close(), con.close())","Only the Python interpreter","Nothing needs to be closed"],correctAnswer:1,explanation:"Always close both the cursor and the connection to release server and client resources."},{id:21,question:"[Topic 11 Q21] Given 'res = cur.fetchall()', if 'res' has 4 rows with 3 columns, what is 'len(res)'?",options:["12","4","3","7"],correctAnswer:1,explanation:"res is a list of 4 row tuples, so len(res) is 4."},{id:22,question:"[Topic 11 Q22] If 'row = cur.fetchone()' returns '(101, 'Sunil', 84.5)', what expression gives the student's name?",options:["row['Name']","row[1]","row(1)","row.Name"],correctAnswer:1,explanation:"Rows are tuples, so the second column (Name) is accessed by index 1: 'row[1]'."},{id:23,question:"[Topic 11 Q23] What happens if MySQL server is not running when 'mysql.connector.connect()' is called?",options:["Python hangs indefinitely","mysql.connector.Error (Can't connect to MySQL server) is raised","Python creates a temporary local database in RAM","The function returns False"],correctAnswer:1,explanation:"A connection failure raises a mysql.connector.Error with the connection error code."},{id:24,question:"[Topic 11 Q24] Which clause in a try-except structure is guaranteed to run for resource cleanup?",options:["else","except","finally","catch"],correctAnswer:2,explanation:"The 'finally' block always executes, ensuring connections are closed even on errors."},{id:25,question:"[Topic 11 Q25] Can DDL commands like 'CREATE TABLE' and 'DROP TABLE' be executed using cursor.execute()?",options:["Yes, cursor.execute() can execute any valid SQL DDL statement","No, cursor only works with SELECT","Only in MySQL 8.0+","Only if written in lowercase"],correctAnswer:0,explanation:"cursor.execute() can execute all valid SQL statements including DDL, DML, DQL, and TCL."}],z=`================================================================================\r
CBSE CLASS 12 COMPUTER SCIENCE (SUBJECT CODE 083)\r
UNIT III: DATABASE MANAGEMENT (20 MARKS)\r
TOPIC 11: BUILDING A COMPLETE PYTHON-MYSQL CRUD APPLICATION (STUDENT / BANKING MANAGEMENT)\r
GUIDANCE BY: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. CORE CONCEPT SUMMARY:\r
A complete, production-grade menu-driven Python application implementing all four CRUD operations: Create, Read, Update, and Delete on a MySQL table.\r
\r
2. KEY EXAMINATION POINTS:\r
  (1) Menu-driven architecture using while True loop and clean functional decomposition.\r
  (2) Modular functions: insert_student(), view_all(), search_student(), update_marks(), delete_student().\r
  (3) Proper input validation, exception handling, and transaction commits across all operations.\r
  (4) Standard template required for CBSE Class 12 Computer Science practical lab project (Code 083).\r
\r
3. SYNTAX & CODE SNIPPET:\r
import mysql.connector\r
\r
def get_connection():\r
    return mysql.connector.connect(host="localhost", user="root", password="tiger", database="SchoolDB")\r
\r
def insert_student():\r
    con = get_connection()\r
    cur = con.cursor()\r
    r = int(input("Roll No: "))\r
    n = input("Name: ")\r
    m = float(input("Marks: "))\r
    cur.execute("INSERT INTO Student VALUES (%s, %s, %s);", (r, n, m))\r
    con.commit()\r
    print("Student enrolled successfully!")\r
    cur.close()\r
    con.close()\r
\r
def view_all():\r
    con = get_connection()\r
    cur = con.cursor()\r
    cur.execute("SELECT * FROM Student;")\r
    rows = cur.fetchall()\r
    for row in rows:\r
        print(row)\r
    cur.close()\r
    con.close()\r
\r
4. CBSE COMMON PITFALLS:\r
Always remember to commit transactions and close both cursor and connection.\r
\r
5. REVISION CHECKLIST:\r
  [ ] Understand connect() parameters: host, user, password, database.\r
  [ ] Know the difference between fetchone(), fetchmany(), and fetchall().\r
  [ ] Remember that fetchone() returns None and fetchall() returns [] when exhausted.\r
  [ ] Master con.commit() for INSERT/UPDATE/DELETE.\r
  [ ] Know that '%s' is the universal placeholder in mysql.connector.\r
\r
================================================================================\r
END OF REVISION SHEET · TOPIC 11 · CODER & ACCOTAX BARRACKPORE\r
================================================================================`;function G(){return e.jsxs("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:[e.jsxs("header",{className:"border-b border-slate-700/60 pb-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-sky-400 mb-2",children:[e.jsx(x,{className:"w-7 h-7"}),e.jsx("span",{className:"text-xs font-bold tracking-widest uppercase bg-sky-950/80 px-2.5 py-1 rounded-md border border-sky-800/60",children:"Unit III: Database Management (20 Marks) · Topic 11"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold text-white tracking-tight",children:"Building a Complete Python-MySQL CRUD Application (Student / Banking Management)"}),e.jsx("p",{className:"mt-2 text-base text-slate-400 max-w-4xl leading-relaxed",children:"End-to-End Project · Menu-Driven System · Production Quality Script. Master this essential CBSE examination topic with verified Python-MySQL scripts, fetch methods, transaction control, and board exam question sets."})]}),e.jsx(l,{currentIndex:11}),e.jsx("section",{children:e.jsx(p,{teacherName:"Sukanta Hui",designation:"Master Teacher & CBSE Computer Science Mentor",organization:"Coder & AccoTax, Barrackpore",experienceYears:27,specialization:"Python Programming, Relational DBMS & CBSE Class 12 Board Prep",message:"Python-MySQL Connectivity is the vital bridge connecting Unit I Python Programming with Unit III Relational Databases. In the CBSE board exam, questions on writing a Python function to insert or display database records carry 3 to 5 marks. The number one student error is forgetting con.commit() after an INSERT or UPDATE statement!"})}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(f,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Full-Stack Menu-Driven Python-MySQL Application"})]}),e.jsx("p",{className:"text-slate-300 leading-relaxed text-sm sm:text-base",children:"A complete, production-grade menu-driven Python application implementing all four CRUD operations: Create, Read, Update, and Delete on a MySQL table."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mt-4",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-slate-300",children:"Menu-driven architecture using while True loop and clean functional decomposition."})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-slate-300",children:"Modular functions: insert_student(), view_all(), search_student(), update_marks(), delete_student()."})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-slate-300",children:"Proper input validation, exception handling, and transaction commits across all operations."})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-slate-300",children:"Standard template required for CBSE Class 12 Computer Science practical lab project (Code 083)."})]})]})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(y,{className:"w-5 h-5 text-amber-400"}),e.jsx("span",{children:"Python Code & Connectivity Demonstration"})]}),e.jsx("p",{className:"text-slate-300 text-sm",children:"Examine the syntax and authentic Python connectivity patterns tested frequently in CBSE Class 12 examinations:"}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-emerald-400 font-mono text-sm leading-relaxed",children:`import mysql.connector

def get_connection():
    return mysql.connector.connect(host="localhost", user="root", password="tiger", database="SchoolDB")

def insert_student():
    con = get_connection()
    cur = con.cursor()
    r = int(input("Roll No: "))
    n = input("Name: ")
    m = float(input("Marks: "))
    cur.execute("INSERT INTO Student VALUES (%s, %s, %s);", (r, n, m))
    con.commit()
    print("Student enrolled successfully!")
    cur.close()
    con.close()

def view_all():
    con = get_connection()
    cur = con.cursor()
    cur.execute("SELECT * FROM Student;")
    rows = cur.fetchall()
    for row in rows:
        print(row)
    cur.close()
    con.close()`})})]}),e.jsx(q,{topicIndex:11}),e.jsxs("section",{className:"bg-amber-950/30 border border-amber-800/50 rounded-xl p-6 space-y-3",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-amber-400",children:[e.jsx(b,{className:"w-6 h-6"}),e.jsx("h2",{className:"text-lg font-bold",children:"CBSE Board Exam Traps & Common Examiner Pitfalls"})]}),e.jsx("p",{className:"text-sm text-amber-200/90 leading-relaxed",children:"Always remember con.commit() for DML operations (INSERT, UPDATE, DELETE). Without it, MySQL will not write your changes to disk!"})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(g,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Printable Study Notes & Revision Sheet"})]})}),e.jsx(c,{content:z,filename:"CBSE_Class12_CS_Topic11_Revision_Notes.txt"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-white",children:[e.jsx(m,{className:"w-6 h-6 text-indigo-400"}),e.jsx("h2",{className:"text-2xl font-bold",children:"Practice & Self-Assessment (25 Curated Questions)"})]}),e.jsx(i,{questions:K,title:"Topic 11: Self-Evaluation & CBSE Board Pattern MCQ Challenge"})]}),e.jsx(d,{currentIndex:11})]})}const le=Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})),V=[{id:1,question:"[Topic 12 Q1] Which Python module is officially used in CBSE Class 12 Computer Science for MySQL database connectivity?",options:["sqlite3","mysql.connector","psycopg2","cx_Oracle"],correctAnswer:1,explanation:"mysql.connector is the standard driver specified in the CBSE Class 12 CS (083) curriculum."},{id:2,question:"[Topic 12 Q2] Which method is used to establish a connection to a MySQL database in mysql.connector?",options:["mysql.connector.open()","mysql.connector.connect()","mysql.connector.start()","mysql.connector.create_connection()"],correctAnswer:1,explanation:"mysql.connector.connect(host, user, password, database) is the connection factory method."},{id:3,question:"[Topic 12 Q3] What is the return type of the method connection.is_connected()?",options:["Integer (1 or 0)","String ('connected')","Boolean (True or False)","None"],correctAnswer:2,explanation:"is_connected() returns True if the connection is active and healthy, otherwise False."},{id:4,question:"[Topic 12 Q4] Which object is used to execute SQL queries and retrieve results in Python-MySQL connectivity?",options:["Connection object","Cursor object","Statement object","RecordSet object"],correctAnswer:1,explanation:"The cursor object (created by con.cursor()) acts as the workhorse for query execution and result handling."},{id:5,question:"[Topic 12 Q5] What does cursor.fetchone() return when there are no more rows left to fetch?",options:["Empty tuple ()","Empty list []","None","Throws StopIteration error"],correctAnswer:2,explanation:"fetchone() returns None when the result set has been exhausted."},{id:6,question:"[Topic 12 Q6] What does cursor.fetchall() return if the query produced zero matching rows?",options:["None","Empty list []","Empty tuple ()","False"],correctAnswer:1,explanation:"fetchall() returns an empty list [] if no rows match the query."},{id:7,question:"[Topic 12 Q7] Why must connection.commit() be called after executing an INSERT or UPDATE statement?",options:["To close the database connection","To permanently save pending transactional changes to disk","To clear the cursor memory buffer","To encrypt the data"],correctAnswer:1,explanation:"By default, transactions are not autocommitted; con.commit() writes DML changes permanently."},{id:8,question:"[Topic 12 Q8] Which placeholder symbol is used for parameterized queries in mysql.connector?",options:["'?'","'%s'","':val'","'$'"],correctAnswer:1,explanation:"mysql.connector strictly uses '%s' as the parameter placeholder for all data types."},{id:9,question:"[Topic 12 Q9] How must parameter values be passed to cursor.execute() when using placeholders?",options:["As a dictionary only","As a tuple or sequence of values","As a comma-separated string","As a single integer"],correctAnswer:1,explanation:"Parameters must be supplied as a tuple (or list) matching the '%s' placeholders in order."},{id:10,question:"[Topic 12 Q10] What is the data structure of a single row returned by cursor.fetchone()?",options:["Dictionary","Tuple","List","Set"],correctAnswer:1,explanation:"By default, mysql.connector returns each row as a Python tuple of attribute values."},{id:11,question:"[Topic 12 Q11] Which method is used to undo uncommitted changes in a database transaction?",options:["con.undo()","con.rollback()","con.revert()","con.abort()"],correctAnswer:1,explanation:"con.rollback() cancels all pending changes in the current transaction block."},{id:12,question:"[Topic 12 Q12] What will happen if you execute an INSERT statement but forget to call con.commit()?",options:["Python throws an unhandled exception","The record appears in MySQL temporarily for 1 hour","The record is NOT saved to the database table permanently","The table is automatically dropped"],correctAnswer:2,explanation:"Without commit(), the transaction is discarded when the connection terminates, leaving table unchanged."},{id:13,question:"[Topic 12 Q13] What does the cursor.rowcount property contain after executing an UPDATE statement?",options:["Total number of rows in the table","Number of rows affected/modified by the UPDATE statement","Always returns 0","Returns None"],correctAnswer:1,explanation:"For DML statements (INSERT, UPDATE, DELETE), rowcount returns the number of rows affected."},{id:14,question:"[Topic 12 Q14] Which exception class in mysql.connector catches all database-related operational errors?",options:["DatabaseError","mysql.connector.Error","SQLError","ConnectionError"],correctAnswer:1,explanation:"mysql.connector.Error is the base exception class for MySQL operational and client errors."},{id:15,question:"[Topic 12 Q15] How can you iterate through records without calling fetchall() into a temporary list?",options:["for row in cur:","while cur.has_next():","for row in con:","for i in range(cur.size):"],correctAnswer:0,explanation:"The cursor object supports direct iteration: 'for row in cur:' fetches tuples one by one."},{id:16,question:"[Topic 12 Q16] Which parameter is NOT a valid argument to mysql.connector.connect()?",options:["host","user","password","tablename"],correctAnswer:3,explanation:"'tablename' is not a connection parameter. Tables are queried in SQL statements, not at connection time."},{id:17,question:"[Topic 12 Q17] What is the purpose of using parameterized queries with '%s' rather than string concatenation?",options:["To make Python code run 10x faster","To prevent SQL Injection vulnerabilities and handle data escaping automatically","To reduce RAM usage","To avoid creating a cursor"],correctAnswer:1,explanation:"Parameterized queries separate SQL logic from user data, preventing SQL injection."},{id:18,question:"[Topic 12 Q18] If you want to fetch the first 3 rows of a 100-row result set, which method call is most appropriate?",options:["cur.fetchone(3)","cur.fetchmany(3)","cur.fetchall()[:3]","cur.get(3)"],correctAnswer:1,explanation:"cur.fetchmany(3) fetches up to 3 rows from the cursor."},{id:19,question:"[Topic 12 Q19] What is the default TCP/IP port used by MySQL Server?",options:["8080","1521","3306","5432"],correctAnswer:2,explanation:"MySQL listens on TCP port 3306 by default."},{id:20,question:"[Topic 12 Q20] In CBSE board exam Python-MySQL scripts, what should always be closed before program termination?",options:["Only the operating system","Both the cursor and connection objects (cur.close(), con.close())","Only the Python interpreter","Nothing needs to be closed"],correctAnswer:1,explanation:"Always close both the cursor and the connection to release server and client resources."},{id:21,question:"[Topic 12 Q21] Given 'res = cur.fetchall()', if 'res' has 4 rows with 3 columns, what is 'len(res)'?",options:["12","4","3","7"],correctAnswer:1,explanation:"res is a list of 4 row tuples, so len(res) is 4."},{id:22,question:"[Topic 12 Q22] If 'row = cur.fetchone()' returns '(101, 'Sunil', 84.5)', what expression gives the student's name?",options:["row['Name']","row[1]","row(1)","row.Name"],correctAnswer:1,explanation:"Rows are tuples, so the second column (Name) is accessed by index 1: 'row[1]'."},{id:23,question:"[Topic 12 Q23] What happens if MySQL server is not running when 'mysql.connector.connect()' is called?",options:["Python hangs indefinitely","mysql.connector.Error (Can't connect to MySQL server) is raised","Python creates a temporary local database in RAM","The function returns False"],correctAnswer:1,explanation:"A connection failure raises a mysql.connector.Error with the connection error code."},{id:24,question:"[Topic 12 Q24] Which clause in a try-except structure is guaranteed to run for resource cleanup?",options:["else","except","finally","catch"],correctAnswer:2,explanation:"The 'finally' block always executes, ensuring connections are closed even on errors."},{id:25,question:"[Topic 12 Q25] Can DDL commands like 'CREATE TABLE' and 'DROP TABLE' be executed using cursor.execute()?",options:["Yes, cursor.execute() can execute any valid SQL DDL statement","No, cursor only works with SELECT","Only in MySQL 8.0+","Only if written in lowercase"],correctAnswer:0,explanation:"cursor.execute() can execute all valid SQL statements including DDL, DML, DQL, and TCL."}],X=`================================================================================\r
CBSE CLASS 12 COMPUTER SCIENCE (SUBJECT CODE 083)\r
UNIT III: DATABASE MANAGEMENT (20 MARKS)\r
TOPIC 12: DOWNLOADABLE DOCUMENTS: PYTHON-MYSQL CONNECTIVITY REFERENCE GUIDE & CHEATSHEET\r
GUIDANCE BY: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. CORE CONCEPT SUMMARY:\r
Printable revision sheets with connection parameter tables, cursor fetch method comparisons, commit rules, and template code for board exams.\r
\r
2. KEY EXAMINATION POINTS:\r
  (1) Summary of all connect() parameters: host, user, password, database, port.\r
  (2) Comparison matrix of fetchone() vs fetchmany() vs fetchall().\r
  (3) Template code snippets for 3-mark and 5-mark board programming questions.\r
  (4) Master teacher tips by Sukanta Hui on avoiding common syntax errors in board exams.\r
\r
3. SYNTAX & CODE SNIPPET:\r
# Quick Reference Card:\r
# 1. con = mysql.connector.connect(...)\r
# 2. cur = con.cursor()\r
# 3. cur.execute(sql, params)\r
# 4. con.commit()       (for DML)\r
# 5. cur.fetchall()     (for SELECT)\r
# 6. cur.close(); con.close()\r
\r
4. CBSE COMMON PITFALLS:\r
Always remember to commit transactions and close both cursor and connection.\r
\r
5. REVISION CHECKLIST:\r
  [ ] Understand connect() parameters: host, user, password, database.\r
  [ ] Know the difference between fetchone(), fetchmany(), and fetchall().\r
  [ ] Remember that fetchone() returns None and fetchall() returns [] when exhausted.\r
  [ ] Master con.commit() for INSERT/UPDATE/DELETE.\r
  [ ] Know that '%s' is the universal placeholder in mysql.connector.\r
\r
================================================================================\r
END OF REVISION SHEET · TOPIC 12 · CODER & ACCOTAX BARRACKPORE\r
================================================================================`;function $(){return e.jsxs("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:[e.jsxs("header",{className:"border-b border-slate-700/60 pb-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-sky-400 mb-2",children:[e.jsx(x,{className:"w-7 h-7"}),e.jsx("span",{className:"text-xs font-bold tracking-widest uppercase bg-sky-950/80 px-2.5 py-1 rounded-md border border-sky-800/60",children:"Unit III: Database Management (20 Marks) · Topic 12"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold text-white tracking-tight",children:"Downloadable Documents: Python-MySQL Connectivity Reference Guide & Cheatsheet"}),e.jsx("p",{className:"mt-2 text-base text-slate-400 max-w-4xl leading-relaxed",children:"Quick Revision Sheets · Method Cheatsheets · Complete Exam Templates. Master this essential CBSE examination topic with verified Python-MySQL scripts, fetch methods, transaction control, and board exam question sets."})]}),e.jsx(l,{currentIndex:12}),e.jsx("section",{children:e.jsx(p,{teacherName:"Sukanta Hui",designation:"Master Teacher & CBSE Computer Science Mentor",organization:"Coder & AccoTax, Barrackpore",experienceYears:27,specialization:"Python Programming, Relational DBMS & CBSE Class 12 Board Prep",message:"Python-MySQL Connectivity is the vital bridge connecting Unit I Python Programming with Unit III Relational Databases. In the CBSE board exam, questions on writing a Python function to insert or display database records carry 3 to 5 marks. The number one student error is forgetting con.commit() after an INSERT or UPDATE statement!"})}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(f,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Comprehensive Python-MySQL Connectivity Reference Guide"})]}),e.jsx("p",{className:"text-slate-300 leading-relaxed text-sm sm:text-base",children:"Printable revision sheets with connection parameter tables, cursor fetch method comparisons, commit rules, and template code for board exams."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mt-4",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-slate-300",children:"Summary of all connect() parameters: host, user, password, database, port."})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-slate-300",children:"Comparison matrix of fetchone() vs fetchmany() vs fetchall()."})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-slate-300",children:"Template code snippets for 3-mark and 5-mark board programming questions."})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-slate-300",children:"Master teacher tips by Sukanta Hui on avoiding common syntax errors in board exams."})]})]})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(y,{className:"w-5 h-5 text-amber-400"}),e.jsx("span",{children:"Python Code & Connectivity Demonstration"})]}),e.jsx("p",{className:"text-slate-300 text-sm",children:"Examine the syntax and authentic Python connectivity patterns tested frequently in CBSE Class 12 examinations:"}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-emerald-400 font-mono text-sm leading-relaxed",children:`# Quick Reference Card:
# 1. con = mysql.connector.connect(...)
# 2. cur = con.cursor()
# 3. cur.execute(sql, params)
# 4. con.commit()       (for DML)
# 5. cur.fetchall()     (for SELECT)
# 6. cur.close(); con.close()`})})]}),e.jsxs("section",{className:"bg-amber-950/30 border border-amber-800/50 rounded-xl p-6 space-y-3",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-amber-400",children:[e.jsx(b,{className:"w-6 h-6"}),e.jsx("h2",{className:"text-lg font-bold",children:"CBSE Board Exam Traps & Common Examiner Pitfalls"})]}),e.jsx("p",{className:"text-sm text-amber-200/90 leading-relaxed",children:"Always remember con.commit() for DML operations (INSERT, UPDATE, DELETE). Without it, MySQL will not write your changes to disk!"})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(g,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Printable Study Notes & Revision Sheet"})]})}),e.jsx(c,{content:X,filename:"CBSE_Class12_CS_Topic12_Revision_Notes.txt"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-white",children:[e.jsx(m,{className:"w-6 h-6 text-indigo-400"}),e.jsx("h2",{className:"text-2xl font-bold",children:"Practice & Self-Assessment (25 Curated Questions)"})]}),e.jsx(i,{questions:V,title:"Topic 12: Self-Evaluation & CBSE Board Pattern MCQ Challenge"})]}),e.jsx(d,{currentIndex:12})]})}const de=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})),J=[{id:1,question:"[Topic 13 Q1] Which Python module is officially used in CBSE Class 12 Computer Science for MySQL database connectivity?",options:["sqlite3","mysql.connector","psycopg2","cx_Oracle"],correctAnswer:1,explanation:"mysql.connector is the standard driver specified in the CBSE Class 12 CS (083) curriculum."},{id:2,question:"[Topic 13 Q2] Which method is used to establish a connection to a MySQL database in mysql.connector?",options:["mysql.connector.open()","mysql.connector.connect()","mysql.connector.start()","mysql.connector.create_connection()"],correctAnswer:1,explanation:"mysql.connector.connect(host, user, password, database) is the connection factory method."},{id:3,question:"[Topic 13 Q3] What is the return type of the method connection.is_connected()?",options:["Integer (1 or 0)","String ('connected')","Boolean (True or False)","None"],correctAnswer:2,explanation:"is_connected() returns True if the connection is active and healthy, otherwise False."},{id:4,question:"[Topic 13 Q4] Which object is used to execute SQL queries and retrieve results in Python-MySQL connectivity?",options:["Connection object","Cursor object","Statement object","RecordSet object"],correctAnswer:1,explanation:"The cursor object (created by con.cursor()) acts as the workhorse for query execution and result handling."},{id:5,question:"[Topic 13 Q5] What does cursor.fetchone() return when there are no more rows left to fetch?",options:["Empty tuple ()","Empty list []","None","Throws StopIteration error"],correctAnswer:2,explanation:"fetchone() returns None when the result set has been exhausted."},{id:6,question:"[Topic 13 Q6] What does cursor.fetchall() return if the query produced zero matching rows?",options:["None","Empty list []","Empty tuple ()","False"],correctAnswer:1,explanation:"fetchall() returns an empty list [] if no rows match the query."},{id:7,question:"[Topic 13 Q7] Why must connection.commit() be called after executing an INSERT or UPDATE statement?",options:["To close the database connection","To permanently save pending transactional changes to disk","To clear the cursor memory buffer","To encrypt the data"],correctAnswer:1,explanation:"By default, transactions are not autocommitted; con.commit() writes DML changes permanently."},{id:8,question:"[Topic 13 Q8] Which placeholder symbol is used for parameterized queries in mysql.connector?",options:["'?'","'%s'","':val'","'$'"],correctAnswer:1,explanation:"mysql.connector strictly uses '%s' as the parameter placeholder for all data types."},{id:9,question:"[Topic 13 Q9] How must parameter values be passed to cursor.execute() when using placeholders?",options:["As a dictionary only","As a tuple or sequence of values","As a comma-separated string","As a single integer"],correctAnswer:1,explanation:"Parameters must be supplied as a tuple (or list) matching the '%s' placeholders in order."},{id:10,question:"[Topic 13 Q10] What is the data structure of a single row returned by cursor.fetchone()?",options:["Dictionary","Tuple","List","Set"],correctAnswer:1,explanation:"By default, mysql.connector returns each row as a Python tuple of attribute values."},{id:11,question:"[Topic 13 Q11] Which method is used to undo uncommitted changes in a database transaction?",options:["con.undo()","con.rollback()","con.revert()","con.abort()"],correctAnswer:1,explanation:"con.rollback() cancels all pending changes in the current transaction block."},{id:12,question:"[Topic 13 Q12] What will happen if you execute an INSERT statement but forget to call con.commit()?",options:["Python throws an unhandled exception","The record appears in MySQL temporarily for 1 hour","The record is NOT saved to the database table permanently","The table is automatically dropped"],correctAnswer:2,explanation:"Without commit(), the transaction is discarded when the connection terminates, leaving table unchanged."},{id:13,question:"[Topic 13 Q13] What does the cursor.rowcount property contain after executing an UPDATE statement?",options:["Total number of rows in the table","Number of rows affected/modified by the UPDATE statement","Always returns 0","Returns None"],correctAnswer:1,explanation:"For DML statements (INSERT, UPDATE, DELETE), rowcount returns the number of rows affected."},{id:14,question:"[Topic 13 Q14] Which exception class in mysql.connector catches all database-related operational errors?",options:["DatabaseError","mysql.connector.Error","SQLError","ConnectionError"],correctAnswer:1,explanation:"mysql.connector.Error is the base exception class for MySQL operational and client errors."},{id:15,question:"[Topic 13 Q15] How can you iterate through records without calling fetchall() into a temporary list?",options:["for row in cur:","while cur.has_next():","for row in con:","for i in range(cur.size):"],correctAnswer:0,explanation:"The cursor object supports direct iteration: 'for row in cur:' fetches tuples one by one."},{id:16,question:"[Topic 13 Q16] Which parameter is NOT a valid argument to mysql.connector.connect()?",options:["host","user","password","tablename"],correctAnswer:3,explanation:"'tablename' is not a connection parameter. Tables are queried in SQL statements, not at connection time."},{id:17,question:"[Topic 13 Q17] What is the purpose of using parameterized queries with '%s' rather than string concatenation?",options:["To make Python code run 10x faster","To prevent SQL Injection vulnerabilities and handle data escaping automatically","To reduce RAM usage","To avoid creating a cursor"],correctAnswer:1,explanation:"Parameterized queries separate SQL logic from user data, preventing SQL injection."},{id:18,question:"[Topic 13 Q18] If you want to fetch the first 3 rows of a 100-row result set, which method call is most appropriate?",options:["cur.fetchone(3)","cur.fetchmany(3)","cur.fetchall()[:3]","cur.get(3)"],correctAnswer:1,explanation:"cur.fetchmany(3) fetches up to 3 rows from the cursor."},{id:19,question:"[Topic 13 Q19] What is the default TCP/IP port used by MySQL Server?",options:["8080","1521","3306","5432"],correctAnswer:2,explanation:"MySQL listens on TCP port 3306 by default."},{id:20,question:"[Topic 13 Q20] In CBSE board exam Python-MySQL scripts, what should always be closed before program termination?",options:["Only the operating system","Both the cursor and connection objects (cur.close(), con.close())","Only the Python interpreter","Nothing needs to be closed"],correctAnswer:1,explanation:"Always close both the cursor and the connection to release server and client resources."},{id:21,question:"[Topic 13 Q21] Given 'res = cur.fetchall()', if 'res' has 4 rows with 3 columns, what is 'len(res)'?",options:["12","4","3","7"],correctAnswer:1,explanation:"res is a list of 4 row tuples, so len(res) is 4."},{id:22,question:"[Topic 13 Q22] If 'row = cur.fetchone()' returns '(101, 'Sunil', 84.5)', what expression gives the student's name?",options:["row['Name']","row[1]","row(1)","row.Name"],correctAnswer:1,explanation:"Rows are tuples, so the second column (Name) is accessed by index 1: 'row[1]'."},{id:23,question:"[Topic 13 Q23] What happens if MySQL server is not running when 'mysql.connector.connect()' is called?",options:["Python hangs indefinitely","mysql.connector.Error (Can't connect to MySQL server) is raised","Python creates a temporary local database in RAM","The function returns False"],correctAnswer:1,explanation:"A connection failure raises a mysql.connector.Error with the connection error code."},{id:24,question:"[Topic 13 Q24] Which clause in a try-except structure is guaranteed to run for resource cleanup?",options:["else","except","finally","catch"],correctAnswer:2,explanation:"The 'finally' block always executes, ensuring connections are closed even on errors."},{id:25,question:"[Topic 13 Q25] Can DDL commands like 'CREATE TABLE' and 'DROP TABLE' be executed using cursor.execute()?",options:["Yes, cursor.execute() can execute any valid SQL DDL statement","No, cursor only works with SELECT","Only in MySQL 8.0+","Only if written in lowercase"],correctAnswer:0,explanation:"cursor.execute() can execute all valid SQL statements including DDL, DML, DQL, and TCL."}],Z=`================================================================================\r
CBSE CLASS 12 COMPUTER SCIENCE (SUBJECT CODE 083)\r
UNIT III: DATABASE MANAGEMENT (20 MARKS)\r
TOPIC 13: PRACTICE YOUR SKILL HERE: PYTHON-MYSQL CODING LAB & OUTPUT PREDICTION\r
GUIDANCE BY: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
1. CORE CONCEPT SUMMARY:\r
Solve 20 authentic CBSE Class 12 Computer Science board problems including write-function, complete-the-code, and output-prediction questions.\r
\r
2. KEY EXAMINATION POINTS:\r
  (1) Fill in missing connection and cursor statements in incomplete scripts.\r
  (2) Write complete Python functions to query tables and display formatted records.\r
  (3) Debug scripts failing due to missing con.commit() or invalid placeholders.\r
  (4) Implement parameterized updates with user input.\r
\r
3. SYNTAX & CODE SNIPPET:\r
# Practice Challenge: Complete the function to display employees in Dept 'IT'\r
import mysql.connector\r
\r
def display_it_employees():\r
    con = mysql.connector.connect(host="localhost", user="root", password="tiger", database="CompanyDB")\r
    cur = con.cursor()\r
    # Write the execute statement and loop here:\r
    cur.execute("SELECT EmpId, EName, Salary FROM Employee WHERE Dept = 'IT';")\r
    for row in cur.fetchall():\r
        print(row[0], row[1], row[2])\r
    cur.close()\r
    con.close()\r
\r
4. CBSE COMMON PITFALLS:\r
Always remember to commit transactions and close both cursor and connection.\r
\r
5. REVISION CHECKLIST:\r
  [ ] Understand connect() parameters: host, user, password, database.\r
  [ ] Know the difference between fetchone(), fetchmany(), and fetchall().\r
  [ ] Remember that fetchone() returns None and fetchall() returns [] when exhausted.\r
  [ ] Master con.commit() for INSERT/UPDATE/DELETE.\r
  [ ] Know that '%s' is the universal placeholder in mysql.connector.\r
\r
================================================================================\r
END OF REVISION SHEET · TOPIC 13 · CODER & ACCOTAX BARRACKPORE\r
================================================================================`;function ee(){return e.jsxs("div",{className:"dark bg-slate-900 text-slate-200 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:[e.jsxs("header",{className:"border-b border-slate-700/60 pb-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-sky-400 mb-2",children:[e.jsx(x,{className:"w-7 h-7"}),e.jsx("span",{className:"text-xs font-bold tracking-widest uppercase bg-sky-950/80 px-2.5 py-1 rounded-md border border-sky-800/60",children:"Unit III: Database Management (20 Marks) · Topic 13"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold text-white tracking-tight",children:"Practice your Skill here: Python-MySQL Coding Lab & Output Prediction"}),e.jsx("p",{className:"mt-2 text-base text-slate-400 max-w-4xl leading-relaxed",children:"Interactive Code Simulator · Board Level Output Prediction · Real-World Exercises. Master this essential CBSE examination topic with verified Python-MySQL scripts, fetch methods, transaction control, and board exam question sets."})]}),e.jsx(l,{currentIndex:13}),e.jsx("section",{children:e.jsx(p,{teacherName:"Sukanta Hui",designation:"Master Teacher & CBSE Computer Science Mentor",organization:"Coder & AccoTax, Barrackpore",experienceYears:27,specialization:"Python Programming, Relational DBMS & CBSE Class 12 Board Prep",message:"Python-MySQL Connectivity is the vital bridge connecting Unit I Python Programming with Unit III Relational Databases. In the CBSE board exam, questions on writing a Python function to insert or display database records carry 3 to 5 marks. The number one student error is forgetting con.commit() after an INSERT or UPDATE statement!"})}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(f,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Practical Hands-On Python-MySQL Laboratory"})]}),e.jsx("p",{className:"text-slate-300 leading-relaxed text-sm sm:text-base",children:"Solve 20 authentic CBSE Class 12 Computer Science board problems including write-function, complete-the-code, and output-prediction questions."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mt-4",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-slate-300",children:"Fill in missing connection and cursor statements in incomplete scripts."})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-slate-300",children:"Write complete Python functions to query tables and display formatted records."})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-slate-300",children:"Debug scripts failing due to missing con.commit() or invalid placeholders."})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-700/80 rounded-lg p-4 flex items-start space-x-3",children:[e.jsx(n,{className:"w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-sm text-slate-300",children:"Implement parameterized updates with user input."})]})]})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(y,{className:"w-5 h-5 text-amber-400"}),e.jsx("span",{children:"Python Code & Connectivity Demonstration"})]}),e.jsx("p",{className:"text-slate-300 text-sm",children:"Examine the syntax and authentic Python connectivity patterns tested frequently in CBSE Class 12 examinations:"}),e.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-emerald-400 font-mono text-sm leading-relaxed",children:`# Practice Challenge: Complete the function to display employees in Dept 'IT'
import mysql.connector

def display_it_employees():
    con = mysql.connector.connect(host="localhost", user="root", password="tiger", database="CompanyDB")
    cur = con.cursor()
    # Write the execute statement and loop here:
    cur.execute("SELECT EmpId, EName, Salary FROM Employee WHERE Dept = 'IT';")
    for row in cur.fetchall():
        print(row[0], row[1], row[2])
    cur.close()
    con.close()`})})]}),e.jsxs("section",{className:"bg-amber-950/30 border border-amber-800/50 rounded-xl p-6 space-y-3",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-amber-400",children:[e.jsx(b,{className:"w-6 h-6"}),e.jsx("h2",{className:"text-lg font-bold",children:"CBSE Board Exam Traps & Common Examiner Pitfalls"})]}),e.jsx("p",{className:"text-sm text-amber-200/90 leading-relaxed",children:"Always remember con.commit() for DML operations (INSERT, UPDATE, DELETE). Without it, MySQL will not write your changes to disk!"})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(g,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Printable Study Notes & Revision Sheet"})]})}),e.jsx(c,{content:Z,filename:"CBSE_Class12_CS_Topic13_Revision_Notes.txt"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-white",children:[e.jsx(m,{className:"w-6 h-6 text-indigo-400"}),e.jsx("h2",{className:"text-2xl font-bold",children:"Practice & Self-Assessment (25 Curated Questions)"})]}),e.jsx(i,{questions:J,title:"Topic 13: Self-Evaluation & CBSE Board Pattern MCQ Challenge"})]}),e.jsx(d,{currentIndex:13})]})}const me=Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"})),S=[{setId:1,title:"Set 1: Student Information System & Academic Records",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard Python 3 and mysql.connector syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"1A1",marks:1,text:"Which method of the connection object is used to create a cursor object in mysql.connector?",solution:`con.cursor() (e.g. cur = con.cursor())
[Marking Scheme: 1 mark for cursor().]`},{qId:"1A2",marks:1,text:"What does cursor.fetchone() return when no more records are available to fetch?",solution:`None.
[Marking Scheme: 1 mark for None.]`},{qId:"1A3",marks:1,text:"Why does an INSERT statement executed via cursor.execute() not reflect in the MySQL table if con.commit() is omitted?",solution:`Because mysql.connector does not autocommit transactions by default; changes remain in uncommitted memory until explicitly committed to disk via con.commit().
[Marking Scheme: 1 mark for explaining non-autocommit / uncommitted transaction.]`},{qId:"1A4",marks:1,text:"Which placeholder character is universally used for parameterized queries in mysql.connector?",solution:`'%s' (percent followed by s).
[Marking Scheme: 1 mark for '%s'.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"1B1",marks:2,text:"Differentiate between fetchone() and fetchall() methods of the cursor object.",solution:`1. fetchone(): Returns the next single row as a Python tuple, or None if no rows remain.
2. fetchall(): Returns all remaining rows as a list of Python tuples, or an empty list [] if no rows remain.
[Marking Scheme: 1 mark for fetchone, 1 mark for fetchall.]`},{qId:"1B2",marks:2,text:"Write a Python code snippet to check whether a database connection named 'mycon' was established successfully, and print an appropriate message.",solution:`if mycon.is_connected():
    print("Database Connection Established Successfully!")
else:
    print("Connection Failed!")
[Marking Scheme: 1 mark for is_connected() check, 1 mark for proper if-else logic.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"1C1",marks:3,text:"Write a Python function 'insert_student(roll, name, marks)' that connects to database 'SchoolDB' on localhost as user 'root' with password 'pass123', and inserts a new student record into table 'Student(RollNo, SName, Marks)' using a parameterized query.",solution:`import mysql.connector

def insert_student(roll, name, marks):
    con = mysql.connector.connect(host='localhost', user='root', password='pass123', database='SchoolDB')
    cur = con.cursor()
    query = "INSERT INTO Student VALUES (%s, %s, %s);"
    cur.execute(query, (roll, name, marks))
    con.commit()
    print("Student record added successfully!")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connect(), 1 mark for parameterized execute() and commit(), 1 mark for proper resource closing.]`},{qId:"1C2",marks:3,text:"Write a Python function 'display_toppers()' that connects to 'SchoolDB' and displays the RollNo and Name of all students who scored Marks >= 90.0 in a clean tabular format.",solution:`import mysql.connector

def display_toppers():
    con = mysql.connector.connect(host='localhost', user='root', password='pass123', database='SchoolDB')
    cur = con.cursor()
    cur.execute("SELECT RollNo, SName FROM Student WHERE Marks >= 90.0;")
    for roll, name in cur.fetchall():
        print(f"{roll:<10}{name}")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connect & query, 1 mark for fetchall() loop, 1 mark for printing and closing.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"1D1",marks:6,text:`Consider a MySQL table 'Student (RollNo INT PRIMARY KEY, SName VARCHAR(30), Stream VARCHAR(15), Marks DECIMAL(5,2))'.
Write a complete menu-driven Python program that provides the following operations:
1. Insert a new student
2. Display all students belonging to a user-specified Stream
3. Update Marks of a student given their RollNo
4. Delete a student record given their RollNo
5. Exit
Ensure proper transaction commit, exception handling with mysql.connector.Error, and resource closing.`,solution:`import mysql.connector

def get_connection():
    return mysql.connector.connect(host='localhost', user='root', password='pass123', database='SchoolDB')

def insert_student():
    try:
        con = get_connection()
        cur = con.cursor()
        r = int(input("Enter Roll No: "))
        n = input("Enter Name: ")
        s = input("Enter Stream: ")
        m = float(input("Enter Marks: "))
        cur.execute("INSERT INTO Student VALUES (%s, %s, %s, %s);", (r, n, s, m))
        con.commit()
        print("Record added!")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)

def display_by_stream():
    con = get_connection()
    cur = con.cursor()
    s = input("Enter Stream to filter: ")
    cur.execute("SELECT * FROM Student WHERE Stream = %s;", (s,))
    rows = cur.fetchall()
    for row in rows:
        print(row)
    cur.close(); con.close()

def update_marks():
    con = get_connection()
    cur = con.cursor()
    r = int(input("Enter Roll No to update: "))
    m = float(input("Enter New Marks: "))
    cur.execute("UPDATE Student SET Marks = %s WHERE RollNo = %s;", (m, r))
    con.commit()
    print("Marks updated!")
    cur.close(); con.close()

def delete_student():
    con = get_connection()
    cur = con.cursor()
    r = int(input("Enter Roll No to delete: "))
    cur.execute("DELETE FROM Student WHERE RollNo = %s;", (r,))
    con.commit()
    print("Record deleted!")
    cur.close(); con.close()

# Menu Loop
while True:
    print("\\n1. Insert  2. View by Stream  3. Update Marks  4. Delete  5. Exit")
    ch = input("Enter choice (1-5): ")
    if ch == '1': insert_student()
    elif ch == '2': display_by_stream()
    elif ch == '3': update_marks()
    elif ch == '4': delete_student()
    elif ch == '5': break
    else: print("Invalid choice!")
[Marking Scheme: 1 mark for connection helper, 1 mark for insert with commit, 1 mark for query with stream filter, 1 mark for update with commit, 1 mark for delete with commit, 1 mark for menu structure.]`}]}]},{setId:2,title:"Set 2: Employee Payroll & HR Management",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard Python 3 and mysql.connector syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"2A1",marks:1,text:"What is the default TCP port number used by MySQL connector to connect to MySQL Server?",solution:`3306.
[Marking Scheme: 1 mark for 3306.]`},{qId:"2A2",marks:1,text:"What does cursor.rowcount represent after executing an UPDATE query?",solution:`The number of rows that were updated/affected by the UPDATE statement.
[Marking Scheme: 1 mark for number of affected rows.]`},{qId:"2A3",marks:1,text:"Which method is used to undo uncommitted database operations in a transaction?",solution:`con.rollback()
[Marking Scheme: 1 mark for rollback().]`},{qId:"2A4",marks:1,text:"What type of object is returned by cursor.fetchall()?",solution:`A list of tuples.
[Marking Scheme: 1 mark for list of tuples.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"2B1",marks:2,text:"Why should SQL queries with user input use parameterized '%s' placeholders rather than Python f-strings or string concatenation?",solution:`To prevent SQL Injection vulnerabilities and ensure that special characters and data types are automatically quoted and escaped by the driver.
[Marking Scheme: 1 mark for SQL injection prevention, 1 mark for proper escaping/quoting.]`},{qId:"2B2",marks:2,text:`What will be the output of the following code if table Employee contains 3 records?
cur.execute("SELECT * FROM Employee;")
print(cur.fetchone())
print(len(cur.fetchall()))`,solution:`Line 2 prints the first employee tuple: (EmpId, Name, ...)
Line 3 prints: 2 (because fetchone() already consumed 1 row, leaving 3 - 1 = 2 rows for fetchall()).
[Marking Scheme: 1 mark for first tuple, 1 mark for 2.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"2C1",marks:3,text:"Write a Python function 'hike_salary(dept, percentage)' that connects to database 'CompanyDB' and increases the salary of all employees in the given department by the specified percentage.",solution:`import mysql.connector

def hike_salary(dept, percentage):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='CompanyDB')
    cur = con.cursor()
    factor = 1 + (percentage / 100)
    query = "UPDATE Employee SET Salary = Salary * %s WHERE Dept = %s;"
    cur.execute(query, (factor, dept))
    con.commit()
    print(f"{cur.rowcount} employees updated!")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connect, 1 mark for parameterized query with factor, 1 mark for commit and close.]`},{qId:"2C2",marks:3,text:"Write a Python function 'count_by_dept()' that displays each department name and the total number of employees working in that department using a GROUP BY query.",solution:`import mysql.connector

def count_by_dept():
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='CompanyDB')
    cur = con.cursor()
    cur.execute("SELECT Dept, COUNT(*) FROM Employee GROUP BY Dept;")
    for dept, count in cur.fetchall():
        print(f"{dept:<15}: {count} employees")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connect, 1 mark for GROUP BY query execution, 1 mark for iterating and displaying.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"2D1",marks:6,text:`Write a complete Python script to manage table 'Employee (EmpId INT PRIMARY KEY, EName VARCHAR(30), Dept VARCHAR(20), Salary INT, DOJ DATE)'.
The program should:
(a) Prompt user for EmpId, EName, Dept, Salary, and DOJ, and insert the record.
(b) Display all employees earning more than 50,000.
(c) Handle mysql.connector.Error using a try-except block.
(d) Ensure con.commit() and close both cursor and connection in a finally block.`,solution:`import mysql.connector

con = None
cur = None
try:
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='CompanyDB')
    cur = con.cursor()
    
    # (a) Insert employee
    eid = int(input("Enter EmpId: "))
    name = input("Enter Name: ")
    dept = input("Enter Dept: ")
    sal = int(input("Enter Salary: "))
    doj = input("Enter DOJ (YYYY-MM-DD): ")
    
    insert_sql = "INSERT INTO Employee VALUES (%s, %s, %s, %s, %s);"
    cur.execute(insert_sql, (eid, name, dept, sal, doj))
    con.commit()
    print("Employee enrolled successfully!")
    
    # (b) Display employees earning > 50000
    print("\\n--- High Earners (Salary > 50,000) ---")
    cur.execute("SELECT EmpId, EName, Dept, Salary FROM Employee WHERE Salary > 50000;")
    for row in cur.fetchall():
        print(f"{row[0]} | {row[1]} | {row[2]} | Rs. {row[3]}")

except mysql.connector.Error as err:
    print("Database Exception Encountered:", err)
    if con: con.rollback()
finally:
    if cur: cur.close()
    if con and con.is_connected(): con.close(); print("Connection closed safely.")
[Marking Scheme: 2 marks for insert with tuple parameters and commit, 2 marks for query and loop, 1 mark for try-except with rollback, 1 mark for finally resource cleanup.]`}]}]},{setId:3,title:"Set 3: Retail Supermarket & Inventory Control",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard Python 3 and mysql.connector syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"3A1",marks:1,text:"Which parameter in mysql.connector.connect() specifies the name of the database to use?",solution:`database (e.g. database='SupermarketDB')
[Marking Scheme: 1 mark for database.]`},{qId:"3A2",marks:1,text:"What does cur.fetchmany(5) return if there are only 3 rows remaining in the cursor?",solution:`A list containing the 3 remaining rows as tuples.
[Marking Scheme: 1 mark for 3 rows as list of tuples.]`},{qId:"3A3",marks:1,text:"True or False: A cursor must be recreated after every single execute() call on the same connection.",solution:`False. The same cursor can be reused to execute multiple sequential queries.
[Marking Scheme: 1 mark for False.]`},{qId:"3A4",marks:1,text:"What exception is raised when database authentication fails due to an incorrect password in mysql.connector?",solution:`mysql.connector.Error (Access denied for user).
[Marking Scheme: 1 mark for mysql.connector.Error.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"3B1",marks:2,text:`Explain the difference between executing 'cur.execute("SELECT * FROM Item;")' and executing 'cur.execute("DELETE FROM Item WHERE Qty = 0;")' regarding transaction commit.`,solution:`1. The SELECT statement is a read-only query (DQL) and does NOT require con.commit().
2. The DELETE statement is a data modification command (DML) and MUST be followed by con.commit() to make the deletion permanent.
[Marking Scheme: 1 mark for SELECT no commit, 1 mark for DELETE requires commit.]`},{qId:"3B2",marks:2,text:"Write a Python snippet to iterate directly over a cursor without calling fetchall().",solution:`cur.execute("SELECT ItemCode, ItemName, Price FROM Item;")
for row in cur:
    print(row[0], row[1], row[2])
[Marking Scheme: 2 marks for 'for row in cur:' loop.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"3C1",marks:3,text:"Write a Python function 'add_stock(icode, added_qty)' that updates the Stock of a product in table 'Item(ItemCode, ItemName, Price, Stock)' by adding the given quantity.",solution:`import mysql.connector

def add_stock(icode, added_qty):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='StoreDB')
    cur = con.cursor()
    query = "UPDATE Item SET Stock = Stock + %s WHERE ItemCode = %s;"
    cur.execute(query, (added_qty, icode))
    con.commit()
    print(f"Stock updated! Rows affected: {cur.rowcount}")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connection, 1 mark for parameterized UPDATE with commit, 1 mark for closing.]`},{qId:"3C2",marks:3,text:"Write a Python function 'display_low_stock(threshold)' that displays the ItemCode, ItemName, and Stock of all items having Stock below the given threshold.",solution:`import mysql.connector

def display_low_stock(threshold):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='StoreDB')
    cur = con.cursor()
    query = "SELECT ItemCode, ItemName, Stock FROM Item WHERE Stock < %s ORDER BY Stock ASC;"
    cur.execute(query, (threshold,))
    for code, name, qty in cur.fetchall():
        print(f"{code:<10}{name:<25}{qty:>5}")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connect, 1 mark for single-element tuple parameter \`(threshold,)\`, 1 mark for display loop.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"3D1",marks:6,text:`Table: ITEM (ItemCode INT PRIMARY KEY, ItemName VARCHAR(30), Category VARCHAR(20), Price DECIMAL(8,2), Stock INT)
Write a complete Python script with two functions:
(a) 'search_item(category)': accepts category name, queries database 'StoreDB', and displays all items in that category.
(b) 'bulk_discount(category, disc_percent)': applies a discount percentage to the Price of all items in that category, commits transaction, and prints the number of discounted items.
Include proper error handling with try-except in both functions.`,solution:`import mysql.connector

def search_item(category):
    try:
        con = mysql.connector.connect(host='localhost', user='root', password='password', database='StoreDB')
        cur = con.cursor()
        cur.execute("SELECT ItemCode, ItemName, Price, Stock FROM ITEM WHERE Category = %s;", (category,))
        rows = cur.fetchall()
        if not rows:
            print("No items found in category:", category)
        else:
            for r in rows:
                print(f"Code: {r[0]} | Name: {r[1]} | Price: Rs.{r[2]} | Stock: {r[3]}")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Database error:", err)

def bulk_discount(category, disc_percent):
    try:
        con = mysql.connector.connect(host='localhost', user='root', password='password', database='StoreDB')
        cur = con.cursor()
        factor = 1 - (disc_percent / 100)
        query = "UPDATE ITEM SET Price = Price * %s WHERE Category = %s;"
        cur.execute(query, (factor, category))
        con.commit()
        print(f"Success! {cur.rowcount} items discounted by {disc_percent}%.")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Database error:", err)
[Marking Scheme: 3 marks for search_item with error handling and parameterization, 3 marks for bulk_discount with factor calculation, commit, and rowcount.]`}]}]},{setId:4,title:"Set 4: Airline Flight Schedules & Passenger Bookings",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard Python 3 and mysql.connector syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"4A1",marks:1,text:"How do you pass a single parameter to a parameterized query in mysql.connector?",solution:`As a single-element tuple with a trailing comma: (value, )
[Marking Scheme: 1 mark for single-element tuple (val, ).]`},{qId:"4A2",marks:1,text:"What is returned by cursor.fetchall() if a query returns 0 rows?",solution:`An empty list: []
[Marking Scheme: 1 mark for empty list [].]`},{qId:"4A3",marks:1,text:"Which method must be called on a connection object to close the socket channel?",solution:`con.close()
[Marking Scheme: 1 mark for close().]`},{qId:"4A4",marks:1,text:"Can cursor.execute() execute a CREATE TABLE statement?",solution:`Yes, cursor.execute() can execute any valid SQL DDL statement.
[Marking Scheme: 1 mark for Yes.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"4B1",marks:2,text:"Explain the purpose of the 'finally' block in a database connectivity script.",solution:`The 'finally' block is guaranteed to execute whether an exception occurred or not. It is primarily used to close open cursors and database connections to prevent memory and connection leaks.
[Marking Scheme: 2 marks for guaranteed execution & resource cleanup explanation.]`},{qId:"4B2",marks:2,text:"Write a Python statement to connect to a MySQL server running on port 3307 on the local machine.",solution:`con = mysql.connector.connect(host='localhost', port=3307, user='root', password='tiger', database='AirlinesDB')
[Marking Scheme: 2 marks for correct port=3307 parameter.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"4C1",marks:3,text:"Write a Python function 'book_ticket(pname, flight_no, fare)' that inserts a new booking record into table 'Booking(PName, FlightNo, Fare)' and displays the generated Ticket ID.",solution:`import mysql.connector

def book_ticket(pname, flight_no, fare):
    con = mysql.connector.connect(host='localhost', user='root', password='tiger', database='AirlinesDB')
    cur = con.cursor()
    query = "INSERT INTO Booking (PName, FlightNo, Fare) VALUES (%s, %s, %s);"
    cur.execute(query, (pname, flight_no, fare))
    con.commit()
    print("Ticket booked successfully! Booking ID:", cur.lastrowid)
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connection, 1 mark for execute with parameters & commit, 1 mark for closing.]`},{qId:"4C2",marks:3,text:"Write a Python function 'search_flights(origin, dest)' that queries table 'Flight' and displays all flights operating between the given origin and destination.",solution:`import mysql.connector

def search_flights(origin, dest):
    con = mysql.connector.connect(host='localhost', user='root', password='tiger', database='AirlinesDB')
    cur = con.cursor()
    query = "SELECT FlightNo, Airline, Fare FROM Flight WHERE Origin = %s AND Dest = %s;"
    cur.execute(query, (origin, dest))
    for fno, airline, fare in cur.fetchall():
        print(f"{fno} | {airline} | Rs. {fare}")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connect, 1 mark for parameterized query with tuple (origin, dest), 1 mark for iteration.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"4D1",marks:6,text:`Table: FLIGHT (FlightNo VARCHAR(10) PRIMARY KEY, Airline VARCHAR(20), Origin VARCHAR(20), Dest VARCHAR(20), Fare INT, Seats INT)
Write a complete Python script that:
(a) Connects to 'AirlinesDB'.
(b) Defines 'cancel_flight(fno)': deletes the flight and commits.
(c) Defines 'update_fare(fno, new_fare)': updates the fare and commits.
(d) Defines 'display_flights_by_airline(airline)': shows all flights for that airline.
(e) Includes exception handling for database errors.`,solution:`import mysql.connector

def get_connection():
    return mysql.connector.connect(host='localhost', user='root', password='tiger', database='AirlinesDB')

def cancel_flight(fno):
    try:
        con = get_connection()
        cur = con.cursor()
        cur.execute("DELETE FROM FLIGHT WHERE FlightNo = %s;", (fno,))
        con.commit()
        print(f"Flight {fno} cancelled! ({cur.rowcount} row affected)")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)

def update_fare(fno, new_fare):
    try:
        con = get_connection()
        cur = con.cursor()
        cur.execute("UPDATE FLIGHT SET Fare = %s WHERE FlightNo = %s;", (new_fare, fno))
        con.commit()
        print("Fare updated successfully!")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)

def display_flights_by_airline(airline):
    try:
        con = get_connection()
        cur = con.cursor()
        cur.execute("SELECT FlightNo, Origin, Dest, Fare FROM FLIGHT WHERE Airline = %s;", (airline,))
        for r in cur.fetchall():
            print(f"{r[0]} | {r[1]} -> {r[2]} | Rs. {r[3]}")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)
[Marking Scheme: 2 marks for cancel_flight with commit, 2 marks for update_fare with commit, 2 marks for display function with tuple parameter.]`}]}]},{setId:5,title:"Set 5: Banking Operations & Account Management",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard Python 3 and mysql.connector syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"5A1",marks:1,text:"Which Python statement imports the mysql connector module under the alias 'mycon'?",solution:`import mysql.connector as mycon
[Marking Scheme: 1 mark for correct import statement.]`},{qId:"5A2",marks:1,text:`What is the result of 'cur.execute("SELECT * FROM Account;")' followed by 'row = cur.fetchone()' on row attribute access?`,solution:`The returned 'row' is a tuple; attributes are accessed by numerical zero-based index: row[0], row[1], etc.
[Marking Scheme: 1 mark for tuple and indexing.]`},{qId:"5A3",marks:1,text:"Why should you call cur.close() and con.close() after finishing database operations?",solution:`To release server resources, network sockets, and prevent connection pool exhaustion.
[Marking Scheme: 1 mark for resource release.]`},{qId:"5A4",marks:1,text:"What will happen if you attempt to insert a duplicate primary key into a MySQL table using Python?",solution:`mysql.connector raises a mysql.connector.Error with errno 1062 (Duplicate entry).
[Marking Scheme: 1 mark for raising mysql.connector.Error / Duplicate entry.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"5B1",marks:2,text:"Explain how transaction rollback works in mysql.connector using try-except.",solution:`When an exception occurs inside the try block during multiple DML operations, calling 'con.rollback()' in the except block reverts all uncommitted modifications, maintaining database integrity (atomicity).
[Marking Scheme: 2 marks for atomicity and reverting uncommitted changes explanation.]`},{qId:"5B2",marks:2,text:"Write a Python snippet to accept account balance from user and find accounts with Balance > user_balance using a parameterized query.",solution:`bal = float(input("Enter minimum balance: "))
cur.execute("SELECT * FROM Account WHERE Balance > %s;", (bal,))
for row in cur.fetchall():
    print(row)
[Marking Scheme: 2 marks for \`(bal,)\` tuple and loop.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"5C1",marks:3,text:"Write a Python function 'deposit(acc_no, amount)' that increases the Balance of the given account in table 'Account(AccNo, CustName, Balance)' and commits the transaction.",solution:`import mysql.connector

def deposit(acc_no, amount):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='BankDB')
    cur = con.cursor()
    cur.execute("UPDATE Account SET Balance = Balance + %s WHERE AccNo = %s;", (amount, acc_no))
    con.commit()
    print(f"Successfully deposited Rs. {amount} to Account {acc_no}!")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connection, 1 mark for UPDATE with tuple (amount, acc_no) & commit, 1 mark for closing.]`},{qId:"5C2",marks:3,text:"Write a Python function 'transfer(from_acc, to_acc, amount)' that deducts amount from 'from_acc' and adds it to 'to_acc' inside a single transaction, rolling back if an error occurs.",solution:`import mysql.connector

def transfer(from_acc, to_acc, amount):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='BankDB')
    cur = con.cursor()
    try:
        cur.execute("UPDATE Account SET Balance = Balance - %s WHERE AccNo = %s;", (amount, from_acc))
        cur.execute("UPDATE Account SET Balance = Balance + %s WHERE AccNo = %s;", (amount, to_acc))
        con.commit()
        print("Transfer successful!")
    except mysql.connector.Error as err:
        con.rollback()
        print("Transfer failed, transaction rolled back:", err)
    finally:
        cur.close(); con.close()
[Marking Scheme: 1 mark for two updates, 1 mark for commit and rollback on error, 1 mark for finally closing.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"5D1",marks:6,text:`Table: ACCOUNT (AccNo INT PRIMARY KEY, CustName VARCHAR(30), AccType VARCHAR(15), Balance DECIMAL(12,2))
Write a complete menu-driven Python program with functions:
1. 'open_account()': inserts a new account with validation.
2. 'check_balance(acc_no)': displays customer name and balance.
3. 'close_account(acc_no)': deletes account if balance is 0.
4. 'display_high_value_accounts()': lists accounts with balance >= 100000.
Include error handling with mysql.connector.Error.`,solution:`import mysql.connector

def get_con():
    return mysql.connector.connect(host='localhost', user='root', password='password', database='BankDB')

def open_account():
    try:
        con = get_con(); cur = con.cursor()
        ano = int(input("Enter AccNo: "))
        cname = input("Enter CustName: ")
        atype = input("Enter AccType (Savings/Current): ")
        bal = float(input("Enter Initial Balance: "))
        cur.execute("INSERT INTO ACCOUNT VALUES (%s, %s, %s, %s);", (ano, cname, atype, bal))
        con.commit()
        print("Account opened successfully!")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Database error:", err)

def check_balance(ano):
    con = get_con(); cur = con.cursor()
    cur.execute("SELECT CustName, Balance FROM ACCOUNT WHERE AccNo = %s;", (ano,))
    row = cur.fetchone()
    if row:
        print(f"Customer: {row[0]} | Balance: Rs. {row[1]}")
    else:
        print("Account not found!")
    cur.close(); con.close()

def close_account(ano):
    con = get_con(); cur = con.cursor()
    cur.execute("SELECT Balance FROM ACCOUNT WHERE AccNo = %s;", (ano,))
    row = cur.fetchone()
    if row and row[0] == 0:
        cur.execute("DELETE FROM ACCOUNT WHERE AccNo = %s;", (ano,))
        con.commit()
        print("Account closed successfully!")
    elif row:
        print(f"Cannot close account! Balance is Rs. {row[0]}. Please withdraw funds first.")
    else:
        print("Account not found!")
    cur.close(); con.close()

def display_high_value_accounts():
    con = get_con(); cur = con.cursor()
    cur.execute("SELECT AccNo, CustName, Balance FROM ACCOUNT WHERE Balance >= 100000 ORDER BY Balance DESC;")
    for r in cur.fetchall():
        print(f"{r[0]} | {r[1]} | Rs. {r[2]}")
    cur.close(); con.close()
[Marking Scheme: 1.5 marks for open_account with commit, 1.5 marks for check_balance with fetchone, 1.5 marks for close_account with balance verification, 1.5 marks for display_high_value_accounts.]`}]}]},{setId:6,title:"Set 6: Cinema Multiplex & Online Ticket Reservation",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard Python 3 and mysql.connector syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"6A1",marks:1,text:"What does the cursor.get_server_info() method return?",solution:`A string containing the MySQL server version.
[Marking Scheme: 1 mark for server version.]`},{qId:"6A2",marks:1,text:"Which method is used to fetch the next 10 rows from a cursor?",solution:`cur.fetchmany(10)
[Marking Scheme: 1 mark for fetchmany(10).]`},{qId:"6A3",marks:1,text:"What type of error is caught by 'except mysql.connector.Error:'?",solution:`Any MySQL database server error or connector client error.
[Marking Scheme: 1 mark for MySQL database/client error.]`},{qId:"6A4",marks:1,text:"What is the effect of writing 'con.autocommit = True' in mysql.connector?",solution:`Every DML statement (INSERT, UPDATE, DELETE) is automatically committed to disk without needing con.commit().
[Marking Scheme: 1 mark for automatic commit of DML statements.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"6B1",marks:2,text:"Write a Python function to test if a table named 'Movie' exists in database 'MultiplexDB'.",solution:`con = mysql.connector.connect(host='localhost', user='root', password='password', database='MultiplexDB')
cur = con.cursor()
cur.execute("SHOW TABLES LIKE 'Movie';")
if cur.fetchone():
    print("Table Movie exists!")
else:
    print("Table does not exist!")
cur.close(); con.close()
[Marking Scheme: 2 marks for SHOW TABLES LIKE query and fetchone() check.]`},{qId:"6B2",marks:2,text:"Explain the difference between fetchone() returning None vs fetchall() returning [].",solution:`1. fetchone() returns None when it tries to retrieve a single row but none are left.
2. fetchall() returns an empty list [] because it returns all rows as a list collection.
[Marking Scheme: 1 mark for None, 1 mark for empty list [].]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"6C1",marks:3,text:"Write a Python function 'add_movie(title, genre, price)' that inserts a new movie into table 'Movie(Title, Genre, TicketPrice)' and commits the record.",solution:`import mysql.connector

def add_movie(title, genre, price):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='MultiplexDB')
    cur = con.cursor()
    cur.execute("INSERT INTO Movie (Title, Genre, TicketPrice) VALUES (%s, %s, %s);", (title, genre, price))
    con.commit()
    print(f"Movie '{title}' added successfully!")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connect, 1 mark for execute with parameters & commit, 1 mark for close.]`},{qId:"6C2",marks:3,text:"Write a Python function 'display_by_genre(genre_name)' that displays Title and TicketPrice of all movies in that genre.",solution:`import mysql.connector

def display_by_genre(genre_name):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='MultiplexDB')
    cur = con.cursor()
    cur.execute("SELECT Title, TicketPrice FROM Movie WHERE Genre = %s;", (genre_name,))
    for title, price in cur.fetchall():
        print(f"{title:<30} Rs. {price}")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connect, 1 mark for parameterized query with single-element tuple, 1 mark for display.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"6D1",marks:6,text:`Table: SHOWS (ShowId INT PRIMARY KEY, MovieName VARCHAR(30), AudiNo INT, SeatsAvailable INT, Price DECIMAL(6,2))
Write a complete Python script that:
(a) Prompts user for a movie name and displays all shows running for that movie.
(b) Defines 'book_seats(show_id, num_seats)': checks if SeatsAvailable >= num_seats; if yes, deducts SeatsAvailable, calculates total price, commits transaction, and prints confirmation; if not, prints 'Not enough seats'.
Include proper error handling.`,solution:`import mysql.connector

def get_con():
    return mysql.connector.connect(host='localhost', user='root', password='password', database='MultiplexDB')

def search_shows(mname):
    con = get_con(); cur = con.cursor()
    cur.execute("SELECT ShowId, AudiNo, SeatsAvailable, Price FROM SHOWS WHERE MovieName = %s;", (mname,))
    rows = cur.fetchall()
    if not rows:
        print("No shows found for", mname)
    else:
        for r in rows:
            print(f"Show #{r[0]} | Audi {r[1]} | Seats Left: {r[2]} | Price: Rs.{r[3]}")
    cur.close(); con.close()

def book_seats(show_id, num_seats):
    con = get_con(); cur = con.cursor()
    try:
        cur.execute("SELECT SeatsAvailable, Price FROM SHOWS WHERE ShowId = %s;", (show_id,))
        row = cur.fetchone()
        if not row:
            print("Show ID not found!")
            return
        available, price = row[0], row[1]
        if available >= num_seats:
            cur.execute("UPDATE SHOWS SET SeatsAvailable = SeatsAvailable - %s WHERE ShowId = %s;", (num_seats, show_id))
            con.commit()
            total = num_seats * price
            print(f"Booking Confirmed! {num_seats} seats booked. Total Bill: Rs. {total}")
        else:
            print(f"Booking Failed! Only {available} seats available.")
    except mysql.connector.Error as err:
        con.rollback()
        print("Error:", err)
    finally:
        cur.close(); con.close()
[Marking Scheme: 2.5 marks for search_shows with parameterization, 3.5 marks for book_seats with seat availability check, deduction, commit, and rollback on error.]`}]}]},{setId:7,title:"Set 7: Hospital Patient Management & Ward Allocations",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard Python 3 and mysql.connector syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"7A1",marks:1,text:"What does cur.lastrowid contain in mysql.connector?",solution:`The AUTO_INCREMENT ID generated for the last inserted row on that connection.
[Marking Scheme: 1 mark for last AUTO_INCREMENT ID.]`},{qId:"7A2",marks:1,text:"True or False: SQL queries passed to cur.execute() must end with a semicolon.",solution:`False. In mysql.connector, the trailing semicolon is optional.
[Marking Scheme: 1 mark for False.]`},{qId:"7A3",marks:1,text:"Which parameter in mysql.connector.connect() specifies the server hostname?",solution:`host (e.g. host='localhost')
[Marking Scheme: 1 mark for host.]`},{qId:"7A4",marks:1,text:'What does cur.execute("SELECT * FROM Patient;") do behind the scenes?',solution:`It sends the SQL string to the MySQL server, compiles the statement, and prepares the result buffer.
[Marking Scheme: 1 mark for sending and preparing result set.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"7B1",marks:2,text:"What is the difference between connecting to 'localhost' vs connecting to an IP address like '192.168.1.50'?",solution:`1. 'localhost' connects to the MySQL server running on the same local machine.
2. An IP address connects across the network to a remote MySQL server host via TCP/IP.
[Marking Scheme: 1 mark for local, 1 mark for remote network connection.]`},{qId:"7B2",marks:2,text:"Write a Python snippet to handle a database connection failure gracefully.",solution:`try:
    con = mysql.connector.connect(host='localhost', user='root', password='wrong', database='HospitalDB')
except mysql.connector.Error as err:
    print(f"Database connection failed: {err}")
[Marking Scheme: 2 marks for try-except catching mysql.connector.Error.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"7C1",marks:3,text:"Write a Python function 'admit_patient(pid, name, dept, charges)' that inserts a new patient record into table 'Patient' and commits the transaction.",solution:`import mysql.connector

def admit_patient(pid, name, dept, charges):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='HospitalDB')
    cur = con.cursor()
    cur.execute("INSERT INTO Patient VALUES (%s, %s, %s, %s);", (pid, name, dept, charges))
    con.commit()
    print(f"Patient {name} admitted successfully!")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connect, 1 mark for execute with parameters & commit, 1 mark for close.]`},{qId:"7C2",marks:3,text:"Write a Python function 'discharge_patient(pid)' that deletes the patient record from table 'Patient' and prints a discharge confirmation message.",solution:`import mysql.connector

def discharge_patient(pid):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='HospitalDB')
    cur = con.cursor()
    cur.execute("DELETE FROM Patient WHERE PId = %s;", (pid,))
    con.commit()
    if cur.rowcount > 0:
        print(f"Patient {pid} discharged successfully!")
    else:
        print(f"Patient {pid} not found!")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connect, 1 mark for DELETE with commit, 1 mark for checking rowcount and closing.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"7D1",marks:6,text:`Table: PATIENT (PId INT PRIMARY KEY, PName VARCHAR(30), Dept VARCHAR(20), DateOfAdm DATE, Charges DECIMAL(8,2))
Write a complete Python script that:
(a) Connects to 'HospitalDB'.
(b) Defines 'search_by_dept(dept)': displays all patients admitted in that department.
(c) Defines 'update_charges(pid, extra_charge)': adds extra_charge to existing Charges and commits.
(d) Defines 'display_total_revenue()': computes and prints SUM(Charges) across all patients.
Include proper exception handling.`,solution:`import mysql.connector

def get_con():
    return mysql.connector.connect(host='localhost', user='root', password='password', database='HospitalDB')

def search_by_dept(dept):
    try:
        con = get_con(); cur = con.cursor()
        cur.execute("SELECT PId, PName, Charges FROM PATIENT WHERE Dept = %s;", (dept,))
        for r in cur.fetchall():
            print(f"ID: {r[0]} | Name: {r[1]} | Charges: Rs.{r[2]}")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)

def update_charges(pid, extra_charge):
    try:
        con = get_con(); cur = con.cursor()
        cur.execute("UPDATE PATIENT SET Charges = Charges + %s WHERE PId = %s;", (extra_charge, pid))
        con.commit()
        print("Charges updated successfully!")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)

def display_total_revenue():
    try:
        con = get_con(); cur = con.cursor()
        cur.execute("SELECT SUM(Charges) FROM PATIENT;")
        total = cur.fetchone()[0]
        print(f"Total Hospital Revenue: Rs. {total}")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)
[Marking Scheme: 2 marks for search_by_dept, 2 marks for update_charges with commit, 2 marks for display_total_revenue with aggregate query.]`}]}]},{setId:8,title:"Set 8: Hotel Booking & Room Reservation System",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard Python 3 and mysql.connector syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"8A1",marks:1,text:"What will happen if you iterate over an empty cursor result set using a for loop?",solution:`The loop does not execute any iterations and terminates immediately without raising an error.
[Marking Scheme: 1 mark for terminates without executing.]`},{qId:"8A2",marks:1,text:"Can a Python script connect to multiple MySQL databases at the same time?",solution:`Yes, by creating separate connection objects using mysql.connector.connect().
[Marking Scheme: 1 mark for Yes.]`},{qId:"8A3",marks:1,text:"What does cur.rowcount return for a SELECT query right after cur.execute() before any fetch call?",solution:`-1 (in unbuffered cursors) or total rows in buffered cursors.
[Marking Scheme: 1 mark for -1 or total rows.]`},{qId:"8A4",marks:1,text:"Write the method used to verify whether a connection is still open.",solution:`connection.is_connected()
[Marking Scheme: 1 mark for is_connected().]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"8B1",marks:2,text:`Why should we avoid writing queries like 'cur.execute(f"SELECT * FROM Guest WHERE Name = '{name}'")'?`,solution:`Because formatting raw variables into SQL strings allows SQL injection attacks if the variable contains malicious SQL characters (like quotes or semicolons).
[Marking Scheme: 2 marks for explaining SQL injection vulnerability.]`},{qId:"8B2",marks:2,text:"Write a Python snippet to fetch and print the first 3 available rooms from table Room.",solution:`cur.execute("SELECT RoomNo, RoomType, Rent FROM Room WHERE Status = 'Available';")
for room in cur.fetchmany(3):
    print(room)
[Marking Scheme: 2 marks for fetchmany(3) with loop.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"8C1",marks:3,text:"Write a Python function 'check_in(guest_name, room_no, days, bill)' that inserts a booking record into 'Guest' and updates the Room status to 'Occupied' inside table 'Room'.",solution:`import mysql.connector

def check_in(guest_name, room_no, days, bill):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='HotelDB')
    cur = con.cursor()
    cur.execute("INSERT INTO Guest VALUES (%s, %s, %s, %s);", (guest_name, room_no, days, bill))
    cur.execute("UPDATE Room SET Status = 'Occupied' WHERE RoomNo = %s;", (room_no,))
    con.commit()
    print(f"Guest {guest_name} checked in Room {room_no}!")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connection, 1 mark for two queries with commit, 1 mark for closing.]`},{qId:"8C2",marks:3,text:"Write a Python function 'check_out(room_no)' that updates table 'Room' setting Status = 'Available' and deletes the guest record for that room.",solution:`import mysql.connector

def check_out(room_no):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='HotelDB')
    cur = con.cursor()
    cur.execute("UPDATE Room SET Status = 'Available' WHERE RoomNo = %s;", (room_no,))
    cur.execute("DELETE FROM Guest WHERE RoomNo = %s;", (room_no,))
    con.commit()
    print(f"Room {room_no} is now available!")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connect, 1 mark for UPDATE and DELETE with commit, 1 mark for closing.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"8D1",marks:6,text:`Table: ROOM (RoomNo INT PRIMARY KEY, RoomType VARCHAR(20), Rent DECIMAL(7,2), Status VARCHAR(15))
Write a complete Python script that:
(a) Connects to 'HotelDB'.
(b) Defines 'display_available_rooms(type)': displays available rooms for a given type.
(c) Defines 'update_rent(type, percent)': increases rent of all rooms of that type by percent and commits.
(d) Defines 'count_rooms_by_status()': groups by Status and prints room count for each status.
Include error handling.`,solution:`import mysql.connector

def get_con():
    return mysql.connector.connect(host='localhost', user='root', password='password', database='HotelDB')

def display_available_rooms(rtype):
    try:
        con = get_con(); cur = con.cursor()
        cur.execute("SELECT RoomNo, Rent FROM ROOM WHERE RoomType = %s AND Status = 'Available';", (rtype,))
        for r in cur.fetchall():
            print(f"Room {r[0]} | Rent: Rs.{r[1]}")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)

def update_rent(rtype, percent):
    try:
        con = get_con(); cur = con.cursor()
        factor = 1 + (percent / 100)
        cur.execute("UPDATE ROOM SET Rent = Rent * %s WHERE RoomType = %s;", (factor, rtype))
        con.commit()
        print(f"Rent updated for {cur.rowcount} rooms!")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)

def count_rooms_by_status():
    try:
        con = get_con(); cur = con.cursor()
        cur.execute("SELECT Status, COUNT(*) FROM ROOM GROUP BY Status;")
        for status, count in cur.fetchall():
            print(f"{status}: {count} rooms")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)
[Marking Scheme: 2 marks for display_available_rooms, 2 marks for update_rent with factor and commit, 2 marks for count_rooms_by_status with GROUP BY.]`}]}]},{setId:9,title:"Set 9: Library Catalog & Book Lending System",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard Python 3 and mysql.connector syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"9A1",marks:1,text:"What does cursor.fetchall() do to the internal cursor position?",solution:`It consumes all remaining records in the result buffer, leaving the cursor at the end (further fetchone() calls return None).
[Marking Scheme: 1 mark for consuming all records / positioning at end.]`},{qId:"9A2",marks:1,text:"Which parameter is used to pass credentials securely to mysql.connector.connect()?",solution:`user and password (e.g. user='root', password='tiger')
[Marking Scheme: 1 mark for user and password.]`},{qId:"9A3",marks:1,text:"Can a Python script create a new database in MySQL using cur.execute()?",solution:`Yes (e.g. cur.execute("CREATE DATABASE IF NOT EXISTS LibraryDB;")).
[Marking Scheme: 1 mark for Yes with valid SQL.]`},{qId:"9A4",marks:1,text:"What happens if a parameterized query tuple has fewer elements than '%s' placeholders?",solution:`Python raises an exception: Not all parameters were used / not enough arguments for format string.
[Marking Scheme: 1 mark for raising format/parameter error.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"9B1",marks:2,text:"Explain how to safely unpack row tuples inside a loop when fetching records.",solution:`Instead of indexing (e.g. row[0], row[1]), unpack them directly in the for loop header:
'for book_id, title, author in cur.fetchall():'
This improves readability and reduces indexing bugs.
[Marking Scheme: 2 marks for tuple unpacking explanation and syntax.]`},{qId:"9B2",marks:2,text:"Write a Python snippet to display all books authored by 'Sumita Arora' using a parameterized query.",solution:`cur.execute("SELECT BookId, Title, Price FROM Book WHERE Author = %s;", ('Sumita Arora',))
for b in cur.fetchall():
    print(b)
[Marking Scheme: 2 marks for ('Sumita Arora',) single-element tuple and display.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"9C1",marks:3,text:"Write a Python function 'add_book(bid, title, author, price)' that inserts a new book into table 'Book' and commits the transaction.",solution:`import mysql.connector

def add_book(bid, title, author, price):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='LibraryDB')
    cur = con.cursor()
    cur.execute("INSERT INTO Book VALUES (%s, %s, %s, %s);", (bid, title, author, price))
    con.commit()
    print(f"Book '{title}' added successfully!")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connection, 1 mark for execute with parameters & commit, 1 mark for closing.]`},{qId:"9C2",marks:3,text:"Write a Python function 'remove_book(bid)' that deletes the book with the given BookId from table 'Book' and displays the number of rows deleted.",solution:`import mysql.connector

def remove_book(bid):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='LibraryDB')
    cur = con.cursor()
    cur.execute("DELETE FROM Book WHERE BookId = %s;", (bid,))
    con.commit()
    print(f"{cur.rowcount} book(s) removed!")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connection, 1 mark for execute & commit, 1 mark for reporting rowcount.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"9D1",marks:6,text:`Table: BOOK (BookId INT PRIMARY KEY, Title VARCHAR(40), Author VARCHAR(30), Price DECIMAL(6,2), Issued CHAR(1))
Write a complete Python script that:
(a) Connects to 'LibraryDB'.
(b) Defines 'issue_book(bid)': checks if Issued == 'N'; if yes, sets Issued = 'Y' and commits; if no, prints 'Book already issued!'.
(c) Defines 'return_book(bid)': sets Issued = 'N' and commits.
(d) Defines 'display_available_books()': lists all books where Issued == 'N'.
Include error handling.`,solution:`import mysql.connector

def get_con():
    return mysql.connector.connect(host='localhost', user='root', password='password', database='LibraryDB')

def issue_book(bid):
    try:
        con = get_con(); cur = con.cursor()
        cur.execute("SELECT Title, Issued FROM BOOK WHERE BookId = %s;", (bid,))
        row = cur.fetchone()
        if not row:
            print("Book not found!")
            return
        title, issued = row[0], row[1]
        if issued == 'Y':
            print(f"Book '{title}' is already issued!")
        else:
            cur.execute("UPDATE BOOK SET Issued = 'Y' WHERE BookId = %s;", (bid,))
            con.commit()
            print(f"Book '{title}' issued successfully!")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)

def return_book(bid):
    try:
        con = get_con(); cur = con.cursor()
        cur.execute("UPDATE BOOK SET Issued = 'N' WHERE BookId = %s;", (bid,))
        con.commit()
        print("Book returned successfully!")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)

def display_available_books():
    try:
        con = get_con(); cur = con.cursor()
        cur.execute("SELECT BookId, Title, Author, Price FROM BOOK WHERE Issued = 'N';")
        for r in cur.fetchall():
            print(f"[{r[0]}] {r[1]} by {r[2]} (Rs.{r[3]})")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)
[Marking Scheme: 2.5 marks for issue_book with status verification and commit, 1.5 marks for return_book with commit, 2 marks for display_available_books.]`}]}]},{setId:10,title:"Set 10: Fitness Center Memberships & Personal Training",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard Python 3 and mysql.connector syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"10A1",marks:1,text:"Which Python function from mysql.connector is used to catch the numerical error code of a MySQL exception?",solution:`err.errno (on mysql.connector.Error instance)
[Marking Scheme: 1 mark for err.errno.]`},{qId:"10A2",marks:1,text:"What does 'con.rollback()' do when called after a failed INSERT query?",solution:`It cancels all uncommitted changes made during the current transaction, returning the database to its previous consistent state.
[Marking Scheme: 1 mark for cancelling uncommitted changes.]`},{qId:"10A3",marks:1,text:"What is the return type of cursor.fetchmany(0)?",solution:`An empty list: []
[Marking Scheme: 1 mark for empty list [].]`},{qId:"10A4",marks:1,text:"True or False: In mysql.connector, parameter placeholders '%s' must be enclosed in quotes in the SQL query string.",solution:`False. The placeholder '%s' must NOT be enclosed in quotes (e.g. 'WHERE Name = %s', NOT 'WHERE Name = "%s"'). The connector automatically quotes strings.
[Marking Scheme: 1 mark for False.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"10B1",marks:2,text:`Explain what happens if you enclose a '%s' placeholder in quotes, such as: "SELECT * FROM Member WHERE Plan = '%s'".`,solution:`Enclosing '%s' in quotes causes MySQL to treat '%s' as a literal two-character string rather than a prepared parameter placeholder, resulting in zero matches or a parameter binding error.
[Marking Scheme: 2 marks for explaining literal string interpretation error.]`},{qId:"10B2",marks:2,text:"Write a Python snippet to connect to database 'GymDB' using connection parameters stored in a dictionary.",solution:"db_config = {'host': 'localhost', 'user': 'root', 'password': 'password', 'database': 'GymDB'}\ncon = mysql.connector.connect(**db_config)\n[Marking Scheme: 2 marks for dictionary unpacking with `**db_config`.]"}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"10C1",marks:3,text:"Write a Python function 'register_member(mid, mname, plan, fee)' that inserts a new gym member record and prints the total number of members currently registered in that plan.",solution:`import mysql.connector

def register_member(mid, mname, plan, fee):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='GymDB')
    cur = con.cursor()
    cur.execute("INSERT INTO Member VALUES (%s, %s, %s, %s);", (mid, mname, plan, fee))
    con.commit()
    cur.execute("SELECT COUNT(*) FROM Member WHERE Plan = %s;", (plan,))
    total = cur.fetchone()[0]
    print(f"Member registered! Total in {plan} plan: {total}")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connect, 1 mark for INSERT with commit, 1 mark for COUNT query and closing.]`},{qId:"10C2",marks:3,text:"Write a Python function 'upgrade_plan(mid, new_plan, new_fee)' that updates the Plan and Fee of the given member ID and commits the transaction.",solution:`import mysql.connector

def upgrade_plan(mid, new_plan, new_fee):
    con = mysql.connector.connect(host='localhost', user='root', password='password', database='GymDB')
    cur = con.cursor()
    cur.execute("UPDATE Member SET Plan = %s, Fee = %s WHERE MemId = %s;", (new_plan, new_fee, mid))
    con.commit()
    print(f"Member {mid} updated to {new_plan}!")
    cur.close()
    con.close()
[Marking Scheme: 1 mark for connect, 1 mark for UPDATE with parameters & commit, 1 mark for closing.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"10D1",marks:6,text:`Table: MEMBER (MemId INT PRIMARY KEY, MName VARCHAR(30), Plan VARCHAR(15), Fee DECIMAL(8,2), JoinDate DATE)
Write a complete Python script that:
(a) Connects to 'GymDB'.
(b) Defines 'display_plan_summary()': displays each Plan, count of members in that plan, and total fee collected (SUM(Fee)) using GROUP BY.
(c) Defines 'renew_membership(mid, fee_paid)': confirms renewal and updates Fee.
(d) Defines 'cancel_membership(mid)': deletes the member record.
Include error handling with try-except and rollback.`,solution:`import mysql.connector

def get_con():
    return mysql.connector.connect(host='localhost', user='root', password='password', database='GymDB')

def display_plan_summary():
    try:
        con = get_con(); cur = con.cursor()
        cur.execute("SELECT Plan, COUNT(*), SUM(Fee) FROM MEMBER GROUP BY Plan;")
        for plan, count, total in cur.fetchall():
            print(f"Plan: {plan:<12} | Members: {count:<4} | Total Fees: Rs.{total}")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        print("Error:", err)

def renew_membership(mid, fee_paid):
    try:
        con = get_con(); cur = con.cursor()
        cur.execute("UPDATE MEMBER SET Fee = Fee + %s WHERE MemId = %s;", (fee_paid, mid))
        con.commit()
        print(f"Membership for ID {mid} renewed! Added Rs. {fee_paid}")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        con.rollback()
        print("Error:", err)

def cancel_membership(mid):
    try:
        con = get_con(); cur = con.cursor()
        cur.execute("DELETE FROM MEMBER WHERE MemId = %s;", (mid,))
        con.commit()
        if cur.rowcount > 0:
            print(f"Membership for ID {mid} cancelled successfully!")
        else:
            print("Member ID not found!")
        cur.close(); con.close()
    except mysql.connector.Error as err:
        con.rollback()
        print("Error:", err)
[Marking Scheme: 2 marks for display_plan_summary with GROUP BY, 2 marks for renew_membership with commit, 2 marks for cancel_membership with rowcount check.]`}]}]}],te=[{id:1,question:"Which module must be imported in Python for connecting to MySQL in the CBSE Class 12 curriculum?",options:["sqlite3","mysql.connector","psycopg2","pyodbc"],correctAnswer:1,explanation:"mysql.connector is the official pure-Python driver specified in CBSE CS Code 083."},{id:2,question:"What is the return type of mysql.connector.connect()?",options:["Cursor object","Connection object","RecordSet","Boolean"],correctAnswer:1,explanation:"connect() returns an active Connection object representing the socket channel."},{id:3,question:"What does cursor.fetchone() return when no more rows remain?",options:["Empty list []","None","False","Empty tuple ()"],correctAnswer:1,explanation:"fetchone() returns None when result set is exhausted."},{id:4,question:"What does cursor.fetchall() return if a query produces no matching rows?",options:["None","Empty list []","Empty tuple ()","StopIteration"],correctAnswer:1,explanation:"fetchall() returns an empty list [] when no rows match."},{id:5,question:"Why must connection.commit() be called after executing an INSERT or UPDATE statement?",options:["To close the cursor","To permanently save pending transactional modifications to the database disk","To display the rowcount","To prevent syntax errors"],correctAnswer:1,explanation:"Without commit(), transactions remain uncommitted and are lost upon disconnection."},{id:6,question:"Which symbol is used as the parameter placeholder in mysql.connector queries?",options:["'?'","'%s'","':param'","'$'"],correctAnswer:1,explanation:"mysql.connector uses '%s' universally for all data types."},{id:7,question:"How should arguments be passed to cursor.execute() when using placeholders?",options:["As a Python tuple or list","As a single comma-separated string","As an integer","Directly inside the query string"],correctAnswer:0,explanation:"Parameters are passed as a tuple or list matching '%s' placeholders."},{id:8,question:"What is the default TCP/IP port used by MySQL server?",options:["8080","1521","3306","5432"],correctAnswer:2,explanation:"Port 3306 is the standard default port for MySQL."},{id:9,question:"What is the data structure of an individual row fetched by fetchone()?",options:["Dictionary","Tuple","List","Set"],correctAnswer:1,explanation:"By default, rows are returned as Python tuples."},{id:10,question:"Which method is used to undo uncommitted changes in a database transaction?",options:["rollback()","undo()","revert()","discard()"],correctAnswer:0,explanation:"con.rollback() rolls back all pending uncommitted changes in the transaction."},{id:11,question:"What does cursor.rowcount represent after executing an UPDATE query?",options:["Total rows in the table","Number of rows affected/modified by the query","Always 0","Number of columns"],correctAnswer:1,explanation:"For DML statements, rowcount contains the number of rows modified."},{id:12,question:"Which exception class in mysql.connector catches database operational errors?",options:["mysql.connector.Error","SQLError","DBException","OperationalError"],correctAnswer:0,explanation:"mysql.connector.Error is the base exception class for MySQL errors."},{id:13,question:"How can you iterate directly through query results without storing all rows in a list?",options:["for row in cur:","while cur.has_next():","for row in con:","for i in cur.size:"],correctAnswer:0,explanation:"The cursor object supports direct iteration: 'for row in cur:'."},{id:14,question:`Why should '%s' placeholders NOT be enclosed in quotes like '"%s"' in the SQL string?`,options:["Because the driver automatically quotes strings; extra quotes cause MySQL to treat '%s' as literal text","Because quotes cause Python syntax errors","Because quotes are reserved for numbers","Because quotes disable the network connection"],correctAnswer:0,explanation:"The connector automatically quotes and escapes parameters; manual quotes break parameter binding."},{id:15,question:"What does connection.is_connected() return?",options:["Boolean True or False","String","Integer 1 or 0","None"],correctAnswer:0,explanation:"is_connected() returns True if the connection is active, otherwise False."},{id:16,question:"If a query needs a single parameter 'roll', how should the tuple be constructed?",options:["(roll)","(roll, )","[roll]","{roll}"],correctAnswer:1,explanation:"In Python, a single-element tuple requires a trailing comma: `(roll, )`."},{id:17,question:"Which block in a try-except structure is guaranteed to run for resource cleanup?",options:["finally","else","except","catch"],correctAnswer:0,explanation:"The finally block always runs, ensuring cursors and connections are closed."},{id:18,question:"Can cursor.execute() execute DDL commands like 'DROP TABLE'?",options:["Yes, cursor.execute() can execute any valid SQL DDL statement","No, only DML commands","Only if table has 0 rows","Only in Python 3.12+"],correctAnswer:0,explanation:"cursor.execute() executes all valid SQL statements including DDL, DML, and DQL."},{id:19,question:"What does cur.fetchmany(3) return if only 2 rows are left?",options:["A list of 2 row tuples","Throws an error","None","A list of 3 rows with 1 NULL"],correctAnswer:0,explanation:"fetchmany(size) returns up to 'size' rows; if fewer remain, it returns all remaining rows."},{id:20,question:"In CBSE board exam Python-MySQL questions, what is the usual mark allocation for Section C?",options:["3 marks for writing a complete Python function with connectivity","10 marks","1 mark","0.5 marks"],correctAnswer:0,explanation:"Section C typically awards 3 marks for complete Python connectivity functions."},{id:21,question:"What is SQL Injection?",options:["A technique where malicious SQL commands are inserted into user input fields to manipulate backend queries","A Python module to speed up MySQL","A tool for creating database diagrams","A method to repair corrupted tables"],correctAnswer:0,explanation:"SQL injection occurs when unsanitized user inputs alter the intended SQL query logic."},{id:22,question:"Which cursor method returns the AUTO_INCREMENT value of the last inserted record?",options:["cur.lastrowid","cur.last_id()","cur.auto_id","cur.next_id()"],correctAnswer:0,explanation:"cur.lastrowid provides the generated AUTO_INCREMENT key."},{id:23,question:"What is the primary benefit of closing database connections with con.close()?",options:["Frees operating system network sockets and server connection slots","Deletes temporary tables","Encrypts the database","Powers off the MySQL server"],correctAnswer:0,explanation:"Closing connections prevents resource leaks and connection exhaustion on the MySQL server."},{id:24,question:"If 'row = cur.fetchone()' returns '(105, 'Ankit', 'Science', 91.5)', what is 'row[2]'?",options:["105","'Ankit'","'Science'","91.5"],correctAnswer:2,explanation:"Indexing is zero-based: row[0]=105, row[1]='Ankit', row[2]='Science'."},{id:25,question:"Why is practicing all 10 sample question paper sets essential for mastering Python-MySQL connectivity?",options:["To develop speed and muscle memory for writing complete functions with connect, execute, commit, and error handling","Because questions are identical every year","To avoid learning SQL","To pass without writing code"],correctAnswer:0,explanation:"Timed practice ensures students avoid common pitfalls like missing commit() and write clean, structured code."}],ne=`================================================================================\r
CBSE CLASS 12 COMPUTER SCIENCE (SUBJECT CODE 083)\r
UNIT III: DATABASE MANAGEMENT (20 MARKS)\r
TOPIC 14: SAMPLE QUESTION PAPER (10 SETS · 20 MARKS EACH)\r
GUIDANCE BY: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
EXAMINATION BLUEPRINT & STRUCTURE (45 MINUTES PER SET · 20 MARKS TOTAL):\r
- Section A: 4 Questions × 1 Mark = 4 Marks (Short answer / MCQs / 1-line syntax)\r
- Section B: 2 Questions × 2 Marks = 4 Marks (Differentiate / Tracing / Logic errors)\r
- Section C: 2 Questions × 3 Marks = 6 Marks (Python connectivity function writing)\r
- Section D: 1 Question × 6 Marks = 6 Marks (Comprehensive CRUD Application / Multi-operation Script)\r
\r
SCOPE OF SYLLABUS FOR THIS MODULE (TOPICS 0 TO 13 ONLY):\r
- Database Connectivity Architecture: Two-tier model, Python front-end to MySQL back-end\r
- mysql.connector Driver: Import, connection parameters (host, user, password, database, port)\r
- Connection Verification: connection.is_connected()\r
- Cursor Object: con.cursor(), execute(), rowcount, lastrowid, close()\r
- Result Retrieval Methods: fetchone() [None when empty], fetchmany(size), fetchall() [[] when empty]\r
- Direct Cursor Iteration: for row in cur: loop\r
- Transaction Control: connection.commit() for DML, rollback() for errors\r
- Parameterized Queries: Using '%s' placeholders with tuples to eliminate SQL injection\r
- Exception Handling: mysql.connector.Error, errno, try-except-finally blocks\r
- Complete CRUD Application Templates: Insert, Search, Update, Delete\r
\r
MASTER TEACHER SUKANTA HUI'S GOLDEN RULES FOR 100% MARKS IN PYTHON-MYSQL CONNECTIVITY:\r
1. NEVER FORGET con.commit(): Without it, any INSERT, UPDATE, or DELETE will NOT be saved to the MySQL table!\r
2. UNIVERSAL PLACEHOLDER '%s': Regardless of whether the column is INT, FLOAT, DATE, or VARCHAR, always use '%s' in mysql.connector.\r
3. SINGLE-ELEMENT TUPLE: When passing one parameter, always remember the trailing comma: (param, ).\r
4. ALWAYS CLOSE RESOURCES: Use cur.close() and con.close() in a finally block to avoid leaking connection sockets.\r
5. EXCEPTION HANDLING: Wrap database operations in try-except catching mysql.connector.Error.\r
\r
================================================================================\r
END OF REVISION SHEET · 10 SAMPLE SETS · CODER & ACCOTAX BARRACKPORE\r
================================================================================`;function oe(){const[k,C]=a.useState(1),[I,T]=a.useState({}),[u,N]=a.useState(2700),[w,h]=a.useState(!1);a.useEffect(()=>{let t=null;return w&&u>0?t=setInterval(()=>{N(o=>o-1)},1e3):u===0&&h(!1),()=>clearInterval(t)},[w,u]);const s=S.find(t=>t.setId===k)||S[0],R=t=>{T(o=>({...o,[t]:!o[t]}))},A=()=>{h(!1),N(2700)},v=t=>{const o=Math.floor(t/60),r=t%60;return`${o.toString().padStart(2,"0")}:${r.toString().padStart(2,"0")}`};return e.jsxs("div",{className:"dark bg-slate-900 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:[e.jsxs("header",{className:"border-b border-slate-700/60 pb-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-sky-400 mb-2",children:[e.jsx(P,{className:"w-7 h-7"}),e.jsx("span",{className:"text-xs font-bold tracking-widest uppercase bg-sky-950/80 px-2.5 py-1 rounded-md border border-sky-800/60",children:"Unit III: Database Management · Module Assessment"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold text-white tracking-tight",children:"Sample Question Paper (10 Sets · 20 Marks Each)"}),e.jsx("p",{className:"mt-2 text-base text-slate-400 max-w-4xl leading-relaxed",children:"Python-MySQL Database Connectivity: mysql.connector, Cursor & Dynamic CRUD. Complete each timed 45-minute examination paper under rigorous exam conditions with collapsible CBSE model marking schemes."})]}),e.jsx(l,{currentIndex:14}),e.jsx("section",{className:"bg-gradient-to-r from-sky-950/60 via-indigo-950/40 to-slate-900 border border-sky-800/50 rounded-xl p-6",children:e.jsxs("div",{className:"flex items-start space-x-4",children:[e.jsx("div",{className:"w-12 h-12 rounded-full bg-sky-600/30 border border-sky-400/40 flex items-center justify-center flex-shrink-0 text-sky-300 font-bold text-lg",children:"SH"}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx("h2",{className:"text-lg font-bold text-white",children:"Master Teacher Guidance · Sukanta Hui"}),e.jsx("span",{className:"text-xs bg-sky-900/80 text-sky-300 px-2.5 py-0.5 rounded-full border border-sky-700/60",children:"Coder & AccoTax, Barrackpore"})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:'"Python-MySQL connectivity brings together your programming prowess from Unit I with relational database power from Unit III. In the CBSE board exam, writing Python functions with database connectivity carries 3 to 5 marks. The single most frequent mistake is omitting con.commit() after INSERT or UPDATE. Solve all 10 sets honestly in 45 minutes to build flawless exam confidence."'})]})]})}),e.jsxs("section",{className:"bg-slate-800/80 border border-slate-700 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-lg",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx(D,{className:"w-6 h-6 text-amber-400 animate-pulse"}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs uppercase tracking-wider text-slate-400 font-semibold",children:"Timed Mock Test"}),e.jsx("div",{className:"text-3xl font-mono font-bold text-amber-300",children:v(u)})]})]}),e.jsxs("div",{className:"flex items-center space-x-3",children:[w?e.jsxs("button",{onClick:()=>h(!1),className:"flex items-center space-x-2 bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-md shadow-amber-950",children:[e.jsx(j,{className:"w-4 h-4"}),e.jsx("span",{children:"Pause"})]}):e.jsxs("button",{onClick:()=>h(!0),className:"flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-md shadow-emerald-950",children:[e.jsx(L,{className:"w-4 h-4"}),e.jsx("span",{children:"Start Timer"})]}),e.jsxs("button",{onClick:A,className:"flex items-center space-x-2 bg-slate-700 hover:bg-slate-600 text-slate-200 px-4 py-2 rounded-lg font-semibold text-sm transition-all",children:[e.jsx(_,{className:"w-4 h-4"}),e.jsx("span",{children:"Reset (45 min)"})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center space-x-2",children:[e.jsx(B,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Select Question Paper Set (10 Sets · 20 Marks Each)"})]}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:["Current: ",s.title]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-2",children:S.map(t=>e.jsxs("button",{onClick:()=>{C(t.setId),T({}),A()},className:`py-2.5 px-3 rounded-lg text-xs font-bold transition-all text-center border ${k===t.setId?"bg-sky-600 text-white border-sky-400 shadow-lg shadow-sky-900/50":"bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700/80 hover:text-white"}`,children:["Set ",t.setId]},t.setId))})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-6",children:[e.jsxs("div",{className:"border-b border-slate-700/80 pb-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("h2",{className:"text-2xl font-extrabold text-white",children:s.title}),e.jsxs("div",{className:"flex items-center space-x-3 text-sm",children:[e.jsxs("span",{className:"bg-sky-950/80 text-sky-300 border border-sky-800 px-3 py-1 rounded-full font-semibold",children:["Time: ",s.timeLimit," Mins"]}),e.jsxs("span",{className:"bg-emerald-950/80 text-emerald-300 border border-emerald-800 px-3 py-1 rounded-full font-semibold",children:["Max Marks: ",s.maxMarks]})]})]}),e.jsxs("p",{className:"mt-2 text-xs text-slate-400 italic",children:["General Instructions: ",s.instructions]})]}),e.jsx("div",{className:"space-y-8",children:s.sections.map((t,o)=>e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-base font-bold text-sky-400 bg-slate-900/80 px-4 py-2 rounded-lg border border-slate-700/80",children:t.sectionName}),e.jsx("div",{className:"space-y-4 pl-1 sm:pl-2",children:t.questions.map(r=>{const M=`${s.setId}_${r.qId}`,E=!!I[M];return e.jsxs("div",{className:"bg-slate-900/90 border border-slate-700/90 rounded-lg p-4 space-y-3 shadow-sm hover:border-slate-600 transition-colors",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"flex items-start space-x-3",children:[e.jsxs("span",{className:"text-xs font-bold font-mono bg-sky-950 text-sky-400 border border-sky-800/60 px-2 py-0.5 rounded mt-0.5",children:["Q",r.qId]}),e.jsx("div",{className:"text-sm text-slate-200 font-medium whitespace-pre-line leading-relaxed",children:r.text})]}),e.jsxs("span",{className:"text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded flex-shrink-0",children:[r.marks,"M"]})]}),e.jsx("div",{className:"pt-2 border-t border-slate-800 flex justify-end",children:e.jsxs("button",{onClick:()=>R(M),className:"flex items-center space-x-1.5 text-xs text-sky-400 hover:text-sky-300 font-semibold py-1 px-2.5 rounded bg-sky-950/40 hover:bg-sky-900/60 border border-sky-800/40 transition-colors",children:[e.jsx("span",{children:E?"Hide Model Solution":"View Model Solution"}),E?e.jsx(Q,{className:"w-3.5 h-3.5"}):e.jsx(O,{className:"w-3.5 h-3.5"})]})}),E&&e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded p-4 text-xs font-mono text-emerald-300 whitespace-pre-line leading-relaxed",children:[e.jsxs("div",{className:"text-amber-400 font-bold mb-1 font-sans flex items-center space-x-1",children:[e.jsx(W,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"CBSE Marking Scheme & Solution:"})]}),r.solution]})]},r.qId)})})]},o))})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(U,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Download All 10 Sets in Printable Format"})]})}),e.jsx(c,{content:ne,filename:"CBSE_Class12_CS_Python_MySQL_Connectivity_Sample_Paper_10_Sets.txt"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-white",children:[e.jsx(m,{className:"w-6 h-6 text-indigo-400"}),e.jsx("h2",{className:"text-2xl font-bold",children:"Exam Readiness & Assessment Questions (25 Questions)"})]}),e.jsx(i,{questions:te,title:"Python-MySQL Connectivity Examination Strategy & Marking Nuances"})]}),e.jsx(d,{currentIndex:14})]})}const ue=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"}));export{ie as T,le as a,de as b,me as c,ue as d};
