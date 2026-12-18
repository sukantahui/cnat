import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
 * Topic 5: PreparedStatement Performance - Plan Caching & Benchmark\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class PreparedStatementPerformanceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: PREPAREDSTATEMENT PERFORMANCE & PLAN CACHING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHY PREPAREDSTATEMENT RUNS 10x TO 50x FASTER IN BATCHES:");\r
        System.out.println("  1. STATEMENT (Uncached SQL String Parsing):");\r
        System.out.println("     - For 10,000 INSERT statements:");\r
        System.out.println("     - 10,000 Lexical SQL parse passes + 10,000 AST trees + 10,000 B-Tree optimizer calculations.");\r
        System.out.println("     - High database CPU spike and lock contention.\\n");\r
\r
        System.out.println("  2. PREPAREDSTATEMENT (Plan Cache Reuse):");\r
        System.out.println("     - Pre-compiles SQL template ONCE (1 parse pass + 1 optimizer plan).");\r
        System.out.println("     - Reuses same plan for all 10,000 rows!");\r
        System.out.println("     - Reduces DB CPU load by over 80%!\\n");\r
\r
        System.out.println(">>> CLIENT-SIDE STATEMENT CACHING (HikariCP / MySQL):");\r
        System.out.println("  - Driver property: 'cachePrepStmts=true&prepStmtCacheSize=250&prepStmtCacheSqlLimit=2048'");\r
        System.out.println("  - Keeps PreparedStatement instances cached in client RAM across multiple getConnection() calls!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
Topic 5: PreparedStatement Performance\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE TWO LEVELS OF STATEMENT CACHING:\r
   - Level 1 (Database Server) : Statement Plan Cache stores compiled binary query execution plans.\r
   - Level 2 (Client Driver/Pool) : Connection Pool (HikariCP) caches 'PreparedStatement' wrapper objects.\r
\r
2. DRIVER OPTIMIZATION FLAGS (MySQL Connector/J):\r
   - 'cachePrepStmts=true'\r
   - 'prepStmtCacheSize=250'\r
   - 'prepStmtCacheSqlLimit=2048'\r
   - 'useServerPrepStmts=true'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"What are the two caching layers that accelerate PreparedStatement executions in enterprise systems?",shortAnswer:"1. Server-side Query Plan Caching (where the database engine caches the parsed execution plan), and 2. Client-side PreparedStatement Caching (where the JDBC driver or connection pool like HikariCP reuses PreparedStatement object wrappers across leases).",explanation:"Maximizes throughput and minimizes CPU utilization on both sides.",hint:"Server-side Query Plan cache and Client-side PreparedStatement pool cache.",level:"Intermediate",codeExample:"config.addDataSourceProperty('cachePrepStmts', 'true');"},{question:"What MySQL JDBC connection property enables client-side statement caching?",shortAnswer:"cachePrepStmts=true (typically configured alongside prepStmtCacheSize=250 and prepStmtCacheSqlLimit=2048).",explanation:"Standard production performance tuning flag for MySQL and MariaDB.",hint:"cachePrepStmts=true",level:"Intermediate",codeExample:"jdbc:mysql://localhost/db?cachePrepStmts=true&prepStmtCacheSize=250"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_002 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SQL Safety & PreparedStatements"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["PreparedStatement Performance: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Plan Caching & Benchmark"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Maximizing throughput: query execution plan caching, CPU utilization reduction, and batching parameter sets."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"PreparedStatementPerformanceDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"SQL Statements & Injection FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 011_002 Topic 5: PreparedStatement Performance",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_002_topic5_preparedstatement_performance_note.txt"})}),e.jsx(a,{note:"When inserting 10,000 student records, Statement forces the database to parse 10,000 SQL strings! PreparedStatement parses ONCE, reusing the query execution plan 10,000 times! That is a 10x to 50x throughput gain! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
 * Topic 6: Why String Concatenation is Forbidden - OWASP Security Guidelines\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class ZeroToleranceSqlConcatenationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: ZERO TOLERANCE FOR SQL STRING CONCATENATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 FATAL RISKS OF SQL STRING CONCATENATION:");\r
        System.out.println("  1. TOTAL VULNERABILITY TO SQLi  : OWASP Top 10 Security Vulnerability #1.");\r
        System.out.println("  2. DATABASE PLAN CACHE FLOODING : Every unique string creates a new un-reusable query plan, exhausting database RAM!");\r
        System.out.println("  3. DATE / TIMEZONE FORMAT BUGS  : String formatted dates ('2026-08-27') break across international database locales!\\n");\r
\r
        System.out.println(">>> ENTERPRISE STATIC ANALYSIS & COMPLIANCE:");\r
        System.out.println("  - SonarQube Rule: 'java:S2077 - SQL queries should not be vulnerable to injection attacks'");\r
        System.out.println("  - PCI-DSS & HIPAA Compliance explicitly mandate parameterized queries for all financial and medical data.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
Topic 6: Zero-Tolerance SQL Concatenation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY STATIC ANALYSIS TOOLS FLAG CONCATENATION:\r
   - Tools like SonarQube, SpotBugs, and Snyk treat any '+' concatenation inside 'executeQuery()'\r
     as a Critical Blocker Security Vulnerability.\r
\r
2. SECURITY STANDARD:\r
   - OWASP (Open Web Application Security Project) rule:\r
     "Use of Prepared Statements (with Parameterized Queries) is the primary defense."\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"Why does string concatenation in SQL queries degrade database memory and plan cache performance even if no hacker attacks the application?",shortAnswer:"Because every query with different literal values produces a unique SQL string (e.g. 'WHERE id = 101' vs 'WHERE id = 102'). The database treats each as an entirely new query, generating thousands of unique query plans that flood and exhaust the database server's Plan Cache memory.",explanation:"Known as Plan Cache Pollution.",hint:"Floods the database Plan Cache with thousands of single-use execution plans.",level:"Intermediate",codeExample:"WHERE id = 101 vs WHERE id = 102 → Two separate query plans in cache!"},{question:"What is the primary defense recommended by OWASP for preventing SQL Injection in Java?",shortAnswer:"Parameterized queries using java.sql.PreparedStatement or ORM query parameters.",explanation:"OWASP Proactive Controls: Parameterize Queries.",hint:"Parameterized queries with PreparedStatement.",level:"Beginner",codeExample:"OWASP Primary Defense: Parameterized Queries (PreparedStatements)."}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_002 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SQL Safety & PreparedStatements"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why String Concatenation is Forbidden: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"OWASP Security Guidelines"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Zero-tolerance policy: analyzing why code reviewers and automated scanners (SonarQube, Checkmarx) reject string-interpolated SQL statements."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ZeroToleranceSqlConcatenationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"SQL Statements & Injection FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 011_002 Topic 6: Zero-Tolerance SQL Concatenation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_002_topic6_zero_tolerance_sql_concatenation_note.txt"})}),e.jsx(a,{note:"In corporate software engineering, submitting code with string concatenation in SQL is an automatic code review failure! Automated security scanners will block your pull request instantly! Always use PreparedStatement! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
 * Topic 7: Executing CRUD Operations with PreparedStatement\r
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
public class CrudOperationsPreparedStatementDemo {\r
\r
    // 1. CREATE (INSERT):\r
    public static int createStudent(Connection conn, int id, String name, String course) throws SQLException {\r
        String sql = "INSERT INTO students (student_id, name, course) VALUES (?, ?, ?)";\r
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
            pstmt.setInt(1, id);\r
            pstmt.setString(2, name);\r
            pstmt.setString(3, course);\r
            return pstmt.executeUpdate();\r
        }\r
    }\r
\r
    // 2. READ (SELECT):\r
    public static void readStudent(Connection conn, int id) throws SQLException {\r
        String sql = "SELECT student_id, name, course FROM students WHERE student_id = ?";\r
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
            pstmt.setInt(1, id);\r
            try (ResultSet rs = pstmt.executeQuery()) {\r
                if (rs.next()) {\r
                    System.out.println("   [FOUND]: " + rs.getInt("student_id") + " - " + rs.getString("name"));\r
                }\r
            }\r
        }\r
    }\r
\r
    // 3. UPDATE:\r
    public static int updateStudentCourse(Connection conn, int id, String newCourse) throws SQLException {\r
        String sql = "UPDATE students SET course = ? WHERE student_id = ?";\r
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
            pstmt.setString(1, newCourse);\r
            pstmt.setInt(2, id);\r
            return pstmt.executeUpdate();\r
        }\r
    }\r
\r
    // 4. DELETE:\r
    public static int deleteStudent(Connection conn, int id) throws SQLException {\r
        String sql = "DELETE FROM students WHERE student_id = ?";\r
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
            pstmt.setInt(1, id);\r
            return pstmt.executeUpdate();\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: CRUD OPERATIONS WITH PREPAREDSTATEMENT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> CRUD TEMPLATES ESTABLISHED:");\r
        System.out.println("  - CREATE : INSERT INTO students (...) VALUES (?, ?, ?)");\r
        System.out.println("  - READ   : SELECT ... FROM students WHERE student_id = ?");\r
        System.out.println("  - UPDATE : UPDATE students SET course = ? WHERE student_id = ?");\r
        System.out.println("  - DELETE : DELETE FROM students WHERE student_id = ?");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
Topic 7: CRUD Operations with PreparedStatement\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CRUD SUMMARY:\r
   - CREATE → 'pstmt.executeUpdate()' (Returns 1 on successful insert).\r
   - READ   → 'pstmt.executeQuery()'   (Returns ResultSet; iterate with 'rs.next()').\r
   - UPDATE → 'pstmt.executeUpdate()' (Returns count of updated rows).\r
   - DELETE → 'pstmt.executeUpdate()' (Returns count of deleted rows).\r
\r
2. IDEMPOTENCY:\r
   - Updates and Deletes return '0' if no matching rows met the WHERE criteria.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"What integer value does pstmt.executeUpdate() return when an UPDATE or DELETE query matches zero rows in the database?",shortAnswer:"It returns 0, indicating that the query executed successfully on the database server, but zero rows met the WHERE condition criteria.",explanation:"Does not throw an exception; returns 0 rows affected.",hint:"Returns 0.",level:"Beginner",codeExample:"int rows = pstmt.executeUpdate(); // 0 if no matching records found"},{question:"Why should each CRUD method encapsulate its PreparedStatement inside a try-with-resources statement?",shortAnswer:"To guarantee that the PreparedStatement is closed immediately upon completing the operation, preventing statement handle leaks in the underlying database connection.",explanation:"Ensures prompt statement resource deallocation.",hint:"Guarantees PreparedStatement closure and prevents statement handle leaks.",level:"Beginner",codeExample:"try (PreparedStatement ps = conn.prepareStatement(sql)) { ... }"}];function E(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_002 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SQL Safety & PreparedStatements"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Executing CRUD Operations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"INSERT, SELECT, UPDATE & DELETE"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The 4 fundamental database operations: building complete, parameterized, production-ready CRUD routines with PreparedStatement."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"CrudOperationsPreparedStatementDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"SQL Statements & Injection FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:S,title:"Module 011_002 Topic 7: CRUD Operations with PreparedStatement",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_002_topic7_crud_operations_preparedstatement_note.txt"})}),e.jsx(a,{note:"CRUD is the backbone of all software applications — Create (INSERT), Read (SELECT), Update (UPDATE), and Delete (DELETE)! Here is the standard production template for all four operations! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
 * Topic 8: Retrieving Auto-Generated Keys - Statement.RETURN_GENERATED_KEYS\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.PreparedStatement;\r
import java.sql.ResultSet;\r
import java.sql.SQLException;\r
import java.sql.Statement;\r
\r
public class RetrievingAutoGeneratedKeysDemo {\r
\r
    public static long insertStudentAndGetGeneratedId(Connection conn, String name, String center) throws SQLException {\r
        String sql = "INSERT INTO students (name, center) VALUES (?, ?)";\r
\r
        // Requesting generated keys during statement preparation:\r
        try (PreparedStatement pstmt = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {\r
            pstmt.setString(1, name);\r
            pstmt.setString(2, center);\r
\r
            int affectedRows = pstmt.executeUpdate();\r
            if (affectedRows == 0) {\r
                throw new SQLException("Creating student failed, no rows affected.");\r
            }\r
\r
            // Fetching generated key ResultSet:\r
            try (ResultSet generatedKeys = pstmt.getGeneratedKeys()) {\r
                if (generatedKeys.next()) {\r
                    long generatedId = generatedKeys.getLong(1);\r
                    System.out.println("   [SUCCESS]: Student inserted! Generated Primary Key ID = " + generatedId);\r
                    return generatedId;\r
                } else {\r
                    throw new SQLException("Creating student failed, no ID obtained.");\r
                }\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: RETRIEVING AUTO-GENERATED KEYS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3-STEP PATTERN FOR AUTO-INCREMENT KEYS:");\r
        System.out.println("  1. Prepare statement with flag : conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);");\r
        System.out.println("  2. Execute update              : pstmt.executeUpdate();");\r
        System.out.println("  3. Read key from ResultSet     : try (ResultSet rs = pstmt.getGeneratedKeys()) { rs.next(); long id = rs.getLong(1); }\\n");\r
\r
        System.out.println(">>> WHY SECONDARY SELECT IS DANGEROUS:");\r
        System.out.println("  - Running 'SELECT MAX(id)' or 'SELECT LAST_INSERT_ID()' in concurrent environments");\r
        System.out.println("    leads to race conditions where you get another thread's generated ID!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
Topic 8: Retrieving Auto-Generated Keys\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. AUTO-GENERATED KEY CONTRACT:\r
   - Pass 'Statement.RETURN_GENERATED_KEYS' to 'conn.prepareStatement()'.\r
   - Call 'pstmt.getGeneratedKeys()' immediately after 'pstmt.executeUpdate()'.\r
\r
2. KEY RETRIEVAL FORMAT:\r
   - 'getGeneratedKeys()' returns a standard 'ResultSet'.\r
   - The generated key is at column index 1 ('rs.getLong(1)').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,T=[{question:"What parameter must be passed to conn.prepareStatement() to enable auto-generated primary key retrieval?",shortAnswer:"Statement.RETURN_GENERATED_KEYS (e.g. conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)).",explanation:"Informs the driver to return server-generated identity keys.",hint:"Statement.RETURN_GENERATED_KEYS",level:"Beginner",codeExample:"PreparedStatement ps = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);"},{question:"Why is calling 'SELECT MAX(id)' after an insert dangerous in multi-threaded production environments?",shortAnswer:"Because in a concurrent system, another thread or process could insert a newer record between your INSERT and your SELECT, returning another user's generated ID (a critical race condition bug).",explanation:"getGeneratedKeys() is scoped strictly to the current connection session.",hint:"Causes race conditions with concurrent transactions returning the wrong ID.",level:"Intermediate",codeExample:"Anti-pattern: SELECT MAX(id) FROM students;"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_002 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SQL Safety & PreparedStatements"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Retrieving Auto-Generated Keys: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Statement.RETURN_GENERATED_KEYS"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Capturing identity IDs: fetching auto-increment and SEQUENCE generated primary keys after INSERT without executing secondary SELECT queries."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"RetrievingAutoGeneratedKeysDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"SQL Statements & Injection FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 011_002 Topic 8: Retrieving Auto-Generated Keys",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_002_topic8_retrieving_auto_generated_keys_note.txt"})}),e.jsx(a,{note:"When inserting a record with an AUTO_INCREMENT id, don't run a second query like SELECT MAX(id)! Tell JDBC: conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS) and call pstmt.getGeneratedKeys()! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
 * Topic 9: The CallableStatement Interface - Stored Procedures & Functions\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.CallableStatement;\r
import java.sql.Connection;\r
import java.sql.SQLException;\r
import java.sql.Types;\r
\r
public class CallableStatementInterfaceDemo {\r
\r
    public static void executeStoredProcedure(Connection conn, int studentId) throws SQLException {\r
        // Standard JDBC escape syntax for Stored Procedures:\r
        String procedureSql = "{call get_student_fee_summary(?, ?, ?)}";\r
\r
        try (CallableStatement cstmt = conn.prepareCall(procedureSql)) {\r
            // 1. Setting IN parameter (Parameter 1):\r
            cstmt.setInt(1, studentId);\r
\r
            // 2. Registering OUT parameters (Parameters 2 and 3):\r
            cstmt.registerOutParameter(2, Types.VARCHAR); // Student Name (OUT)\r
            cstmt.registerOutParameter(3, Types.DOUBLE);  // Total Due (OUT)\r
\r
            // 3. Executing the stored procedure:\r
            cstmt.execute();\r
\r
            // 4. Reading OUT parameter values:\r
            String studentName = cstmt.getString(2);\r
            double totalDue    = cstmt.getDouble(3);\r
\r
            System.out.println("   [PROCEDURE RESULT]: Student: " + studentName + " | Balance Due: ₹" + totalDue);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: THE CALLABLESTATEMENT INTERFACE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 JDBC CALL ESCAPE SYNTAX VARIATIONS:");\r
        System.out.println("  1. Procedure with no return value : {call procedure_name(?, ?)}");\r
        System.out.println("  2. Function with return value     : {? = call function_name(?, ?)}");\r
        System.out.println("  3. Procedure with no arguments    : {call procedure_name}\\n");\r
\r
        System.out.println(">>> PARAMETER MODES:");\r
        System.out.println("  - IN    : Passed from Java into the stored procedure (bound via setInt/setString).");\r
        System.out.println("  - OUT   : Calculated by procedure and returned to Java (registered via registerOutParameter).");\r
        System.out.println("  - INOUT : Passed from Java, mutated by procedure, and returned to Java.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_002: PreparedStatements, CallableStatements & SQL Safety\r
Topic 9: CallableStatement Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS CALLABLESTATEMENT:\r
   - Interface extending 'java.sql.PreparedStatement'.\r
   - Used to execute SQL Stored Procedures and Functions.\r
\r
2. JDBC ESCAPE SYNTAX:\r
   - Standard: '{call procedure_name(?, ?)}'\r
   - Function: '{? = call function_name(?)}' (First '?' is the return value).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,A=[{question:"What is the standard JDBC escape syntax used to invoke a database stored procedure with CallableStatement?",shortAnswer:"{call procedure_name(?, ?, ...)}",explanation:"The curly braces indicate standard JDBC escape syntax translated by vendor drivers.",hint:"{call procedure_name(?, ?)}",level:"Beginner",codeExample:"CallableStatement cs = conn.prepareCall('{call enroll_student(?, ?)}');"},{question:"How do you invoke a database stored Function that returns a value using CallableStatement?",shortAnswer:"Using the syntax '{? = call function_name(?)}', where the first placeholder (?) represents the return value registered as an OUT parameter.",explanation:"Register placeholder 1 via registerOutParameter() to capture the function return value.",hint:"{? = call function_name(?)}",level:"Intermediate",codeExample:"cstmt = conn.prepareCall('{? = call get_discount(?)}'); cstmt.registerOutParameter(1, Types.DOUBLE);"}];function R(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_002 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SQL Safety & PreparedStatements"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The CallableStatement Interface: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Stored Procedures & Functions"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Database procedural logic: calling stored procedures and user-defined functions using standard JDBC escape syntax {call procedure_name(?, ?)}."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"CallableStatementInterfaceDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"SQL Statements & Injection FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:C,title:"Module 011_002 Topic 9: CallableStatement Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_002_topic9_callablestatement_interface_note.txt"})}),e.jsx(a,{note:"CallableStatement extends PreparedStatement and lets you invoke database Stored Procedures and Functions using the standard JDBC escape syntax: {call calculate_student_discount(?, ?, ?)}! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));export{j as T,I as a,v as b,L as c,D as d};
