import{b as s,j as e}from"./vendor-react-core-B-R9HE-Z.js";import{F as R}from"./FAQTemplate-16IfroqC.js";import{P as M}from"./PlainTextPrint-C6NaUtnE.js";import{d as A,u as g,af as I,an as y,ab as O,A as f,aD as D,h as k,b as x,F as b,a9 as P}from"./vendor-icons-C-6Ij7BC.js";const d=[{setId:1,title:"Set 1: Employee Payroll & Department Analytics",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"1A1",marks:1,text:"Table Employee has 5 rows and 4 columns. Table Department has 3 rows and 2 columns. What is the Degree of their Cartesian product?",solution:`Degree = 4 + 2 = 6 columns.
[Marking Scheme: 1 mark for Degree = 6.]`},{qId:"1A2",marks:1,text:"Which aggregate function ignores NULL values when calculating the total number of entries in a column?",solution:`COUNT(column_name) (as opposed to COUNT(*) which counts NULLs).
[Marking Scheme: 1 mark for COUNT(column_name).]`},{qId:"1A3",marks:1,text:"Identify the error in: SELECT Dept, MAX(Salary) FROM Emp WHERE MAX(Salary) > 50000 GROUP BY Dept;",solution:`Aggregate function MAX(Salary) cannot be used in the WHERE clause. It must be placed in a HAVING clause: 'HAVING MAX(Salary) > 50000'.
[Marking Scheme: 1 mark for identifying WHERE clause error and suggesting HAVING.]`},{qId:"1A4",marks:1,text:"How many join conditions are required to join 3 tables in an equi-join?",solution:`2 join conditions (N - 1 = 3 - 1 = 2).
[Marking Scheme: 1 mark for 2.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"1B1",marks:2,text:"Differentiate between the WHERE clause and the HAVING clause in SQL with an example.",solution:`1. WHERE filters individual tuples before grouping and cannot contain aggregate functions (e.g. WHERE Salary > 30000).
2. HAVING filters groups after grouping and can contain aggregate functions (e.g. HAVING AVG(Salary) > 50000).
[Marking Scheme: 1 mark for conceptual difference, 1 mark for valid syntax example.]`},{qId:"1B2",marks:2,text:`Given table Bonus (EmpId, Amount) with values [2000, 3000, 3000, NULL], what will be the output of:
(i) SELECT COUNT(Amount) FROM Bonus;
(ii) SELECT COUNT(DISTINCT Amount) FROM Bonus;`,solution:`(i) COUNT(Amount) = 3 (ignores NULL)
(ii) COUNT(DISTINCT Amount) = 2 (unique non-null values: 2000, 3000)
[Marking Scheme: 1 mark for (i) = 3, 1 mark for (ii) = 2.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"1C1",marks:3,text:`Consider table Employee (EmpId, EName, Dept, Salary, City).
Write SQL queries to:
(i) Display the department name and total salary paid to each department.
(ii) Display the department name and maximum salary for departments having more than 3 employees.
(iii) Display the average salary of employees in 'Kolkata' city.`,solution:`(i) SELECT Dept, SUM(Salary) FROM Employee GROUP BY Dept;
(ii) SELECT Dept, MAX(Salary) FROM Employee GROUP BY Dept HAVING COUNT(*) > 3;
(iii) SELECT AVG(Salary) FROM Employee WHERE City = 'Kolkata';
[Marking Scheme: 1 mark for each query.]`},{qId:"1C2",marks:3,text:`Consider tables Employee (EmpId, EName, DeptId, Salary) and Department (DeptId, DeptName, Location).
Write SQL queries to:
(i) Display EName and DeptName of all employees using an equi-join.
(ii) Display EName, Salary, and Location of employees whose Salary > 60000.
(iii) Display DeptName and count of employees working in each department.`,solution:`(i) SELECT E.EName, D.DeptName FROM Employee E, Department D WHERE E.DeptId = D.DeptId;
(ii) SELECT E.EName, E.Salary, D.Location FROM Employee E, Department D WHERE E.DeptId = D.DeptId AND E.Salary > 60000;
(iii) SELECT D.DeptName, COUNT(E.EmpId) FROM Employee E, Department D WHERE E.DeptId = D.DeptId GROUP BY D.DeptId, D.DeptName;
[Marking Scheme: 1 mark for each query.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"1D1",marks:6,text:`Tables: HOSPITAL_STAFF (StaffId INT, SName VARCHAR(30), DeptCode INT, Salary DECIMAL(8,2), Shift CHAR(1))
and WARD (DeptCode INT, DeptName VARCHAR(30), Floor INT, Incharge VARCHAR(30))
Write SQL queries for (a) to (e) and determine output for (f):
(a) Display the number of staff members working in each Shift.
(b) Display SName, DeptName, and Floor for all staff members who work on Floor 2.
(c) Display DeptName and average salary of staff in each department where the average salary is above 40000.
(d) Display highest and lowest salary paid across the entire hospital.
(e) Display SName and Incharge name for all staff whose Salary is between 30000 and 50000.
(f) If HOSPITAL_STAFF has 12 rows and WARD has 4 rows, what is the Cardinality and Degree of their Cartesian product if HOSPITAL_STAFF has 5 columns and WARD has 4 columns?`,solution:`(a) SELECT Shift, COUNT(*) FROM HOSPITAL_STAFF GROUP BY Shift;
(b) SELECT S.SName, W.DeptName, W.Floor FROM HOSPITAL_STAFF S, WARD W WHERE S.DeptCode = W.DeptCode AND W.Floor = 2;
(c) SELECT W.DeptName, AVG(S.Salary) FROM HOSPITAL_STAFF S, WARD W WHERE S.DeptCode = W.DeptCode GROUP BY W.DeptCode, W.DeptName HAVING AVG(S.Salary) > 40000;
(d) SELECT MAX(Salary), MIN(Salary) FROM HOSPITAL_STAFF;
(e) SELECT S.SName, W.Incharge FROM HOSPITAL_STAFF S, WARD W WHERE S.DeptCode = W.DeptCode AND S.Salary BETWEEN 30000 AND 50000;
(f) Cardinality = 12 * 4 = 48 rows; Degree = 5 + 4 = 9 columns.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:2,title:"Set 2: School Academic Streams & Student Enrollment",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"2A1",marks:1,text:"Which SQL clause is used to divide table rows into summary groups?",solution:`GROUP BY clause.
[Marking Scheme: 1 mark for GROUP BY.]`},{qId:"2A2",marks:1,text:"Table Student has 8 rows and Table Stream has 3 rows. How many rows will be present in their Cartesian Product?",solution:`Cardinality = 8 * 3 = 24 rows.
[Marking Scheme: 1 mark for 24.]`},{qId:"2A3",marks:1,text:"Can the MIN() function be applied to columns containing date values? What does it return?",solution:`Yes. On date columns, MIN() returns the earliest / oldest date.
[Marking Scheme: 1 mark for Yes and earliest date.]`},{qId:"2A4",marks:1,text:"State the rule regarding which columns can appear in the SELECT clause when a GROUP BY clause is present.",solution:`Any column in the SELECT list must either be listed in the GROUP BY clause or be enclosed inside an aggregate function.
[Marking Scheme: 1 mark for stating the rule.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"2B1",marks:2,text:"Differentiate between an Equi-Join and a Cartesian Product with syntax examples.",solution:`1. Cartesian Product combines every row of one table with every row of another without filtering (e.g. SELECT * FROM A, B;).
2. Equi-Join filters the Cartesian product using an equality condition on common attributes (e.g. SELECT * FROM A, B WHERE A.id = B.id;).
[Marking Scheme: 1 mark for conceptual difference, 1 mark for query examples.]`},{qId:"2B2",marks:2,text:`Given table Exam (RollNo, Score) with scores [80, 90, NULL, 70], calculate the result of:
(i) SUM(Score)
(ii) AVG(Score)`,solution:`(i) SUM(Score) = 80 + 90 + 70 = 240
(ii) AVG(Score) = 240 / 3 = 80.0 (NULL is ignored in both numerator and denominator)
[Marking Scheme: 1 mark for 240, 1 mark for 80.0.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"2C1",marks:3,text:`Table: STUDENT (RollNo INT, SName VARCHAR(30), StreamId INT, Marks DECIMAL(5,2), Gender CHAR(1))
Write SQL queries to:
(i) Count the total number of students in each StreamId.
(ii) Display StreamId and highest marks scored by female students ('F') in each stream.
(iii) Display StreamId and average marks for streams having an average score of at least 75.0.`,solution:`(i) SELECT StreamId, COUNT(*) FROM STUDENT GROUP BY StreamId;
(ii) SELECT StreamId, MAX(Marks) FROM STUDENT WHERE Gender = 'F' GROUP BY StreamId;
(iii) SELECT StreamId, AVG(Marks) FROM STUDENT GROUP BY StreamId HAVING AVG(Marks) >= 75.0;
[Marking Scheme: 1 mark for each query.]`},{qId:"2C2",marks:3,text:`Tables: STUDENT (RollNo, SName, StreamId, Marks) and STREAM (StreamId, StreamName, Coordinator)
Write SQL queries to:
(i) Display SName, StreamName, and Marks of all students.
(ii) Display StreamName and count of students enrolled in that stream.
(iii) Display SName and Coordinator for students who scored more than 90 marks.`,solution:`(i) SELECT S.SName, T.StreamName, S.Marks FROM STUDENT S, STREAM T WHERE S.StreamId = T.StreamId;
(ii) SELECT T.StreamName, COUNT(S.RollNo) FROM STUDENT S, STREAM T WHERE S.StreamId = T.StreamId GROUP BY T.StreamId, T.StreamName;
(iii) SELECT S.SName, T.Coordinator FROM STUDENT S, STREAM T WHERE S.StreamId = T.StreamId AND S.Marks > 90;
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"2D1",marks:6,text:`Tables: BOOK (BookId INT, Title VARCHAR(40), PubId INT, Price INT, Subject VARCHAR(20))
and PUBLISHER (PubId INT, PubName VARCHAR(30), City VARCHAR(20))
Write SQL statements for (a) to (e) and explain output for (f):
(a) Display the number of books available in each Subject.
(b) Display Title, Price, and PubName of all books published in 'Kolkata'.
(c) Display PubName and total price of books published by each publisher where total price > 2000.
(d) Display the maximum and minimum price of 'Computer' books.
(e) Display Title, Subject, and PubName of books with Price between 300 and 800.
(f) What is the output of: SELECT Subject, AVG(Price) FROM BOOK GROUP BY Subject HAVING COUNT(*) >= 2;`,solution:`(a) SELECT Subject, COUNT(*) FROM BOOK GROUP BY Subject;
(b) SELECT B.Title, B.Price, P.PubName FROM BOOK B, PUBLISHER P WHERE B.PubId = P.PubId AND P.City = 'Kolkata';
(c) SELECT P.PubName, SUM(B.Price) FROM BOOK B, PUBLISHER P WHERE B.PubId = P.PubId GROUP BY P.PubId, P.PubName HAVING SUM(B.Price) > 2000;
(d) SELECT MAX(Price), MIN(Price) FROM BOOK WHERE Subject = 'Computer';
(e) SELECT B.Title, B.Subject, P.PubName FROM BOOK B, PUBLISHER P WHERE B.PubId = P.PubId AND B.Price BETWEEN 300 AND 800;
(f) Groups books by Subject and displays Subject name along with average price only for those subjects that have 2 or more books.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:3,title:"Set 3: Retail Supermarket Sales & Inventory Analytics",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"3A1",marks:1,text:"What does the query 'SELECT AVG(Price) FROM Item;' return if table Item has no rows?",solution:`NULL.
[Marking Scheme: 1 mark for NULL.]`},{qId:"3A2",marks:1,text:"Write the SQL clause to arrange the output of grouped data in descending order of group totals.",solution:`ORDER BY SUM(column) DESC; (or aliased column DESC)
[Marking Scheme: 1 mark for ORDER BY ... DESC.]`},{qId:"3A3",marks:1,text:"Table R has Degree 4 and Cardinality 10. Table S has Degree 3 and Cardinality 5. What is the Degree of R × S?",solution:`Degree = 4 + 3 = 7 columns.
[Marking Scheme: 1 mark for 7.]`},{qId:"3A4",marks:1,text:"Why is a table alias useful when writing an equi-join query?",solution:`It avoids repeatedly typing long table names and resolves attribute ambiguity using dot notation.
[Marking Scheme: 1 mark for attribute disambiguation.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"3B1",marks:2,text:"Explain the order of execution of SQL clauses: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.",solution:`1. FROM loads tables -> 2. WHERE filters rows -> 3. GROUP BY groups rows -> 4. HAVING filters groups -> 5. SELECT projects attributes -> 6. ORDER BY sorts final output.
[Marking Scheme: 2 marks for stating the complete logical execution sequence.]`},{qId:"3B2",marks:2,text:"Consider table Product (PCode, Category, Price). Write a query to display the average price in each Category only for categories where the lowest price is above 100.",solution:`SELECT Category, AVG(Price) FROM Product GROUP BY Category HAVING MIN(Price) > 100;
[Marking Scheme: 2 marks for correct GROUP BY with HAVING MIN(Price) > 100.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"3C1",marks:3,text:`Table: ITEM (ItemCode INT, ItemName VARCHAR(30), Category VARCHAR(20), Price DECIMAL(8,2), Stock INT)
Write SQL queries to:
(i) Count the number of items in each Category.
(ii) Display Category and total stock value (SUM(Price * Stock)) for each category.
(iii) Display Category and average price for categories having more than 5 distinct items.`,solution:`(i) SELECT Category, COUNT(*) FROM ITEM GROUP BY Category;
(ii) SELECT Category, SUM(Price * Stock) FROM ITEM GROUP BY Category;
(iii) SELECT Category, AVG(Price) FROM ITEM GROUP BY Category HAVING COUNT(*) > 5;
[Marking Scheme: 1 mark each.]`},{qId:"3C2",marks:3,text:`Tables: ITEM (ItemCode, ItemName, SuppId, Price) and SUPPLIER (SuppId, SuppName, City)
Write SQL queries to:
(i) Display ItemName, Price, and SuppName using an equi-join.
(ii) Display SuppName and the count of items supplied by each supplier.
(iii) Display SuppName and highest item price for suppliers located in 'Mumbai'.`,solution:`(i) SELECT I.ItemName, I.Price, S.SuppName FROM ITEM I, SUPPLIER S WHERE I.SuppId = S.SuppId;
(ii) SELECT S.SuppName, COUNT(I.ItemCode) FROM ITEM I, SUPPLIER S WHERE I.SuppId = S.SuppId GROUP BY S.SuppId, S.SuppName;
(iii) SELECT S.SuppName, MAX(I.Price) FROM ITEM I, SUPPLIER S WHERE I.SuppId = S.SuppId AND S.City = 'Mumbai' GROUP BY S.SuppId, S.SuppName;
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"3D1",marks:6,text:`Tables: CUSTOMER (CustId INT, CustName VARCHAR(30), City VARCHAR(20))
and ORDERS (OrderId INT, CustId INT, OrderDate DATE, Amount DECIMAL(10,2))
Write SQL statements for (a) to (e) and determine output for (f):
(a) Display the total order amount placed by each customer (CustId and SUM(Amount)).
(b) Display CustName, OrderDate, and Amount for all orders above 10000.
(c) Display CustName and count of orders placed by customers from 'Barrackpore'.
(d) Display highest and lowest order Amount in the entire ORDERS table.
(e) Display CustId and total amount for customers whose total order value exceeds 50000.
(f) What is the output of: SELECT City, COUNT(*) FROM CUSTOMER GROUP BY City HAVING COUNT(*) > 1;`,solution:`(a) SELECT CustId, SUM(Amount) FROM ORDERS GROUP BY CustId;
(b) SELECT C.CustName, O.OrderDate, O.Amount FROM CUSTOMER C, ORDERS O WHERE C.CustId = O.CustId AND O.Amount > 10000;
(c) SELECT C.CustName, COUNT(O.OrderId) FROM CUSTOMER C, ORDERS O WHERE C.CustId = O.CustId AND C.City = 'Barrackpore' GROUP BY C.CustId, C.CustName;
(d) SELECT MAX(Amount), MIN(Amount) FROM ORDERS;
(e) SELECT CustId, SUM(Amount) FROM ORDERS GROUP BY CustId HAVING SUM(Amount) > 50000;
(f) Displays each City along with the number of customers residing in that city, only for cities having more than 1 customer.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:4,title:"Set 4: Airline Flight Schedules & Route Operations",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"4A1",marks:1,text:"Which aggregate function is used to calculate the arithmetic mean of a numeric attribute?",solution:`AVG() (e.g. AVG(Fare))
[Marking Scheme: 1 mark for AVG().]`},{qId:"4A2",marks:1,text:"Can a column alias created in SELECT be referenced inside the HAVING clause in standard SQL?",solution:`In standard SQL, no (though MySQL permits it as an extension). Group predicates should strictly use aggregate expressions.
[Marking Scheme: 1 mark for standard SQL rule.]`},{qId:"4A3",marks:1,text:"Table Flight has 15 rows and Table Pilot has 6 rows. How many tuples are formed in their Cartesian Product?",solution:`15 * 6 = 90 tuples.
[Marking Scheme: 1 mark for 90.]`},{qId:"4A4",marks:1,text:"What is returned by 'SELECT MAX(EName) FROM Employee;'?",solution:`The lexicographically (alphabetically) last employee name.
[Marking Scheme: 1 mark for alphabetically last name.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"4B1",marks:2,text:"Why does 'SELECT Origin, Airline, AVG(Fare) FROM Flight GROUP BY Origin;' cause an error in strict SQL mode?",solution:`Because 'Airline' appears in the SELECT clause but is neither included in the GROUP BY clause nor enclosed within an aggregate function, creating ambiguity.
[Marking Scheme: 2 marks for explaining the non-grouped attribute ambiguity.]`},{qId:"4B2",marks:2,text:"Explain the difference between COUNT(*) and COUNT(DISTINCT Airline) on table Flight.",solution:`1. COUNT(*) counts every single flight row in the table.
2. COUNT(DISTINCT Airline) counts the number of unique, non-null airline operators.
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"4C1",marks:3,text:`Table: FLIGHT (FlightNo VARCHAR(10), Airline VARCHAR(20), Origin VARCHAR(20), Dest VARCHAR(20), Fare INT)
Write SQL queries to:
(i) Display the number of flights departing from each Origin.
(ii) Display Airline and average Fare for each airline.
(iii) Display Origin, Dest, and minimum Fare for each route where minimum Fare < 4000.`,solution:`(i) SELECT Origin, COUNT(*) FROM FLIGHT GROUP BY Origin;
(ii) SELECT Airline, AVG(Fare) FROM FLIGHT GROUP BY Airline;
(iii) SELECT Origin, Dest, MIN(Fare) FROM FLIGHT GROUP BY Origin, Dest HAVING MIN(Fare) < 4000;
[Marking Scheme: 1 mark each.]`},{qId:"4C2",marks:3,text:`Tables: FLIGHT (FlightNo, AirlineId, Origin, Dest, Fare) and AIRLINE (AirlineId, AirlineName, Country)
Write SQL queries to:
(i) Display FlightNo, Origin, Dest, and AirlineName using an equi-join.
(ii) Display AirlineName and count of flights operated by each airline.
(iii) Display AirlineName and total revenue (SUM(Fare)) for airlines having more than 5 flights.`,solution:`(i) SELECT F.FlightNo, F.Origin, F.Dest, A.AirlineName FROM FLIGHT F, AIRLINE A WHERE F.AirlineId = A.AirlineId;
(ii) SELECT A.AirlineName, COUNT(F.FlightNo) FROM FLIGHT F, AIRLINE A WHERE F.AirlineId = A.AirlineId GROUP BY A.AirlineId, A.AirlineName;
(iii) SELECT A.AirlineName, SUM(F.Fare) FROM FLIGHT F, AIRLINE A WHERE F.AirlineId = A.AirlineId GROUP BY A.AirlineId, A.AirlineName HAVING COUNT(F.FlightNo) > 5;
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"4D1",marks:6,text:`Tables: PASSENGER (PnrNo INT, PName VARCHAR(30), FlightNo VARCHAR(10), Age INT, FarePaid DECIMAL(8,2))
and FLIGHT_DETAILS (FlightNo VARCHAR(10), Origin VARCHAR(20), Dest VARCHAR(20), Capacity INT)
Write SQL statements for (a) to (e) and explain output for (f):
(a) Display FlightNo and total passengers booked in each flight.
(b) Display PName, Origin, and Dest for all passengers aged above 60.
(c) Display FlightNo and total FarePaid for flights where total collections exceed 100000.
(d) Display the average age of all passengers flying to 'Bengaluru'.
(e) Display Origin and highest fare paid among flights departing from that origin.
(f) What is the output of: SELECT FlightNo, AVG(FarePaid) FROM PASSENGER GROUP BY FlightNo HAVING COUNT(*) >= 3;`,solution:`(a) SELECT FlightNo, COUNT(*) FROM PASSENGER GROUP BY FlightNo;
(b) SELECT P.PName, F.Origin, F.Dest FROM PASSENGER P, FLIGHT_DETAILS F WHERE P.FlightNo = F.FlightNo AND P.Age > 60;
(c) SELECT FlightNo, SUM(FarePaid) FROM PASSENGER GROUP BY FlightNo HAVING SUM(FarePaid) > 100000;
(d) SELECT AVG(P.Age) FROM PASSENGER P, FLIGHT_DETAILS F WHERE P.FlightNo = F.FlightNo AND F.Dest = 'Bengaluru';
(e) SELECT F.Origin, MAX(P.FarePaid) FROM PASSENGER P, FLIGHT_DETAILS F WHERE P.FlightNo = F.FlightNo GROUP BY F.Origin;
(f) Displays FlightNo and average fare paid for those flights that have at least 3 booked passengers.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:5,title:"Set 5: Banking System & Loan Portfolio Management",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"5A1",marks:1,text:"Which aggregate function returns the count of unique non-null entries in a column?",solution:`COUNT(DISTINCT column_name)
[Marking Scheme: 1 mark for COUNT(DISTINCT).]`},{qId:"5A2",marks:1,text:"Table Loan has 6 rows and 4 columns. Table Branch has 4 rows and 3 columns. What is the Degree of their Cross Join?",solution:`Degree = 4 + 3 = 7 columns.
[Marking Scheme: 1 mark for 7.]`},{qId:"5A3",marks:1,text:"True or False: The HAVING clause can be executed before the WHERE clause in SQL.",solution:`False. In logical query processing, WHERE executes before GROUP BY, which in turn executes before HAVING.
[Marking Scheme: 1 mark for False.]`},{qId:"5A4",marks:1,text:"What will 'SELECT SUM(Balance) FROM Account WHERE Balance > 1000000;' return if no accounts qualify?",solution:`NULL.
[Marking Scheme: 1 mark for NULL.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"5B1",marks:2,text:"Can a query have both WHERE and HAVING clauses? Explain how they function together.",solution:`Yes. WHERE filters individual rows before grouping occurs. GROUP BY then groups the surviving rows. Finally, HAVING filters the aggregate values of those groups.
[Marking Scheme: 1 mark for Yes, 1 mark for order/role explanation.]`},{qId:"5B2",marks:2,text:"Write a query to display the AccType and maximum Balance for each account type, but only include accounts opened after '2020-01-01'.",solution:`SELECT AccType, MAX(Balance) FROM Account WHERE OpenDate > '2020-01-01' GROUP BY AccType;
[Marking Scheme: 2 marks for correct query.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"5C1",marks:3,text:`Table: ACCOUNT (AccNo INT, CustName VARCHAR(30), AccType VARCHAR(15), Balance DECIMAL(10,2), BranchCode INT)
Write SQL queries to:
(i) Display AccType and total balance held in each account type.
(ii) Display BranchCode and count of accounts in each branch.
(iii) Display AccType and average balance for account types where average balance > 50000.`,solution:`(i) SELECT AccType, SUM(Balance) FROM ACCOUNT GROUP BY AccType;
(ii) SELECT BranchCode, COUNT(*) FROM ACCOUNT GROUP BY BranchCode;
(iii) SELECT AccType, AVG(Balance) FROM ACCOUNT GROUP BY AccType HAVING AVG(Balance) > 50000;
[Marking Scheme: 1 mark each.]`},{qId:"5C2",marks:3,text:`Tables: ACCOUNT (AccNo, CustName, BranchCode, Balance) and BRANCH (BranchCode, BranchName, City)
Write SQL queries to:
(i) Display CustName, Balance, and BranchName using an equi-join.
(ii) Display BranchName and total deposits (SUM(Balance)) in each branch.
(iii) Display BranchName and number of accounts in branches located in 'Barrackpore'.`,solution:`(i) SELECT A.CustName, A.Balance, B.BranchName FROM ACCOUNT A, BRANCH B WHERE A.BranchCode = B.BranchCode;
(ii) SELECT B.BranchName, SUM(A.Balance) FROM ACCOUNT A, BRANCH B WHERE A.BranchCode = B.BranchCode GROUP BY B.BranchCode, B.BranchName;
(iii) SELECT B.BranchName, COUNT(A.AccNo) FROM ACCOUNT A, BRANCH B WHERE A.BranchCode = B.BranchCode AND B.City = 'Barrackpore' GROUP BY B.BranchCode, B.BranchName;
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"5D1",marks:6,text:`Tables: LOAN (LoanNo INT, CustId INT, LoanType VARCHAR(20), Amount DECIMAL(12,2), Status VARCHAR(15))
and CUSTOMER (CustId INT, CustName VARCHAR(30), City VARCHAR(20), Phone VARCHAR(15))
Write SQL statements for (a) to (e) and explain output for (f):
(a) Display LoanType and total loan amount disbursed under each type.
(b) Display CustName, LoanType, and Amount for all loans where Amount >= 1000000.
(c) Display City and total number of customers residing in that city.
(d) Display highest and lowest loan Amount across all active loans (Status = 'Active').
(e) Display LoanType and average amount for loan types with more than 3 loans.
(f) What is the output of: SELECT LoanType, COUNT(*) FROM LOAN WHERE Status = 'Active' GROUP BY LoanType HAVING COUNT(*) >= 2;`,solution:`(a) SELECT LoanType, SUM(Amount) FROM LOAN GROUP BY LoanType;
(b) SELECT C.CustName, L.LoanType, L.Amount FROM LOAN L, CUSTOMER C WHERE L.CustId = C.CustId AND L.Amount >= 1000000;
(c) SELECT City, COUNT(*) FROM CUSTOMER GROUP BY City;
(d) SELECT MAX(Amount), MIN(Amount) FROM LOAN WHERE Status = 'Active';
(e) SELECT LoanType, AVG(Amount) FROM LOAN GROUP BY LoanType HAVING COUNT(*) > 3;
(f) Displays LoanType and the count of active loans for each loan type that has at least 2 active loans.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:6,title:"Set 6: Cinema Multiplex Shows & Ticket Revenue",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"6A1",marks:1,text:"What is the purpose of the GROUP BY clause in SQL?",solution:`To partition rows into subsets sharing common attribute values for aggregate calculations.
[Marking Scheme: 1 mark for grouping concept.]`},{qId:"6A2",marks:1,text:"Table Show has Cardinality 10. Table Screen has Cardinality 4. What is the Cardinality of their Cross Join?",solution:`Cardinality = 10 * 4 = 40 tuples.
[Marking Scheme: 1 mark for 40.]`},{qId:"6A3",marks:1,text:"Can SUM() be used on a VARCHAR column?",solution:`No. SUM() operates strictly on numeric columns.
[Marking Scheme: 1 mark for No.]`},{qId:"6A4",marks:1,text:"Which SQL clause follows GROUP BY when filtering grouped rows?",solution:`The HAVING clause.
[Marking Scheme: 1 mark for HAVING.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"6B1",marks:2,text:"Explain why 'SELECT Genre, COUNT(*) FROM Movie HAVING COUNT(*) > 2;' is legally valid in SQL even without GROUP BY.",solution:`When HAVING is used without GROUP BY, SQL treats the entire table as one single group and evaluates the aggregate condition on that group.
[Marking Scheme: 2 marks for explaining single whole-table group.]`},{qId:"6B2",marks:2,text:"Write a query to display the lowest and highest ticket price for each Screen in table Show (ShowId, MovieName, ScreenNo, TicketPrice).",solution:`SELECT ScreenNo, MIN(TicketPrice), MAX(TicketPrice) FROM Show GROUP BY ScreenNo;
[Marking Scheme: 2 marks for correct GROUP BY query.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"6C1",marks:3,text:`Table: MOVIE (MId INT, Title VARCHAR(40), Genre VARCHAR(20), Price DECIMAL(6,2), ScreenNo INT)
Write SQL queries to:
(i) Count the total number of movies in each Genre.
(ii) Display ScreenNo and average ticket price for each screen.
(iii) Display Genre and total ticket price for genres having total price exceeding 1000.`,solution:`(i) SELECT Genre, COUNT(*) FROM MOVIE GROUP BY Genre;
(ii) SELECT ScreenNo, AVG(Price) FROM MOVIE GROUP BY ScreenNo;
(iii) SELECT Genre, SUM(Price) FROM MOVIE GROUP BY Genre HAVING SUM(Price) > 1000;
[Marking Scheme: 1 mark each.]`},{qId:"6C2",marks:3,text:`Tables: MOVIE (MId, Title, ScreenNo, Price) and SCREEN (ScreenNo, Capacity, ScreenType)
Write SQL queries to:
(i) Display Title, Price, and ScreenType using an equi-join.
(ii) Display ScreenType and total capacity across all screens of that type.
(iii) Display ScreenType and count of movies running on screens of that type.`,solution:`(i) SELECT M.Title, M.Price, S.ScreenType FROM MOVIE M, SCREEN S WHERE M.ScreenNo = S.ScreenNo;
(ii) SELECT ScreenType, SUM(Capacity) FROM SCREEN GROUP BY ScreenType;
(iii) SELECT S.ScreenType, COUNT(M.MId) FROM MOVIE M, SCREEN S WHERE M.ScreenNo = S.ScreenNo GROUP BY S.ScreenType;
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"6D1",marks:6,text:`Tables: SHOWS (ShowId INT, MovieId INT, AudiNo INT, TicketsSold INT, Price DECIMAL(6,2))
and FILM (MovieId INT, MovieName VARCHAR(30), Language VARCHAR(15), Rating DECIMAL(2,1))
Write SQL statements for (a) to (e) and explain output for (f):
(a) Display MovieName, Language, and AudiNo for all shows using an equi-join.
(b) Display AudiNo and total TicketsSold in each auditorium.
(c) Display Language and average movie Rating for each language.
(d) Display highest ticket Price and lowest ticket Price in SHOWS table.
(e) Display MovieId and total revenue (SUM(TicketsSold * Price)) for movies where revenue > 50000.
(f) What is the output of: SELECT Language, COUNT(*) FROM FILM GROUP BY Language HAVING COUNT(*) > 1;`,solution:`(a) SELECT F.MovieName, F.Language, S.AudiNo FROM SHOWS S, FILM F WHERE S.MovieId = F.MovieId;
(b) SELECT AudiNo, SUM(TicketsSold) FROM SHOWS GROUP BY AudiNo;
(c) SELECT Language, AVG(Rating) FROM FILM GROUP BY Language;
(d) SELECT MAX(Price), MIN(Price) FROM SHOWS;
(e) SELECT MovieId, SUM(TicketsSold * Price) FROM SHOWS GROUP BY MovieId HAVING SUM(TicketsSold * Price) > 50000;
(f) Displays each Language and the number of films in that language, only for languages with more than 1 film.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:7,title:"Set 7: E-Commerce Product Catalog & Supplier Network",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"7A1",marks:1,text:"What is the result of evaluating 'SELECT COUNT(NULL);' in MySQL?",solution:`0 (zero). COUNT ignores NULL values.
[Marking Scheme: 1 mark for 0.]`},{qId:"7A2",marks:1,text:"In an equi-join between two tables, what operator connects the common attributes?",solution:`The equality operator '=' (e.g. Table1.id = Table2.id).
[Marking Scheme: 1 mark for =.]`},{qId:"7A3",marks:1,text:"Table A has Degree 3, Table B has Degree 5. What is the Degree of their Cartesian product?",solution:`3 + 5 = 8 columns.
[Marking Scheme: 1 mark for 8.]`},{qId:"7A4",marks:1,text:"Which SQL clause is evaluated first: WHERE or SELECT?",solution:`WHERE is evaluated before SELECT.
[Marking Scheme: 1 mark for WHERE.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"7B1",marks:2,text:"Differentiate between COUNT(*) and COUNT(DISTINCT Brand) on table Product.",solution:`1. COUNT(*) counts total rows in the Product table regardless of nulls or duplicates.
2. COUNT(DISTINCT Brand) counts the number of distinct, non-duplicate, non-null brands.
[Marking Scheme: 1 mark each.]`},{qId:"7B2",marks:2,text:"Write a query to display Brand and the total stock of products for each brand where total stock exceeds 100.",solution:`SELECT Brand, SUM(Stock) FROM Product GROUP BY Brand HAVING SUM(Stock) > 100;
[Marking Scheme: 2 marks for correct GROUP BY and HAVING.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"7C1",marks:3,text:`Table: PRODUCT (PCode INT, PName VARCHAR(30), Category VARCHAR(20), Price DECIMAL(8,2), Stock INT)
Write SQL queries to:
(i) Display Category and total number of items in each category.
(ii) Display Category, lowest Price, and highest Price for each category.
(iii) Display Category and average Price for categories having average Price > 5000.`,solution:`(i) SELECT Category, COUNT(*) FROM PRODUCT GROUP BY Category;
(ii) SELECT Category, MIN(Price), MAX(Price) FROM PRODUCT GROUP BY Category;
(iii) SELECT Category, AVG(Price) FROM PRODUCT GROUP BY Category HAVING AVG(Price) > 5000;
[Marking Scheme: 1 mark each.]`},{qId:"7C2",marks:3,text:`Tables: PRODUCT (PCode, PName, SuppId, Price) and SUPPLIER (SuppId, SuppName, Rating)
Write SQL queries to:
(i) Display PName, Price, and SuppName using an equi-join.
(ii) Display SuppName and count of products supplied by suppliers with Rating >= 4.0.
(iii) Display SuppName and total catalog value (SUM(Price)) for each supplier.`,solution:`(i) SELECT P.PName, P.Price, S.SuppName FROM PRODUCT P, SUPPLIER S WHERE P.SuppId = S.SuppId;
(ii) SELECT S.SuppName, COUNT(P.PCode) FROM PRODUCT P, SUPPLIER S WHERE P.SuppId = S.SuppId AND S.Rating >= 4.0 GROUP BY S.SuppId, S.SuppName;
(iii) SELECT S.SuppName, SUM(P.Price) FROM PRODUCT P, SUPPLIER S WHERE P.SuppId = S.SuppId GROUP BY S.SuppId, S.SuppName;
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"7D1",marks:6,text:`Tables: ORDERS (OrderId INT, CustId INT, OrderDate DATE, TotalAmount DECIMAL(10,2))
and CUSTOMER (CustId INT, CustName VARCHAR(30), State VARCHAR(20))
Write SQL statements for (a) to (e) and explain output for (f):
(a) Display CustName, OrderDate, and TotalAmount for all orders.
(b) Display State and total revenue collected from customers in each state.
(c) Display CustId and number of orders placed by each customer.
(d) Display highest and lowest TotalAmount among all orders.
(e) Display State and average order amount for states where average order amount > 2500.
(f) What is the output of: SELECT CustId, SUM(TotalAmount) FROM ORDERS GROUP BY CustId HAVING COUNT(*) >= 2;`,solution:`(a) SELECT C.CustName, O.OrderDate, O.TotalAmount FROM ORDERS O, CUSTOMER C WHERE O.CustId = C.CustId;
(b) SELECT C.State, SUM(O.TotalAmount) FROM ORDERS O, CUSTOMER C WHERE O.CustId = C.CustId GROUP BY C.State;
(c) SELECT CustId, COUNT(*) FROM ORDERS GROUP BY CustId;
(d) SELECT MAX(TotalAmount), MIN(TotalAmount) FROM ORDERS;
(e) SELECT C.State, AVG(O.TotalAmount) FROM ORDERS O, CUSTOMER C WHERE O.CustId = C.CustId GROUP BY C.State HAVING AVG(O.TotalAmount) > 2500;
(f) Displays CustId and total spend for all customers who have placed 2 or more orders.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:8,title:"Set 8: Hospital Patient Billing & Doctor Consultations",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"8A1",marks:1,text:"Which aggregate function is used to find the latest discharge date of patients?",solution:`MAX(DischargeDate)
[Marking Scheme: 1 mark for MAX(DischargeDate).]`},{qId:"8A2",marks:1,text:"Table Doctor has 7 rows, Table Patient has 20 rows. What is the Cardinality of Doctor × Patient?",solution:`Cardinality = 7 * 20 = 140 rows.
[Marking Scheme: 1 mark for 140.]`},{qId:"8A3",marks:1,text:"What is the difference between WHERE and HAVING regarding aggregate functions?",solution:`HAVING can contain aggregate functions; WHERE cannot contain aggregate functions.
[Marking Scheme: 1 mark for correct distinction.]`},{qId:"8A4",marks:1,text:"True or False: An Equi-Join can be performed between tables that have no columns in common.",solution:`False. An equi-join requires at least one common attribute to establish equality comparison.
[Marking Scheme: 1 mark for False.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"8B1",marks:2,text:"Write a query to display Department and the total number of patients admitted in each department from table Patient.",solution:`SELECT Department, COUNT(*) FROM Patient GROUP BY Department;
[Marking Scheme: 2 marks for correct GROUP BY query.]`},{qId:"8B2",marks:2,text:"Explain how NULL values are handled by the AVG() function with a numeric example.",solution:`AVG() completely ignores NULLs. E.g., for values (10, 20, NULL), AVG = (10 + 20) / 2 = 15.0, because the NULL value does not count towards either sum or row count.
[Marking Scheme: 1 mark for explanation, 1 mark for numeric example.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"8C1",marks:3,text:`Table: PATIENT (PId INT, PName VARCHAR(30), Dept VARCHAR(20), Fee DECIMAL(8,2), Age INT)
Write SQL queries to:
(i) Display Dept and average Fee charged in each department.
(ii) Display Dept and highest Fee for departments having more than 4 patients.
(iii) Display the average age of patients in the 'Cardiology' department.`,solution:`(i) SELECT Dept, AVG(Fee) FROM PATIENT GROUP BY Dept;
(ii) SELECT Dept, MAX(Fee) FROM PATIENT GROUP BY Dept HAVING COUNT(*) > 4;
(iii) SELECT AVG(Age) FROM PATIENT WHERE Dept = 'Cardiology';
[Marking Scheme: 1 mark each.]`},{qId:"8C2",marks:3,text:`Tables: DOCTOR (DocId, DocName, DeptId, ConsultationFee) and DEPARTMENT (DeptId, DeptName, Building)
Write SQL queries to:
(i) Display DocName, DeptName, and Building using an equi-join.
(ii) Display DeptName and average ConsultationFee of doctors in each department.
(iii) Display DeptName and count of doctors working in Building 'A'.`,solution:`(i) SELECT D.DocName, T.DeptName, T.Building FROM DOCTOR D, DEPARTMENT T WHERE D.DeptId = T.DeptId;
(ii) SELECT T.DeptName, AVG(D.ConsultationFee) FROM DOCTOR D, DEPARTMENT T WHERE D.DeptId = T.DeptId GROUP BY T.DeptId, T.DeptName;
(iii) SELECT T.DeptName, COUNT(D.DocId) FROM DOCTOR D, DEPARTMENT T WHERE D.DeptId = T.DeptId AND T.Building = 'A' GROUP BY T.DeptId, T.DeptName;
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"8D1",marks:6,text:`Tables: PATIENT (PId INT, PName VARCHAR(30), DocId INT, BillAmount DECIMAL(8,2), RoomType VARCHAR(15))
and DOCTOR (DocId INT, DocName VARCHAR(30), Specialization VARCHAR(25))
Write SQL statements for (a) to (e) and explain output for (f):
(a) Display PName, BillAmount, and DocName for all patients.
(b) Display RoomType and average BillAmount for each room type.
(c) Display Specialization and total BillAmount generated by doctors of that specialization.
(d) Display highest and lowest BillAmount across the entire hospital.
(e) Display RoomType and total patients for room types having more than 5 patients.
(f) What is the output of: SELECT DocId, COUNT(*) FROM PATIENT GROUP BY DocId HAVING COUNT(*) >= 3;`,solution:`(a) SELECT P.PName, P.BillAmount, D.DocName FROM PATIENT P, DOCTOR D WHERE P.DocId = D.DocId;
(b) SELECT RoomType, AVG(BillAmount) FROM PATIENT GROUP BY RoomType;
(c) SELECT D.Specialization, SUM(P.BillAmount) FROM PATIENT P, DOCTOR D WHERE P.DocId = D.DocId GROUP BY D.Specialization;
(d) SELECT MAX(BillAmount), MIN(BillAmount) FROM PATIENT;
(e) SELECT RoomType, COUNT(*) FROM PATIENT GROUP BY RoomType HAVING COUNT(*) > 5;
(f) Displays DocId and number of patients assigned to that doctor, only for doctors treating 3 or more patients.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:9,title:"Set 9: University Department Faculty & Research Projects",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"9A1",marks:1,text:"Table Faculty has 10 rows and 5 columns. Table Project has 4 rows and 3 columns. What is the Degree of Faculty × Project?",solution:`Degree = 5 + 3 = 8 columns.
[Marking Scheme: 1 mark for 8.]`},{qId:"9A2",marks:1,text:"Which aggregate function returns the smallest value in a column?",solution:`MIN() (e.g. MIN(GrantAmount))
[Marking Scheme: 1 mark for MIN().]`},{qId:"9A3",marks:1,text:"What will 'SELECT COUNT(*) FROM Faculty WHERE Dept = 'CS';' return if no CS faculty exists?",solution:`0 (zero).
[Marking Scheme: 1 mark for 0.]`},{qId:"9A4",marks:1,text:"In SQL execution, does GROUP BY execute before or after WHERE?",solution:`GROUP BY executes after WHERE.
[Marking Scheme: 1 mark for after WHERE.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"9B1",marks:2,text:"Explain the difference between grouping by a single column vs grouping by multiple columns with examples.",solution:`1. Grouping by single column partitions data into groups based on values of that single column (e.g. GROUP BY Dept).
2. Grouping by multiple columns partitions data based on distinct combinations of values across those columns (e.g. GROUP BY Dept, Designation).
[Marking Scheme: 1 mark for single column, 1 mark for multi-column.]`},{qId:"9B2",marks:2,text:"Write a query to display Department and maximum Salary for departments where maximum Salary is at least 90000.",solution:`SELECT Dept, MAX(Salary) FROM Faculty GROUP BY Dept HAVING MAX(Salary) >= 90000;
[Marking Scheme: 2 marks for valid GROUP BY with HAVING.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"9C1",marks:3,text:`Table: FACULTY (FacId INT, FName VARCHAR(30), Dept VARCHAR(20), Salary DECIMAL(10,2), Experience INT)
Write SQL queries to:
(i) Display Dept and average Experience of faculty in each department.
(ii) Display Dept and total salary paid to faculty members in that department.
(iii) Display Dept and count of faculty having Experience > 10 years.`,solution:`(i) SELECT Dept, AVG(Experience) FROM FACULTY GROUP BY Dept;
(ii) SELECT Dept, SUM(Salary) FROM FACULTY GROUP BY Dept;
(iii) SELECT Dept, COUNT(*) FROM FACULTY WHERE Experience > 10 GROUP BY Dept;
[Marking Scheme: 1 mark each.]`},{qId:"9C2",marks:3,text:`Tables: FACULTY (FacId, FName, DeptId, Salary) and PROJECT (ProjId, ProjName, FacId, GrantAmount)
Write SQL queries to:
(i) Display FName, ProjName, and GrantAmount using an equi-join.
(ii) Display FName and total grant amount (SUM(GrantAmount)) won by each faculty member.
(iii) Display FName and count of projects handled by faculty whose Salary > 75000.`,solution:`(i) SELECT F.FName, P.ProjName, P.GrantAmount FROM FACULTY F, PROJECT P WHERE F.FacId = P.FacId;
(ii) SELECT F.FName, SUM(P.GrantAmount) FROM FACULTY F, PROJECT P WHERE F.FacId = P.FacId GROUP BY F.FacId, F.FName;
(iii) SELECT F.FName, COUNT(P.ProjId) FROM FACULTY F, PROJECT P WHERE F.FacId = P.FacId AND F.Salary > 75000 GROUP BY F.FacId, F.FName;
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"9D1",marks:6,text:`Tables: COURSE (CourseId VARCHAR(10), CName VARCHAR(30), DeptId INT, Credits INT)
and DEPARTMENT (DeptId INT, DeptName VARCHAR(30), HOD VARCHAR(30))
Write SQL statements for (a) to (e) and explain output for (f):
(a) Display CName, Credits, and DeptName of all courses.
(b) Display DeptName and total Credits offered by each department.
(c) Display DeptName and count of courses offered in that department.
(d) Display highest and lowest Credits among all courses.
(e) Display DeptName and average credits for departments offering more than 3 courses.
(f) What is the output of: SELECT DeptName, COUNT(*) FROM DEPARTMENT D, COURSE C WHERE D.DeptId = C.DeptId GROUP BY D.DeptId, D.DeptName HAVING COUNT(*) >= 2;`,solution:`(a) SELECT C.CName, C.Credits, D.DeptName FROM COURSE C, DEPARTMENT D WHERE C.DeptId = D.DeptId;
(b) SELECT D.DeptName, SUM(C.Credits) FROM COURSE C, DEPARTMENT D WHERE C.DeptId = D.DeptId GROUP BY D.DeptId, D.DeptName;
(c) SELECT D.DeptName, COUNT(C.CourseId) FROM COURSE C, DEPARTMENT D WHERE C.DeptId = D.DeptId GROUP BY D.DeptId, D.DeptName;
(d) SELECT MAX(Credits), MIN(Credits) FROM COURSE;
(e) SELECT D.DeptName, AVG(C.Credits) FROM COURSE C, DEPARTMENT D WHERE C.DeptId = D.DeptId GROUP BY D.DeptId, D.DeptName HAVING COUNT(C.CourseId) > 3;
(f) Displays each DeptName and the number of courses offered, only for departments offering at least 2 courses.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]},{setId:10,title:"Set 10: Fitness Center Memberships & Personal Trainers",timeLimit:45,maxMarks:20,instructions:"All questions are compulsory. Use standard MySQL syntax. Section A: 4x1M=4M, Section B: 2x2M=4M, Section C: 2x3M=6M, Section D: 1x6M=6M.",sections:[{sectionName:"Section A (4 Questions × 1 Mark = 4 Marks)",questions:[{qId:"10A1",marks:1,text:"Table Member has 25 rows and 6 columns. Table Trainer has 5 rows and 4 columns. What is the Cardinality of their Cartesian product?",solution:`Cardinality = 25 * 5 = 125 rows.
[Marking Scheme: 1 mark for 125.]`},{qId:"10A2",marks:1,text:"Which aggregate function is used to calculate the total fee collected across all members?",solution:`SUM(Fee)
[Marking Scheme: 1 mark for SUM(Fee).]`},{qId:"10A3",marks:1,text:"Identify the error in: SELECT Plan, TrainerId, AVG(Fee) FROM Member GROUP BY Plan;",solution:`TrainerId is in the SELECT clause but is neither in the GROUP BY clause nor inside an aggregate function.
[Marking Scheme: 1 mark for identifying TrainerId error.]`},{qId:"10A4",marks:1,text:"Can an Equi-Join combine 3 tables? How many join predicates are needed?",solution:`Yes. Exactly 2 join predicates (3 - 1 = 2) are required.
[Marking Scheme: 1 mark for Yes and 2 predicates.]`}]},{sectionName:"Section B (2 Questions × 2 Marks = 4 Marks)",questions:[{qId:"10B1",marks:2,text:"Differentiate between COUNT(*) and COUNT(TrainerId) on table Member if 4 members do not have a trainer assigned.",solution:`1. COUNT(*) counts all member rows including the 4 without trainers.
2. COUNT(TrainerId) ignores the 4 members with NULL TrainerId and returns only members who have a trainer assigned.
[Marking Scheme: 1 mark each.]`},{qId:"10B2",marks:2,text:"Write a query to display Plan and total fee for each membership plan where total fee exceeds 50000.",solution:`SELECT Plan, SUM(Fee) FROM Member GROUP BY Plan HAVING SUM(Fee) > 50000;
[Marking Scheme: 2 marks for valid query.]`}]},{sectionName:"Section C (2 Questions × 3 Marks = 6 Marks)",questions:[{qId:"10C1",marks:3,text:`Table: MEMBER (MemId INT, MName VARCHAR(30), Plan VARCHAR(15), Fee DECIMAL(8,2), Gender CHAR(1))
Write SQL queries to:
(i) Count total members in each Plan.
(ii) Display Plan, lowest Fee, and highest Fee for each plan.
(iii) Display Plan and average Fee of female members ('F') for plans having average fee > 1500.`,solution:`(i) SELECT Plan, COUNT(*) FROM MEMBER GROUP BY Plan;
(ii) SELECT Plan, MIN(Fee), MAX(Fee) FROM MEMBER GROUP BY Plan;
(iii) SELECT Plan, AVG(Fee) FROM MEMBER WHERE Gender = 'F' GROUP BY Plan HAVING AVG(Fee) > 1500;
[Marking Scheme: 1 mark each.]`},{qId:"10C2",marks:3,text:`Tables: MEMBER (MemId, MName, TrainerId, Fee) and TRAINER (TrainerId, TName, Specialty)
Write SQL queries to:
(i) Display MName, Fee, and TName using an equi-join.
(ii) Display TName and total fee collected from members trained by each trainer.
(iii) Display Specialty and count of trainers in each specialty.`,solution:`(i) SELECT M.MName, M.Fee, T.TName FROM MEMBER M, TRAINER T WHERE M.TrainerId = T.TrainerId;
(ii) SELECT T.TName, SUM(M.Fee) FROM MEMBER M, TRAINER T WHERE M.TrainerId = T.TrainerId GROUP BY T.TrainerId, T.TName;
(iii) SELECT Specialty, COUNT(*) FROM TRAINER GROUP BY Specialty;
[Marking Scheme: 1 mark each.]`}]},{sectionName:"Section D (1 Comprehensive Case Study × 6 Marks = 6 Marks)",questions:[{qId:"10D1",marks:6,text:`Tables: GYM_EQUIPMENT (EqId INT, EqName VARCHAR(30), CategoryId INT, Cost DECIMAL(10,2), Qty INT)
and CATEGORY (CategoryId INT, CatName VARCHAR(25), FloorNo INT)
Write SQL statements for (a) to (e) and explain output for (f):
(a) Display EqName, Cost, and CatName for all equipment.
(b) Display CatName and total equipment cost (SUM(Cost * Qty)) in each category.
(c) Display CatName and count of distinct equipment types in each category.
(d) Display highest and lowest Cost in GYM_EQUIPMENT table.
(e) Display CatName and average cost for categories on FloorNo 1 having average cost > 20000.
(f) What is the output of: SELECT CatName, COUNT(*) FROM CATEGORY C, GYM_EQUIPMENT G WHERE C.CategoryId = G.CategoryId GROUP BY C.CategoryId, C.CatName HAVING COUNT(*) >= 3;`,solution:`(a) SELECT G.EqName, G.Cost, C.CatName FROM GYM_EQUIPMENT G, CATEGORY C WHERE G.CategoryId = C.CategoryId;
(b) SELECT C.CatName, SUM(G.Cost * G.Qty) FROM GYM_EQUIPMENT G, CATEGORY C WHERE G.CategoryId = C.CategoryId GROUP BY C.CategoryId, C.CatName;
(c) SELECT C.CatName, COUNT(G.EqId) FROM GYM_EQUIPMENT G, CATEGORY C WHERE G.CategoryId = C.CategoryId GROUP BY C.CategoryId, C.CatName;
(d) SELECT MAX(Cost), MIN(Cost) FROM GYM_EQUIPMENT;
(e) SELECT C.CatName, AVG(G.Cost) FROM GYM_EQUIPMENT G, CATEGORY C WHERE G.CategoryId = C.CategoryId AND C.FloorNo = 1 GROUP BY C.CategoryId, C.CatName HAVING AVG(G.Cost) > 20000;
(f) Displays CatName and number of equipment items in each category that holds at least 3 distinct equipment types.
[Marking Scheme: 1 mark for each sub-question (a) to (f). Total 6 marks.]`}]}]}],L=[{id:1,question:"When writing SQL queries with GROUP BY, which columns are permitted in the SELECT clause?",options:["Any column from the table arbitrarily","Only columns present in the GROUP BY clause or enclosed inside an aggregate function","Only primary key columns","Only columns of type VARCHAR"],correctAnswer:1,explanation:"ANSI SQL and MySQL strict mode require that non-aggregated columns in SELECT must appear in GROUP BY."},{id:2,question:"What is the key difference between WHERE and HAVING in SQL?",options:["WHERE filters rows before grouping; HAVING filters groups after grouping","WHERE is only used with INSERT; HAVING is only used with DELETE","WHERE can contain SUM() while HAVING cannot","There is no functional difference"],correctAnswer:0,explanation:"WHERE filters individual records prior to GROUP BY aggregation; HAVING filters groups after aggregation."},{id:3,question:"What does COUNT(*) count?",options:["Only rows with non-NULL primary keys","Total number of rows in the table, including rows containing NULLs","Only numeric columns","Only distinct rows"],correctAnswer:1,explanation:"COUNT(*) counts all tuples in the relation regardless of NULL values."},{id:4,question:"If a column has values [10, 20, NULL], what does AVG(col) return?",options:["10.0","15.0","30.0","NULL"],correctAnswer:1,explanation:"AVG ignores NULL: (10 + 20) / 2 = 15.0."},{id:5,question:"Table A has 5 rows and Table B has 4 rows. What is the cardinality of A × B?",options:["9","20","1","Cannot be determined"],correctAnswer:1,explanation:"Cardinality = 5 * 4 = 20 rows."},{id:6,question:"Table A has 3 columns and Table B has 4 columns. What is the degree of A × B?",options:["12","7","1","3"],correctAnswer:1,explanation:"Degree = 3 + 4 = 7 columns."},{id:7,question:"How many join conditions are required to join 5 tables in an equi-join?",options:["5","4","3","2"],correctAnswer:1,explanation:"Joining N tables requires at least (N - 1) join conditions. 5 - 1 = 4."},{id:8,question:"Which aggregate functions can be applied to Date attributes?",options:["SUM and AVG","MIN and MAX","Only COUNT","None"],correctAnswer:1,explanation:"MIN() finds earliest date and MAX() finds latest date on Date attributes."},{id:9,question:"What is the logical order of execution of SQL clauses?",options:["SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY","FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY","WHERE -> FROM -> GROUP BY -> SELECT -> HAVING -> ORDER BY","FROM -> SELECT -> WHERE -> ORDER BY"],correctAnswer:1,explanation:"Logical sequence: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY."},{id:10,question:"Can an aggregate function be placed in the WHERE clause directly?",options:["Yes, always","No, aggregate functions cannot appear in the WHERE clause","Only COUNT(*)","Only in MySQL"],correctAnswer:1,explanation:"Aggregate functions operate on groups and are prohibited in WHERE. Use HAVING or subqueries."},{id:11,question:"What is an Equi-Join?",options:["A join where table columns are deleted","A join based on the equality of common attributes between tables","A join that produces unequal rows","A union of two tables"],correctAnswer:1,explanation:"An equi-join links tables using an equality condition (T1.col = T2.col)."},{id:12,question:"Why should table aliases be used in multi-table queries?",options:["To permanently alter the table name in the schema","To provide short shorthand names and resolve column ambiguity with dot notation","To speed up hard disk reads","To delete tables safely"],correctAnswer:1,explanation:"Table aliases disambiguate identically named columns (e.g. E.DeptId vs D.DeptId)."},{id:13,question:"What happens if the WHERE clause is omitted when querying two tables (e.g. SELECT * FROM T1, T2)?",options:["An Equi-Join is performed automatically","An error is thrown","A full Cartesian Product (Cross Join) is returned","Only the first row is displayed"],correctAnswer:2,explanation:"Without a join filter in WHERE, all combinations of rows are returned as a Cartesian product."},{id:14,question:"What does COUNT(DISTINCT Stream) return for values ['Sci', 'Arts', 'Sci', NULL]?",options:["4","3","2","1"],correctAnswer:2,explanation:"Unique non-null values are 'Sci' and 'Arts' = 2."},{id:15,question:"Which clause is used to sort the grouped result set in ascending order of group averages?",options:["GROUP BY ... ASC","ORDER BY AVG(col) ASC","SORT BY","HAVING ASC"],correctAnswer:1,explanation:"Sorting of result sets is always performed by ORDER BY."},{id:16,question:"Can a query group by multiple columns, such as 'GROUP BY Dept, Designation'?",options:["No, SQL only allows single-column grouping","Yes, it groups rows by each unique combination of Dept and Designation","Only if both are numeric","Only in views"],correctAnswer:1,explanation:"Multi-column grouping forms summary groups for each unique tuple of values across the specified columns."},{id:17,question:"What does SUM(Commission) return if all values in Commission are NULL?",options:["0","NULL","Error","-1"],correctAnswer:1,explanation:"When all values in the column are NULL, SUM() returns NULL."},{id:18,question:"What does MAX(EName) return on a string column containing ('Amit', 'Rohan', 'Zara')?",options:["'Amit'","'Zara'","'Rohan'","NULL"],correctAnswer:1,explanation:"'Zara' is alphabetically the highest/last string."},{id:19,question:"In a CBSE 20-mark sample paper on SQL joins, how is Section D structured?",options:["A single 6-mark essay","A 6-mark case study based on 2 related tables with 6 distinct sub-questions (a to f)","A practical viva voce","A python connectivity script"],correctAnswer:1,explanation:"Section D features a multi-table case study with 6 sub-questions carrying 1 mark each."},{id:20,question:"Which keyword connects conditions in a HAVING clause?",options:["WHERE","AND / OR","JOIN","CONNECT"],correctAnswer:1,explanation:"Compound conditions in HAVING are combined using standard logical operators AND and OR."},{id:21,question:"What is the effect of 'HAVING COUNT(*) > 1' on a grouped query?",options:["It discards groups that contain only 1 row or 0 rows","It deletes duplicate rows permanently","It displays only the first row","It creates 1 new table"],correctAnswer:0,explanation:"HAVING COUNT(*) > 1 filters out groups that have 1 or fewer rows."},{id:22,question:"Why does CBSE emphasize understanding Degree and Cardinality in Cartesian Products?",options:["It tests relational algebra fundamentals: Degree adds (C1+C2), Cardinality multiplies (R1*R2)","It is needed for computer networking","Because it is tested in Class 11","It determines the hard drive sector size"],correctAnswer:0,explanation:"Degree arithmetic (addition) and Cardinality arithmetic (multiplication) are fundamental relational concepts."},{id:23,question:"To display total salary paid to each department where total salary > 100000, which query is correct?",options:["SELECT Dept, SUM(Salary) FROM Emp WHERE SUM(Salary) > 100000 GROUP BY Dept;","SELECT Dept, SUM(Salary) FROM Emp GROUP BY Dept HAVING SUM(Salary) > 100000;","SELECT Dept, SUM(Salary) FROM Emp HAVING Salary > 100000;","SELECT Dept, SUM(Salary) FROM Emp GROUP BY Dept WHERE Salary > 100000;"],correctAnswer:1,explanation:"GROUP BY Dept with HAVING SUM(Salary) > 100000 is the correct SQL syntax."},{id:24,question:"In the query 'SELECT D.DeptName, E.EName FROM Dept D, Emp E WHERE D.DeptId = E.DeptId;', what is 'D.DeptId = E.DeptId' called?",options:["The Join Predicate / Condition","The Projection clause","The Grouping clause","The Primary Key definition"],correctAnswer:0,explanation:"It is the join predicate linking the two tables on the common key."},{id:25,question:"Why should students solve all 10 sets of this Sample Question Paper?",options:["To build speed, precision, and confidence in writing error-free 3-mark and 6-mark SQL queries under exam pressure","To avoid learning Python","Because CBSE repeats the exact same questions without change","To skip the practical lab exam"],correctAnswer:0,explanation:"Rigorous practice with 10 varied real-world scenarios develops mastery in SQL syntax and exam time management."}],U=`================================================================================\r
CBSE CLASS 12 COMPUTER SCIENCE (SUBJECT CODE 083)\r
UNIT III: DATABASE MANAGEMENT (20 MARKS)\r
TOPIC 14: SAMPLE QUESTION PAPER (10 SETS · 20 MARKS EACH)\r
GUIDANCE BY: SUKANTA HUI (CODER & ACCOTAX, BARRACKPORE)\r
================================================================================\r
\r
EXAMINATION BLUEPRINT & STRUCTURE (45 MINUTES PER SET · 20 MARKS TOTAL):\r
- Section A: 4 Questions × 1 Mark = 4 Marks (Short answer / MCQs / 1-line syntax)\r
- Section B: 2 Questions × 2 Marks = 4 Marks (Differentiate / Tracing / Error detection)\r
- Section C: 2 Questions × 3 Marks = 6 Marks (SQL query writing from given tables)\r
- Section D: 1 Question × 6 Marks = 6 Marks (Comprehensive Multi-Table Case Study, 6 sub-parts)\r
\r
SCOPE OF SYLLABUS FOR THIS MODULE (TOPICS 0 TO 13 ONLY):\r
- Aggregate Functions: COUNT(*), COUNT(col), COUNT(DISTINCT col), SUM, AVG, MIN, MAX\r
- NULL Handling in Aggregates: All functions except COUNT(*) ignore NULLs\r
- Grouping Data: GROUP BY single & multiple columns, rules for non-aggregated columns\r
- Filtering Groups: The HAVING Clause vs The WHERE Clause\r
- Logical Query Processing: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY\r
- Multi-Table Querying: Cartesian Product (Cross Join), Cardinality (R1*R2) and Degree (C1+C2)\r
- Equi-Joins & Table Aliases: Linking tables on common attributes (WHERE T1.id = T2.id)\r
- Multi-Table Queries: Combining joins with WHERE, GROUP BY, HAVING, and ORDER BY\r
\r
MASTER TEACHER SUKANTA HUI'S GOLDEN RULES FOR 100% MARKS IN AGGREGATES & JOINS:\r
1. Never put aggregate functions (SUM, AVG, MIN, MAX, COUNT) in the WHERE clause; always use HAVING.\r
2. In queries with GROUP BY, ensure every non-aggregated column in the SELECT list appears in GROUP BY.\r
3. To join N tables, you MUST include at least (N - 1) join conditions in the WHERE clause.\r
4. When qualifying columns in multi-table queries, use concise table aliases (e.g. E.DeptId = D.DeptId).\r
5. In Cartesian Products: Degree adds (Columns), Cardinality multiplies (Rows).\r
\r
================================================================================\r
END OF REVISION SHEET · 10 SAMPLE SETS · CODER & ACCOTAX BARRACKPORE\r
================================================================================`;function q(){const[m,h]=s.useState(1),[C,u]=s.useState({}),[o,S]=s.useState(2700),[l,r]=s.useState(!1);s.useEffect(()=>{let a=null;return l&&o>0?a=setInterval(()=>{S(t=>t-1)},1e3):o===0&&r(!1),()=>clearInterval(a)},[l,o]);const i=d.find(a=>a.setId===m)||d[0],N=a=>{u(t=>({...t,[a]:!t[a]}))},p=()=>{r(!1),S(2700)},T=a=>{const t=Math.floor(a/60),n=a%60;return`${t.toString().padStart(2,"0")}:${n.toString().padStart(2,"0")}`};return e.jsxs("div",{className:"dark bg-slate-900 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans",children:[e.jsxs("header",{className:"border-b border-slate-700/60 pb-6",children:[e.jsxs("div",{className:"flex items-center space-x-3 text-sky-400 mb-2",children:[e.jsx(A,{className:"w-7 h-7"}),e.jsx("span",{className:"text-xs font-bold tracking-widest uppercase bg-sky-950/80 px-2.5 py-1 rounded-md border border-sky-800/60",children:"Unit III: Database Management · Module Assessment"})]}),e.jsx("h1",{className:"text-3xl sm:text-4xl font-extrabold text-white tracking-tight",children:"Sample Question Paper (10 Sets · 20 Marks Each)"}),e.jsx("p",{className:"mt-2 text-base text-slate-400 max-w-4xl leading-relaxed",children:"SQL Aggregate Functions, GROUP BY, HAVING & Multi-Table Joins. Complete each timed 45-minute examination paper under rigorous exam conditions with collapsible CBSE model marking schemes."})]}),e.jsx("section",{className:"bg-gradient-to-r from-sky-950/60 via-indigo-950/40 to-slate-900 border border-sky-800/50 rounded-xl p-6",children:e.jsxs("div",{className:"flex items-start space-x-4",children:[e.jsx("div",{className:"w-12 h-12 rounded-full bg-sky-600/30 border border-sky-400/40 flex items-center justify-center flex-shrink-0 text-sky-300 font-bold text-lg",children:"SH"}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx("h2",{className:"text-lg font-bold text-white",children:"Master Teacher Guidance · Sukanta Hui"}),e.jsx("span",{className:"text-xs bg-sky-900/80 text-sky-300 px-2.5 py-0.5 rounded-full border border-sky-700/60",children:"Coder & AccoTax, Barrackpore"})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:'"Module 3 represents the pinnacle of SQL examination questions in CBSE Class 12 Computer Science (083). Aggregate functions combined with GROUP BY and Multi-Table Equi-Joins feature prominently in Section C and the 6-mark Section D Case Study. Solve all 10 sets under the 45-minute countdown timer. Review the marking schemes to verify your join conditions and grouping logic."'})]})]})}),e.jsxs("section",{className:"bg-slate-800/80 border border-slate-700 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-lg",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx(g,{className:"w-6 h-6 text-amber-400 animate-pulse"}),e.jsxs("div",{children:[e.jsx("span",{className:"text-xs uppercase tracking-wider text-slate-400 font-semibold",children:"Timed Mock Test"}),e.jsx("div",{className:"text-3xl font-mono font-bold text-amber-300",children:T(o)})]})]}),e.jsxs("div",{className:"flex items-center space-x-3",children:[l?e.jsxs("button",{onClick:()=>r(!1),className:"flex items-center space-x-2 bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-md shadow-amber-950",children:[e.jsx(y,{className:"w-4 h-4"}),e.jsx("span",{children:"Pause"})]}):e.jsxs("button",{onClick:()=>r(!0),className:"flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-md shadow-emerald-950",children:[e.jsx(I,{className:"w-4 h-4"}),e.jsx("span",{children:"Start Timer"})]}),e.jsxs("button",{onClick:p,className:"flex items-center space-x-2 bg-slate-700 hover:bg-slate-600 text-slate-200 px-4 py-2 rounded-lg font-semibold text-sm transition-all",children:[e.jsx(O,{className:"w-4 h-4"}),e.jsx("span",{children:"Reset (45 min)"})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-lg font-bold text-white flex items-center space-x-2",children:[e.jsx(f,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Select Question Paper Set (10 Sets · 20 Marks Each)"})]}),e.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:["Current: ",i.title]})]}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-5 md:grid-cols-10 gap-2",children:d.map(a=>e.jsxs("button",{onClick:()=>{h(a.setId),u({}),p()},className:`py-2.5 px-3 rounded-lg text-xs font-bold transition-all text-center border ${m===a.setId?"bg-sky-600 text-white border-sky-400 shadow-lg shadow-sky-900/50":"bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700/80 hover:text-white"}`,children:["Set ",a.setId]},a.setId))})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-6",children:[e.jsxs("div",{className:"border-b border-slate-700/80 pb-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("h2",{className:"text-2xl font-extrabold text-white",children:i.title}),e.jsxs("div",{className:"flex items-center space-x-3 text-sm",children:[e.jsxs("span",{className:"bg-sky-950/80 text-sky-300 border border-sky-800 px-3 py-1 rounded-full font-semibold",children:["Time: ",i.timeLimit," Mins"]}),e.jsxs("span",{className:"bg-emerald-950/80 text-emerald-300 border border-emerald-800 px-3 py-1 rounded-full font-semibold",children:["Max Marks: ",i.maxMarks]})]})]}),e.jsxs("p",{className:"mt-2 text-xs text-slate-400 italic",children:["General Instructions: ",i.instructions]})]}),e.jsx("div",{className:"space-y-8",children:i.sections.map((a,t)=>e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-base font-bold text-sky-400 bg-slate-900/80 px-4 py-2 rounded-lg border border-slate-700/80",children:a.sectionName}),e.jsx("div",{className:"space-y-4 pl-1 sm:pl-2",children:a.questions.map(n=>{const E=`${i.setId}_${n.qId}`,c=!!C[E];return e.jsxs("div",{className:"bg-slate-900/90 border border-slate-700/90 rounded-lg p-4 space-y-3 shadow-sm hover:border-slate-600 transition-colors",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"flex items-start space-x-3",children:[e.jsxs("span",{className:"text-xs font-bold font-mono bg-sky-950 text-sky-400 border border-sky-800/60 px-2 py-0.5 rounded mt-0.5",children:["Q",n.qId]}),e.jsx("div",{className:"text-sm text-slate-200 font-medium whitespace-pre-line leading-relaxed",children:n.text})]}),e.jsxs("span",{className:"text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded flex-shrink-0",children:[n.marks,"M"]})]}),e.jsx("div",{className:"pt-2 border-t border-slate-800 flex justify-end",children:e.jsxs("button",{onClick:()=>N(E),className:"flex items-center space-x-1.5 text-xs text-sky-400 hover:text-sky-300 font-semibold py-1 px-2.5 rounded bg-sky-950/40 hover:bg-sky-900/60 border border-sky-800/40 transition-colors",children:[e.jsx("span",{children:c?"Hide Model Solution":"View Model Solution"}),c?e.jsx(D,{className:"w-3.5 h-3.5"}):e.jsx(k,{className:"w-3.5 h-3.5"})]})}),c&&e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded p-4 text-xs font-mono text-emerald-300 whitespace-pre-line leading-relaxed",children:[e.jsxs("div",{className:"text-amber-400 font-bold mb-1 font-sans flex items-center space-x-1",children:[e.jsx(x,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"CBSE Marking Scheme & Solution:"})]}),n.solution]})]},n.qId)})})]},t))})]}),e.jsxs("section",{className:"bg-slate-800/60 border border-slate-700 rounded-xl p-6 space-y-4",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h2",{className:"text-xl font-bold text-white flex items-center space-x-2",children:[e.jsx(b,{className:"w-5 h-5 text-sky-400"}),e.jsx("span",{children:"Download All 10 Sets in Printable Format"})]})}),e.jsx(M,{content:U,filename:"CBSE_Class12_CS_SQL_Aggregates_Joins_Sample_Paper_10_Sets.txt"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center space-x-2 text-white",children:[e.jsx(P,{className:"w-6 h-6 text-indigo-400"}),e.jsx("h2",{className:"text-2xl font-bold",children:"Exam Readiness & Assessment Questions (25 Questions)"})]}),e.jsx(R,{questions:L,title:"SQL Aggregates & Joins Examination Strategy & Marking Nuances"})]})]})}export{q as default};
