import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 15: 3. Phantom Read - Row Insertion & Range Scan Anomalies\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class PhantomReadAnomalyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: PHANTOM READ ANOMALY - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE PHANTOM READ COLLISION:");\r
        System.out.println("  Time T1 (Tx 1): SELECT * FROM students WHERE center = 'Barrackpore'; -> Returns 10 student rows.");\r
        System.out.println("  Time T2 (Tx 2): INSERT INTO students (name, center) VALUES ('Rohan Sen', 'Barrackpore');");\r
        System.out.println("  Time T3 (Tx 2): COMMIT; (Tx 2 insert is now committed!)");\r
        System.out.println("  Time T4 (Tx 1): SELECT * FROM students WHERE center = 'Barrackpore'; -> Returns 11 student rows!");\r
        System.out.println("  Time T5 (Result): A 'Phantom' 11th row appeared out of nowhere inside the SAME transaction! 👻\\n");\r
\r
        System.out.println(">>> NON-REPEATABLE READ VS PHANTOM READ:");\r
        System.out.println("  - Non-Repeatable Read : Modifies EXISTING row data (UPDATE).");\r
        System.out.println("  - Phantom Read        : Changes TOTAL ROW COUNT in range search (INSERT / DELETE).\\n");\r
\r
        System.out.println(">>> THE REMEDY:");\r
        System.out.println("  - Set isolation level to TRANSACTION_SERIALIZABLE (or rely on MySQL InnoDB Next-Key Locks).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 15: Phantom Read Anomaly\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A PHANTOM READ:\r
   - Occurs when Transaction A executes a range query (e.g. 'WHERE age > 18'), and Transaction B\r
     inserts or deletes rows matching that predicate and commits.\r
   - When Transaction A re-executes the range query, new 'phantom' rows appear or vanish.\r
\r
2. PREVENTION:\r
   - ANSI SQL specifies 'TRANSACTION_SERIALIZABLE' to prevent Phantom Reads.\r
   - (Note: MySQL InnoDB also prevents phantom reads in REPEATABLE READ using Next-Key Gap Locks).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"How does a Phantom Read differ from a Non-Repeatable Read?",shortAnswer:"A Non-Repeatable Read occurs when existing rows are updated with new values. A Phantom Read occurs on predicate range queries when newly inserted or deleted rows appear or disappear in subsequent queries, changing the set or count of matching rows.",explanation:"Range scan insertions vs single row updates.",hint:"Non-Repeatable Read = modified existing rows; Phantom Read = newly inserted/deleted rows in range query.",level:"Intermediate",codeExample:"Phantom Read: 10 rows on 1st query → 11 rows on 2nd query."},{question:"Which standard ANSI SQL isolation level is guaranteed to prevent Phantom Reads?",shortAnswer:"Connection.TRANSACTION_SERIALIZABLE",explanation:"Applies predicate range locks or strict serializable snapshot isolation.",hint:"TRANSACTION_SERIALIZABLE.",level:"Beginner",codeExample:"conn.setTransactionIsolation(Connection.TRANSACTION_SERIALIZABLE);"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["3. Phantom Read: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Row Insertion & Range Scan Anomalies"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The phantom rows: analyzing how Transaction A re-executes a range scan query and discovers newly inserted matching rows committed by Transaction B."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"PhantomReadAnomalyDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transaction & ACID FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 011_004 Topic 15: Phantom Read Anomaly",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic15_phantom_read_anomaly_note.txt"})}),e.jsx(r,{note:"A Phantom Read happens on range queries! If you query SELECT count(*) WHERE center = 'Barrackpore' and get 10 students, and another user commits an INSERT of a new Barrackpore student, running the exact same count query returns 11! A phantom student appeared! — Sukanta Hui"})]})}const b=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 16: The 4 Standard Isolation Levels - ANSI SQL & JDBC Matrix\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
\r
public class IsolationLevelsMatrixOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: THE 4 ISOLATION LEVELS IN JDBC - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE COMPLETE JDBC TRANSACTION ISOLATION MATRIX:");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  ISOLATION CONSTANT               VALUE  DIRTY READ  NON-REPEATABLE  PHANTOM  THROUGHPUT");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  TRANSACTION_READ_UNCOMMITTED     1      YES         YES             YES      MAXIMUM");\r
        System.out.println("  TRANSACTION_READ_COMMITTED       2      NO          YES             YES      HIGH (Default: Postgres/Oracle)");\r
        System.out.println("  TRANSACTION_REPEATABLE_READ      4      NO          NO              YES*     MEDIUM (Default: MySQL)");\r
        System.out.println("  TRANSACTION_SERIALIZABLE         8      NO          NO              NO       LOWEST");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  *Note: MySQL InnoDB also prevents Phantoms in REPEATABLE_READ via Next-Key locks!\\n");\r
\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 16: Isolation Levels Matrix Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JDBC CONSTANTS (in 'java.sql.Connection'):\r
   - 'Connection.TRANSACTION_READ_UNCOMMITTED' (1)\r
   - 'Connection.TRANSACTION_READ_COMMITTED'   (2)\r
   - 'Connection.TRANSACTION_REPEATABLE_READ'  (4)\r
   - 'Connection.TRANSACTION_SERIALIZABLE'     (8)\r
   - 'Connection.TRANSACTION_NONE'             (0 - No transaction support)\r
\r
2. CONFIGURATION METHOD:\r
   - 'conn.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"What integer constant represents TRANSACTION_READ_COMMITTED in java.sql.Connection?",shortAnswer:"2 (Connection.TRANSACTION_READ_COMMITTED == 2).",explanation:"Standard JDBC isolation constant value.",hint:"2",level:"Beginner",codeExample:"int level = Connection.TRANSACTION_READ_COMMITTED; // 2"},{question:"What is the default isolation level in PostgreSQL and Oracle vs MySQL InnoDB?",shortAnswer:"PostgreSQL and Oracle default to TRANSACTION_READ_COMMITTED. MySQL InnoDB defaults to TRANSACTION_REPEATABLE_READ.",explanation:"Essential knowledge when migrating enterprise database schemas.",hint:"Postgres/Oracle = READ COMMITTED; MySQL InnoDB = REPEATABLE READ.",level:"Intermediate",codeExample:"PostgreSQL: READ COMMITTED | MySQL: REPEATABLE READ"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The 4 Standard Isolation Levels: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ANSI SQL & JDBC Matrix"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Choosing the right balance: comparing the 4 isolation levels across Dirty Read, Non-Repeatable Read, Phantom Read, and concurrent performance."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"IsolationLevelsMatrixOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transaction & ACID FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 011_004 Topic 16: 4 Standard Isolation Levels Matrix",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic16_isolation_levels_matrix_overview_note.txt"})}),e.jsx(r,{note:"The 4 isolation levels are like security checkpoints: Level 1 (READ_UNCOMMITTED) has no guards; Level 2 (READ_COMMITTED) checks tickets at entry; Level 3 (REPEATABLE_READ) reserves your private seat; and Level 4 (SERIALIZABLE) locks the entire stadium for one person at a time! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 17: 1. TRANSACTION_READ_UNCOMMITTED - Maximum Speed & Zero Locks\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.SQLException;\r
\r
public class TransactionReadUncommittedDemo {\r
\r
    public static void configureTelemetryQuery(Connection conn) throws SQLException {\r
        // Configuring lowest isolation for high-speed metric polling:\r
        conn.setTransactionIsolation(Connection.TRANSACTION_READ_UNCOMMITTED);\r
        System.out.println("   [ISOLATION]: Set to TRANSACTION_READ_UNCOMMITTED (1).");\r
        System.out.println("   - Readers will not block writers; writers will not block readers.");\r
        System.out.println("   - Allows dirty reads for approximate analytics (e.g. active student count).");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 17: TRANSACTION_READ_UNCOMMITTED - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHEN TO USE READ_UNCOMMITTED:");\r
        System.out.println("  1. High-frequency telemetry dashboards (Approximate live active user count).");\r
        System.out.println("  2. Logging and metrics counters where absolute 100% precision is not required.");\r
        System.out.println("  3. Avoiding lock contention when reporting queries run on write-heavy OLTP databases.\\n");\r
\r
        System.out.println(">>> WHEN NEVER TO USE:");\r
        System.out.println("  - Financial transactions, banking, e-commerce checkout, inventory counts!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 17: TRANSACTION_READ_UNCOMMITTED\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CHARACTERISTICS:\r
   - Lowest level of isolation.\r
   - Transactions can see uncommitted data changes made by other concurrent transactions.\r
   - Zero shared lock contention.\r
\r
2. VULNERABILITIES:\r
   - Suffers Dirty Reads, Non-Repeatable Reads, and Phantom Reads.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,A=[{question:"In what production scenario is TRANSACTION_READ_UNCOMMITTED appropriate?",shortAnswer:"For high-frequency analytical queries, telemetry monitoring, or approximate counter aggregation where dirty reads do not impact correctness and preventing read locks on write-heavy tables is paramount.",explanation:"Avoids interfering with write-heavy transactional tables.",hint:"Approximate analytics and telemetry dashboards where absolute precision is not critical.",level:"Intermediate",codeExample:"conn.setTransactionIsolation(Connection.TRANSACTION_READ_UNCOMMITTED);"},{question:"Does TRANSACTION_READ_UNCOMMITTED acquire shared read locks on tables in traditional locking databases?",shortAnswer:"No, queries under READ UNCOMMITTED do not acquire shared locks, allowing them to read rows without waiting for concurrent transactions to finish writing.",explanation:"Eliminates read lock wait times at the expense of data freshness guarantees.",hint:"No shared read locks are acquired.",level:"Intermediate",codeExample:"Zero read lock contention."}];function E(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 17"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["1. TRANSACTION_READ_UNCOMMITTED: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Maximum Speed & Zero Locks"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Dirty reads allowed: the fastest, lowest-isolation level used for high-frequency telemetry, metrics aggregation, and dirty cache counters."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"TransactionReadUncommittedDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transaction & ACID FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:T,title:"Module 011_004 Topic 17: TRANSACTION_READ_UNCOMMITTED",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic17_transaction_read_uncommitted_note.txt"})}),e.jsx(r,{note:"TRANSACTION_READ_UNCOMMITTED gives maximum speed because it doesn't acquire read locks! It is dangerous for money transfers, but perfect for approximate metrics like counting video views or live user telemetry! — Sukanta Hui"})]})}const _=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 18: 2. TRANSACTION_READ_COMMITTED - The Industry Standard\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.SQLException;\r
\r
public class TransactionReadCommittedDemo {\r
\r
    public static void configureReadCommitted(Connection conn) throws SQLException {\r
        conn.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);\r
        System.out.println("   [ISOLATION]: Configured to TRANSACTION_READ_COMMITTED (2).");\r
        System.out.println("   - 100% Protected against Dirty Reads.");\r
        System.out.println("   - Each SQL statement sees a fresh snapshot of committed data.");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 18: TRANSACTION_READ_COMMITTED - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> HOW READ COMMITTED OPERATES UNDER MVCC (PostgreSQL / Oracle):");\r
        System.out.println("  1. STATEMENT SNAPSHOTS:");\r
        System.out.println("     - Every single SELECT query creates a NEW snapshot of all data committed up to that instant.");\r
        System.out.println("  2. DIRTY READ IMMUNITY:");\r
        System.out.println("     - If Tx 1 modifies a row without committing, Tx 2 sees the PREVIOUS committed version.");\r
        System.out.println("  3. NON-REPEATABLE READS POSSIBLE:");\r
        System.out.println("     - If Tx 1 commits an update between Tx 2's first and second SELECT, Tx 2 will see the new value.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 18: TRANSACTION_READ_COMMITTED\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE GUARANTEE:\r
   - A query only reads data that was committed before the query began.\r
   - Prevents Dirty Reads completely.\r
\r
2. STATEMENT SNAPSHOT VS TRANSACTION SNAPSHOT:\r
   - In READ COMMITTED, each SELECT statement within the transaction takes a fresh snapshot of data!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"Why is TRANSACTION_READ_COMMITTED the default isolation level in enterprise databases like PostgreSQL and Oracle?",shortAnswer:"Because it provides the ideal balance between high concurrency throughput and data safety: it completely eliminates dangerous dirty reads while avoiding the heavy locking or serialization aborts of higher isolation levels.",explanation:"The default benchmark for transactional web architectures.",hint:"Optimal balance of high concurrency throughput and eliminating dirty reads.",level:"Intermediate",codeExample:"Default in PostgreSQL, Oracle, and MS SQL Server."},{question:"Under TRANSACTION_READ_COMMITTED, how does MVCC determine which row version a query should read?",shortAnswer:"The query reads the newest committed row version whose committing transaction ID is less than or equal to the current statement snapshot's transaction timestamp.",explanation:"Uses transaction visibility maps without acquiring read locks.",hint:"Reads the newest row version committed before the current statement began.",level:"Advanced",codeExample:"MVCC statement snapshot reads latest committed tuple."}];function R(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 18"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["2. TRANSACTION_READ_COMMITTED: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"The Industry Standard"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Preventing dirty reads: the enterprise default in PostgreSQL and Oracle that ensures transactions only observe committed data snapshots."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"TransactionReadCommittedDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transaction & ACID FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:x,title:"Module 011_004 Topic 18: TRANSACTION_READ_COMMITTED",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic18_transaction_read_committed_note.txt"})}),e.jsx(r,{note:"TRANSACTION_READ_COMMITTED is the gold standard for web applications! It guarantees you will never read uncommitted dirty garbage, while keeping concurrency very high! It is the default in PostgreSQL, Oracle, and Microsoft SQL Server! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"})),N=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 19: 3. TRANSACTION_REPEATABLE_READ - Consistent Transaction Snapshots\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.SQLException;\r
\r
public class TransactionRepeatableReadDemo {\r
\r
    public static void configureRepeatableRead(Connection conn) throws SQLException {\r
        conn.setTransactionIsolation(Connection.TRANSACTION_REPEATABLE_READ);\r
        System.out.println("   [ISOLATION]: Set to TRANSACTION_REPEATABLE_READ (4).");\r
        System.out.println("   - 100% Protected against Dirty Reads and Non-Repeatable Reads.");\r
        System.out.println("   - Snapshot is created on FIRST read and remains constant for the entire transaction lifetime!");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 19: TRANSACTION_REPEATABLE_READ - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> READ COMMITTED VS REPEATABLE READ UNDER MVCC:");\r
        System.out.println("  - READ COMMITTED   : Creates a new snapshot for EVERY INDIVIDUAL SQL STATEMENT.");\r
        System.out.println("  - REPEATABLE READ  : Creates a single snapshot at the START of the transaction;");\r
        System.out.println("                       re-uses that exact same snapshot for ALL statements in the transaction!\\n");\r
\r
        System.out.println(">>> MYSQL INNODB NEXT-KEY LOCKING:");\r
        System.out.println("  - In MySQL InnoDB, REPEATABLE_READ also locks index gaps (Next-Key Locks),");\r
        System.out.println("    preventing Phantom Reads as well!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,I=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 19: TRANSACTION_REPEATABLE_READ\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TRANSACTION-LEVEL SNAPSHOT:\r
   - Re-reading the same row multiple times within the transaction is guaranteed to return identical data.\r
   - Prevents Dirty Reads and Non-Repeatable Reads.\r
\r
2. DEFAULT IN MYSQL INNODB:\r
   - MySQL uses 'REPEATABLE READ' as its default isolation level.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"How does REPEATABLE_READ ensure that reading the same row multiple times returns identical data?",shortAnswer:"In MVCC databases, it creates a single consistent snapshot timestamp when the transaction performs its first read, reusing that exact snapshot for all subsequent queries so modifications committed by other transactions are hidden.",explanation:"Anchors visibility to the initial transaction read snapshot.",hint:"Reuses the transaction's initial snapshot timestamp for all queries.",level:"Intermediate",codeExample:"conn.setTransactionIsolation(Connection.TRANSACTION_REPEATABLE_READ);"},{question:"What is the default isolation level of the MySQL InnoDB storage engine?",shortAnswer:"TRANSACTION_REPEATABLE_READ",explanation:"MySQL defaults to Repeatable Read with Next-Key locking.",hint:"TRANSACTION_REPEATABLE_READ.",level:"Beginner",codeExample:"MySQL InnoDB Default: REPEATABLE READ"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 19"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["3. TRANSACTION_REPEATABLE_READ: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Consistent Transaction Snapshots"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Immutable views: preventing dirty and non-repeatable reads by anchoring query snapshots to the start of the transaction (MySQL InnoDB default)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:N,title:"TransactionRepeatableReadDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transaction & ACID FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:I,title:"Module 011_004 Topic 19: TRANSACTION_REPEATABLE_READ",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic19_transaction_repeatable_read_note.txt"})}),e.jsx(r,{note:"With TRANSACTION_REPEATABLE_READ, your entire transaction freezes time! Even if 1,000 other users commit updates to the database while your transaction is running, every SELECT in your transaction will see the EXACT same snapshot! — Sukanta Hui"})]})}const f=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{b as T,M as a,_ as b,v as c,f as d};
