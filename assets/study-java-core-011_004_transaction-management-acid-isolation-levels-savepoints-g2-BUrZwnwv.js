import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 10: Resetting Auto-Commit - Connection Pool Hygiene\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.SQLException;\r
\r
public class ResettingAutoCommitHygieneDemo {\r
\r
    public static void executeWithPoolHygiene(Connection conn) throws SQLException {\r
        boolean originalAutoCommit = conn.getAutoCommit();\r
        try {\r
            conn.setAutoCommit(false); // Set manual transaction\r
\r
            // Perform transaction work...\r
            System.out.println("   [TX]: Transaction work completed.");\r
\r
            conn.commit();\r
        } catch (Exception ex) {\r
            conn.rollback();\r
            throw ex;\r
        } finally {\r
            // CRUCIAL: Always restore original auto-commit state before closing/returning to pool!\r
            try {\r
                conn.setAutoCommit(originalAutoCommit);\r
                System.out.println("   [HYGIENE]: Restored auto-commit to: " + originalAutoCommit);\r
            } catch (SQLException ex) {\r
                System.err.println("   [HYGIENE WARNING]: Failed to restore autoCommit: " + ex.getMessage());\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: RESETTING AUTO-COMMIT & POOL HYGIENE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHY POOL HYGIENE IS CRITICAL:");\r
        System.out.println("  1. Leaked Transaction State: If thread A returns a connection with autoCommit=false,");\r
        System.out.println("     thread B borrowing that connection will run queries thinking they auto-commit, but they won't!");\r
        System.out.println("  2. Leaked Row Locks: Active transaction state locks database rows indefinitely!\\n");\r
\r
        System.out.println(">>> HIKARICP DEFENSE-IN-DEPTH:");\r
        System.out.println("  - HikariCP automatically resets auto-commit and executes rollback() on dirty connections upon close(),");\r
        System.out.println("    logging a warning: 'Resetting autocommit to true on connection...'");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 10: Resetting Auto-Commit Hygiene\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE GOLDEN HYGIENE RULE:\r
   - Always restore the connection's original auto-commit status in a 'finally' block.\r
\r
2. CONNECTION POOL CONTAMINATION:\r
   - Never allow uncommitted transactions or altered session parameters to leak across pooled connections!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"What bug occurs if a connection with autoCommit=false is returned to a connection pool without being reset?",shortAnswer:"The next application thread that borrows the connection will execute queries assuming standard auto-commit behavior, but the statements will remain uncommitted in a silent, open transaction, causing missing data updates and lock contention.",explanation:"Known as Connection State Contamination.",hint:"Subsequent threads execute queries that never commit automatically.",level:"Intermediate",codeExample:"conn.setAutoCommit(true); // Always restore in finally block"},{question:"How does HikariCP handle a connection returned to the pool with an active uncommitted transaction?",shortAnswer:"HikariCP detects the dirty transaction state, issues an automatic rollback() to discard uncommitted work and release locks, resets auto-commit to true, and logs a warning message.",explanation:"Built-in safety net in modern enterprise connection pools.",hint:"Automatically rolls back uncommitted work, resets auto-commit, and logs a warning.",level:"Intermediate",codeExample:"HikariCP auto-rollback on dirty connection close."}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Resetting Auto-Commit: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Connection Pool Hygiene"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Preventing state leakage: why resetting auto-commit to true in a finally block is mandatory before returning connections to connection pools."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:r,title:"ResettingAutoCommitHygieneDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Transaction & ACID FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 011_004 Topic 10: Resetting Auto-Commit Hygiene",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic10_resetting_autocommit_hygiene_note.txt"})}),e.jsx(o,{note:"When using a connection pool like HikariCP, returning a connection with setAutoCommit(false) still active is like leaving a borrowed car with the engine running in reverse! Always restore setAutoCommit(true) in a finally block! — Sukanta Hui"})]})}const f=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 11: Savepoints for Partial Rollbacks - java.sql.Savepoint\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.PreparedStatement;\r
import java.sql.SQLException;\r
import java.sql.Savepoint;\r
\r
public class SavepointsPartialRollbacksDemo {\r
\r
    public static void executeNestedSavepointDemo(Connection conn) throws SQLException {\r
        conn.setAutoCommit(false); // Manual transaction\r
\r
        try {\r
            // STEP 1: Mandatory core transaction operation\r
            System.out.println("   [TX]: Creating Student Profile (Swadeep Paul)...");\r
\r
            // STEP 2: Establish a SAVEPOINT before optional operation\r
            Savepoint hostelBookingSavepoint = conn.setSavepoint("HOSTEL_BOOKING_POINT");\r
            System.out.println("   [SAVEPOINT]: Created checkpoint: " + hostelBookingSavepoint.getSavepointName());\r
\r
            try {\r
                // STEP 3: Attempt optional operation (e.g. Hostel Room Allocation)\r
                System.out.println("   [TX]: Attempting optional hostel room allocation...");\r
                boolean hostelRoomsFull = true;\r
\r
                if (hostelRoomsFull) {\r
                    throw new SQLException("Hostel is completely full!");\r
                }\r
\r
            } catch (SQLException ex) {\r
                // STEP 4: PARTIAL ROLLBACK - Roll back ONLY to savepoint!\r
                System.err.println("   [PARTIAL ROLLBACK]: Hostel failed (" + ex.getMessage() + ") -> Rolling back hostel only!");\r
                conn.rollback(hostelBookingSavepoint);\r
                // Student Profile is STILL INTACT and NOT rolled back!\r
            }\r
\r
            // STEP 5: Finalize and commit parent transaction\r
            conn.commit();\r
            System.out.println("   [TX SUCCESS]: Student Profile committed successfully without hostel!");\r
\r
        } catch (Exception ex) {\r
            conn.rollback(); // Complete rollback if core profile fails\r
            throw ex;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: SAVEPOINTS & PARTIAL ROLLBACKS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> KEY METHODS OF java.sql.Savepoint:");\r
        System.out.println("  1. Savepoint sp = conn.setSavepoint();            // Anonymous savepoint");\r
        System.out.println("  2. Savepoint sp = conn.setSavepoint("CHECKPOINT"); // Named savepoint");\r
        System.out.println("  3. conn.rollback(sp);                             // Roll back to checkpoint only");\r
        System.out.println("  4. conn.releaseSavepoint(sp);                     // Frees savepoint resources from server");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 11: Savepoints for Partial Rollbacks\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A SAVEPOINT:\r
   - A bookmark/checkpoint within an active transaction.\r
   - Allows rolling back a portion of the transaction without aborting the entire unit of work.\r
\r
2. LIFECYCLE:\r
   - 'conn.setSavepoint()' / 'conn.setSavepoint(String name)'\r
   - 'conn.rollback(Savepoint sp)'\r
   - 'conn.releaseSavepoint(Savepoint sp)'\r
   - All savepoints are automatically released when the transaction commits or completely rolls back.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"What is the purpose of java.sql.Savepoint in JDBC transaction management?",shortAnswer:"A Savepoint defines a checkpoint within an active transaction that allows partial rollbacks: the application can roll back modifications made after the savepoint while preserving modifications made prior to the savepoint.",explanation:"Enables nested sub-transaction control.",hint:"Allows partial rollback of subsequent operations while preserving earlier ones.",level:"Intermediate",codeExample:"Savepoint sp = conn.setSavepoint(); ... conn.rollback(sp);"},{question:"What does conn.releaseSavepoint(savepoint) do?",shortAnswer:"It removes the specified Savepoint from the current transaction on the database server, freeing server memory and lock tracking resources.",explanation:"Once released, you can no longer roll back to that savepoint.",hint:"Frees savepoint resources on the database server.",level:"Intermediate",codeExample:"conn.releaseSavepoint(sp);"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Savepoints for Partial Rollbacks: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.sql.Savepoint"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Fine-grained transaction checkpoints: creating savepoints, rolling back to specific checkpoints, and releasing savepoint memory."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"SavepointsPartialRollbacksDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Transaction & ACID FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 011_004 Topic 11: Savepoints for Partial Rollbacks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic11_savepoints_partial_rollbacks_note.txt"})}),e.jsx(o,{note:"Savepoints are like game save checkpoints! If you are batch processing 5 student registrations and the 4th student has invalid data, you don't have to throw away the first 3! You can roll back to the 3rd savepoint and continue! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 12: Concurrency Phenomena - Multi-User Database Anomalies\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class ConcurrencyPhenomenaOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: CONCURRENCY READ PHENOMENA - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 ANSI SQL READ ANOMALIES:");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
        System.out.println("  ANOMALY               SCENARIO DESCRIPTION                               PREVENTED BY");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
        System.out.println("  1. DIRTY READ         Tx A reads uncommitted modifications of Tx B.      READ COMMITTED +");\r
        System.out.println("                        Tx B then rolls back -> Tx A read ghost data!");\r
        System.out.println("  2. NON-REPEATABLE     Tx A reads row X. Tx B updates row X & commits.    REPEATABLE READ +");\r
        System.out.println("     READ               Tx A re-reads row X and sees DIFFERENT values!");\r
        System.out.println("  3. PHANTOM READ       Tx A queries WHERE range (e.g. 5 rows).            SERIALIZABLE");\r
        System.out.println("                        Tx B inserts a new matching row & commits.");\r
        System.out.println("                        Tx A re-queries same range -> Sees 6 rows! (Phantom)");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 12: Concurrency Phenomena Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ANSI SQL ISOLATION MATRIX:\r
   - READ UNCOMMITTED : Suffers Dirty Read, Non-Repeatable Read, Phantom Read.\r
   - READ COMMITTED   : Prevents Dirty Read; suffers Non-Repeatable Read, Phantom Read.\r
   - REPEATABLE READ  : Prevents Dirty Read, Non-Repeatable Read; may suffer Phantom Read.\r
   - SERIALIZABLE     : Prevents ALL three anomalies (100% strict isolation).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,h=[{question:"What are the three standard ANSI SQL read anomalies that can occur in concurrent database transactions?",shortAnswer:"1. Dirty Read, 2. Non-Repeatable Read (Fuzzy Read), and 3. Phantom Read.",explanation:"Standard benchmark classifications for transaction isolation.",hint:"Dirty Read, Non-Repeatable Read, Phantom Read.",level:"Beginner",codeExample:"3 Anomalies: Dirty Read, Non-Repeatable Read, Phantom Read."},{question:"Which isolation level is the minimum required to prevent Dirty Reads?",shortAnswer:"TRANSACTION_READ_COMMITTED (Connection.TRANSACTION_READ_COMMITTED).",explanation:"Ensures transactions only read committed data.",hint:"READ_COMMITTED.",level:"Beginner",codeExample:"conn.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Concurrency Phenomena: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Multi-User Database Anomalies"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"When concurrent transactions collide: analyzing the 3 classic ANSI SQL concurrency read phenomena — Dirty Read, Non-Repeatable Read, and Phantom Read."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:u,title:"ConcurrencyPhenomenaOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Transaction & ACID FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:x,title:"Module 011_004 Topic 12: Concurrency Phenomena Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic12_concurrency_phenomena_overview_note.txt"})}),e.jsx(o,{note:"When multiple users hit the database at the exact same millisecond, 3 strange bugs can happen: Dirty Reads, Non-Repeatable Reads, and Phantom Reads! Isolation levels exist specifically to prevent these 3 anomalies! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),A=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 13: 1. Dirty Read - Reading Uncommitted Modifications\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class DirtyReadAnomalyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: DIRTY READ ANOMALY STEP-BY-STEP - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE DIRTY READ TIMELINE COLLISION:");\r
        System.out.println("  Time T1 (Tx 1): UPDATE students SET scholarship = 50000.0 WHERE id = 101; (UNCOMMITTED!)");\r
        System.out.println("  Time T2 (Tx 2): SELECT scholarship FROM students WHERE id = 101; -> Reads 50000.0! (DIRTY READ!)");\r
        System.out.println("  Time T3 (Tx 2): Approves student for gold credit card based on 50000.0 scholarship!");\r
        System.out.println("  Time T4 (Tx 1): ROLLBACK; (Tx 1 fails; scholarship reverts to 0.0!)");\r
        System.out.println("  Time T5 (Result): Bank issued gold credit card for money that NEVER EXISTED! 🚨\\n");\r
\r
        System.out.println(">>> THE REMEDY:");\r
        System.out.println("  - Set isolation level to at least TRANSACTION_READ_COMMITTED.");\r
        System.out.println("  - Database engine will block Tx 2 or serve the last committed snapshot (0.0)!\\n");\r
\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 13: Dirty Read Anomaly\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A DIRTY READ:\r
   - Occurs when Transaction A reads data modified by concurrent Transaction B that has NOT yet committed.\r
   - If Transaction B performs a ROLLBACK, the data read by Transaction A becomes invalid 'dirty' data.\r
\r
2. PREVENTION:\r
   - Enforced by 'Connection.TRANSACTION_READ_COMMITTED' and above.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"Why is a Dirty Read dangerous in enterprise financial applications?",shortAnswer:"Because the application makes real-world decisions or executes payments based on uncommitted data changes that may be immediately rolled back by the originating transaction, resulting in data inconsistency and financial loss.",explanation:"Uncommitted changes can be aborted at any moment.",hint:"Application acts upon data that gets rolled back and never permanently existed.",level:"Beginner",codeExample:"Tx 1 uncommitted update → Tx 2 reads dirty data → Tx 1 rolls back."},{question:"Under which JDBC isolation level can Dirty Reads occur?",shortAnswer:"Connection.TRANSACTION_READ_UNCOMMITTED",explanation:"The lowest isolation level which allows uncommitted read access.",hint:"TRANSACTION_READ_UNCOMMITTED.",level:"Beginner",codeExample:"conn.setTransactionIsolation(Connection.TRANSACTION_READ_UNCOMMITTED);"}];function E(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["1. Dirty Read: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Reading Uncommitted Modifications"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Ghost data hazards: analyzing how Transaction A reads uncommitted edits from Transaction B that are subsequently rolled back."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:A,title:"DirtyReadAnomalyDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Transaction & ACID FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 011_004 Topic 13: Dirty Read Anomaly",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic13_dirty_read_anomaly_note.txt"})}),e.jsx(o,{note:"A Dirty Read is reading fake news! If Swadeep starts a transfer and updates his balance to ₹1,000,000, and Debangshu reads that balance BEFORE Swadeep's transaction rolls back, Debangshu just read a dirty hallucination! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 14: 2. Non-Repeatable Read - Row Value Mutation on Re-Query\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class NonRepeatableReadAnomalyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: NON-REPEATABLE READ ANOMALY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE NON-REPEATABLE READ COLLISION:");\r
        System.out.println("  Time T1 (Tx 1): SELECT course_fee FROM courses WHERE id = 'JAVA_101'; -> Returns ₹4,000");\r
        System.out.println("  Time T2 (Tx 2): UPDATE courses SET course_fee = 6000 WHERE id = 'JAVA_101';");\r
        System.out.println("  Time T3 (Tx 2): COMMIT; (Tx 2 is now permanently committed!)");\r
        System.out.println("  Time T4 (Tx 1): SELECT course_fee FROM courses WHERE id = 'JAVA_101'; -> Returns ₹6,000!");\r
        System.out.println("  Time T5 (Result): Inside the SAME transaction (Tx 1), querying the exact same row");\r
        System.out.println("                    returned two DIFFERENT values (4,000 vs 6,000)! (Non-Repeatable Read!)\\n");\r
\r
        System.out.println(">>> THE REMEDY:");\r
        System.out.println("  - Set isolation level to TRANSACTION_REPEATABLE_READ or TRANSACTION_SERIALIZABLE.");\r
        System.out.println("  - In REPEATABLE READ, Tx 1 will see ₹4,000 consistently throughout its entire lifetime!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,R=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 14: Non-Repeatable Read Anomaly\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A NON-REPEATABLE READ (Fuzzy Read):\r
   - Occurs when Transaction A reads a row, and a concurrent Transaction B modifies that row and commits.\r
   - When Transaction A reads the row a second time, it observes the newly committed changes,\r
     producing inconsistent data within a single transaction.\r
\r
2. PREVENTION:\r
   - Enforced by 'Connection.TRANSACTION_REPEATABLE_READ' and 'Connection.TRANSACTION_SERIALIZABLE'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,g=[{question:"How does a Non-Repeatable Read differ from a Dirty Read?",shortAnswer:"In a Dirty Read, the data read is UNCOMMITTED (and may be rolled back). In a Non-Repeatable Read, the data read is COMMITTED by another transaction, but it causes the reading transaction to see different values when querying the same row multiple times within a single transaction.",explanation:"Dirty read involves uncommitted changes; non-repeatable read involves committed changes.",hint:"Dirty Read = uncommitted data; Non-Repeatable Read = committed updates causing row value differences.",level:"Intermediate",codeExample:"Non-repeatable read: SELECT returns 4000, then re-query returns 6000."},{question:"Which JDBC isolation level is the minimum required to prevent Non-Repeatable Reads?",shortAnswer:"Connection.TRANSACTION_REPEATABLE_READ",explanation:"Maintains snapshot or read locks on queried rows for transaction duration.",hint:"REPEATABLE_READ.",level:"Beginner",codeExample:"conn.setTransactionIsolation(Connection.TRANSACTION_REPEATABLE_READ);"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["2. Non-Repeatable Read: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Row Value Mutation on Re-Query"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Fuzzy reads: analyzing how Transaction A re-executes the exact same query within a transaction and receives modified values due to concurrent committed updates."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:S,title:"NonRepeatableReadAnomalyDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Transaction & ACID FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:R,title:"Module 011_004 Topic 14: Non-Repeatable Read Anomaly",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic14_non_repeatable_read_anomaly_note.txt"})}),e.jsx(o,{note:"A Non-Repeatable Read occurs when you read a student's fees, and 2 seconds later inside the SAME transaction you read it again and find a different number because someone else committed an UPDATE in between! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{f as T,k as a,D as b,w as c,O as d};
