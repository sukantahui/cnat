import{b as r,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{F as f}from"./FAQTemplate-16IfroqC.js";import{P as N}from"./PlainTextPrint-C6NaUtnE.js";import{A as p,d as C,u as k,an as g,af as b,ab as y,b as S,aD as M,h as I,F as U,a9 as O}from"./vendor-icons-C-6Ij7BC.js";const m=[{setId:1,title:"Set 1: SQL Classification (DDL, DML, DQL, TCL) & Data Types",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which of the following is a DDL command in SQL?
(a) SELECT
(b) UPDATE
(c) ALTER
(d) INSERT`,solution:"(c) ALTER. DDL commands include CREATE, ALTER, DROP, and TRUNCATE.",markingScheme:"1 Mark for (c) ALTER."},{qNo:2,marks:1,question:`What is the standard date format in MySQL?
(a) DD-MM-YYYY
(b) YYYY-MM-DD
(c) MM-DD-YYYY
(d) YYYY-DD-MM`,solution:"(b) YYYY-MM-DD (ISO-8601 standard format, e.g. '2026-03-15').",markingScheme:"1 Mark for (b) YYYY-MM-DD."},{qNo:3,marks:1,question:"State the difference between CHAR(10) and VARCHAR(10) when storing the string 'RAM'.",solution:"CHAR(10) allocates 10 bytes and right-pads with 7 spaces. VARCHAR(10) stores only the 3 characters ('RAM') plus length metadata, saving disk storage.",markingScheme:"1 Mark for CHAR fixed 10 bytes with padding vs VARCHAR 3 bytes variable."},{qNo:4,marks:1,question:"Which sublanguage of SQL do COMMIT and ROLLBACK belong to?",solution:"TCL (Transaction Control Language).",markingScheme:"1 Mark for TCL."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Differentiate between DDL and DML commands with two examples of each.",solution:`DDL (Data Definition Language): Defines, modifies, and destroys database structure/schema. Auto-commits changes immediately. Examples: CREATE TABLE, ALTER TABLE.
DML (Data Manipulation Language): Inserts, updates, and deletes data values inside existing tables. Examples: INSERT INTO, UPDATE.`,markingScheme:"1 Mark for DDL definition + examples, 1 Mark for DML definition + examples."},{qNo:6,marks:2,question:"Why should monetary salary fields be declared as DECIMAL(10, 2) instead of FLOAT?",solution:"FLOAT uses approximate binary floating-point representation which introduces rounding errors. DECIMAL(10, 2) stores exact numeric values with exact decimal precision, mandatory for financial calculations.",markingScheme:"1 Mark for FLOAT is approximate/rounding errors, 1 Mark for DECIMAL is exact numeric representation."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:`Categorize the following SQL commands into DDL, DML, DQL, or TCL:
1. DROP TABLE
2. UPDATE
3. COMMIT
4. CREATE DATABASE
5. SELECT
6. DELETE`,solution:`1. DROP TABLE: DDL
2. UPDATE: DML
3. COMMIT: TCL
4. CREATE DATABASE: DDL
5. SELECT: DQL (or DML)
6. DELETE: DML`,markingScheme:"0.5 Marks per correct category (Total 3 Marks)."},{qNo:8,marks:3,question:"Explain the components of the column definition: price DECIMAL(7, 2). State the maximum value that can be stored.",solution:`In DECIMAL(7, 2):
- 7 is the Precision: Total number of significant decimal digits.
- 2 is the Scale: Number of digits to the right of the decimal point.
- The integer part can have at most (7 - 2) = 5 digits.
Maximum value: 99999.99.`,markingScheme:"1 Mark for Precision 7, 1 Mark for Scale 2, 1 Mark for Maximum value 99999.99."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write complete SQL statements to:
(a) Create a database named 'company_db'.
(b) Open / activate 'company_db' as the working database.
(c) Create a table 'EMPLOYEE' with the following specification:
    - EmpID: Integer, Primary Key
    - EmpName: Variable character up to 40, cannot be null
    - Dept: Variable character up to 25, default value 'General'
    - BasicSalary: Exact decimal 8 digits with 2 decimal places, must be > 0
    - JoinDate: Date field`,solution:`(a) CREATE DATABASE company_db;
(b) USE company_db;
(c) CREATE TABLE EMPLOYEE (
    EmpID INT PRIMARY KEY,
    EmpName VARCHAR(40) NOT NULL,
    Dept VARCHAR(25) DEFAULT 'General',
    BasicSalary DECIMAL(8, 2) CHECK (BasicSalary > 0),
    JoinDate DATE
);`,markingScheme:"1 Mark for (a) CREATE DATABASE, 1 Mark for (b) USE, 4 Marks for (c) CREATE TABLE with all 5 columns, data types, and constraints."}]}]},{setId:2,title:"Set 2: Table Creation & Column vs Table Constraints",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which constraint can only be declared at column-level, never at table-level in MySQL?
(a) PRIMARY KEY
(b) NOT NULL
(c) UNIQUE
(d) FOREIGN KEY`,solution:"(b) NOT NULL. NOT NULL must always be declared inline at column-level.",markingScheme:"1 Mark for (b) NOT NULL."},{qNo:2,marks:1,question:"When is a table-level constraint mandatory when defining a PRIMARY KEY?",solution:"When creating a Composite Primary Key consisting of two or more columns (e.g. PRIMARY KEY (RollNo, CourseID)).",markingScheme:"1 Mark for composite primary key of two or more columns."},{qNo:3,marks:1,question:"What command displays the structure and column definitions of an existing table?",solution:"DESCRIBE table_name; (or DESC table_name;).",markingScheme:"1 Mark for DESCRIBE or DESC."},{qNo:4,marks:1,question:"State whether a single table can contain multiple UNIQUE constraints.",solution:"Yes. A table can have multiple unique columns.",markingScheme:"1 Mark for Yes."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Differentiate between Column-level and Table-level constraints with examples.",solution:`Column-level constraint: Applied inline immediately after the column data type, applying to that single column only (e.g. roll INT PRIMARY KEY).
Table-level constraint: Declared at the end of table definition separated by comma, capable of referencing multiple columns (e.g. PRIMARY KEY (roll, course)).`,markingScheme:"1 Mark for column-level inline, 1 Mark for table-level multi-column."},{qNo:6,marks:2,question:`Find the syntax error in the following statement and write the corrected statement:
CREATE TABLE test (id INT, name VARCHAR(30), PRIMARY KEY id);`,solution:`Error: The column name in the table-level PRIMARY KEY constraint must be enclosed in parentheses.
Corrected:
CREATE TABLE test (id INT, name VARCHAR(30), PRIMARY KEY (id));`,markingScheme:"1 Mark for identifying missing parentheses, 1 Mark for corrected PRIMARY KEY (id)."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:"Explain the columns shown in the output of DESCRIBE student (Field, Type, Null, Key, Default, Extra).",solution:`- Field: Column name.
- Type: Data type and width (e.g. varchar(30), int).
- Null: 'YES' if NULL is permitted; 'NO' if NOT NULL or PRIMARY KEY.
- Key: 'PRI' for Primary Key, 'UNI' for Unique, 'MUL' for secondary/foreign key.
- Default: The default value if omitted during INSERT.
- Extra: Special attributes like 'auto_increment'.`,markingScheme:"0.5 Marks per column explanation (up to 3 Marks)."},{qNo:8,marks:3,question:"Write the SQL statement to create a table 'ENROLL' having a Composite Primary Key on (RollNo, SubCode) and EnrollDate defaulting to current date.",solution:`CREATE TABLE ENROLL (
    RollNo INT,
    SubCode VARCHAR(10),
    EnrollDate DATE DEFAULT (CURRENT_DATE),
    PRIMARY KEY (RollNo, SubCode)
);`,markingScheme:"1 Mark for column definitions, 1.5 Marks for table-level PRIMARY KEY (RollNo, SubCode), 0.5 Mark for DEFAULT date."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write SQL DDL statements for a school library system:
(a) Create table 'BOOK' with:
    - BookID: Integer, Primary Key
    - Title: Varchar 50, Not Null
    - Author: Varchar 40
    - Price: Decimal 6,2, Check price > 0
(b) Create table 'MEMBER' with:
    - MemID: Integer, Primary Key
    - Name: Varchar 40, Not Null
    - MemType: Varchar 15, Default 'Student'
(c) Create table 'ISSUE' with:
    - IssueID: Integer, Primary Key
    - BookID: Integer, references BOOK(BookID)
    - MemID: Integer, references MEMBER(MemID)
    - IssueDate: Date`,solution:`(a) CREATE TABLE BOOK (
    BookID INT PRIMARY KEY,
    Title VARCHAR(50) NOT NULL,
    Author VARCHAR(40),
    Price DECIMAL(6, 2) CHECK (Price > 0)
);

(b) CREATE TABLE MEMBER (
    MemID INT PRIMARY KEY,
    Name VARCHAR(40) NOT NULL,
    MemType VARCHAR(15) DEFAULT 'Student'
);

(c) CREATE TABLE ISSUE (
    IssueID INT PRIMARY KEY,
    BookID INT,
    MemID INT,
    IssueDate DATE,
    FOREIGN KEY (BookID) REFERENCES BOOK(BookID),
    FOREIGN KEY (MemID) REFERENCES MEMBER(MemID)
);`,markingScheme:"2 Marks for BOOK table, 2 Marks for MEMBER table, 2 Marks for ISSUE table with two foreign keys."}]}]},{setId:3,title:"Set 3: PRIMARY KEY & FOREIGN KEY Constraints in Action",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which table must be created FIRST in a relational database: Parent table or Child table?
(a) Child table
(b) Parent table
(c) Either order
(d) Both simultaneously`,solution:"(b) Parent table. The referenced primary key must exist before a child table can establish a foreign key reference.",markingScheme:"1 Mark for (b) Parent table."},{qNo:2,marks:1,question:"What keyword specifies the referenced parent table and column in a FOREIGN KEY definition?",solution:"REFERENCES (e.g. REFERENCES parent_table(parent_col)).",markingScheme:"1 Mark for REFERENCES."},{qNo:3,marks:1,question:"Can a foreign key reference a column in the same table (self-referencing foreign key)?",solution:"Yes (e.g. ManagerID in EMPLOYEE table referencing EmpID of the same table).",markingScheme:"1 Mark for Yes."},{qNo:4,marks:1,question:"State whether a child table can be deleted using DROP TABLE before deleting the parent table.",solution:"Yes. Child tables can be dropped freely; dropping the parent table first is restricted.",markingScheme:"1 Mark for Yes (child table can be dropped first)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"What happens if you execute DROP TABLE on a parent table that is actively referenced by child foreign keys?",solution:"MySQL halts the statement and raises an error: 'Cannot drop table ... referenced by a foreign key constraint'. Foreign keys or child tables must be dropped first.",markingScheme:"1 Mark for error / execution halted, 1 Mark for explanation of foreign key constraint protection."},{qNo:6,marks:2,question:"Explain ON DELETE CASCADE in a foreign key constraint.",solution:"ON DELETE CASCADE ensures that when a record is deleted from the parent table, all matching child records referencing that parent key are automatically deleted simultaneously.",markingScheme:"1 Mark for parent row deletion, 1 Mark for automatic deletion of matching child rows."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:`Given tables:
DEPARTMENT (DeptNo INT PRIMARY KEY, DeptName VARCHAR(20))
FACULTY (FacID INT PRIMARY KEY, Name VARCHAR(30), DeptNo INT)
Write the CREATE TABLE statement for FACULTY including foreign key constraint on DeptNo with ON DELETE SET NULL.`,solution:`CREATE TABLE FACULTY (
    FacID INT PRIMARY KEY,
    Name VARCHAR(30) NOT NULL,
    DeptNo INT,
    FOREIGN KEY (DeptNo) REFERENCES DEPARTMENT(DeptNo) ON DELETE SET NULL
);`,markingScheme:"1.5 Marks for column definitions, 1.5 Marks for FOREIGN KEY REFERENCES ... ON DELETE SET NULL."},{qNo:8,marks:3,question:`Differentiate between PRIMARY KEY and UNIQUE constraint on:
1. Nullability
2. Number of keys allowed per table`,solution:`1. Nullability: PRIMARY KEY strictly forbids NULL values (Entity Integrity). UNIQUE allows NULL values (unless combined with NOT NULL).
2. Count per table: A table can have at most ONE Primary Key. A table can have MULTIPLE Unique constraints.`,markingScheme:"1.5 Marks for Nullability difference, 1.5 Marks for count per table difference."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write complete SQL DDL commands to create an airline reservation database:
1. Create table 'AIRLINE' with AirlineID (Char 3, Primary Key), AirlineName (Varchar 30, Not Null).
2. Create table 'FLIGHT' with FlightNo (Varchar 10, Primary Key), AirlineID (Char 3, Foreign Key referencing AIRLINE), Source (Varchar 25), Destination (Varchar 25), Seats (Int, Check Seats > 0).
3. Create table 'PASSENGER' with TicketNo (Int, Primary Key), FlightNo (Varchar 10, Foreign Key referencing FLIGHT), PName (Varchar 40), Gender (Char 1, Check Gender IN ('M','F','O')).`,solution:`CREATE TABLE AIRLINE (
    AirlineID CHAR(3) PRIMARY KEY,
    AirlineName VARCHAR(30) NOT NULL
);

CREATE TABLE FLIGHT (
    FlightNo VARCHAR(10) PRIMARY KEY,
    AirlineID CHAR(3),
    Source VARCHAR(25),
    Destination VARCHAR(25),
    Seats INT CHECK (Seats > 0),
    FOREIGN KEY (AirlineID) REFERENCES AIRLINE(AirlineID)
);

CREATE TABLE PASSENGER (
    TicketNo INT PRIMARY KEY,
    FlightNo VARCHAR(10),
    PName VARCHAR(40) NOT NULL,
    Gender CHAR(1) CHECK (Gender IN ('M', 'F', 'O')),
    FOREIGN KEY (FlightNo) REFERENCES FLIGHT(FlightNo)
);`,markingScheme:"2 Marks for AIRLINE table, 2 Marks for FLIGHT table with FK and CHECK, 2 Marks for PASSENGER table with FK and CHECK IN."}]}]},{setId:4,title:"Set 4: Data Integrity Constraints (NOT NULL, UNIQUE, CHECK, DEFAULT)",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which constraint ensures that a column automatically receives a specified value when an INSERT omits it?
(a) NOT NULL
(b) DEFAULT
(c) UNIQUE
(d) AUTO_INCREMENT`,solution:"(b) DEFAULT.",markingScheme:"1 Mark for (b) DEFAULT."},{qNo:2,marks:1,question:`Which constraint validates that an employee's age is between 18 and 60?
(a) CHECK
(b) DEFAULT
(c) NOT NULL
(d) FOREIGN KEY`,solution:"(a) CHECK (e.g. CHECK (age >= 18 AND age <= 60)).",markingScheme:"1 Mark for (a) CHECK."},{qNo:3,marks:1,question:"Can a column constrained by UNIQUE accept duplicate NULL entries in MySQL?",solution:"Yes. In MySQL, multiple NULL values are permitted in a UNIQUE column because NULL is not equal to NULL.",markingScheme:"1 Mark for Yes with explanation."},{qNo:4,marks:1,question:"State the default value of a column if no explicit DEFAULT constraint is specified and the column allows NULL.",solution:"NULL.",markingScheme:"1 Mark for NULL."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write a column definition for 'grade' that accepts only 'A', 'B', 'C', or 'D'.",solution:"grade CHAR(1) CHECK (grade IN ('A', 'B', 'C', 'D'))",markingScheme:"1 Mark for data type CHAR(1), 1 Mark for CHECK (grade IN ('A','B','C','D'))."},{qNo:6,marks:2,question:"Find the error in: CREATE TABLE t1 (id INT NOT NULL PRIMARY KEY UNIQUE);",solution:"Redundancy: Declaring both PRIMARY KEY and UNIQUE is redundant because PRIMARY KEY automatically enforces UNIQUE and NOT NULL.",markingScheme:"1 Mark for identifying redundancy, 1 Mark for explaining PRIMARY KEY already implies UNIQUE and NOT NULL."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:`Write the CREATE TABLE statement for 'VEHICLE' with constraints:
- RegNo (Char 10, Primary Key)
- Model (Varchar 30, Not Null)
- Type (Varchar 15, Default 'Four Wheeler')
- Capacity (Int, must be > 0 and <= 80)`,solution:`CREATE TABLE VEHICLE (
    RegNo CHAR(10) PRIMARY KEY,
    Model VARCHAR(30) NOT NULL,
    Type VARCHAR(15) DEFAULT 'Four Wheeler',
    Capacity INT CHECK (Capacity > 0 AND Capacity <= 80)
);`,markingScheme:"1 Mark for RegNo and Model, 1 Mark for Type DEFAULT, 1 Mark for Capacity CHECK."},{qNo:8,marks:3,question:"Explain what happens when an INSERT query attempts to insert a record violating a CHECK constraint.",solution:"MySQL halts the insertion statement and returns an error: 'Check constraint ... is violated'. The transaction is aborted and no data is inserted, preserving database integrity.",markingScheme:"1.5 Marks for statement termination / error, 1.5 Marks for preserving integrity."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Design a hospital patient registration table 'PATIENT' with:
- PatientID: Integer, Primary Key
- Name: Varchar 40, Not Null
- AadharNo: Char 12, Unique and Not Null
- Age: Integer, Check age between 0 and 125
- BloodGroup: Varchar 5, Check blood group IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')
- AdmissionDate: Date, Default current date
Write the complete CREATE TABLE DDL statement.`,solution:`CREATE TABLE PATIENT (
    PatientID INT PRIMARY KEY,
    Name VARCHAR(40) NOT NULL,
    AadharNo CHAR(12) UNIQUE NOT NULL,
    Age INT CHECK (Age >= 0 AND Age <= 125),
    BloodGroup VARCHAR(5) CHECK (BloodGroup IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
    AdmissionDate DATE DEFAULT (CURRENT_DATE)
);`,markingScheme:"1 Mark for PatientID & Name, 1.5 Marks for AadharNo UNIQUE NOT NULL, 1.5 Marks for Age & BloodGroup CHECK, 1 Mark for AdmissionDate DEFAULT, 1 Mark for clean syntax."}]}]},{setId:5,title:"Set 5: ALTER TABLE (ADD, DROP, MODIFY Columns)",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which SQL command is used to add a new column to an existing table?
(a) UPDATE TABLE
(b) ALTER TABLE ... ADD
(c) INSERT COLUMN
(d) MODIFY TABLE`,solution:"(b) ALTER TABLE ... ADD.",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:`What keyword is used with ALTER TABLE to change the data type or width of an existing column?
(a) CHANGE
(b) MODIFY
(c) UPDATE
(d) ALTER`,solution:"(b) MODIFY (or CHANGE).",markingScheme:"1 Mark for (b) MODIFY."},{qNo:3,marks:1,question:"Does the ALTER TABLE command delete existing rows when adding a new column?",solution:"No. Existing rows are preserved; the new column is populated with DEFAULT values or NULL.",markingScheme:"1 Mark for No (existing data preserved)."},{qNo:4,marks:1,question:"State whether ALTER TABLE is a DDL or DML command.",solution:"DDL (Data Definition Language).",markingScheme:"1 Mark for DDL."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write an ALTER TABLE command to add a column 'email' of type VARCHAR(50) to table 'STUDENT'.",solution:"ALTER TABLE STUDENT ADD email VARCHAR(50);",markingScheme:"1 Mark for ALTER TABLE STUDENT ADD, 1 Mark for email VARCHAR(50);"},{qNo:6,marks:2,question:"What happens if you attempt to shrink a column width from VARCHAR(50) to VARCHAR(20) when some rows contain 35-character strings?",solution:"MySQL rejects the ALTER TABLE command with a 'Data truncated for column' error, preventing loss of data.",markingScheme:"1 Mark for command rejection / error, 1 Mark for data truncation prevention."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:`Table 'PRODUCT' has columns (PID, Name, Price). Write ALTER TABLE commands to:
1. Add column 'Category' of type VARCHAR(20) with default 'General'.
2. Modify column 'Price' to DECIMAL(10, 2).
3. Delete the column 'Category'.`,solution:`1. ALTER TABLE PRODUCT ADD Category VARCHAR(20) DEFAULT 'General';
2. ALTER TABLE PRODUCT MODIFY Price DECIMAL(10, 2);
3. ALTER TABLE PRODUCT DROP COLUMN Category;`,markingScheme:"1 Mark for ADD, 1 Mark for MODIFY, 1 Mark for DROP COLUMN."},{qNo:8,marks:3,question:"Differentiate between ALTER TABLE and UPDATE statements in SQL.",solution:`ALTER TABLE (DDL): Modifies the structural schema/definition of a table (adding/dropping/modifying columns). Affects table metadata; auto-commits.
UPDATE (DML): Modifies specific data values within existing rows. Does not alter column structure or data types; can be rolled back in transactions.`,markingScheme:"1.5 Marks for ALTER TABLE schema modification, 1.5 Marks for UPDATE row values modification."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Consider an existing table 'EMPLOYEE' with columns: EmpID, Name, Dept, Salary.
Write SQL statements to perform the following structural alterations:
(a) Add a new column 'MobileNo' of CHAR(10) type, ensuring it is placed after 'Name'.
(b) Increase the size of 'Name' from VARCHAR(30) to VARCHAR(60) and make it NOT NULL.
(c) Add a new column 'PAN' of CHAR(10) that must be UNIQUE.
(d) Remove the column 'Dept' from the table.`,solution:`(a) ALTER TABLE EMPLOYEE ADD MobileNo CHAR(10) AFTER Name;
(b) ALTER TABLE EMPLOYEE MODIFY Name VARCHAR(60) NOT NULL;
(c) ALTER TABLE EMPLOYEE ADD PAN CHAR(10) UNIQUE;
(d) ALTER TABLE EMPLOYEE DROP COLUMN Dept;`,markingScheme:"1.5 Marks for (a) ADD ... AFTER, 1.5 Marks for (b) MODIFY ... NOT NULL, 1.5 Marks for (c) ADD ... UNIQUE, 1.5 Marks for (d) DROP COLUMN."}]}]},{setId:6,title:"Set 6: Adding & Dropping Constraints via ALTER TABLE",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`What SQL statement adds a Primary Key to an existing table 'STUDENT' on column 'RollNo'?
(a) ALTER TABLE STUDENT ADD PRIMARY KEY (RollNo);
(b) UPDATE STUDENT SET PRIMARY KEY = RollNo;
(c) INSERT PRIMARY KEY (RollNo) INTO STUDENT;
(d) MODIFY STUDENT ADD KEY (RollNo);`,solution:"(a) ALTER TABLE STUDENT ADD PRIMARY KEY (RollNo);",markingScheme:"1 Mark for (a)."},{qNo:2,marks:1,question:"What must be true about existing column data before adding a PRIMARY KEY constraint using ALTER TABLE?",solution:"The column must contain zero duplicate values and zero NULL values.",markingScheme:"1 Mark for no duplicate values and no NULLs."},{qNo:3,marks:1,question:"How do you drop the Primary Key from table 'STUDENT'?",solution:"ALTER TABLE STUDENT DROP PRIMARY KEY;",markingScheme:"1 Mark for ALTER TABLE STUDENT DROP PRIMARY KEY;"},{qNo:4,marks:1,question:"Can a foreign key be dropped without knowing its constraint name in MySQL?",solution:"No. MySQL requires the constraint identifier: ALTER TABLE child DROP FOREIGN KEY fk_name;",markingScheme:"1 Mark for No (requires foreign key constraint name)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write an ALTER TABLE command to add a foreign key 'fk_dept' on column 'DeptNo' in table 'EMP' referencing table 'DEPT(DeptNo)'.",solution:"ALTER TABLE EMP ADD CONSTRAINT fk_dept FOREIGN KEY (DeptNo) REFERENCES DEPT(DeptNo);",markingScheme:"1 Mark for ALTER TABLE EMP ADD CONSTRAINT, 1 Mark for FOREIGN KEY (DeptNo) REFERENCES DEPT(DeptNo)."},{qNo:6,marks:2,question:"Why does dropping a Primary Key fail if another table currently references it via a Foreign Key?",solution:"Because dropping the parent primary key would violate referential integrity, leaving orphan foreign keys in the child table. The foreign key in the child table must be dropped first.",markingScheme:"1 Mark for referential integrity violation, 1 Mark for child foreign key must be dropped first."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:`Table 'ITEMS' was created without any constraints: CREATE TABLE ITEMS (Code INT, Name VARCHAR(30), Price DECIMAL(8,2));
Write ALTER TABLE statements to:
1. Make 'Code' the Primary Key.
2. Add a CHECK constraint ensuring Price > 0.
3. Make 'Name' UNIQUE.`,solution:`1. ALTER TABLE ITEMS ADD PRIMARY KEY (Code);
2. ALTER TABLE ITEMS ADD CHECK (Price > 0);
3. ALTER TABLE ITEMS ADD UNIQUE (Name);`,markingScheme:"1 Mark per correct ALTER TABLE statement."},{qNo:8,marks:3,question:"Explain the difference between ALTER TABLE ... DROP PRIMARY KEY and ALTER TABLE ... DROP COLUMN col_name.",solution:`DROP PRIMARY KEY: Removes the primary key constraint rule, but the column itself and all its data remain in the table.
DROP COLUMN: Completely deletes the column and all its stored data permanently from the table schema.`,markingScheme:"1.5 Marks for DROP PRIMARY KEY removes rule only, 1.5 Marks for DROP COLUMN destroys column and data."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`You have two existing unconstrained tables:
Table: CUSTOMER (CustID INT, CustName VARCHAR(40), Phone CHAR(10))
Table: ORDERS (OrderID INT, CustID INT, Amount DECIMAL(10,2), OrderDate DATE)
Write SQL statements to:
(a) Add Primary Key on CustID in CUSTOMER.
(b) Add Primary Key on OrderID in ORDERS.
(c) Add a Foreign Key constraint named 'fk_cust_ord' on CustID in ORDERS referencing CUSTOMER(CustID).
(d) Add a NOT NULL constraint on CustName in CUSTOMER.`,solution:`(a) ALTER TABLE CUSTOMER ADD PRIMARY KEY (CustID);
(b) ALTER TABLE ORDERS ADD PRIMARY KEY (OrderID);
(c) ALTER TABLE ORDERS ADD CONSTRAINT fk_cust_ord FOREIGN KEY (CustID) REFERENCES CUSTOMER(CustID);
(d) ALTER TABLE CUSTOMER MODIFY CustName VARCHAR(40) NOT NULL;`,markingScheme:"1.5 Marks for (a) PK on CUSTOMER, 1.5 Marks for (b) PK on ORDERS, 1.5 Marks for (c) FK on ORDERS, 1.5 Marks for (d) MODIFY CustName NOT NULL."}]}]},{setId:7,title:"Set 7: Table Deletion: DROP TABLE vs TRUNCATE TABLE vs DELETE",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which command deletes all rows from a table while keeping the empty table structure intact for future use?
(a) DROP TABLE
(b) TRUNCATE TABLE
(c) REMOVE TABLE
(d) PURGE TABLE`,solution:"(b) TRUNCATE TABLE (or DELETE FROM table).",markingScheme:"1 Mark for (b) TRUNCATE TABLE."},{qNo:2,marks:1,question:"What happens to the table structure when DROP TABLE is executed?",solution:"The entire table structure (schema), along with all columns, constraints, indexes, and rows, is permanently destroyed.",markingScheme:"1 Mark for table structure and data permanently destroyed."},{qNo:3,marks:1,question:`Can TRUNCATE TABLE be filtered with a WHERE clause?
(a) Yes
(b) No`,solution:"(b) No. TRUNCATE TABLE always removes all rows; only DELETE FROM supports a WHERE clause.",markingScheme:"1 Mark for (b) No."},{qNo:4,marks:1,question:"State whether TRUNCATE TABLE resets AUTO_INCREMENT counters in MySQL.",solution:"Yes. TRUNCATE TABLE resets AUTO_INCREMENT sequences back to 1.",markingScheme:"1 Mark for Yes."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Compare TRUNCATE TABLE and DELETE FROM table on speed and execution mechanism.",solution:`TRUNCATE (DDL): Drops and recreates underlying data pages, executing almost instantaneously without logging individual row deletions.
DELETE (DML): Scans and deletes rows one by one, recording each row deletion in transaction logs, making it significantly slower for large tables.`,markingScheme:"1 Mark for TRUNCATE deallocates pages / high speed, 1 Mark for DELETE scans row-by-row with logging."},{qNo:6,marks:2,question:"What error occurs if you run 'SELECT * FROM student;' immediately after executing 'DROP TABLE student;'?",solution:"ERROR 1146 (42S02): Table 'school_db.student' doesn't exist.",markingScheme:"1 Mark for Table doesn't exist error, 1 Mark for explanation that schema was deleted."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:`Fill in the comparison table for DROP, TRUNCATE, and DELETE:
- Command Type (DDL / DML)
- Retains Schema? (Yes / No)
- Supports WHERE clause? (Yes / No)`,solution:`1. DROP TABLE: DDL | Retains Schema: No | Supports WHERE: No
2. TRUNCATE TABLE: DDL | Retains Schema: Yes | Supports WHERE: No
3. DELETE FROM: DML | Retains Schema: Yes | Supports WHERE: Yes`,markingScheme:"1 Mark per row completed correctly (Total 3 Marks)."},{qNo:8,marks:3,question:"Explain what happens when an administrator runs ROLLBACK after executing TRUNCATE TABLE in MySQL with default InnoDB storage.",solution:"In MySQL, TRUNCATE TABLE is a DDL command. DDL operations perform an implicit COMMIT immediately before and after execution. Therefore, ROLLBACK has zero effect, and the truncated data CANNOT be undone.",markingScheme:"1.5 Marks for DDL implicit auto-commit, 1.5 Marks for ROLLBACK has no effect / cannot be undone."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A company database contains a temporary logging table 'AUDIT_LOG' with 500,000 rows:
(a) Write the SQL statement to rapidly erase all 500,000 log entries while keeping the table ready for tomorrow's logging.
(b) Write the SQL statement to completely delete the entire table structure from the database dictionary.
(c) If the administrator only wanted to delete log entries older than '2026-01-01', which command must be used? Write the complete statement.
(d) Explain why TRUNCATE could not be used for requirement (c).`,solution:`(a) Erase all rows rapidly keeping structure:
    TRUNCATE TABLE AUDIT_LOG;
(b) Completely delete table structure:
    DROP TABLE AUDIT_LOG;
(c) Delete selective records older than date:
    DELETE FROM AUDIT_LOG WHERE LogDate < '2026-01-01';
(d) Why TRUNCATE cannot be used for (c):
    TRUNCATE is a DDL command that deallocates all data pages unconditionally; it does not support a WHERE clause for selective filtering.`,markingScheme:"1.5 Marks for (a) TRUNCATE, 1.5 Marks for (b) DROP TABLE, 1.5 Marks for (c) DELETE with WHERE, 1.5 Marks for (d) TRUNCATE lacks WHERE clause explanation."}]}]},{setId:8,title:"Set 8: Complex Schema Design, Constraints & Relational Modeling",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which SQL clause in CREATE TABLE specifies that a primary key automatically increments by 1 for each new row?
(a) INCREMENT
(b) AUTO_INCREMENT
(c) SERIAL
(d) SEQUENCE`,solution:"(b) AUTO_INCREMENT.",markingScheme:"1 Mark for (b)."},{qNo:2,marks:1,question:"Can an AUTO_INCREMENT column be defined on a non-indexed column in MySQL?",solution:"No. In MySQL, an AUTO_INCREMENT column must be defined as a key (Primary Key or Unique key).",markingScheme:"1 Mark for No (must be a key/indexed)."},{qNo:3,marks:1,question:"What is the result of executing 'USE database_name;' if the database does not exist?",solution:"ERROR 1049 (42000): Unknown database 'database_name'.",markingScheme:"1 Mark for Unknown database error."},{qNo:4,marks:1,question:"State whether column names in MySQL are case-sensitive on Windows.",solution:"No. Column names, table names, and keywords are case-insensitive on Windows MySQL systems.",markingScheme:"1 Mark for case-insensitive on Windows."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Write SQL to create a table 'ACCOUNT' where AccNo is an integer that increments automatically and starts as Primary Key.",solution:`CREATE TABLE ACCOUNT (
    AccNo INT AUTO_INCREMENT PRIMARY KEY,
    HolderName VARCHAR(40) NOT NULL,
    Balance DECIMAL(10, 2) DEFAULT 0.0
);`,markingScheme:"1 Mark for AccNo INT AUTO_INCREMENT PRIMARY KEY, 1 Mark for remaining valid column definitions."},{qNo:6,marks:2,question:"Explain what happens if a user inserts a row omitting a column that has NOT NULL constraint but NO default value.",solution:"MySQL halts the insertion statement with an error: 'Field ... doesn't have a default value', rejecting the row.",markingScheme:"1 Mark for error / field doesn't have default value, 1 Mark for rejecting the insertion."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:`Write SQL statements to create two tables:
1. 'DEPARTMENT': DeptID (Int, PK), DeptName (Varchar 30)
2. 'STAFF': StaffID (Int, PK), Name (Varchar 40), DeptID (Int, FK referencing DEPARTMENT with ON DELETE CASCADE)`,solution:`CREATE TABLE DEPARTMENT (
    DeptID INT PRIMARY KEY,
    DeptName VARCHAR(30) NOT NULL
);

CREATE TABLE STAFF (
    StaffID INT PRIMARY KEY,
    Name VARCHAR(40) NOT NULL,
    DeptID INT,
    FOREIGN KEY (DeptID) REFERENCES DEPARTMENT(DeptID) ON DELETE CASCADE
);`,markingScheme:"1.5 Marks for DEPARTMENT table, 1.5 Marks for STAFF table with ON DELETE CASCADE."},{qNo:8,marks:3,question:"Explain why table constraints are placed after all column definitions in a CREATE TABLE statement.",solution:"Table constraints can reference multiple columns simultaneously (e.g. composite primary key or multi-column foreign key). Placing them at the end ensures that all referenced columns have already been parsed and declared.",markingScheme:"1.5 Marks for referencing multiple columns, 1.5 Marks for ensuring columns are declared first."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`Write complete SQL DDL statements for an Online Shopping Database:
(a) Table: CUSTOMER
    - CustID: Int, Primary Key, Auto Increment
    - Email: Varchar 50, Unique, Not Null
    - FullName: Varchar 40, Not Null
    - City: Varchar 30, Default 'Kolkata'
(b) Table: PRODUCT
    - ProdID: Int, Primary Key
    - Title: Varchar 50, Not Null
    - Price: Decimal 8,2, Check Price > 0
    - StockQty: Int, Default 0
(c) Table: ORDER_DETAILS
    - OrderID: Int, Primary Key
    - CustID: Int, Foreign Key referencing CUSTOMER
    - ProdID: Int, Foreign Key referencing PRODUCT
    - Quantity: Int, Check Quantity >= 1
    - OrderDate: Date`,solution:`CREATE TABLE CUSTOMER (
    CustID INT AUTO_INCREMENT PRIMARY KEY,
    Email VARCHAR(50) UNIQUE NOT NULL,
    FullName VARCHAR(40) NOT NULL,
    City VARCHAR(30) DEFAULT 'Kolkata'
);

CREATE TABLE PRODUCT (
    ProdID INT PRIMARY KEY,
    Title VARCHAR(50) NOT NULL,
    Price DECIMAL(8, 2) CHECK (Price > 0),
    StockQty INT DEFAULT 0
);

CREATE TABLE ORDER_DETAILS (
    OrderID INT PRIMARY KEY,
    CustID INT,
    ProdID INT,
    Quantity INT CHECK (Quantity >= 1),
    OrderDate DATE,
    FOREIGN KEY (CustID) REFERENCES CUSTOMER(CustID),
    FOREIGN KEY (ProdID) REFERENCES PRODUCT(ProdID)
);`,markingScheme:"2 Marks for CUSTOMER table, 2 Marks for PRODUCT table, 2 Marks for ORDER_DETAILS table with two foreign keys."}]}]},{setId:9,title:"Set 9: Schema Inspection, Metadata & Error Troubleshooting",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which SQL command lists all the columns and their constraints in table 'EMPLOYEE'?
(a) SHOW COLUMNS FROM EMPLOYEE;
(b) DESCRIBE EMPLOYEE;
(c) Both (a) and (b)
(d) SELECT COLUMNS FROM EMPLOYEE;`,solution:"(c) Both (a) and (b). Both SHOW COLUMNS FROM and DESCRIBE output table metadata.",markingScheme:"1 Mark for (c)."},{qNo:2,marks:1,question:"What does the 'Key' column showing 'PRI' in DESCRIBE output indicate?",solution:"The column is the Primary Key of the table.",markingScheme:"1 Mark for Primary Key."},{qNo:3,marks:1,question:`What command renames an existing table 'OLD_NAME' to 'NEW_NAME'?
(a) RENAME TABLE OLD_NAME TO NEW_NAME;
(b) ALTER TABLE OLD_NAME RENAME TO NEW_NAME;
(c) Both (a) and (b)
(d) UPDATE TABLE NAME;`,solution:"(c) Both (a) and (b). Both statements are valid in MySQL.",markingScheme:"1 Mark for (c)."},{qNo:4,marks:1,question:"State whether SHOW TABLES displays the number of rows stored in each table.",solution:"No. SHOW TABLES displays only the names of the tables, not the row counts.",markingScheme:"1 Mark for No (only table names displayed)."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:`Predict the output of: DESCRIBE student;
Assume student was created with: roll INT PRIMARY KEY, name VARCHAR(30) NOT NULL.`,solution:`Field | Type        | Null | Key | Default | Extra
roll  | int(11)     | NO   | PRI | NULL    | 
name  | varchar(30) | NO   |     | NULL    | `,markingScheme:"1 Mark for roll as PRI and NO null, 1 Mark for name as NO null."},{qNo:6,marks:2,question:"Why should we use IF EXISTS when executing DROP TABLE or DROP DATABASE?",solution:"Using IF EXISTS prevents the database server from throwing a fatal runtime error and halting the execution script if the table or database does not exist.",markingScheme:"1 Mark for prevents fatal error if object missing, 1 Mark for script continuity."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:`Identify and correct all errors in the following SQL script:
CREATE DATABASES school;
USE school;
CREATE TABLE student (
    rno INT PRIMARY KEY,
    name VARCHAR(30)
    marks INT CHECK marks >= 0
);`,solution:`Errors & Corrections:
1. 'CREATE DATABASES' -> syntax error, must be singular: CREATE DATABASE school;
2. In table definition, missing comma after 'name VARCHAR(30)'.
3. In CHECK condition, condition must be enclosed in parentheses: CHECK (marks >= 0).
Corrected:
CREATE DATABASE school;
USE school;
CREATE TABLE student (
    rno INT PRIMARY KEY,
    name VARCHAR(30),
    marks INT CHECK (marks >= 0)
);`,markingScheme:"1 Mark for singular DATABASE, 1 Mark for missing comma, 1 Mark for CHECK condition parentheses."},{qNo:8,marks:3,question:"Explain the difference between CHAR(20) and VARCHAR(20) when comparing search performance.",solution:"CHAR(20) has fixed 20-byte record offsets, enabling the storage engine to compute exact physical disk offsets quickly for faster retrieval. VARCHAR(20) has variable byte lengths with length-prefix bytes, requiring parsing overhead, though it saves significant disk space.",markingScheme:"1.5 Marks for CHAR fixed offset speed, 1.5 Marks for VARCHAR variable length parsing vs storage savings."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`A company has an existing table 'EMPLOYEE(EmpID, Name, Salary)'.
Write SQL commands to:
(a) View the schema and constraint details of 'EMPLOYEE'.
(b) Add a new column 'Commission' of DECIMAL(7, 2) defaulting to 0.0.
(c) Change the data type of 'EmpID' to CHAR(5).
(d) Add a UNIQUE constraint on column 'Name'.
(e) Rename the table to 'STAFF_MEMBERS'.
(f) Empty all rows from 'STAFF_MEMBERS' without dropping the schema.`,solution:`(a) DESC EMPLOYEE; (or DESCRIBE EMPLOYEE;)
(b) ALTER TABLE EMPLOYEE ADD Commission DECIMAL(7, 2) DEFAULT 0.0;
(c) ALTER TABLE EMPLOYEE MODIFY EmpID CHAR(5);
(d) ALTER TABLE EMPLOYEE ADD UNIQUE (Name);
(e) RENAME TABLE EMPLOYEE TO STAFF_MEMBERS; (or ALTER TABLE EMPLOYEE RENAME TO STAFF_MEMBERS;)
(f) TRUNCATE TABLE STAFF_MEMBERS;`,markingScheme:"1 Mark per correct SQL statement (a to f, Total 6 Marks)."}]}]},{setId:10,title:"Set 10: Complete SQL DDL & Table Constraints Board Mastery",timeAllowed:"45 Minutes",maxMarks:20,sections:[{name:"Section A: Objective & Conceptual Questions (4 Marks)",questions:[{qNo:1,marks:1,question:`Which of the following commands CANNOT be rolled back using the ROLLBACK statement in MySQL?
(a) INSERT
(b) UPDATE
(c) DELETE
(d) ALTER TABLE`,solution:"(d) ALTER TABLE. DDL commands auto-commit immediately and cannot be rolled back.",markingScheme:"1 Mark for (d) ALTER TABLE."},{qNo:2,marks:1,question:`What constraint combines the functionality of both NOT NULL and UNIQUE?
(a) CHECK
(b) PRIMARY KEY
(c) DEFAULT
(d) FOREIGN KEY`,solution:"(b) PRIMARY KEY.",markingScheme:"1 Mark for (b) PRIMARY KEY."},{qNo:3,marks:1,question:"What is the result of TRUNCATE TABLE student followed by DESCRIBE student?",solution:"The empty table structure (columns, data types, constraints) is displayed intact; only rows were erased.",markingScheme:"1 Mark for table structure displayed intact."},{qNo:4,marks:1,question:"State whether a database can be dropped while other users are connected to it in MySQL.",solution:"Yes. In MySQL, DROP DATABASE drops the database regardless of connected users (with appropriate DBA privileges).",markingScheme:"1 Mark for Yes."}]},{name:"Section B: Short Answer & Output Tracing (4 Marks)",questions:[{qNo:5,marks:2,question:"Differentiate between DROP TABLE and DROP DATABASE.",solution:`DROP TABLE: Deletes a single specific table, its schema, indexes, and data from within a database.
DROP DATABASE: Deletes the entire database container along with all tables, views, stored procedures, and data housed inside it.`,markingScheme:"1 Mark for DROP TABLE deletes one table, 1 Mark for DROP DATABASE deletes entire container and all tables."},{qNo:6,marks:2,question:"Write SQL statements to create database 'sports_db', switch to it, and display all tables in it.",solution:`CREATE DATABASE sports_db;
USE sports_db;
SHOW TABLES;`,markingScheme:"1 Mark for CREATE and USE, 1 Mark for SHOW TABLES."}]},{name:"Section C: Analytical Problem Solving (6 Marks)",questions:[{qNo:7,marks:3,question:`Write SQL DDL commands to:
1. Create table 'CLUB' with ClubID (Int, PK), ClubName (Varchar 30, Not Null).
2. Alter table 'CLUB' to add column 'Head' of Varchar 30.
3. Drop table 'CLUB' permanently.`,solution:`1. CREATE TABLE CLUB (ClubID INT PRIMARY KEY, ClubName VARCHAR(30) NOT NULL);
2. ALTER TABLE CLUB ADD Head VARCHAR(30);
3. DROP TABLE CLUB;`,markingScheme:"1 Mark for CREATE, 1 Mark for ALTER ADD, 1 Mark for DROP TABLE."},{qNo:8,marks:3,question:"Explain why Foreign Keys must reference a column that is defined as PRIMARY KEY or UNIQUE in the parent table.",solution:"A foreign key establishes a deterministic reference to an unambiguous entity record. If the parent column allowed duplicates, the foreign key could not determine which specific parent row it was referencing, destroying referential consistency.",markingScheme:"1.5 Marks for deterministic entity reference, 1.5 Marks for duplicate prevention ensuring unambiguous parent matching."}]},{name:"Section D: Programming & Comprehensive Application (6 Marks)",questions:[{qNo:9,marks:6,question:`MASTER CBSE EXAMINATION QUESTION:
Write SQL DDL statements for a university examination database:
(a) Create table 'COURSE':
    - CourseID: Char(5), Primary Key
    - CourseName: Varchar(40), Not Null
    - Credits: Int, Check Credits BETWEEN 1 AND 6
    - Fee: Decimal(8, 2), Check Fee >= 0
(b) Create table 'STUDENT':
    - RegNo: Int, Primary Key
    - SName: Varchar(40), Not Null
    - CourseID: Char(5), Foreign Key referencing COURSE(CourseID)
    - AdmissionDate: Date, Default current date
(c) After creating the tables, write ALTER TABLE statements to:
    1. Add column 'Email' (Varchar 60, Unique) to 'STUDENT'.
    2. Increase size of 'CourseName' in 'COURSE' to Varchar(60).
    3. Remove all rows from 'STUDENT' while keeping the table structure intact.`,solution:`(a) CREATE TABLE COURSE (
    CourseID CHAR(5) PRIMARY KEY,
    CourseName VARCHAR(40) NOT NULL,
    Credits INT CHECK (Credits BETWEEN 1 AND 6),
    Fee DECIMAL(8, 2) CHECK (Fee >= 0)
);

(b) CREATE TABLE STUDENT (
    RegNo INT PRIMARY KEY,
    SName VARCHAR(40) NOT NULL,
    CourseID CHAR(5),
    AdmissionDate DATE DEFAULT (CURRENT_DATE),
    FOREIGN KEY (CourseID) REFERENCES COURSE(CourseID)
);

(c) ALTER & CLEANUP COMMANDS:
    1. ALTER TABLE STUDENT ADD Email VARCHAR(60) UNIQUE;
    2. ALTER TABLE COURSE MODIFY CourseName VARCHAR(60);
    3. TRUNCATE TABLE STUDENT;`,markingScheme:"2 Marks for (a) COURSE table with constraints, 2 Marks for (b) STUDENT table with FK & DEFAULT, 2 Marks for (c) three ALTER & TRUNCATE commands."}]}]}],x=[{id:1,question:"SQL DDL & Constraints Blueprint Question 1: How should candidates approach Section A on CREATE TABLE syntax and column vs table constraints?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:2,question:"SQL DDL & Constraints Blueprint Question 2: How should candidates approach Section B on ALTER TABLE ADD, MODIFY, and DROP column rules?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:3,question:"SQL DDL & Constraints Blueprint Question 3: How should candidates approach Section C on PRIMARY KEY and FOREIGN KEY references integrity?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:4,question:"SQL DDL & Constraints Blueprint Question 4: How should candidates approach Section D on DROP TABLE vs TRUNCATE TABLE behavioral differences?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:5,question:"SQL DDL & Constraints Blueprint Question 5: How should candidates approach Section A on CREATE TABLE syntax and column vs table constraints?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:6,question:"SQL DDL & Constraints Blueprint Question 6: How should candidates approach Section B on ALTER TABLE ADD, MODIFY, and DROP column rules?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:7,question:"SQL DDL & Constraints Blueprint Question 7: How should candidates approach Section C on PRIMARY KEY and FOREIGN KEY references integrity?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:8,question:"SQL DDL & Constraints Blueprint Question 8: How should candidates approach Section D on DROP TABLE vs TRUNCATE TABLE behavioral differences?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:9,question:"SQL DDL & Constraints Blueprint Question 9: How should candidates approach Section A on CREATE TABLE syntax and column vs table constraints?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:10,question:"SQL DDL & Constraints Blueprint Question 10: How should candidates approach Section B on ALTER TABLE ADD, MODIFY, and DROP column rules?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:11,question:"SQL DDL & Constraints Blueprint Question 11: How should candidates approach Section C on PRIMARY KEY and FOREIGN KEY references integrity?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:12,question:"SQL DDL & Constraints Blueprint Question 12: How should candidates approach Section D on DROP TABLE vs TRUNCATE TABLE behavioral differences?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:13,question:"SQL DDL & Constraints Blueprint Question 13: How should candidates approach Section A on CREATE TABLE syntax and column vs table constraints?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:14,question:"SQL DDL & Constraints Blueprint Question 14: How should candidates approach Section B on ALTER TABLE ADD, MODIFY, and DROP column rules?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:15,question:"SQL DDL & Constraints Blueprint Question 15: How should candidates approach Section C on PRIMARY KEY and FOREIGN KEY references integrity?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:16,question:"SQL DDL & Constraints Blueprint Question 16: How should candidates approach Section D on DROP TABLE vs TRUNCATE TABLE behavioral differences?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:17,question:"SQL DDL & Constraints Blueprint Question 17: How should candidates approach Section A on CREATE TABLE syntax and column vs table constraints?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:18,question:"SQL DDL & Constraints Blueprint Question 18: How should candidates approach Section B on ALTER TABLE ADD, MODIFY, and DROP column rules?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:19,question:"SQL DDL & Constraints Blueprint Question 19: How should candidates approach Section C on PRIMARY KEY and FOREIGN KEY references integrity?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:20,question:"SQL DDL & Constraints Blueprint Question 20: How should candidates approach Section D on DROP TABLE vs TRUNCATE TABLE behavioral differences?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:21,question:"SQL DDL & Constraints Blueprint Question 21: How should candidates approach Section A on CREATE TABLE syntax and column vs table constraints?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:22,question:"SQL DDL & Constraints Blueprint Question 22: How should candidates approach Section B on ALTER TABLE ADD, MODIFY, and DROP column rules?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:23,question:"SQL DDL & Constraints Blueprint Question 23: How should candidates approach Section C on PRIMARY KEY and FOREIGN KEY references integrity?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:24,question:"SQL DDL & Constraints Blueprint Question 24: How should candidates approach Section D on DROP TABLE vs TRUNCATE TABLE behavioral differences?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."},{id:25,question:"SQL DDL & Constraints Blueprint Question 25: How should candidates approach Section A on CREATE TABLE syntax and column vs table constraints?",options:["Strictly follow standard DDL syntax, enclose composite keys in table-level parentheses, use REFERENCES for foreign keys, and distinguish TRUNCATE (keeps schema) from DROP (destroys schema)","Use DML UPDATE commands to modify table column definitions","Assume TRUNCATE TABLE completely deletes the table schema from the database","Allow foreign keys to reference non-unique columns"],correctAnswer:0,explanation:"Official CBSE marking schemes evaluate candidates on precise DDL keywords (CREATE, ALTER, DROP, TRUNCATE), correct constraint placements, and understanding that DDL statements auto-commit immediately.",hint:"DDL modifies schemas; TRUNCATE preserves schema; PRIMARY KEY must be unique and not null."}],P=`CBSE CLASS 12 COMPUTER SCIENCE (CODE 083)\r
UNIT III: SQL DDL & TABLE CONSTRAINTS (SAMPLE PAPERS)\r
=====================================================\r
10 Mock Test Papers · 20 Marks Each · Duration: 45 Minutes\r
\r
KEY TECHNICAL RULES:\r
1. SQL Classification:\r
   - DDL: CREATE, ALTER, DROP, TRUNCATE (schema modification, auto-commits)\r
   - DML: INSERT, UPDATE, DELETE (data modification)\r
   - DQL: SELECT (querying)\r
   - TCL: COMMIT, ROLLBACK, SAVEPOINT (transactions)\r
2. Data Types:\r
   - CHAR(M) fixed vs VARCHAR(M) variable length.\r
   - DECIMAL(P, D) exact fixed-point (e.g. DECIMAL(8,2)).\r
   - DATE 'YYYY-MM-DD'.\r
3. Constraints:\r
   - PRIMARY KEY = UNIQUE + NOT NULL (Entity Integrity).\r
   - FOREIGN KEY references parent table primary key (Referential Integrity).\r
   - NOT NULL, UNIQUE, CHECK, DEFAULT.\r
4. ALTER TABLE:\r
   - ADD column_name data_type\r
   - DROP COLUMN column_name\r
   - MODIFY column_name new_type\r
   - ADD PRIMARY KEY (col)\r
   - DROP PRIMARY KEY\r
5. Table Destruction:\r
   - TRUNCATE TABLE: Erases all rows rapidly, retains empty schema.\r
   - DROP TABLE: Destroys both schema and data permanently.\r
`;function v(){const[d,T]=r.useState(1),[h,E]=r.useState({}),[s,u]=r.useState(2700),[o,l]=r.useState(!1);r.useEffect(()=>{let t=null;return o&&s>0?t=setInterval(()=>{u(n=>n-1)},1e3):s===0&&l(!1),()=>clearInterval(t)},[o,s]);const i=m.find(t=>t.setId===d)||m[0],R=t=>{E(n=>({...n,[t]:!n[t]}))},D=()=>{l(!1),u(2700)},L=t=>{const n=Math.floor(t/60),a=t%60;return`${n.toString().padStart(2,"0")}:${a.toString().padStart(2,"0")}`};return e.jsxs("div",{className:"space-y-8 text-slate-200",children:[e.jsx("section",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-2xl border border-indigo-500/30 shadow-2xl relative overflow-hidden",children:e.jsxs("div",{className:"relative z-10 space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center space-x-2 px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-semibold uppercase tracking-wider border border-indigo-500/30",children:[e.jsx(p,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"CBSE Class 12 Computer Science (Code 083)"})]}),e.jsx("h1",{className:"text-3xl lg:text-4xl font-extrabold text-white tracking-tight",children:"SQL DDL & Table Constraints: Sample Question Paper (10 Sets · 20 Marks Each)"}),e.jsx("p",{className:"text-slate-300 max-w-3xl leading-relaxed text-sm lg:text-base",children:"Master Unit III SQL DDL and Integrity Constraints through 10 authentic 20-mark mock test papers (45 minutes each). Every set covers only previous topics of this module: 4 objective questions (4M), 2 short-answer questions (4M), 2 analytical questions (6M), and 1 comprehensive schema engineering question (6M)."}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-indigo-500/20 text-xs",children:[e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Total Sets"}),e.jsx("span",{className:"text-lg font-bold text-indigo-400",children:"10 Sets"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Marks Per Set"}),e.jsx("span",{className:"text-lg font-bold text-emerald-400",children:"20 Marks"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Time Duration"}),e.jsx("span",{className:"text-lg font-bold text-amber-400",children:"45 Minutes"})]}),e.jsxs("div",{className:"bg-slate-800/60 p-3 rounded-lg border border-slate-700/50",children:[e.jsx("span",{className:"text-slate-400 block",children:"Target Accuracy"}),e.jsx("span",{className:"text-lg font-bold text-sky-400",children:"100% Correct"})]})]})]})}),e.jsxs("section",{className:"bg-slate-900/80 p-6 rounded-xl border border-slate-800 space-y-6",children:[e.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(C,{className:"w-5 h-5 text-indigo-400"}),e.jsx("span",{children:"Select Question Paper Set"})]}),e.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Choose from 10 topic-tailored test papers designed for rigorous assessment."})]}),e.jsxs("div",{className:"flex items-center space-x-4 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700",children:[e.jsxs("div",{className:"flex items-center space-x-2",children:[e.jsx(k,{className:`w-5 h-5 ${s<300?"text-rose-400 animate-pulse":"text-amber-400"}`}),e.jsx("span",{className:`font-mono text-xl font-bold ${s<300?"text-rose-400":"text-amber-300"}`,children:L(s)})]}),e.jsxs("div",{className:"flex items-center space-x-1",children:[e.jsx("button",{onClick:()=>l(!o),className:"p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors",title:o?"Pause Timer":"Start Timer",children:o?e.jsx(g,{className:"w-4 h-4"}):e.jsx(b,{className:"w-4 h-4"})}),e.jsx("button",{onClick:D,className:"p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors",title:"Reset Timer (45m)",children:e.jsx(y,{className:"w-4 h-4"})})]})]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2.5",children:m.map(t=>{const n=t.setId===d;return e.jsxs("button",{onClick:()=>{T(t.setId),E({})},className:`px-3 py-2.5 rounded-lg text-xs font-semibold transition-all text-left flex flex-col justify-between ${n?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400":"bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/60"}`,children:[e.jsxs("span",{className:"font-bold",children:["Set ",t.setId]}),e.jsx("span",{className:"text-[10px] opacity-80 truncate",children:t.title.split(":")[1]||t.title})]},t.setId)})})]}),e.jsx("section",{className:"bg-gradient-to-r from-amber-950/40 via-amber-900/20 to-slate-900 p-6 rounded-xl border border-amber-600/30 space-y-3",children:e.jsxs("div",{className:"flex items-start space-x-3",children:[e.jsx(S,{className:"w-6 h-6 text-amber-400 shrink-0 mt-0.5"}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("h4",{className:"text-base font-bold text-amber-200",children:"Exam Instructions & Guidelines – Sukanta Hui (Barrackpore)"}),e.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:"In Unit III SQL DDL questions, examiners check exact syntax keywords like 'PRIMARY KEY', 'REFERENCES', 'MODIFY', and 'ADD'. Remember that DDL commands auto-commit immediately. When writing CREATE TABLE statements, never omit the semicolon and ensure table-level constraints for composite keys follow all column definitions!"})]})]})}),e.jsxs("section",{className:"bg-slate-900/90 rounded-2xl border border-slate-800 p-6 lg:p-8 space-y-8",children:[e.jsxs("div",{className:"border-b border-slate-800 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-xs font-bold text-indigo-400 uppercase tracking-widest",children:"CBSE Class 12 CS · 20-Mark Unit Test Series"}),e.jsx("h2",{className:"text-2xl font-black text-white",children:i.title})]}),e.jsxs("div",{className:"flex items-center space-x-4 text-xs font-semibold",children:[e.jsxs("span",{className:"bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300",children:["Time: ",i.timeAllowed]}),e.jsxs("span",{className:"bg-emerald-950/80 px-3 py-1.5 rounded-lg border border-emerald-700/60 text-emerald-300",children:["Max Marks: ",i.maxMarks]})]})]}),e.jsx("div",{className:"space-y-8",children:i.sections.map((t,n)=>e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-slate-800/80 px-4 py-2.5 rounded-lg border-l-4 border-indigo-500 flex justify-between items-center",children:[e.jsx("h3",{className:"text-sm font-bold text-indigo-200",children:t.name}),e.jsxs("span",{className:"text-xs text-slate-400",children:[t.questions.length," ",t.questions.length===1?"Question":"Questions"]})]}),e.jsx("div",{className:"grid grid-cols-1 gap-4",children:t.questions.map(a=>{const A=`${i.setId}_${a.qNo}`,c=!!h[A];return e.jsxs("div",{className:"bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 space-y-3 hover:border-slate-600 transition-all",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("span",{className:"text-xs font-mono text-sky-400 font-bold",children:["Question ",a.qNo]}),e.jsx("p",{className:"text-sm font-medium text-slate-100 whitespace-pre-line leading-relaxed font-mono",children:a.question})]}),e.jsxs("span",{className:"bg-slate-900 px-2.5 py-1 rounded text-xs font-bold text-amber-300 border border-slate-700 shrink-0",children:["[",a.marks," ",a.marks===1?"Mark":"Marks","]"]})]}),e.jsxs("div",{className:"pt-2",children:[e.jsxs("button",{onClick:()=>R(A),className:"flex items-center space-x-2 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors",children:[e.jsx("span",{children:c?"Hide Model Solution":"View Solution & Marking Scheme"}),c?e.jsx(M,{className:"w-3.5 h-3.5"}):e.jsx(I,{className:"w-3.5 h-3.5"})]}),c&&e.jsxs("div",{className:"mt-3 p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3 text-xs",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-emerald-400 font-bold block mb-1",children:"CBSE Model Solution / Answer:"}),e.jsx("pre",{className:"font-mono text-emerald-300 whitespace-pre-wrap bg-slate-900/60 p-2.5 rounded border border-slate-800",children:a.solution})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-sky-400 font-bold block mb-1",children:"Official Marking Scheme Breakdown:"}),e.jsx("p",{className:"text-slate-300 italic",children:a.markingScheme})]})]})]})]},a.qNo)})})]},n))})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("h3",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(U,{className:"w-5 h-5 text-emerald-400"}),e.jsx("span",{children:"Quick Revision Blueprint & Test Compilation"})]}),e.jsx(N,{title:"Sample Papers 10 Sets Blueprint - Quick Reference",content:P})]}),e.jsxs("section",{className:"bg-slate-800/60 rounded-xl p-6 border border-slate-700/60 space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-amber-400 mb-2",children:[e.jsx(O,{className:"w-6 h-6"}),e.jsx("h3",{className:"text-xl font-bold text-white",children:"25 Practice Questions on Examination Strategies & Blueprints"})]}),e.jsx("p",{className:"text-sm text-slate-300",children:"Reinforce your DDL design skills, constraint validation, and marking scheme insights:"}),e.jsx(f,{questions:x})]})]})}export{v as default};
