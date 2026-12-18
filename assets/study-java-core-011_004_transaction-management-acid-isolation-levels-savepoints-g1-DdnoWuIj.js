import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 5: Durability - Write-Ahead Logs & Crash Recovery\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class DurabilityWriteAheadLogsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: DURABILITY & WRITE-AHEAD LOGGING (WAL) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE WRITE-AHEAD LOGGING (WAL / REDO LOG) MECHANISM:");\r
        System.out.println("  1. User calls conn.commit().");\r
        System.out.println("  2. DB engine writes transaction changes sequentially into the WAL / Redo Log on disk.");\r
        System.out.println("  3. DB engine calls OS 'fsync()' to flush disk cache to non-volatile SSD/HDD.");\r
        System.out.println("  4. DB returns COMMIT SUCCESS to Java client.\\n");\r
\r
        System.out.println(">>> CRASH RECOVERY (ARIES Protocol):");\r
        System.out.println("  - Scenario: Server loses power immediately after step 4.");\r
        System.out.println("  - Upon Reboot:");\r
        System.out.println("    * Analysis Pass : Scans WAL to identify active transactions at time of crash.");\r
        System.out.println("    * Redo Pass     : Replays all committed WAL records forward into table data pages.");\r
        System.out.println("    * Undo Pass     : Rolls back any uncommitted transactions that were in-flight!");\r
        System.out.println("  - RESULT          : 100% Zero Committed Data Loss! 🛡️");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,r=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 5: Durability: Write-Ahead Logs\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS DURABILITY:\r
   - Guarantees that once a transaction has committed, it will remain committed even in the event\r
     of a system crash, power outage, or OS failure.\r
\r
2. KEY MECHANISMS:\r
   - Write-Ahead Logging (WAL in PostgreSQL / Redo Log in MySQL InnoDB / Oracle).\r
   - Checkpointing (flushing dirty RAM pages to disk periodically).\r
   - RAID non-volatile disk storage & replication.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"What is Write-Ahead Logging (WAL) and how does it ensure Durability in database systems?",shortAnswer:"WAL is an append-only logging technique where changes are flushed sequentially to a persistent log file on disk before the main data pages in memory are updated. If the server crashes, the database replays the WAL on startup to restore all committed transactions.",explanation:"Fast sequential disk I/O provides crash recovery guarantees.",hint:"Changes are written sequentially to a log file on disk before committing.",level:"Intermediate",codeExample:"WAL / Redo Log: Append-only disk journal guaranteeing durability."},{question:"What is the purpose of the ARIES crash recovery algorithm during database reboot?",shortAnswer:"It performs three passes: 1. Analysis pass (identifies dirty pages and in-flight transactions), 2. Redo pass (replays committed changes from WAL), and 3. Undo pass (rolls back uncommitted transactions from the time of crash).",explanation:"Standard database recovery algorithm.",hint:"Analysis, Redo (committed work), and Undo (uncommitted work).",level:"Advanced",codeExample:"ARIES Recovery: Analysis → Redo → Undo."}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Durability: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Write-Ahead Logs & Crash Recovery"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The permanent promise: how database engines use Write-Ahead Logging (WAL) and disk fsync() to guarantee committed data survives total power failures."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"DurabilityWriteAheadLogsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transaction & ACID FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:r,title:"Module 011_004 Topic 5: Durability: Write-Ahead Logs",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic5_durability_write_ahead_logs_note.txt"})}),e.jsx(o,{note:"Durability means that once conn.commit() returns, your data is written to non-volatile disk! Even if lightning strikes the server room and kills the power 1 millisecond later, upon reboot the database replays the Write-Ahead Log (WAL) and restores the data! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 6: Managing Transactions in JDBC - The 4-Step Standard Pattern\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.SQLException;\r
\r
public class ManagingTransactionsJdbcOverviewDemo {\r
\r
    public static void executeTransactionTemplate(Connection conn) throws SQLException {\r
        // STEP 1: Capture initial auto-commit and disable auto-commit\r
        boolean previousAutoCommit = conn.getAutoCommit();\r
        conn.setAutoCommit(false);\r
\r
        try {\r
            // STEP 2: Execute multiple DML statements in single transaction\r
            System.out.println("   [TX]: Executing Step 1 (Debit)...");\r
            System.out.println("   [TX]: Executing Step 2 (Credit)...");\r
\r
            // STEP 3: Commit all changes atomically\r
            conn.commit();\r
            System.out.println("   [TX SUCCESS]: Transaction committed permanently! ✅");\r
\r
        } catch (SQLException | RuntimeException ex) {\r
            // STEP 4: Roll back uncommitted changes on error\r
            System.err.println("   [TX ERROR]: Rolling back transaction due to error: " + ex.getMessage());\r
            conn.rollback();\r
            throw ex;\r
        } finally {\r
            // Restore connection auto-commit state for pool reuse\r
            conn.setAutoCommit(previousAutoCommit);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: MANAGING TRANSACTIONS IN JDBC OVERVIEW - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4-STEP TRANSACTION WORKFLOW:");\r
        System.out.println("  1. conn.setAutoCommit(false); // Begin boundary");\r
        System.out.println("  2. pstmt1.executeUpdate(); pstmt2.executeUpdate();");\r
        System.out.println("  3. conn.commit();             // Flush to disk");\r
        System.out.println("  4. catch: conn.rollback();    // Revert upon exception");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 6: Managing Transactions in JDBC\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE TRANSACTION LIFECYCLE:\r
   - 'conn.setAutoCommit(false)' marks the start of a manual transaction.\r
   - 'conn.commit()' flushes all updates executed since the transaction started to disk.\r
   - 'conn.rollback()' discards all updates and releases row locks.\r
\r
2. CONNECTION POOL HYGIENE:\r
   - Always restore 'conn.setAutoCommit(true)' or allow the connection pool to reset state.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"What is the very first method call required to begin a manual transaction on a JDBC Connection?",shortAnswer:"conn.setAutoCommit(false)",explanation:"Tells the JDBC driver not to commit statements automatically after execution.",hint:"conn.setAutoCommit(false)",level:"Beginner",codeExample:"conn.setAutoCommit(false); // Starts manual transaction"},{question:"Why should conn.rollback() be invoked in the catch block if any exception occurs during a multi-statement transaction?",shortAnswer:"To immediately release all held database locks, discard intermediate dirty changes, and prevent accidental commits when the connection is reused.",explanation:"Maintains database atomicity and avoids lock contention.",hint:"Discards intermediate uncommitted changes and releases locks.",level:"Beginner",codeExample:"catch (SQLException e) { conn.rollback(); }"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Managing Transactions in JDBC: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"The 4-Step Standard Pattern"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Transaction lifecycle in pure Java: establishing explicit transaction boundaries using connection.setAutoCommit(false), commit(), and rollback()."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ManagingTransactionsJdbcOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transaction & ACID FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 011_004 Topic 6: Managing Transactions in JDBC",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic6_managing_transactions_jdbc_overview_note.txt"})}),e.jsx(o,{note:"Managing transactions in JDBC is simple when you follow the 4-Step Golden Pattern: 1. Disable auto-commit, 2. Run your SQL statements, 3. Commit in the try block, 4. Rollback in the catch block! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 7: Disabling Auto-Commit - conn.setAutoCommit(false)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.SQLException;\r
\r
public class DisablingAutoCommitDemo {\r
\r
    public static void demonstrateAutoCommitBehavior(Connection conn) throws SQLException {\r
        // Checking current mode:\r
        System.out.println("   [DEFAULT]: conn.getAutoCommit() = " + conn.getAutoCommit());\r
\r
        // Disabling auto-commit:\r
        conn.setAutoCommit(false);\r
        System.out.println("   [MANUAL TX]: conn.getAutoCommit() is now FALSE!");\r
        System.out.println("   - The database server has now implicitly started a transaction.");\r
        System.out.println("   - All subsequent INSERT, UPDATE, DELETE queries will be held uncommitted until conn.commit() is called.");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: DISABLING AUTO-COMMIT - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> AUTO-COMMIT MODES:");\r
        System.out.println("  1. autoCommit = true  (Default): Every statement commits on execution. Zero rollback capability!");\r
        System.out.println("  2. autoCommit = false (Manual): Statements accumulate into a transaction until commit() or rollback().");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 7: Disabling Auto-Commit\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT 'setAutoCommit(false)' DOES:\r
   - Sends 'START TRANSACTION' or 'BEGIN' (or changes session variable) on the database engine.\r
   - Puts the connection in explicit manual transaction mode.\r
\r
2. PERFORMANCE BENEFIT:\r
   - Grouping 1,000 INSERT statements under one 'setAutoCommit(false)' reduces disk fsync operations\r
     from 1,000 times to ONCE at commit time, resulting in a 50x speedup!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"Why does batch inserting 10,000 rows with auto-commit disabled run significantly faster than with auto-commit enabled?",shortAnswer:"Because with auto-commit enabled, the database engine must perform an expensive disk fsync and Write-Ahead Log commit for every single row (10,000 disk syncs), whereas with auto-commit disabled, the database flushes all 10,000 rows in a single batch fsync at commit time.",explanation:"Drastically minimizes disk I/O bottlenecks.",hint:"Flushes disk write-ahead logs once at commit rather than 10,000 individual times.",level:"Intermediate",codeExample:"conn.setAutoCommit(false); // 1 commit fsync instead of 10,000"},{question:"What happens if a query is executed when auto-commit is false and the program terminates normally without calling commit() or rollback()?",shortAnswer:"The transaction is implicitly aborted and rolled back by the database server when the connection socket is closed.",explanation:"Uncommitted transactions are never saved without an explicit commit.",hint:"The database rolls back uncommitted changes upon connection closure.",level:"Beginner",codeExample:"No commit() called → Changes discarded on disconnect."}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Disabling Auto-Commit: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"conn.setAutoCommit(false)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Controlling transaction boundaries: how disabling auto-commit signals the JDBC driver and database engine to group subsequent SQL statements into a single unit."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"DisablingAutoCommitDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transaction & ACID FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 011_004 Topic 7: Disabling Auto-Commit",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic7_disabling_auto_commit_note.txt"})}),e.jsx(o,{note:"By default, JDBC operates in auto-commit mode where every single statement is its own micro-transaction! Calling setAutoCommit(false) is the ONLY way to execute multi-statement business transactions in pure Java! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 8: Committing Transactions - connection.commit()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.PreparedStatement;\r
import java.sql.SQLException;\r
\r
public class CommittingTransactionsDemo {\r
\r
    public static void processScholarshipDistribution(Connection conn, int studentId, double amount) throws SQLException {\r
        conn.setAutoCommit(false); // Begin transaction\r
\r
        String debitAcademyFund = "UPDATE academy_funds SET balance = balance - ? WHERE center = 'Barrackpore'";\r
        String creditStudent    = "UPDATE students SET scholarship = scholarship + ? WHERE student_id = ?";\r
\r
        try (PreparedStatement ps1 = conn.prepareStatement(debitAcademyFund);\r
             PreparedStatement ps2 = conn.prepareStatement(creditStudent)) {\r
\r
            // Step 1: Debit academy treasury\r
            ps1.setDouble(1, amount);\r
            ps1.executeUpdate();\r
\r
            // Step 2: Credit student scholarship\r
            ps2.setDouble(1, amount);\r
            ps2.setInt(2, studentId);\r
            ps2.executeUpdate();\r
\r
            // Step 3: COMMIT FLUSH\r
            conn.commit();\r
            System.out.println("   [SUCCESS]: Scholarship distributed and transaction committed!");\r
\r
        } catch (SQLException ex) {\r
            conn.rollback();\r
            throw ex;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: COMMITTING TRANSACTIONS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHAT HAPPENS DURING conn.commit():");\r
        System.out.println("  1. Flushes modified buffer pages into Write-Ahead Log (WAL) on disk.");\r
        System.out.println("  2. Releases all Exclusive Locks (X-Locks) held on modified rows.");\r
        System.out.println("  3. Makes changes permanently visible to other database users.");\r
        System.out.println("  4. Starts a new empty transaction automatically for the connection.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 8: Committing Transactions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT 'commit()' DOES:\r
   - Persists all SQL changes executed since the last commit or rollback.\r
   - Releases all held database locks.\r
\r
2. PITFALL:\r
   - Calling 'commit()' when auto-commit is enabled (true) throws 'SQLException: Can't call commit when autocommit=true'\r
     in many JDBC drivers!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"What happens if an application calls connection.commit() while auto-commit is still set to true?",shortAnswer:"The JDBC driver may throw a java.sql.SQLException (e.g. 'Can't call commit when autocommit=true' in MySQL/Oracle) or ignore it as a no-op.",explanation:"Always call conn.setAutoCommit(false) before invoking commit().",hint:"Throws java.sql.SQLException on many drivers.",level:"Beginner",codeExample:"conn.setAutoCommit(false); // Required before conn.commit()"},{question:"What happens to locks held on database rows when connection.commit() executes?",shortAnswer:"All shared and exclusive row locks acquired during the transaction are immediately released by the database engine, allowing other concurrent transactions to access those rows.",explanation:"Releasing locks terminates lock contention.",hint:"All acquired database locks are immediately released.",level:"Intermediate",codeExample:"commit() → Releases X-Locks on updated rows."}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Committing Transactions: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"connection.commit()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Flushing mutations: writing changes permanently to database tables, releasing row and table locks, and finalizing state transitions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"CommittingTransactionsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transaction & ACID FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 011_004 Topic 8: Committing Transactions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic8_committing_transactions_note.txt"})}),e.jsx(o,{note:"When you call connection.commit(), the database writes your changes to disk and releases all locks held on the rows! If you forget to call commit(), all your updates will be lost when the connection closes! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 9: Rolling Back Transactions - connection.rollback()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.SQLException;\r
\r
public class RollingBackTransactionsDemo {\r
\r
    public static void demonstrateRollbackPattern(Connection conn) throws SQLException {\r
        conn.setAutoCommit(false);\r
\r
        try {\r
            // Simulated business failure:\r
            System.out.println("   [TX]: Executing database update...");\r
            boolean validationFailed = true;\r
\r
            if (validationFailed) {\r
                throw new IllegalStateException("Insufficient funds in treasury account!");\r
            }\r
\r
            conn.commit();\r
\r
        } catch (Exception ex) {\r
            System.err.println("   [ROLLBACK]: Transaction failed (" + ex.getMessage() + ") -> Rolling back changes...");\r
            // Discard all changes made in this transaction:\r
            conn.rollback();\r
            System.out.println("   [ROLLBACK COMPLETE]: Database restored to initial state! 🛡️");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: ROLLING BACK TRANSACTIONS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE ANATOMY OF A ROLLBACK:");\r
        System.out.println("  1. Database engine uses Undo Logs / Rollback Segments to reverse all row modifications.");\r
        System.out.println("  2. Newly inserted rows are removed.");\r
        System.out.println("  3. Updated columns are restored to original snapshot values.");\r
        System.out.println("  4. All exclusive locks are released.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 9: Rolling Back Transactions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT 'rollback()' DOES:\r
   - Undoes all changes made in the current transaction.\r
   - Releases any database locks currently held by the Connection.\r
\r
2. CATCH BLOCK BEST PRACTICE:\r
   - Catch BOTH 'SQLException' AND 'RuntimeException' (or 'Exception') to ensure rollback executes\r
     even on unexpected runtime logic errors (e.g. 'NullPointerException')!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"Why should catch blocks in transaction managers catch general Exception rather than only SQLException?",shortAnswer:"Because a business logic exception (such as NullPointerException, IllegalArgumentException, or a custom DomainException) could be thrown after database updates have executed. If only SQLException is caught, the transaction would remain un-rolled-back in an inconsistent state.",explanation:"Ensures rollback is triggered on all failure conditions.",hint:"Prevents business logic runtime exceptions from leaving uncommitted transactions hanging.",level:"Intermediate",codeExample:"catch (Exception e) { conn.rollback(); throw e; }"},{question:"What internal database structure does the database engine use to undo changes during a rollback?",shortAnswer:"The Undo Log (or Rollback Segment), which records the inverse operations needed to restore original data values.",explanation:"Maintains before-images of modified data blocks.",hint:"Undo Log (Rollback Segment).",level:"Intermediate",codeExample:"Database Undo Log restores pre-image data pages."}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Rolling Back Transactions: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"connection.rollback()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Reverting aborted work: discarding uncommitted changes, releasing deadlocks, and restoring data integrity in exception handling blocks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"RollingBackTransactionsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transaction & ACID FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:C,title:"Module 011_004 Topic 9: Rolling Back Transactions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic9_rolling_back_transactions_note.txt"})}),e.jsx(o,{note:"When an exception strikes, conn.rollback() is your safety net! It tells the database: undo every change I just made and restore the table to the exact state before the transaction began! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"}));export{j as T,I as a,D as b,N as c,L as d};
