import{b as n,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{F as M}from"./FAQTemplate-16IfroqC.js";import{P as A}from"./PlainTextPrint-C6NaUtnE.js";import{d as C,u as y,af as k,aq as L,ab as I,A as g,aF as f,h as D,b as x,F as b,a9 as O}from"./vendor-icons-JkhsCBm6.js";const m=[{setId:1,title:"Set 1: Employee Payroll & Department Records",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"1A1",marks:1,text:"Which SQL clause is used to eliminate duplicate rows from the output of a SELECT query?",solution:`The DISTINCT keyword (e.g. SELECT DISTINCT Dept FROM Employee;).
[Marking Scheme: 1 mark for naming DISTINCT correctly.]`},{qId:"1A2",marks:1,text:"Identify the error in the following SQL statement: SELECT * FROM Employee WHERE Salary = NULL;",solution:`NULL cannot be checked using the equality operator (=). The correct syntax is: 'WHERE Salary IS NULL'.
[Marking Scheme: 1 mark for identifying the invalid '= NULL' operator and suggesting 'IS NULL'.]`},{qId:"1A3",marks:1,text:"Write the wildcard pattern to match any employee name ending with the letter 'a'.",solution:`'%a' (e.g. WHERE EName LIKE '%a')
[Marking Scheme: 1 mark for correct '%a' pattern.]`},{qId:"1A4",marks:1,text:"What will happen if the WHERE clause is omitted in a DELETE FROM statement?",solution:`All rows/tuples of the table will be deleted, leaving the empty table structure intact.
[Marking Scheme: 1 mark for stating that all tuples are deleted and schema persists.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"1B1",marks:2,text:"Differentiate between the BETWEEN ... AND operator and the IN operator with suitable SQL examples.",solution:`1. BETWEEN ... AND specifies an inclusive continuous range (e.g. WHERE Salary BETWEEN 30000 AND 50000 includes all values from 30000 to 50000).
2. IN specifies a discrete list of explicit values (e.g. WHERE Dept IN ('IT', 'HR') matches only these exact values).
[Marking Scheme: 1 mark for conceptual difference, 1 mark for valid syntax/examples.]`},{qId:"1B2",marks:2,text:`Predict the output of the following SQL query on table Employee:
SELECT EName, Salary * 1.10 AS NewSalary FROM Employee WHERE Dept = 'IT' ORDER BY Salary DESC;`,solution:`The query projects names of all employees in the 'IT' department along with their salary increased by 10% under column heading 'NewSalary', ordered from highest base salary to lowest.
[Marking Scheme: 1 mark for correct projection and computation, 1 mark for correct descending order.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"1C1",marks:3,text:`Consider table Employee (EmpNo INT, EName VARCHAR(30), Dept VARCHAR(20), Salary INT, Commission INT).
(i) Increase salary by 5000 for employees in 'Sales' whose Commission is greater than 2000.
(ii) Display all employees whose Commission is missing (NULL).
(iii) Display distinct departments in alphabetical order.`,solution:`(i) UPDATE Employee SET Salary = Salary + 5000 WHERE Dept = 'Sales' AND Commission > 2000;
(ii) SELECT * FROM Employee WHERE Commission IS NULL;
(iii) SELECT DISTINCT Dept FROM Employee ORDER BY Dept ASC;
[Marking Scheme: 1 mark for each correct SQL query.]`},{qId:"1C2",marks:3,text:`Write SQL queries for table Employee:
(i) Display EName and Salary of employees whose name contains the substring 'an' anywhere.
(ii) Display records of employees whose Dept is either 'HR' or 'IT' and Salary is at least 45000.
(iii) Delete records of employees whose EmpNo is between 900 and 999.`,solution:`(i) SELECT EName, Salary FROM Employee WHERE EName LIKE '%an%';
(ii) SELECT * FROM Employee WHERE Dept IN ('HR', 'IT') AND Salary >= 45000;
(iii) DELETE FROM Employee WHERE EmpNo BETWEEN 900 AND 999;
[Marking Scheme: 1 mark for each correct query.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"1D1",marks:6,text:`Table: HOSPITAL (PId INT, PName VARCHAR(30), Age INT, Dept VARCHAR(20), DateOfAdm DATE, Charges DECIMAL(8,2), Sex CHAR(1))
Write SQL queries for (a) to (e) and predict output for (f):
(a) Display PName and Age of all Female patients admitted after '2023-01-01'.
(b) Display records of patients who were admitted to 'Cardiology' or 'Neurology' with Charges > 15000.
(c) Display distinct Departments present in the table.
(d) Increase Charges by 15% for all patients in 'ICU'.
(e) Delete records of patients whose Age is above 85.
(f) What is the output of: SELECT PName, Charges FROM HOSPITAL WHERE Age BETWEEN 20 AND 30 ORDER BY Charges DESC;`,solution:`(a) SELECT PName, Age FROM HOSPITAL WHERE Sex = 'F' AND DateOfAdm > '2023-01-01';
(b) SELECT * FROM HOSPITAL WHERE Dept IN ('Cardiology', 'Neurology') AND Charges > 15000;
(c) SELECT DISTINCT Dept FROM HOSPITAL;
(d) UPDATE HOSPITAL SET Charges = Charges * 1.15 WHERE Dept = 'ICU';
(e) DELETE FROM HOSPITAL WHERE Age > 85;
(f) Displays names and charges of patients aged 20 to 30 (inclusive), ordered from highest charges to lowest.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:2,title:"Set 2: Student Academic Performance & Stream Allocation",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"2A1",marks:1,text:"Which SQL operator is used to search for a pattern in a string column?",solution:`The LIKE operator (along with % and _ wildcards).
[Marking Scheme: 1 mark for LIKE.]`},{qId:"2A2",marks:1,text:"What is the result of evaluating 'SELECT 50 + NULL;'?",solution:`NULL. Any arithmetic operation involving a NULL operand results in NULL.
[Marking Scheme: 1 mark for answering NULL.]`},{qId:"2A3",marks:1,text:"Write a SQL clause to arrange student records in alphabetical order of their SName.",solution:`ORDER BY SName ASC; (or simply ORDER BY SName;)
[Marking Scheme: 1 mark for valid ORDER BY clause.]`},{qId:"2A4",marks:1,text:"State whether the BETWEEN operator includes or excludes the boundary values.",solution:`The BETWEEN operator in SQL is INCLUSIVE of both the lower and upper boundary values.
[Marking Scheme: 1 mark for stating inclusive.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"2B1",marks:2,text:"Differentiate between the '%' and '_' wildcard symbols in the LIKE operator with one example of each.",solution:`1. '%' represents zero or more characters (e.g. 'A%' matches 'A', 'Amit', 'Anuradha').
2. '_' represents exactly one single character (e.g. 'A_' matches 'An', 'Al', 'At' - exactly 2 characters).
[Marking Scheme: 1 mark for % definition & example, 1 mark for _ definition & example.]`},{qId:"2B2",marks:2,text:"Consider the table Student (RollNo, SName, Stream, Marks). Write a query to display all students who do NOT belong to 'Arts' or 'Commerce' streams.",solution:`SELECT * FROM Student WHERE Stream NOT IN ('Arts', 'Commerce');
(OR: SELECT * FROM Student WHERE Stream <> 'Arts' AND Stream <> 'Commerce';)
[Marking Scheme: 2 marks for correct query (1 mark if partial error).]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"2C1",marks:3,text:`Table: STUDENT (RollNo INT, Name VARCHAR(30), Stream VARCHAR(15), Marks DECIMAL(5,2), Grade CHAR(1))
(i) Insert a new student: (105, 'Tanvi Sen', 'Science', 92.5, 'A').
(ii) Update Grade to 'A' for all students having Marks >= 90.
(iii) Display Name and Marks of students whose marks are between 75 and 89 (inclusive).`,solution:`(i) INSERT INTO STUDENT VALUES (105, 'Tanvi Sen', 'Science', 92.5, 'A');
(ii) UPDATE STUDENT SET Grade = 'A' WHERE Marks >= 90;
(iii) SELECT Name, Marks FROM STUDENT WHERE Marks BETWEEN 75 AND 89;
[Marking Scheme: 1 mark each.]`},{qId:"2C2",marks:3,text:`Write SQL queries for table STUDENT:
(i) Display all students whose Name starts with 'S' and has at least 4 characters.
(ii) Display Name and Stream of all students whose Grade is NOT NULL.
(iii) Display all records sorted primarily by Stream ascending, and secondarily by Marks descending.`,solution:`(i) SELECT * FROM STUDENT WHERE Name LIKE 'S___%';
(ii) SELECT Name, Stream FROM STUDENT WHERE Grade IS NOT NULL;
(iii) SELECT * FROM STUDENT ORDER BY Stream ASC, Marks DESC;
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"2D1",marks:6,text:`Table: LIBRARY (BookId INT, Title VARCHAR(40), Author VARCHAR(30), Subject VARCHAR(20), Price DECIMAL(6,2), IssuedDate DATE)
Write SQL queries for (a) to (e) and explain output for (f):
(a) Display Title and Price of all books of Subject 'Computer' with Price < 500.
(b) Display all books whose Author's name ends with 'Sharma'.
(c) Display Title, Price and DiscountedPrice (Price with 10% discount) with appropriate column alias.
(d) Change the Subject of BookId 108 to 'Data Science'.
(e) Delete all books whose Price is NULL.
(f) Predict output: SELECT DISTINCT Subject FROM LIBRARY ORDER BY Subject DESC;`,solution:`(a) SELECT Title, Price FROM LIBRARY WHERE Subject = 'Computer' AND Price < 500;
(b) SELECT * FROM LIBRARY WHERE Author LIKE '%Sharma';
(c) SELECT Title, Price, Price * 0.90 AS DiscountedPrice FROM LIBRARY;
(d) UPDATE LIBRARY SET Subject = 'Data Science' WHERE BookId = 108;
(e) DELETE FROM LIBRARY WHERE Price IS NULL;
(f) Displays distinct subject names from the library in reverse alphabetical (descending) order without any duplicates.
[Marking Scheme: 1 mark for each sub-part (a) to (f). Total 6 marks.]`}]}]},{setId:3,title:"Set 3: Retail Supermarket & Inventory Management",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"3A1",marks:1,text:"Write the SQL keyword used to rename an output column heading in a SELECT query.",solution:`AS (e.g. SELECT Price * 1.18 AS TotalPrice FROM Item;)
[Marking Scheme: 1 mark for 'AS'.]`},{qId:"3A2",marks:1,text:"Which logical operator returns TRUE only when BOTH connected conditions are true?",solution:`The AND operator.
[Marking Scheme: 1 mark for AND.]`},{qId:"3A3",marks:1,text:"Write a LIKE pattern to match string values where the second character is 'E'.",solution:`'_E%' (underscore followed by E, followed by percent).
[Marking Scheme: 1 mark for '_E%'.]`},{qId:"3A4",marks:1,text:"What will 'DELETE FROM Item WHERE Qty = 0;' do?",solution:`It will delete only those items from table Item whose quantity is exactly zero.
[Marking Scheme: 1 mark for correct explanation.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"3B1",marks:2,text:"What is the difference between DELETE FROM Item and DROP TABLE Item?",solution:`1. DELETE FROM Item is a DML command that removes all rows from the table, but preserves the table structure and column definitions.
2. DROP TABLE Item is a DDL command that completely deletes the table structure, metadata, and all rows from the database catalog.
[Marking Scheme: 1 mark for DELETE, 1 mark for DROP.]`},{qId:"3B2",marks:2,text:"Write a query to display all items from table Item whose Category is either 'Beverages', 'Bakery', or 'Dairy'.",solution:`SELECT * FROM Item WHERE Category IN ('Beverages', 'Bakery', 'Dairy');
[Marking Scheme: 2 marks for correct query.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"3C1",marks:3,text:`Table: ITEM (ItemCode INT, ItemName VARCHAR(30), Category VARCHAR(20), Price DECIMAL(7,2), Stock INT)
(i) Add a new product: (201, 'Dark Chocolate', 'Confectionery', 120.00, 50).
(ii) Increase the price by 5% for all items in the 'Dairy' category.
(iii) Display ItemName and Stock of all items having Stock between 10 and 30.`,solution:`(i) INSERT INTO ITEM VALUES (201, 'Dark Chocolate', 'Confectionery', 120.00, 50);
(ii) UPDATE ITEM SET Price = Price * 1.05 WHERE Category = 'Dairy';
(iii) SELECT ItemName, Stock FROM ITEM WHERE Stock BETWEEN 10 AND 30;
[Marking Scheme: 1 mark for each query.]`},{qId:"3C2",marks:3,text:`Write SQL queries for table ITEM:
(i) Display ItemName and Price of items where Price is greater than 200 and Category is NOT 'Bakery'.
(ii) Display all distinct Categories in descending alphabetical order.
(iii) Delete items whose Stock is NULL.`,solution:`(i) SELECT ItemName, Price FROM ITEM WHERE Price > 200 AND Category <> 'Bakery';
(ii) SELECT DISTINCT Category FROM ITEM ORDER BY Category DESC;
(iii) DELETE FROM ITEM WHERE Stock IS NULL;
[Marking Scheme: 1 mark for each query.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"3D1",marks:6,text:`Table: STORE (PCode INT, PName VARCHAR(30), Company VARCHAR(20), Price INT, Qty INT, MfgDate DATE)
Write SQL statements for (a) to (e) and write output for (f):
(a) Display PName and Price of products manufactured by 'Nestle' or 'Cadbury'.
(b) Display all products manufactured after '2023-06-01' having Price >= 100.
(c) Display PName and TotalStockValue (Price * Qty) with heading 'Total_Value'.
(d) Reduce the Price by 10 for all products whose MfgDate is before '2023-01-01'.
(e) Delete all products with Qty < 5.
(f) Predict output: SELECT PName, Price FROM STORE WHERE PName LIKE '%b%' ORDER BY Price ASC;`,solution:`(a) SELECT PName, Price FROM STORE WHERE Company IN ('Nestle', 'Cadbury');
(b) SELECT * FROM STORE WHERE MfgDate > '2023-06-01' AND Price >= 100;
(c) SELECT PName, Price * Qty AS Total_Value FROM STORE;
(d) UPDATE STORE SET Price = Price - 10 WHERE MfgDate < '2023-01-01';
(e) DELETE FROM STORE WHERE Qty < 5;
(f) Displays PName and Price of all products whose name contains the letter 'b' (case-insensitive in standard MySQL), sorted from lowest to highest price.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:4,title:"Set 4: Airline Flight Schedules & Passenger Bookings",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"4A1",marks:1,text:"Which SQL command is used to modify values of attributes in existing tuples?",solution:`UPDATE (e.g. UPDATE Flight SET Fare = 4500 WHERE FlightNo = 'AI202';)
[Marking Scheme: 1 mark for UPDATE.]`},{qId:"4A2",marks:1,text:"Write a query to display all records where Origin is NOT 'Delhi'.",solution:`SELECT * FROM Flight WHERE Origin <> 'Delhi'; (OR Origin != 'Delhi')
[Marking Scheme: 1 mark for valid syntax.]`},{qId:"4A3",marks:1,text:"What is the default sort order when ORDER BY is executed without ASC or DESC?",solution:`Ascending order (ASC).
[Marking Scheme: 1 mark for Ascending.]`},{qId:"4A4",marks:1,text:"Can a column alias defined using AS in SELECT be used in the WHERE clause? Why?",solution:`No. In SQL logical query processing, WHERE is evaluated before SELECT, so the alias does not exist during WHERE execution.
[Marking Scheme: 1 mark for 'No' with evaluation order reason.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"4B1",marks:2,text:"Explain the importance of the WHERE clause in an UPDATE statement with an example.",solution:`The WHERE clause restricts modification to specific target tuples. If omitted, every single row in the table is updated.
Example: 'UPDATE Flight SET Fare = Fare + 500 WHERE Destination = 'Mumbai';' only increases Mumbai fares, whereas without WHERE, all flight fares are increased.
[Marking Scheme: 1 mark for explanation, 1 mark for example.]`},{qId:"4B2",marks:2,text:"Write a query to find all flights whose FlightCode starts with '6E' and has exactly 5 characters.",solution:`SELECT * FROM Flight WHERE FlightCode LIKE '6E___';
[Marking Scheme: 2 marks for '6E___' pattern.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"4C1",marks:3,text:`Table: FLIGHT (FlightNo VARCHAR(10), Airline VARCHAR(20), Origin VARCHAR(20), Dest VARCHAR(20), Fare INT, Seats INT)
(i) Display all flights flying from 'Kolkata' to 'Bengaluru'.
(ii) Display Airline and Fare of flights having Fare between 4000 and 8000.
(iii) Increase Fare by 8% for all flights operated by 'IndiGo'.`,solution:`(i) SELECT * FROM FLIGHT WHERE Origin = 'Kolkata' AND Dest = 'Bengaluru';
(ii) SELECT Airline, Fare FROM FLIGHT WHERE Fare BETWEEN 4000 AND 8000;
(iii) UPDATE FLIGHT SET Fare = Fare * 1.08 WHERE Airline = 'IndiGo';
[Marking Scheme: 1 mark each.]`},{qId:"4C2",marks:3,text:`Write SQL queries for table FLIGHT:
(i) Display distinct destinations serviced by the airline.
(ii) Display all flights whose Seats are NOT NULL and Fare is greater than 5000.
(iii) Delete flights where Seats is 0.`,solution:`(i) SELECT DISTINCT Dest FROM FLIGHT;
(ii) SELECT * FROM FLIGHT WHERE Seats IS NOT NULL AND Fare > 5000;
(iii) DELETE FROM FLIGHT WHERE Seats = 0;
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"4D1",marks:6,text:`Table: BOOKING (TicketNo INT, PName VARCHAR(30), FlightNo VARCHAR(10), Class VARCHAR(15), Fare INT, TravelDate DATE)
Write SQL queries for (a) to (e) and explain output for (f):
(a) Display PName and Fare of passengers travelling in 'Business' class.
(b) Display all bookings made for TravelDate between '2023-12-20' and '2023-12-31'.
(c) Display distinct Classes available in the BOOKING table.
(d) Update Fare to Fare * 0.95 for all tickets in 'Economy' class.
(e) Delete bookings where PName starts with 'Test'.
(f) What is the output of: SELECT PName, FlightNo FROM BOOKING WHERE PName LIKE '_a%' ORDER BY Fare DESC;`,solution:`(a) SELECT PName, Fare FROM BOOKING WHERE Class = 'Business';
(b) SELECT * FROM BOOKING WHERE TravelDate BETWEEN '2023-12-20' AND '2023-12-31';
(c) SELECT DISTINCT Class FROM BOOKING;
(d) UPDATE BOOKING SET Fare = Fare * 0.95 WHERE Class = 'Economy';
(e) DELETE FROM BOOKING WHERE PName LIKE 'Test%';
(f) Displays PName and FlightNo of passengers whose name has 'a' as the second character, sorted from highest to lowest fare.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:5,title:"Set 5: Banking System & Customer Accounts",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"5A1",marks:1,text:"Which SQL operator checks if an attribute value matches none of the items in a given list?",solution:`NOT IN (e.g. WHERE Branch NOT IN ('Barrackpore', 'Kolkata');)
[Marking Scheme: 1 mark for NOT IN.]`},{qId:"5A2",marks:1,text:"Correct the SQL syntax: SELECT * FROM Account WHERE Balance IS 50000;",solution:`Correct syntax: SELECT * FROM Account WHERE Balance = 50000; ('IS' is only used with NULL/NOT NULL).
[Marking Scheme: 1 mark for replacing IS with =.]`},{qId:"5A3",marks:1,text:"Write a SQL query to display customer names in descending order of Balance.",solution:`SELECT CustName, Balance FROM Account ORDER BY Balance DESC;
[Marking Scheme: 1 mark for ORDER BY Balance DESC.]`},{qId:"5A4",marks:1,text:"What will happen if you execute: INSERT INTO Account VALUES (101, 'Rahul'); when Account has 4 columns?",solution:`It will produce an error: 'Column count doesn't match value count at row 1'.
[Marking Scheme: 1 mark for identifying column count mismatch error.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"5B1",marks:2,text:"Explain with examples why 'WHERE Nominee = NULL' does not return records with missing nominees.",solution:`In SQL three-valued logic, NULL represents an unknown value. Comparisons with NULL using '=' evaluate to UNKNOWN, never TRUE. Hence, no rows qualify. To find missing values, the special predicate 'IS NULL' must be used.
[Marking Scheme: 1 mark for explaining three-valued logic / UNKNOWN, 1 mark for recommending IS NULL.]`},{qId:"5B2",marks:2,text:"Write an UPDATE query to credit 4% annual interest to the Balance of all 'Savings' accounts having Balance > 10000.",solution:`UPDATE Account SET Balance = Balance * 1.04 WHERE AccType = 'Savings' AND Balance > 10000;
[Marking Scheme: 2 marks for correct UPDATE statement.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"5C1",marks:3,text:`Table: ACCOUNT (AccNo INT, CustName VARCHAR(30), AccType VARCHAR(15), Balance DECIMAL(10,2), OpenDate DATE)
(i) Display all accounts opened in the year 2022.
(ii) Display CustName and Balance for accounts where AccType is 'Current' or 'NRI'.
(iii) Delete accounts having Balance = 0.`,solution:`(i) SELECT * FROM ACCOUNT WHERE OpenDate BETWEEN '2022-01-01' AND '2022-12-31';
(ii) SELECT CustName, Balance FROM ACCOUNT WHERE AccType IN ('Current', 'NRI');
(iii) DELETE FROM ACCOUNT WHERE Balance = 0;
[Marking Scheme: 1 mark each.]`},{qId:"5C2",marks:3,text:`Write SQL queries for table ACCOUNT:
(i) Display CustName and Balance for customers whose name ends with 'Roy'.
(ii) Display distinct AccType available in the bank.
(iii) Display all records sorted by AccType ascending and Balance descending.`,solution:`(i) SELECT CustName, Balance FROM ACCOUNT WHERE CustName LIKE '%Roy';
(ii) SELECT DISTINCT AccType FROM ACCOUNT;
(iii) SELECT * FROM ACCOUNT ORDER BY AccType ASC, Balance DESC;
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"5D1",marks:6,text:`Table: LOAN (LoanNo INT, CustName VARCHAR(30), LoanType VARCHAR(20), Amount DECIMAL(10,2), IntRate DECIMAL(4,2), Status VARCHAR(15))
Write SQL queries for (a) to (e) and explain output for (f):
(a) Display CustName and Amount of all 'Home Loan' accounts with Amount >= 2500000.
(b) Display all loans with Status 'Active' and IntRate between 8.0 and 10.5.
(c) Display CustName and AnnualInterest (Amount * IntRate / 100) with alias 'Annual_Int'.
(d) Update Status to 'Closed' for LoanNo 502.
(e) Delete records of loans where Status is 'Cancelled'.
(f) What is the output of: SELECT DISTINCT LoanType FROM LOAN ORDER BY LoanType;`,solution:`(a) SELECT CustName, Amount FROM LOAN WHERE LoanType = 'Home Loan' AND Amount >= 2500000;
(b) SELECT * FROM LOAN WHERE Status = 'Active' AND IntRate BETWEEN 8.0 AND 10.5;
(c) SELECT CustName, (Amount * IntRate) / 100 AS Annual_Int FROM LOAN;
(d) UPDATE LOAN SET Status = 'Closed' WHERE LoanNo = 502;
(e) DELETE FROM LOAN WHERE Status = 'Cancelled';
(f) Displays distinct LoanType categories sorted alphabetically in ascending order.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:6,title:"Set 6: Cinema Multiplex & Movie Show Bookings",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"6A1",marks:1,text:"Which SQL clause is used to filter records prior to sorting or projection?",solution:`The WHERE clause.
[Marking Scheme: 1 mark for WHERE.]`},{qId:"6A2",marks:1,text:"Write a LIKE pattern to match movie titles starting with 'The '.",solution:`'The %' (e.g. WHERE Title LIKE 'The %')
[Marking Scheme: 1 mark for 'The %'.]`},{qId:"6A3",marks:1,text:"What is the difference between = and LIKE in SQL?",solution:`'=' performs exact string comparison, while 'LIKE' allows pattern matching using wildcards (% and _).
[Marking Scheme: 1 mark for distinguishing exact match from wildcard match.]`},{qId:"6A4",marks:1,text:"Write an INSERT statement to add a new movie (101, 'Inception', 'Sci-Fi', 250.00).",solution:`INSERT INTO Movie VALUES (101, 'Inception', 'Sci-Fi', 250.00);
[Marking Scheme: 1 mark for correct syntax.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"6B1",marks:2,text:"Explain the logical operator NOT with a query example on table Movie.",solution:`The NOT operator inverts the truth value of a condition.
Example: 'SELECT * FROM Movie WHERE NOT (Genre = 'Horror');' selects all movies whose genre is not Horror.
[Marking Scheme: 1 mark for explanation, 1 mark for valid query.]`},{qId:"6B2",marks:2,text:`Predict the output of the query:
SELECT Title, Price FROM Movie WHERE Genre = 'Action' OR Genre = 'Comedy' AND Price > 300;
Explain how operator precedence affects this result.`,solution:`AND has higher precedence than OR. The condition is evaluated as 'Genre = Action' OR ('Genre = Comedy' AND Price > 300). Thus, ALL Action movies are returned regardless of price, plus Comedy movies costing over 300.
[Marking Scheme: 1 mark for explanation of AND > OR, 1 mark for output meaning.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"6C1",marks:3,text:`Table: MOVIE (MId INT, Title VARCHAR(40), Genre VARCHAR(20), ReleaseDate DATE, TicketPrice DECIMAL(6,2), Screen INT)
(i) Display all movies released in 2023.
(ii) Display Title and TicketPrice of movies screened in Screen 1 or Screen 2.
(iii) Increase TicketPrice by 20 for movies of Genre 'Animation'.`,solution:`(i) SELECT * FROM MOVIE WHERE ReleaseDate BETWEEN '2023-01-01' AND '2023-12-31';
(ii) SELECT Title, TicketPrice FROM MOVIE WHERE Screen IN (1, 2);
(iii) UPDATE MOVIE SET TicketPrice = TicketPrice + 20 WHERE Genre = 'Animation';
[Marking Scheme: 1 mark each.]`},{qId:"6C2",marks:3,text:`Write SQL queries for table MOVIE:
(i) Display Title and Genre of movies whose Title has exactly 6 letters.
(ii) Display distinct Genres shown in Screen 1.
(iii) Delete records of movies released before '2020-01-01'.`,solution:`(i) SELECT Title, Genre FROM MOVIE WHERE Title LIKE '______';
(ii) SELECT DISTINCT Genre FROM MOVIE WHERE Screen = 1;
(iii) DELETE FROM MOVIE WHERE ReleaseDate < '2020-01-01';
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"6D1",marks:6,text:`Table: THEATRE (ShowId INT, MovieName VARCHAR(30), AudiNo INT, Category VARCHAR(15), Price INT, SoldTickets INT)
Write SQL statements for (a) to (e) and explain output for (f):
(a) Display MovieName and Price for shows in AudiNo 3 with Price > 200.
(b) Display all shows where Category is 'Gold' or 'Platinum'.
(c) Display MovieName and TotalRevenue (Price * SoldTickets) with heading 'Revenue'.
(d) Update Price to Price + 50 for 'Platinum' category shows.
(e) Delete shows where SoldTickets is NULL.
(f) What is the output of: SELECT MovieName, Price FROM THEATRE WHERE MovieName LIKE '%WAR%' ORDER BY Price DESC;`,solution:`(a) SELECT MovieName, Price FROM THEATRE WHERE AudiNo = 3 AND Price > 200;
(b) SELECT * FROM THEATRE WHERE Category IN ('Gold', 'Platinum');
(c) SELECT MovieName, Price * SoldTickets AS Revenue FROM THEATRE;
(d) UPDATE THEATRE SET Price = Price + 50 WHERE Category = 'Platinum';
(e) DELETE FROM THEATRE WHERE SoldTickets IS NULL;
(f) Displays MovieName and Price of all movies containing 'WAR' anywhere in their title, sorted from most expensive to least expensive.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:7,title:"Set 7: E-Commerce Product Orders & Shipping",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"7A1",marks:1,text:"What will 'SELECT DISTINCT Brand, Category FROM Product;' output if two products share Brand 'Samsung' and Category 'Mobile'?",solution:`It will display 'Samsung, Mobile' only once because DISTINCT applies across the combination of all listed columns.
[Marking Scheme: 1 mark for stating it appears once.]`},{qId:"7A2",marks:1,text:"Identify the relational operator that represents 'not equal to' in standard SQL.",solution:`<> (or !=).
[Marking Scheme: 1 mark for <> or !=.]`},{qId:"7A3",marks:1,text:"Write a query to fetch all products whose Price is NOT between 500 and 2000.",solution:`SELECT * FROM Product WHERE Price NOT BETWEEN 500 AND 2000;
[Marking Scheme: 1 mark for correct syntax.]`},{qId:"7A4",marks:1,text:"Write a clause to sort products first by Brand ascending, and then by Price descending.",solution:`ORDER BY Brand ASC, Price DESC;
[Marking Scheme: 1 mark for correct multi-column ORDER BY clause.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"7B1",marks:2,text:"Differentiate between 'IS NULL' and 'IS NOT NULL' with an example of each.",solution:`1. 'IS NULL' tests for the absence of data/missing values (e.g. WHERE Discount IS NULL).
2. 'IS NOT NULL' tests for the presence of valid, non-missing data (e.g. WHERE Discount IS NOT NULL).
[Marking Scheme: 1 mark each.]`},{qId:"7B2",marks:2,text:"Write an INSERT statement that inserts values only into PCode, PName, and Price of table Product (PCode, PName, Category, Price, Stock).",solution:`INSERT INTO Product (PCode, PName, Price) VALUES (101, 'Wireless Mouse', 650.00);
[Marking Scheme: 2 marks for explicitly naming the columns.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"7C1",marks:3,text:`Table: PRODUCT (PCode INT, PName VARCHAR(30), Brand VARCHAR(20), Price DECIMAL(8,2), Stock INT)
(i) Display all products where Brand is 'Logitech' or 'Dell' with Stock > 20.
(ii) Display PName and Price of products whose name contains 'Pro'.
(iii) Increase the Price by 100 for all products whose Brand is 'Sony'.`,solution:`(i) SELECT * FROM PRODUCT WHERE Brand IN ('Logitech', 'Dell') AND Stock > 20;
(ii) SELECT PName, Price FROM PRODUCT WHERE PName LIKE '%Pro%';
(iii) UPDATE PRODUCT SET Price = Price + 100 WHERE Brand = 'Sony';
[Marking Scheme: 1 mark each.]`},{qId:"7C2",marks:3,text:`Write SQL queries for table PRODUCT:
(i) Display PName and Stock for products with Price between 1000 and 5000.
(ii) Display distinct Brands sorted in reverse alphabetical order.
(iii) Delete products whose Stock is 0.`,solution:`(i) SELECT PName, Stock FROM PRODUCT WHERE Price BETWEEN 1000 AND 5000;
(ii) SELECT DISTINCT Brand FROM PRODUCT ORDER BY Brand DESC;
(iii) DELETE FROM PRODUCT WHERE Stock = 0;
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"7D1",marks:6,text:`Table: ORDERS (OrderId INT, CustName VARCHAR(30), City VARCHAR(20), ItemName VARCHAR(30), Amount DECIMAL(8,2), OrderDate DATE)
Write SQL queries for (a) to (e) and write output for (f):
(a) Display CustName and City for orders with Amount > 5000.
(b) Display all orders shipped to 'Kolkata', 'Delhi', or 'Mumbai'.
(c) Display CustName, Amount, and GST (Amount * 0.18) with column alias 'Tax_Amount'.
(d) Update City to 'Kolkata' for OrderId 1004.
(e) Delete orders placed before '2023-01-01'.
(f) What is the output of: SELECT CustName, ItemName FROM ORDERS WHERE CustName LIKE 'A%' ORDER BY Amount DESC;`,solution:`(a) SELECT CustName, City FROM ORDERS WHERE Amount > 5000;
(b) SELECT * FROM ORDERS WHERE City IN ('Kolkata', 'Delhi', 'Mumbai');
(c) SELECT CustName, Amount, Amount * 0.18 AS Tax_Amount FROM ORDERS;
(d) UPDATE ORDERS SET City = 'Kolkata' WHERE OrderId = 1004;
(e) DELETE FROM ORDERS WHERE OrderDate < '2023-01-01';
(f) Displays customer names and ordered items for all customers whose name starts with 'A', sorted in descending order of order amount.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:8,title:"Set 8: Hotel Booking & Room Allocation System",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"8A1",marks:1,text:"Which SQL clause is used to sort query result records?",solution:`ORDER BY (e.g. ORDER BY RentPerDay DESC;)
[Marking Scheme: 1 mark for ORDER BY.]`},{qId:"8A2",marks:1,text:"Write a query to display all rooms where RoomType is NOT NULL.",solution:`SELECT * FROM Room WHERE RoomType IS NOT NULL;
[Marking Scheme: 1 mark for IS NOT NULL.]`},{qId:"8A3",marks:1,text:"What will the condition 'WHERE GuestName LIKE '_i%'' match?",solution:`It matches any guest name where the second character is 'i'.
[Marking Scheme: 1 mark for second character 'i'.]`},{qId:"8A4",marks:1,text:"Can the SET clause in an UPDATE statement modify more than one column at a time? If yes, how are they separated?",solution:`Yes, multiple columns can be updated simultaneously, separated by commas (e.g. SET Rent = 3500, Status = 'Occupied').
[Marking Scheme: 1 mark for Yes and commas.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"8B1",marks:2,text:"Explain the purpose of column aliases in SQL with a valid code example.",solution:`Column aliases give temporary, readable headings to output columns in a query result without altering table schema.
Example: 'SELECT RentPerDay * 1.12 AS "Gross Rent With GST" FROM Hotel;'
[Marking Scheme: 1 mark for concept, 1 mark for example.]`},{qId:"8B2",marks:2,text:"Write a query to select all guests who stayed for 3, 5, or 7 days using the IN operator.",solution:`SELECT * FROM Booking WHERE DaysStayed IN (3, 5, 7);
[Marking Scheme: 2 marks for correct query.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"8C1",marks:3,text:`Table: ROOM (RoomNo INT, RoomType VARCHAR(20), RentPerDay DECIMAL(7,2), Floor INT, Status VARCHAR(15))
(i) Display all rooms located on Floor 2 or Floor 3 with RentPerDay < 3000.
(ii) Update Status to 'Available' for RoomNo 204.
(iii) Display distinct RoomTypes available in the hotel.`,solution:`(i) SELECT * FROM ROOM WHERE Floor IN (2, 3) AND RentPerDay < 3000;
(ii) UPDATE ROOM SET Status = 'Available' WHERE RoomNo = 204;
(iii) SELECT DISTINCT RoomType FROM ROOM;
[Marking Scheme: 1 mark each.]`},{qId:"8C2",marks:3,text:`Write SQL queries for table ROOM:
(i) Display RoomNo and RentPerDay for rooms whose RentPerDay is between 2500 and 5000.
(ii) Display all rooms sorted primarily by RoomType ASC, and RentPerDay DESC.
(iii) Delete rooms whose Status is 'Maintenance'.`,solution:`(i) SELECT RoomNo, RentPerDay FROM ROOM WHERE RentPerDay BETWEEN 2500 AND 5000;
(ii) SELECT * FROM ROOM ORDER BY RoomType ASC, RentPerDay DESC;
(iii) DELETE FROM ROOM WHERE Status = 'Maintenance';
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"8D1",marks:6,text:`Table: GUEST (GuestId INT, GName VARCHAR(30), RoomNo INT, CheckIn DATE, BillAmount DECIMAL(8,2), City VARCHAR(20))
Write SQL queries for (a) to (e) and explain output for (f):
(a) Display GName and RoomNo of guests from 'Kolkata' or 'Siliguri'.
(b) Display all guests who checked in during October 2023.
(c) Display GName, BillAmount, and NetBill (BillAmount with 5% discount) with alias 'Net_Payable'.
(d) Increase BillAmount by 500 for guests residing in RoomNo 301.
(e) Delete records of guests whose BillAmount is NULL.
(f) What is the output of: SELECT GName, BillAmount FROM GUEST WHERE GName LIKE '%k%' ORDER BY BillAmount ASC;`,solution:`(a) SELECT GName, RoomNo FROM GUEST WHERE City IN ('Kolkata', 'Siliguri');
(b) SELECT * FROM GUEST WHERE CheckIn BETWEEN '2023-10-01' AND '2023-10-31';
(c) SELECT GName, BillAmount, BillAmount * 0.95 AS Net_Payable FROM GUEST;
(d) UPDATE GUEST SET BillAmount = BillAmount + 500 WHERE RoomNo = 301;
(e) DELETE FROM GUEST WHERE BillAmount IS NULL;
(f) Displays guest names and bill amounts of all guests having 'k' (or 'K') in their name, sorted from lowest bill amount to highest.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:9,title:"Set 9: Automobile Service Center & Vehicle Maintenance",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"9A1",marks:1,text:"What does the query 'SELECT * FROM Vehicle;' return?",solution:`It returns all columns and all rows/records present in the table Vehicle.
[Marking Scheme: 1 mark for all columns and rows.]`},{qId:"9A2",marks:1,text:"Write a SQL condition to match registration numbers starting with 'WB'.",solution:`RegNo LIKE 'WB%' (e.g. WHERE RegNo LIKE 'WB%')
[Marking Scheme: 1 mark for RegNo LIKE 'WB%'.]`},{qId:"9A3",marks:1,text:"Which SQL command is used to clear all data rows from a table while keeping the table definition?",solution:`DELETE FROM table_name; (or TRUNCATE TABLE table_name;)
[Marking Scheme: 1 mark for DELETE FROM or TRUNCATE.]`},{qId:"9A4",marks:1,text:"True or False: SQL column names in the SELECT clause are case-sensitive in MySQL.",solution:`False. SQL keywords and column names are case-insensitive in MySQL.
[Marking Scheme: 1 mark for False.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"9B1",marks:2,text:"Explain the difference between 'WHERE Model = 'Sedan' OR Model = 'SUV'' and 'WHERE Model IN ('Sedan', 'SUV')'.",solution:`Both queries are semantically identical and yield the exact same result set. However, the IN operator provides a cleaner, more concise, and readable shorthand when testing equality against multiple discrete values.
[Marking Scheme: 1 mark for stating equivalence, 1 mark for readability advantage.]`},{qId:"9B2",marks:2,text:"Write an SQL statement to add a new vehicle record: RegNo 'WB24A1020', Owner 'Bikram Das', Model 'Swift', ServiceCost 4500.00.",solution:`INSERT INTO Vehicle VALUES ('WB24A1020', 'Bikram Das', 'Swift', 4500.00);
[Marking Scheme: 2 marks for valid INSERT statement.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"9C1",marks:3,text:`Table: VEHICLE (RegNo VARCHAR(15), Owner VARCHAR(30), Model VARCHAR(20), ServiceCost DECIMAL(8,2), ServiceDate DATE)
(i) Display all vehicles serviced between '2023-01-01' and '2023-03-31'.
(ii) Display Owner and Model of vehicles where ServiceCost is greater than 5000.
(iii) Increase ServiceCost by 500 for all 'Swift' models.`,solution:`(i) SELECT * FROM VEHICLE WHERE ServiceDate BETWEEN '2023-01-01' AND '2023-03-31';
(ii) SELECT Owner, Model FROM VEHICLE WHERE ServiceCost > 5000;
(iii) UPDATE VEHICLE SET ServiceCost = ServiceCost + 500 WHERE Model = 'Swift';
[Marking Scheme: 1 mark each.]`},{qId:"9C2",marks:3,text:`Write SQL queries for table VEHICLE:
(i) Display distinct Models serviced at the center.
(ii) Display Owner and ServiceCost for vehicles whose Owner name contains 'Sen'.
(iii) Delete vehicles whose ServiceCost is NULL.`,solution:`(i) SELECT DISTINCT Model FROM VEHICLE;
(ii) SELECT Owner, ServiceCost FROM VEHICLE WHERE Owner LIKE '%Sen%';
(iii) DELETE FROM VEHICLE WHERE ServiceCost IS NULL;
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"9D1",marks:6,text:`Table: MECHANIC (MechId INT, MName VARCHAR(30), Specialization VARCHAR(20), Wage DECIMAL(8,2), Rating DECIMAL(2,1))
Write SQL queries for (a) to (e) and explain output for (f):
(a) Display MName and Wage of mechanics with Specialization 'Engine' or 'Transmission'.
(b) Display all mechanics with Rating >= 4.5 and Wage < 30000.
(c) Display MName and RevisedWage (Wage * 1.15) with heading 'Bonus_Wage'.
(d) Update Rating to 5.0 for MechId 105.
(e) Delete mechanics whose Rating is NULL.
(f) What is the output of: SELECT MName, Wage FROM MECHANIC WHERE MName LIKE 'S%' ORDER BY Wage DESC;`,solution:`(a) SELECT MName, Wage FROM MECHANIC WHERE Specialization IN ('Engine', 'Transmission');
(b) SELECT * FROM MECHANIC WHERE Rating >= 4.5 AND Wage < 30000;
(c) SELECT MName, Wage * 1.15 AS Bonus_Wage FROM MECHANIC;
(d) UPDATE MECHANIC SET Rating = 5.0 WHERE MechId = 105;
(e) DELETE FROM MECHANIC WHERE Rating IS NULL;
(f) Displays names and wages of all mechanics whose name begins with 'S', arranged from highest wage to lowest wage.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:10,title:"Set 10: Fitness Center Membership & Gym Equipment",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"10A1",marks:1,text:"Which SQL clause restricts the rows that are updated in an UPDATE statement?",solution:`The WHERE clause (e.g. UPDATE Member SET Fee = 1500 WHERE MemId = 101;)
[Marking Scheme: 1 mark for WHERE.]`},{qId:"10A2",marks:1,text:"Write a SQL query to display all members whose Plan is 'Monthly' or 'Quarterly'.",solution:`SELECT * FROM Member WHERE Plan IN ('Monthly', 'Quarterly');
[Marking Scheme: 1 mark for correct query.]`},{qId:"10A3",marks:1,text:"What is the difference between COUNT(*) and COUNT(column_name) regarding NULL values?",solution:`COUNT(*) counts all rows including those with NULL values, whereas COUNT(column_name) ignores NULL values in that column.
[Marking Scheme: 1 mark for explaining NULL exclusion in COUNT(column).]`},{qId:"10A4",marks:1,text:"Write a LIKE pattern to match names ending with 'jit'.",solution:`'%jit' (e.g. WHERE Name LIKE '%jit')
[Marking Scheme: 1 mark for '%jit'.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"10B1",marks:2,text:"What will happen if you write 'WHERE Age BETWEEN 30 AND 20;' in a query? Explain.",solution:`In SQL, the BETWEEN operator expects the lower boundary first and upper boundary second (BETWEEN min AND max). Since 30 is greater than 20, no value can satisfy 'Age >= 30 AND Age <= 20', resulting in an EMPTY set (0 rows).
[Marking Scheme: 1 mark for stating 0 rows / empty set, 1 mark for explanation.]`},{qId:"10B2",marks:2,text:"Write a query to display all members whose TrainerId IS NULL and Fee > 1000.",solution:`SELECT * FROM Member WHERE TrainerId IS NULL AND Fee > 1000;
[Marking Scheme: 2 marks for correct query.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"10C1",marks:3,text:`Table: MEMBER (MemId INT, MName VARCHAR(30), Plan VARCHAR(15), Fee DECIMAL(7,2), JoinDate DATE)
(i) Display all members who joined after '2023-05-01'.
(ii) Display MName and Fee for members having Fee between 1200 and 2500.
(iii) Increase Fee by 10% for members in 'Annual' plan.`,solution:`(i) SELECT * FROM MEMBER WHERE JoinDate > '2023-05-01';
(ii) SELECT MName, Fee FROM MEMBER WHERE Fee BETWEEN 1200 AND 2500;
(iii) UPDATE MEMBER SET Fee = Fee * 1.10 WHERE Plan = 'Annual';
[Marking Scheme: 1 mark each.]`},{qId:"10C2",marks:3,text:`Write SQL queries for table MEMBER:
(i) Display distinct Plans available in the gym in alphabetical order.
(ii) Display all members whose MName starts with 'P' and has at least 5 characters.
(iii) Delete records of members whose Fee is NULL.`,solution:`(i) SELECT DISTINCT Plan FROM MEMBER ORDER BY Plan ASC;
(ii) SELECT * FROM MEMBER WHERE MName LIKE 'P____%';
(iii) DELETE FROM MEMBER WHERE Fee IS NULL;
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"10D1",marks:6,text:`Table: EQUIPMENT (EqId INT, EqName VARCHAR(30), Category VARCHAR(20), PurchaseDate DATE, Cost DECIMAL(8,2), MaintenanceDue DATE)
Write SQL statements for (a) to (e) and explain output for (f):
(a) Display EqName and Cost of equipment in Category 'Cardio' or 'Strength'.
(b) Display all equipment purchased in 2023 with Cost > 50000.
(c) Display EqName, Cost, and DepreciatedCost (Cost * 0.85) with alias 'Current_Value'.
(d) Update MaintenanceDue to '2024-06-30' for EqId 205.
(e) Delete equipment where Cost < 5000.
(f) What is the output of: SELECT EqName, Cost FROM EQUIPMENT WHERE EqName LIKE '%Mill%' ORDER BY Cost DESC;`,solution:`(a) SELECT EqName, Cost FROM EQUIPMENT WHERE Category IN ('Cardio', 'Strength');
(b) SELECT * FROM EQUIPMENT WHERE PurchaseDate BETWEEN '2023-01-01' AND '2023-12-31' AND Cost > 50000;
(c) SELECT EqName, Cost, Cost * 0.85 AS Current_Value FROM EQUIPMENT;
(d) UPDATE EQUIPMENT SET MaintenanceDue = '2024-06-30' WHERE EqId = 205;
(e) DELETE FROM EQUIPMENT WHERE Cost < 5000;
(f) Displays EqName and Cost of all equipment with 'Mill' in their name (e.g. Treadmill), sorted from highest cost to lowest cost.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]}],w=[{id:1,question:"In a 20-mark CBSE SQL sample paper, what is the best strategy for solving Section C query writing questions?",options:["Write query directly without checking table schema","Carefully verify column names, data types, string quotes, and WHERE conditions against schema","Use subqueries for every question even when simple WHERE suffices","Omit semicolons at the end of every statement"],correctAnswer:1,explanation:"Exam scoring in SQL depends strictly on matching schema column identifiers and correct syntax."},{id:2,question:"When writing SQL queries involving string constants, what quoting rule must be observed?",options:["Strings can be written without quotes",`Strings MUST be enclosed in single quotes ('...') or double quotes ("...")`,"Strings must be written inside parentheses only","Strings must be written in capital letters without quotes"],correctAnswer:1,explanation:"SQL requires string literals to be enclosed in quotes."},{id:3,question:"What is the primary difference between WHERE and HAVING in SQL?",options:["WHERE filters rows before grouping; HAVING filters groups after GROUP BY","WHERE is used only with SELECT; HAVING is used only with UPDATE","WHERE cannot take arithmetic operators","There is no difference"],correctAnswer:0,explanation:"WHERE filters individual records prior to aggregation, while HAVING filters group records."},{id:4,question:"If a query asks to display records in descending order of Marks, which clause is correct?",options:["SORT BY Marks DESC","ORDER BY Marks DESC","GROUP BY Marks DESC","ORDER BY Marks DOWN"],correctAnswer:1,explanation:"ORDER BY column_name DESC sorts the output records in descending sequence."},{id:5,question:"To test if an attribute's value is missing, which comparison predicate must be used?",options:["= NULL","== NULL","IS NULL","EQUALS NULL"],correctAnswer:2,explanation:"NULL represents missing data and can only be evaluated using IS NULL or IS NOT NULL."},{id:6,question:"Which wildcard character represents zero or more characters in a LIKE condition?",options:["Underscore (_)","Percent (%)","Asterisk (*)","Ampersand (&)"],correctAnswer:1,explanation:"% matches any sequence of zero, one, or multiple characters."},{id:7,question:"Which wildcard character represents exactly one single character in a LIKE condition?",options:["Percent (%)","Underscore (_)","Question mark (?)","Hyphen (-)"],correctAnswer:1,explanation:"Underscore (_) matches exactly one character at that position."},{id:8,question:"In BETWEEN 50 AND 100, are the boundary values 50 and 100 included?",options:["Only 50 is included","Only 100 is included","Both 50 and 100 are included (inclusive)","Neither 50 nor 100 is included"],correctAnswer:2,explanation:"BETWEEN in SQL is inclusive of both boundary values."},{id:9,question:"Which keyword prevents duplicate values from appearing in the output of a SELECT query?",options:["UNIQUE","DISTINCT","PRIMARY","DIFFERENT"],correctAnswer:1,explanation:"DISTINCT collapses identical rows into a single representative row in query results."},{id:10,question:"What happens if the WHERE clause is omitted in an UPDATE statement?",options:["Only the first row is updated","No rows are updated","All rows in the table are updated","The SQL engine throws an error"],correctAnswer:2,explanation:"Without a WHERE clause, the SET operation applies unconditionally to every record in the table."},{id:11,question:"Which operator is a convenient shorthand for multiple OR conditions on the same attribute?",options:["BETWEEN","IN","LIKE","EXISTS"],correctAnswer:1,explanation:"The IN operator checks membership in a discrete set of values, equivalent to an OR chain."},{id:12,question:"How can you specify a column alias that contains spaces, such as 'Full Name'?",options:["SELECT Name AS Full Name","SELECT Name AS 'Full Name'","SELECT Name AS [Full Name]","SELECT Name TO 'Full Name'"],correctAnswer:1,explanation:"Enclosing the alias in quotes allows multi-word aliases with spaces."},{id:13,question:"What is the order of precedence among logical operators without parentheses?",options:["OR > AND > NOT","NOT > AND > OR","AND > OR > NOT","Left to right strictly"],correctAnswer:1,explanation:"NOT has highest precedence, followed by AND, followed by OR."},{id:14,question:"What will 'DELETE FROM Student;' do to the table Student?",options:["Deletes the table definition and all rows completely","Deletes all rows while retaining table structure","Throws an error because WHERE is missing","Deletes only the primary key column"],correctAnswer:1,explanation:"DELETE FROM removes all records but preserves the table structure in the catalog."},{id:15,question:"To display employees whose name starts with 'S' and has 5 letters, which LIKE pattern is correct?",options:["'S%'","'S____'","'S____%'","'%S____'"],correctAnswer:1,explanation:"'S____' (S followed by four underscores) = 1 + 4 = 5 characters starting with S."},{id:16,question:"Which clause is evaluated first in a standard SELECT query without grouping?",options:["SELECT","WHERE","FROM","ORDER BY"],correctAnswer:2,explanation:"The FROM clause is evaluated first to identify and load the source table."},{id:17,question:"Can an expression like 'Salary * 1.10' be written in the SELECT list?",options:["Yes, arithmetic expressions are valid in the SELECT clause","No, only column names can appear in SELECT","Only if stored as a trigger","Only in numeric databases"],correctAnswer:0,explanation:"Arithmetic expressions on numeric columns can be computed on the fly in the SELECT list."},{id:18,question:"What is the output of 'SELECT NULL + 20;' in MySQL?",options:["20","0","NULL","Error"],correctAnswer:2,explanation:"Any arithmetic operation with NULL results in NULL."},{id:19,question:"In multi-column sorting 'ORDER BY Dept ASC, Salary DESC', how are rows sorted?",options:["First by Salary descending, then by Dept ascending","Primarily by Dept ascending; ties in Dept are broken by Salary descending","Only by Dept; Salary is ignored","Alternating rows between Dept and Salary"],correctAnswer:1,explanation:"Multi-column sorting sorts primarily by the first attribute, breaking duplicate ties by the second."},{id:20,question:"To find all students whose stream is NOT 'Science', which query is valid?",options:["SELECT * FROM Student WHERE Stream <> 'Science';","SELECT * FROM Student WHERE Stream != 'Science';","SELECT * FROM Student WHERE NOT (Stream = 'Science');","All of the above"],correctAnswer:3,explanation:"All three notations (<>, !=, and NOT (...)) are valid ways to specify inequality in MySQL."},{id:21,question:"In a CBSE 6-mark case study question, how are marks typically allocated?",options:["All 6 marks for one long query","Usually 1 mark for each of 6 sub-questions (a to f)","3 marks for diagram and 3 marks for theory","Randomly distributed"],correctAnswer:1,explanation:"CBSE case study questions in CS 083 usually comprise 6 sub-parts of 1 mark each."},{id:22,question:"What is the correct syntax to insert specific columns leaving others to take default/null?",options:["INSERT INTO table (col1, col2) VALUES (v1, v2);","INSERT INTO table SET col1=v1, col2=v2;","Both A and B are valid in MySQL","INSERT INTO table VALUES (v1, v2);"],correctAnswer:2,explanation:"Both INSERT INTO table (cols) VALUES (vals) and INSERT INTO table SET col=val are valid in MySQL."},{id:23,question:"What is the danger of writing 'UPDATE Emp SET Comm = 0 WHERE Comm = NULL;'?",options:["It will set all rows to 0","It will set NO rows to 0 because '= NULL' evaluates to UNKNOWN","It deletes the table","It crashes MySQL server"],correctAnswer:1,explanation:"= NULL never matches any row; use IS NULL instead."},{id:24,question:"To select dates between 1st Jan 2023 and 31st Dec 2023, which format is standard?",options:["'01-01-2023' AND '31-12-2023'","'2023-01-01' AND '2023-12-31'","'Jan 1 2023' AND 'Dec 31 2023'","'2023/01/01' AND '2023/12/31'"],correctAnswer:1,explanation:"Standard SQL and MySQL use the ISO-8601 'YYYY-MM-DD' date format."},{id:25,question:"Why should students complete these 10 sample question paper sets under timed conditions (45 min)?",options:["To build speed, accuracy, and schema-reading muscle memory required for the CBSE board exam","Because CBSE exams only give 45 minutes for the full paper","To memorize answers without understanding","To avoid writing SQL queries in practical exams"],correctAnswer:0,explanation:"Timed practice simulates real exam pressure and ensures students can complete 20-mark sections with zero errors."}],W=`================================================================================\r
CBSE CLASS 12 COMPUTER SCIENCE (SUBJECT CODE 083)\r
UNIT III: DATABASE MANAGEMENT (20 MARKS)\r
TOPIC 16: SAMPLE QUESTION PAPER (10 SETS · 20 MARKS EACH)\r
GUIDANCE BY: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
EXAMINATION BLUEPRINT & STRUCTURE (45 MINUTES PER SET · 20 MARKS TOTAL):\r
- Section A: 4 Questions × 1 Mark = 4 Marks (Short answer / MCQs / 1-line syntax)\r
- Section B: 2 Questions × 2 Marks = 4 Marks (Differentiate / Tracing / Logic errors)\r
- Section C: 2 Questions × 3 Marks = 6 Marks (SQL query writing from given table)\r
- Section D: 1 Question × 6 Marks = 6 Marks (Comprehensive Case Study, 6 sub-parts)\r
\r
SCOPE OF SYLLABUS FOR THIS MODULE (TOPICS 0 TO 15 ONLY):\r
- DML Concepts & Operations: INSERT INTO, UPDATE ... SET, DELETE FROM\r
- SELECT Queries: Projection, Asterisk (*), Column Aliases (AS), Arithmetic Expressions\r
- Duplicate Handling: The DISTINCT Keyword\r
- Filtering & Operators: WHERE Clause, Relational (=, <>, <, >, <=, >=) & Logical (AND, OR, NOT)\r
- Pattern Matching: LIKE with '%' and '_' Wildcards\r
- Range & Set Operators: BETWEEN ... AND, NOT BETWEEN, IN, NOT IN\r
- Missing Value Handling: IS NULL and IS NOT NULL (Pitfalls of '= NULL')\r
- Result Sorting: ORDER BY Column [ASC | DESC], Multi-Column Sorting\r
\r
MASTER TEACHER SUKANTA HUI'S GOLDEN RULES FOR 100% MARKS IN SQL:\r
1. Always enclose string literals and date values ('YYYY-MM-DD') in single or double quotes.\r
2. Remember that NULL cannot be checked with '=' or '!='; always use 'IS NULL' or 'IS NOT NULL'.\r
3. In BETWEEN low AND high, the lower boundary MUST come first, and BOTH bounds are inclusive.\r
4. ORDER BY is always the last clause in a SELECT query. Default sorting direction is ASC.\r
5. In UPDATE and DELETE, check the WHERE clause twice to prevent unintentional whole-table modifications!\r
\r
================================================================================\r
END OF REVISION SHEET · 10 SAMPLE SETS · CODER & ACCOTAX BARRACKPORE\r
================================================================================`;function B(){const[E,T]=n.useState(1),[p,d]=n.useState({}),[r,u]=n.useState(2700),[l,o]=n.useState(!1);n.useEffect(()=>{let t=null;return l&&r>0?t=setInterval(()=>{u(a=>a-1)},1e3):r===0&&o(!1),()=>clearInterval(t)},[l,r]);const i=m.find(t=>t.setId===E)||m[0],R=t=>{d(a=>({...a,[t]:!a[t]}))},h=()=>{o(!1),u(2700)},N=t=>{const a=Math.floor(t/60),s=t%60;return`${a.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`};return e.jsxs("div",{className:"dark bg-slate-900 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:[e.jsxs("header",{className:"border-b border-slate-700/60 pb-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-sky-400 mb-2",children:[e.jsx(C,{className:"w-7 h-7"}),e.jsx("span",{className:"text-xs font-bold tracking-widest uppercase bg-sky-950/80 px-2.5 py-1 rounded-md border border-sky-800/60",children:"Unit III: Database Management · Module Assessment"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold text-white tracking-tight",children:"Sample Question Paper (10 Sets · 20 Marks Each)"}),e.jsx("p",{className:"mt-2 text-base text-slate-400 max-w-4xl leading-relaxed",children:"SQL Data Manipulation (DML): INSERT, UPDATE, DELETE, Filtering & Sorting. Complete each timed 45-minute examination paper under rigorous exam conditions with collapsible CBSE model marking schemes."})]}),e.jsx("section",{className:"bg-gradient-to-r from-sky-950/60 via-indigo-950/40 to-slate-900 border border-sky-800/50 rounded-xl p-6",children:e.jsxs("div",{className:"flex items-start space-x-4",children:[e.jsx("div",{className:"w-12 h-12 rounded-full bg-sky-600/30 border border-sky-400/40 flex items-center justify-center flex-shrink-0 text-sky-300 font-bold text-lg",children:"SH"}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx("h2",{className:"text-lg font-bold text-white",children:"Master Teacher Guidance · Sukanta Hui"}),e.jsx("span",{className:"text-xs bg-sky-900/80 text-sky-300 px-2.5 py-0.5 rounded-full border border-sky-700/60",children:"Coder & AccoTax, Barrackpore"})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:`"Welcome to Module 2's Examination Crucible. SQL DML, conditional filtering with WHERE, wildcards with LIKE, and multi-column ORDER BY form the absolute backbone of CBSE Class 12 board questions. Solve all 10 sets honestly within the 45-minute countdown timer. Review the step-by-step marking schemes to master the exact keyword patterns CBSE evaluators reward."`})]})]})}),e.jsxs("section",{className:"bg-slate-800/80 border border-slate-700 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-lg",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx(y,{className:"w-6 h-6 text-amber-400 animate-pulse"}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs uppercase tracking-wider text-slate-400 font-semibold",children:"Timed Mock Test"}),e.jsx("div",{className:"text-3xl font-mono font-bold text-amber-300",children:N(r)})]})]}),e.jsxs("div",{className:"flex items-center space-x-3",children:[l?e.jsxs("button",{onClick:()=>o(!1),className:"flex items-center space-x-2 bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-md shadow-amber-950",children:[e.jsx(L,{className:"w-4 h-4"}),e.jsx("span",{children:"Pause"})]}):e.jsxs("button",{onClick:()=>o(!0),className:"flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-md shadow-emerald-950",children:[e.jsx(k,{className:"w-4 h-4"}),e.jsx("span",{children:"Start Timer"})]}),e.jsxs("button",{onClick:h,className:"flex items-center space-x-2 bg-slate-700 hover:bg-slate-600 text-slate-200 px-4 py-2 rounded-lg font-semibold text-sm transition-all",children:[e.jsx(I,{className:"w-4 h-4"}),e.jsx("span",{children:"Reset (45 min)"})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center space-x-2",children:[e.jsx(g,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Select Question Paper Set (10 Sets · 20 Marks Each)"})]}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:["Current: ",i.title]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-2",children:m.map(t=>e.jsxs("button",{onClick:()=>{T(t.setId),d({}),h()},className:`py-2.5 px-3 rounded-lg text-xs font-bold transition-all text-center border ${E===t.setId?"bg-sky-600 text-white border-sky-400 shadow-lg shadow-sky-900/50":"bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700/80 hover:text-white"}`,children:["Set ",t.setId]},t.setId))})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-6",children:[e.jsxs("div",{className:"border-b border-slate-700/80 pb-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("h2",{className:"text-2xl font-extrabold text-white",children:i.title}),e.jsxs("div",{className:"flex items-center space-x-3 text-sm",children:[e.jsxs("span",{className:"bg-sky-950/80 text-sky-300 border border-sky-800 px-3 py-1 rounded-full font-semibold",children:["Time: ",i.timeLimit," Mins"]}),e.jsxs("span",{className:"bg-emerald-950/80 text-emerald-300 border border-emerald-800 px-3 py-1 rounded-full font-semibold",children:["Max Marks: ",i.maxMarks]})]})]}),e.jsxs("p",{className:"mt-2 text-xs text-slate-400 italic",children:["General Instructions: ",i.instructions]})]}),e.jsx("div",{className:"space-y-8",children:i.sections.map((t,a)=>e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-base font-bold text-sky-400 bg-slate-900/80 px-4 py-2 rounded-lg border border-slate-700/80",children:t.sectionName}),e.jsx("div",{className:"space-y-4 pl-1 sm:pl-2",children:t.questions.map(s=>{const S=`${i.setId}_${s.qId}`,c=!!p[S];return e.jsxs("div",{className:"bg-slate-900/90 border border-slate-700/90 rounded-lg p-4 space-y-3 shadow-sm hover:border-slate-600 transition-colors",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"flex items-start space-x-3",children:[e.jsxs("span",{className:"text-xs font-bold font-mono bg-sky-950 text-sky-400 border border-sky-800/60 px-2 py-0.5 rounded mt-0.5",children:["Q",s.qId]}),e.jsx("div",{className:"text-sm text-slate-200 font-medium whitespace-pre-line leading-relaxed",children:s.text})]}),e.jsxs("span",{className:"text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded flex-shrink-0",children:[s.marks,"M"]})]}),e.jsx("div",{className:"pt-2 border-t border-slate-800 flex justify-end",children:e.jsxs("button",{onClick:()=>R(S),className:"flex items-center space-x-1.5 text-xs text-sky-400 hover:text-sky-300 font-semibold py-1 px-2.5 rounded bg-sky-950/40 hover:bg-sky-900/60 border border-sky-800/40 transition-colors",children:[e.jsx("span",{children:c?"Hide Model Solution":"View Model Solution"}),c?e.jsx(f,{className:"w-3.5 h-3.5"}):e.jsx(D,{className:"w-3.5 h-3.5"})]})}),c&&e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded p-4 text-xs font-mono text-emerald-300 whitespace-pre-line leading-relaxed",children:[e.jsxs("div",{className:"text-amber-400 font-bold mb-1 font-sans flex items-center space-x-1",children:[e.jsx(x,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"CBSE Marking Scheme & Solution:"})]}),s.solution]})]},s.qId)})})]},a))})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(b,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Download All 10 Sets in Printable Format"})]})}),e.jsx(A,{content:W,filename:"CBSE_Class12_CS_SQL_DML_Sample_Paper_10_Sets.txt"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-white",children:[e.jsx(O,{className:"w-6 h-6 text-indigo-400"}),e.jsx("h2",{className:"text-2xl font-bold",children:"Exam Readiness & Assessment Questions (25 Questions)"})]}),e.jsx(M,{questions:w,title:"SQL DML Examination Strategy & Marking Nuances"})]})]})}export{B as default};
