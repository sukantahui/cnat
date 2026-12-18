import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
 * Topic 0: Executing Queries with Statement - executeQuery vs executeUpdate vs execute\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.ResultSet;\r
import java.sql.SQLException;\r
import java.sql.Statement;\r
\r
public class StatementExecutionMethodsDemo {\r
\r
    public static void demonstrateExecutionMethods(Connection conn) throws SQLException {\r
        try (Statement stmt = conn.createStatement()) {\r
\r
            // 1. executeQuery(sql): Used strictly for SELECT statements -> Returns ResultSet\r
            String selectSql = "SELECT student_id, name FROM students WHERE center = 'Barrackpore'";\r
            try (ResultSet rs = stmt.executeQuery(selectSql)) {\r
                while (rs.next()) {\r
                    System.out.println("   [SELECT]: ID: " + rs.getInt("student_id") + " | Name: " + rs.getString("name"));\r
                }\r
            }\r
\r
            // 2. executeUpdate(sql): Used for INSERT, UPDATE, DELETE, or DDL -> Returns int (affected rows count)\r
            String updateSql = "UPDATE students SET status = 'ACTIVE' WHERE center = 'Barrackpore'";\r
            int affectedRows = stmt.executeUpdate(updateSql);\r
            System.out.println("   [UPDATE]: Rows affected = " + affectedRows);\r
\r
            // 3. execute(sql): Generic execution -> Returns boolean (true if ResultSet, false if update count)\r
            boolean isResultSet = stmt.execute("SELECT COUNT(*) FROM students");\r
            if (isResultSet) {\r
                try (ResultSet rsCount = stmt.getResultSet()) {\r
                    if (rsCount.next()) System.out.println("   [COUNT]: Total students = " + rsCount.getInt(1));\r
                }\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: STATEMENT EXECUTION METHODS (QUERY vs UPDATE) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 STATEMENT METHODS COMPARISON:");\r
        System.out.println("  1. stmt.executeQuery(sql)  -> Returns ResultSet (SELECT only).");\r
        System.out.println("  2. stmt.executeUpdate(sql) -> Returns int (INSERT, UPDATE, DELETE row count).");\r
        System.out.println("  3. stmt.execute(sql)       -> Returns boolean (Generic execution).\\n");\r
\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
Topic 0: Statement Execution Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 3 METHODS OF 'java.sql.Statement':\r
   - 'ResultSet executeQuery(String sql)' : SELECT queries returning tabular data.\r
   - 'int executeUpdate(String sql)'       : DML (INSERT/UPDATE/DELETE) or DDL (CREATE/DROP) returning row count.\r
   - 'boolean execute(String sql)'        : Dynamic execution returning true if result is ResultSet.\r
\r
2. PITFALL TO AVOID:\r
   - Calling 'executeQuery()' with an UPDATE statement throws 'SQLException: No ResultSet was produced'.\r
   - Calling 'executeUpdate()' with a SELECT statement throws 'SQLException: A result was returned when none was expected'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"What happens if you execute an INSERT statement using statement.executeQuery('INSERT INTO...')?",shortAnswer:"The JDBC driver throws a java.sql.SQLException because executeQuery() requires the database to return a tabular ResultSet, which DML statements (INSERT/UPDATE/DELETE) do not produce.",explanation:"Always use executeUpdate() for DML operations.",hint:"Throws java.sql.SQLException because no ResultSet is returned.",level:"Beginner",codeExample:"stmt.executeQuery('INSERT...'); // Throws SQLException!"},{question:"What does the boolean return value of statement.execute(sql) signify?",shortAnswer:"It returns true if the first result generated by the SQL command is a ResultSet (which can be retrieved via stmt.getResultSet()), or false if it is an update count or there are no results (which can be retrieved via stmt.getUpdateCount()).",explanation:"Enables handling dynamic SQL and stored procedures returning multiple results.",hint:"Returns true if result is a ResultSet, false if update count.",level:"Intermediate",codeExample:"boolean isRS = stmt.execute(sql); if (isRS) ResultSet rs = stmt.getResultSet();"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_002 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SQL Safety & PreparedStatements"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Executing Queries with Statement: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"executeQuery vs executeUpdate vs execute"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The 3 execution methods of java.sql.Statement: returning ResultSets for SELECT, row counts for DML/DDL, and handling multiple result sets."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"StatementExecutionMethodsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"SQL Statements & Injection FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 011_002 Topic 0: Statement Execution Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_002_topic0_statement_execution_methods_note.txt"})}),e.jsx(r,{note:"Statement has 3 execution methods: executeQuery() for SELECT queries returning a ResultSet, executeUpdate() for INSERT/UPDATE/DELETE returning affected rows, and execute() for dynamic SQL! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
 * Topic 1: Anatomy of SQL Injection - String Concatenation Vulnerabilities\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class AnatomySqlInjectionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: ANATOMY OF SQL INJECTION ATTACK - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. INSECURE CODE WRITTEN BY NAIVE DEVELOPER:\r
        String userInputName = "admin' OR '1'='1"; // Malicious attacker payload\r
        String userPassword  = "any_password";\r
\r
        // Insecure String Concatenation:\r
        String vulnerableSql = "SELECT * FROM users WHERE username = '" + userInputName + "' AND password = '" + userPassword + "'";\r
\r
        System.out.println(">>> 1. VULNERABLE GENERATED SQL QUERY STRING:");\r
        System.out.println("  " + vulnerableSql + "\\n");\r
\r
        System.out.println(">>> 2. HOW THE DATABASE INTERPRETS THIS QUERY:");\r
        System.out.println("  - Because ('1'='1') is ALWAYS TRUE, the WHERE condition evaluates to TRUE for all rows!");\r
        System.out.println("  - The database returns the first user (System Administrator!) without checking password!");\r
        System.out.println("  - Attacker logs in with full administrative privileges! 🚨\\n");\r
\r
        System.out.println(">>> 3. WORSE ATTACK PAYLOAD (Destructive Data Drop):");\r
        String destructivePayload = "admin'; DROP TABLE students; --";\r
        String destructiveSql = "SELECT * FROM users WHERE username = '" + destructivePayload + "'";\r
        System.out.println("  " + destructiveSql);\r
        System.out.println("  - Attacker wipes out the entire students database table! 💥");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
Topic 1: Anatomy of SQL Injection\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS SQL INJECTION (SQLi):\r
   - Occurs when untrusted user input is directly concatenated into a dynamic SQL string.\r
   - The SQL parser on the database engine cannot distinguish between the developer's SQL commands\r
     and the user's data payload, treating user data as executable SQL commands!\r
\r
2. COMMON ATTACK VECTORS:\r
   - Authentication Bypass : '' OR '1'='1'\r
   - Data Exfiltration     : '' UNION SELECT credit_card_num FROM orders --'\r
   - Database Destruction  : '; DROP TABLE students; --'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"Why does dynamic string concatenation in SQL queries lead to SQL Injection vulnerabilities?",shortAnswer:"Because string concatenation merges executable SQL code structure with user data into a single string. The database SQL parser interprets attacker-supplied characters (such as single quotes and boolean operators) as SQL syntax commands rather than plain text data.",explanation:"Allows attackers to modify the Abstract Syntax Tree (AST) of the SQL query.",hint:"The database parser treats user input as executable SQL syntax.",level:"Beginner",codeExample:"'admin' OR '1'='1' → Changes boolean logic of the query."},{question:"What is the industry-standard defense in Java to prevent 100% of SQL Injection attacks?",shortAnswer:"Using java.sql.PreparedStatement with parameterized query placeholders (?), which sends the SQL template to the database parser separately from the data values.",explanation:"Ensures user input is always treated strictly as literal data.",hint:"Using PreparedStatement with parameter placeholders (?).",level:"Beginner",codeExample:"PreparedStatement ps = conn.prepareStatement('SELECT * FROM users WHERE name = ?');"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_002 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SQL Safety & PreparedStatements"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Anatomy of SQL Injection: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"String Concatenation Vulnerabilities"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The #1 web vulnerability: how unchecked string interpolation in SQL queries allows attackers to bypass authentication and alter query structure."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"AnatomySqlInjectionDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"SQL Statements & Injection FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 011_002 Topic 1: Anatomy of SQL Injection",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_002_topic1_anatomy_sql_injection_note.txt"})}),e.jsx(r,{note:"SQL Injection is the most devastating security vulnerability in software history! Never concatenate user input into SQL strings! If an attacker inputs admin' OR '1'='1, they bypass your login completely! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
 * Topic 2: The PreparedStatement Interface - Parameterized SQL\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.PreparedStatement;\r
import java.sql.ResultSet;\r
import java.sql.SQLException;\r
\r
public class PreparedStatementInterfaceDemo {\r
\r
    public static void executeSecureQuery(Connection conn, String inputName) throws SQLException {\r
        // Parameterized SQL query with '?' placeholder:\r
        String sql = "SELECT student_id, name, course, fees_paid FROM students WHERE name = ?";\r
\r
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
            // Binding parameter safely (1-based index):\r
            pstmt.setString(1, inputName);\r
\r
            try (ResultSet rs = pstmt.executeQuery()) {\r
                while (rs.next()) {\r
                    System.out.println("   [STUDENT FOUND]: ID=" + rs.getInt("student_id") + \r
                                       ", Name=" + rs.getString("name") + \r
                                       ", Course=" + rs.getString("course"));\r
                }\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: THE PREPAREDSTATEMENT INTERFACE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> KEY ADVANTAGES OF PREPAREDSTATEMENT OVER STATEMENT:");\r
        System.out.println("  1. 100% IMMUNE TO SQL INJECTION : Data values are transported via binary protocol; never parsed as SQL!");\r
        System.out.println("  2. PRE-COMPILED QUERY PLANS     : Database parses and optimizes execution plan ONCE; reuses for 10,000 queries!");\r
        System.out.println("  3. STRICT TYPE SAFETY           : setInt(), setString(), setTimestamp() enforce explicit data typing!");\r
        System.out.println("  4. STREAMLINED BINARY TRANSFER  : Efficient transmission of BLOBs, CLOBs, and byte arrays.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
Topic 2: The PreparedStatement Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS PREPAREDSTATEMENT:\r
   - Interface extending 'java.sql.Statement'.\r
   - Represents a pre-compiled SQL statement executed multiple times with different parameter values.\r
\r
2. PARAMETER INDEXING RULE:\r
   - Parameter placeholders ('?') use **1-BASED INDEXING** (the first '?' is index 1, second is index 2).\r
   - Passing index 0 throws 'SQLException: Parameter index out of range'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"What index number corresponds to the first parameter placeholder (?) in a PreparedStatement?",shortAnswer:"Index 1 (JDBC parameters use 1-based indexing, not 0-based indexing).",explanation:"Passing 0 causes java.sql.SQLException: Parameter index out of range.",hint:"Index 1 (1-based indexing).",level:"Beginner",codeExample:"pstmt.setString(1, 'Swadeep'); // 1st placeholder is index 1"},{question:"Why does PreparedStatement prevent SQL injection even if an attacker passes malicious characters like quotes or boolean operators?",shortAnswer:"Because the SQL query template is pre-compiled by the database engine before parameter values are sent. Parameter values are sent separately as pure literal data values over the binary wire protocol and are never evaluated as SQL command syntax.",explanation:"Separation of command syntax from data values.",hint:"The database pre-compiles query structure separately from data values.",level:"Intermediate",codeExample:"pstmt.setString(1, 'admin' OR '1'='1'); // Treated literally as a username string!"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_002 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SQL Safety & PreparedStatements"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The PreparedStatement Interface: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.sql.PreparedStatement"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Parameterized, pre-compiled SQL execution: separating SQL command structure from user data to achieve ironclad security and high performance."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"PreparedStatementInterfaceDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"SQL Statements & Injection FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:S,title:"Module 011_002 Topic 2: The PreparedStatement Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_002_topic2_preparedstatement_interface_note.txt"})}),e.jsx(r,{note:"PreparedStatement is the superhero of JDBC! It extends Statement and introduces parameterized queries with question marks ('SELECT * FROM users WHERE id = ?')! It is fast, type-safe, and 100% immune to SQL injection! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
 * Topic 3: How PreparedStatement Works - Placeholders & DB Pre-Compilation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class HowPreparedStatementWorksDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: HOW PREPAREDSTATEMENT WORKS UNDER THE HOOD - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 2-PHASE PREPAREDSTATEMENT EXECUTION PROTOCOL:");\r
        System.out.println("  PHASE 1: PRE-COMPILATION (conn.prepareStatement(sql)):");\r
        System.out.println("           - App sends: 'SELECT * FROM students WHERE center = ? AND fees > ?'");\r
        System.out.println("           - Database engine parses syntax, validates table/column names, checks permissions,");\r
        System.out.println("             generates cost-based B-Tree index scan execution plan, and stores it in Plan Cache!");\r
        System.out.println("           - Returns Statement Handle ID to client.\\n");\r
\r
        System.out.println("  PHASE 2: PARAMETER BINDING & EXECUTION (pstmt.executeQuery()):");\r
        System.out.println("           - App binds: [1 -> "Barrackpore", 2 -> 4000.0]");\r
        System.out.println("           - App sends ONLY binary data values alongside the Statement Handle ID.");\r
        System.out.println("           - Database engine runs the cached execution plan immediately with zero re-parsing!\\n");\r
\r
        System.out.println(">>> RESULT: Blistering speed and zero possibility of SQL injection!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,E=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
Topic 3: How PreparedStatement Works\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE SERVER-SIDE PREPARED STATEMENT PROTOCOL:\r
   - Supported natively in MySQL, PostgreSQL, Oracle, and MS SQL Server.\r
   - Command 'COM_STMT_PREPARE' prepares the statement on the server.\r
   - Command 'COM_STMT_EXECUTE' executes the prepared statement with new parameter values.\r
\r
2. REUSABILITY:\r
   - In a loop inserting 10,000 rows, the SQL syntax is parsed and compiled ONCE instead of 10,000 times!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,T=[{question:"What operations does the database engine perform during the prepareStatement() call before executeQuery() is invoked?",shortAnswer:"The database parses SQL syntax, verifies schema objects and user permissions, optimizes the query execution plan (index selection), and stores the pre-compiled plan in the server's Statement Plan Cache.",explanation:"Pre-compiles the query structure prior to receiving parameter data.",hint:"Parses syntax, checks permissions, generates execution plan, and caches it.",level:"Intermediate",codeExample:"conn.prepareStatement(sql) → Generates & caches DB execution plan."},{question:"Why does re-executing the same PreparedStatement inside a loop with different parameter values provide a massive performance boost?",shortAnswer:"Because the database avoids repeating expensive SQL string parsing, AST generation, and query plan optimization for every iteration, reusing the pre-compiled execution plan with only the new parameter values.",explanation:"Drastically reduces database CPU and latency.",hint:"Reuses the cached query execution plan across all loop iterations.",level:"Beginner",codeExample:"for (Student s : list) { pstmt.setInt(1, s.id); pstmt.executeUpdate(); }"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_002 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SQL Safety & PreparedStatements"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["How PreparedStatement Works: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Placeholders & DB Pre-Compilation"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Under the hood: the 2-phase execution protocol — sending parameterized templates for server-side compilation and streaming bound data values."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"HowPreparedStatementWorksDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"SQL Statements & Injection FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:E,title:"Module 011_002 Topic 3: How PreparedStatement Works",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_002_topic3_how_preparedstatement_works_note.txt"})}),e.jsx(r,{note:"Here is the secret of PreparedStatement: Phase 1 sends the SQL template to the DB to create a Query Execution Plan. Phase 2 sends only the parameter data packets! The database never has to re-parse the query! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
 * Topic 4: Setting Parameters Safely - Type-Safe Binding & setNull()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.PreparedStatement;\r
import java.sql.SQLException;\r
import java.sql.Timestamp;\r
import java.sql.Types;\r
import java.time.Instant;\r
\r
public class SettingParametersSafelyDemo {\r
\r
    public static void insertStudentRecord(Connection conn, int id, String name, Double scholarship, String email) throws SQLException {\r
        String sql = "INSERT INTO students (student_id, name, scholarship, email, enrolled_at) VALUES (?, ?, ?, ?, ?)";\r
\r
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
            // 1. Primitive Int binding:\r
            pstmt.setInt(1, id);\r
\r
            // 2. String binding:\r
            pstmt.setString(2, name);\r
\r
            // 3. Nullable Double binding:\r
            if (scholarship != null) {\r
                pstmt.setDouble(3, scholarship);\r
            } else {\r
                pstmt.setNull(3, Types.DOUBLE); // Explicit SQL NULL typing!\r
            }\r
\r
            // 4. Nullable String binding:\r
            if (email != null) {\r
                pstmt.setString(4, email);\r
            } else {\r
                pstmt.setNull(4, Types.VARCHAR);\r
            }\r
\r
            // 5. Java Timestamp / Instant binding:\r
            pstmt.setTimestamp(5, Timestamp.from(Instant.now()));\r
\r
            System.out.println("   [PREPARED]: All 5 parameters bound type-safely!");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: SETTING PARAMETERS SAFELY & setNull() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> KEY PARAMETER BINDING METHODS:");\r
        System.out.println("  - pstmt.setInt(1, 101);");\r
        System.out.println("  - pstmt.setString(2, "Swadeep Paul");");\r
        System.out.println("  - pstmt.setDouble(3, 4500.50);");\r
        System.out.println("  - pstmt.setBoolean(4, true);");\r
        System.out.println("  - pstmt.setTimestamp(5, Timestamp.from(Instant.now()));");\r
        System.out.println("  - pstmt.setNull(6, java.sql.Types.VARCHAR); // For SQL NULLs!\\n");\r
\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
Topic 4: Setting Parameters Safely\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TYPE-SAFE BINDING METHODS:\r
   - 'setInt(int idx, int x)'\r
   - 'setLong(int idx, long x)'\r
   - 'setString(int idx, String x)'\r
   - 'setDouble(int idx, double x)'\r
   - 'setDate(int idx, java.sql.Date d)'\r
   - 'setTimestamp(int idx, java.sql.Timestamp ts)'\r
   - 'setNull(int idx, int sqlType)'\r
\r
2. SQL NULL HANDLING:\r
   - Always use 'setNull(index, Types.<SQL_TYPE>)' to avoid dialect-specific type coercion bugs!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,N=[{question:"How do you bind a SQL NULL value into a PreparedStatement parameter placeholder?",shortAnswer:"Using the pstmt.setNull(int parameterIndex, int sqlType) method, passing the parameter index and the corresponding constant from java.sql.Types (e.g. pstmt.setNull(3, Types.VARCHAR)).",explanation:"Ensures database engines correctly bind NULL to strongly typed columns.",hint:"pstmt.setNull(index, Types.TYPE_CONSTANT)",level:"Beginner",codeExample:"pstmt.setNull(2, java.sql.Types.VARCHAR);"},{question:"What happens if you bind a java.time.Instant or LocalDateTime to a JDBC parameter in modern JDBC 4.2+?",shortAnswer:"JDBC 4.2 introduced direct support for java.time types using pstmt.setObject(index, localDateTime), eliminating the need to manually convert to java.sql.Timestamp.",explanation:"Modern JDBC 4.2+ natively understands JSR-310 java.time API.",hint:"pstmt.setObject(index, localDateTime)",level:"Intermediate",codeExample:"pstmt.setObject(1, LocalDateTime.now());"}];function R(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_002 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SQL Safety & PreparedStatements"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Setting Parameters Safely: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Type-Safe Binding & setNull()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Strict typing: binding integers, strings, doubles, dates, timestamps, and handling SQL NULL values using Types.VARCHAR."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"SettingParametersSafelyDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"SQL Statements & Injection FAQs",questions:N})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 011_002 Topic 4: Setting Parameters Safely",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_002_topic4_setting_parameters_safely_note.txt"})}),e.jsx(r,{note:"When binding null values in PreparedStatement, never pass null directly to setString()! Use setNull(index, java.sql.Types.VARCHAR) to tell the database exactly what SQL column type is being set to null! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));export{v as T,P as a,I as b,C as c,D as d};
