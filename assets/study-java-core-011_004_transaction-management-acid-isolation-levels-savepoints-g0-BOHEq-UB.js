import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 0: What is a Transaction - Logical Unit of Work (LUW)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class WhatIsTransactionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT IS A DATABASE TRANSACTION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. DEFINITION OF A TRANSACTION:");\r
        System.out.println("  - A Transaction is a single Logical Unit of Work (LUW) comprising one or more SQL statements.");\r
        System.out.println("  - Fundamental Rule: Either EVERY operation succeeds (COMMIT) or ALL operations are undone (ROLLBACK).\\n");\r
\r
        System.out.println(">>> 2. THE CLASSIC MONEY TRANSFER SCENARIO:");\r
        System.out.println("  - Step 1: UPDATE accounts SET balance = balance - 5000 WHERE account_id = 'SWADEEP_101'");\r
        System.out.println("  - Step 2: UPDATE accounts SET balance = balance + 5000 WHERE account_id = 'DEBANGSHU_202'");\r
        System.out.println("  - Step 3: INSERT INTO transfer_audit_log VALUES ('SWADEEP_101', 'DEBANGSHU_202', 5000, NOW())\\n");\r
\r
        System.out.println(">>> WITHOUT TRANSACTIONS (Disaster):");\r
        System.out.println("  - If network fails after Step 1, Swadeep loses ₹5000 but Debangshu never receives it!");\r
        System.out.println(">>> WITH TRANSACTIONS (Reliable):");\r
        System.out.println("  - If network fails after Step 1, the entire transaction ROLLS BACK, restoring Swadeep's balance!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 0: What is a Transaction\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A TRANSACTION:\r
   - A sequence of one or more database operations treated as an indivisible atomic unit.\r
   - Boundaries: Begins when auto-commit is disabled; ends with 'commit()' or 'rollback()'.\r
\r
2. KEY OUTCOMES:\r
   - COMMIT   : Permanently persists all state changes to disk.\r
   - ROLLBACK : Discards all changes, reverting data back to pre-transaction state.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"What is the core definition of a database transaction?",shortAnswer:"A logical unit of work comprising one or more database operations that must execute with all-or-nothing atomicity, ensuring that either all changes are permanently persisted (commit) or all changes are completely reverted (rollback).",explanation:"The foundation of enterprise data integrity.",hint:"An indivisible unit of work where all operations succeed or all are rolled back.",level:"Beginner",codeExample:"Transaction: Step 1 (Debit) + Step 2 (Credit) → Commit together."},{question:"What happens to uncommitted database modifications if a Java application crashes during an active transaction?",shortAnswer:"The database server detects the severed TCP connection and automatically executes an internal ROLLBACK, discarding all uncommitted modifications and restoring data integrity.",explanation:"Preserves database consistency even across sudden client/server crashes.",hint:"The database automatically rolls back all uncommitted changes.",level:"Intermediate",codeExample:"Crash → Automatic server rollback."}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What is a Transaction: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Logical Unit of Work (LUW)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The all-or-nothing guarantee: defining database transactions as atomic sequences of operations that transition state from one consistent boundary to another."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"WhatIsTransactionDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transaction & ACID FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 011_004 Topic 0: What is a Transaction",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic0_what_is_transaction_note.txt"})}),e.jsx(r,{note:"Imagine transferring ₹5,000 from Swadeep to Debangshu. If your server crashes after deducting from Swadeep but before adding to Debangshu, ₹5,000 disappears into thin air! A Transaction guarantees that BOTH updates happen, or NEITHER happens! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 1: The ACID Properties - Overview & Principles\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class AcidPropertiesOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE ACID PROPERTIES OVERVIEW - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 PILLARS OF ACID:");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  PROPERTY       NAME            CORE PRINCIPLE");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  A              ATOMICITY       All-or-nothing execution (indivisible work unit).");\r
        System.out.println("  C              CONSISTENCY     Preserves schema invariants, foreign keys & check constraints.");\r
        System.out.println("  I              ISOLATION       Concurrent transactions execute as if strictly serial.");\r
        System.out.println("  D              DURABILITY      Committed data survives power loss and system crashes.");\r
        System.out.println("  -----------------------------------------------------------------------------------------\\n");\r
\r
        System.out.println(">>> HOW JDBC IMPLEMENTS ACID:");\r
        System.out.println("  - Atomicity   : connection.setAutoCommit(false), conn.commit(), conn.rollback()");\r
        System.out.println("  - Consistency : Enforced by database schema engine (triggers, FK constraints, checks)");\r
        System.out.println("  - Isolation   : connection.setTransactionIsolation(level)");\r
        System.out.println("  - Durability  : Handled by database Write-Ahead Logging (WAL) and disk fsync()");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 1: ACID Properties Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ACID BREAKDOWN:\r
   - A (Atomicity)   : No partial transactions.\r
   - C (Consistency) : Data transitions from one valid state to another valid state.\r
   - I (Isolation)   : Transactions do not leak intermediate dirty state to others.\r
   - D (Durability)  : Once committed, data is written to non-volatile storage.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"What does the acronym ACID stand for in database transaction management?",shortAnswer:"Atomicity, Consistency, Isolation, and Durability.",explanation:"The universal benchmark for relational database reliability.",hint:"Atomicity, Consistency, Isolation, Durability.",level:"Beginner",codeExample:"ACID = Atomicity + Consistency + Isolation + Durability"},{question:"Which of the ACID properties is directly controlled in JDBC by setting the Transaction Isolation Level?",shortAnswer:"Isolation (via connection.setTransactionIsolation(level)).",explanation:"Controls the visibility of uncommitted and concurrently committed changes.",hint:"Isolation.",level:"Beginner",codeExample:"conn.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ACID Properties: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Overview & Principles"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The 4 pillars of database reliability: analyzing Atomicity, Consistency, Isolation, and Durability in mission-critical architectures."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"AcidPropertiesOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transaction & ACID FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 011_004 Topic 1: ACID Properties Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic1_acid_properties_overview_note.txt"})}),e.jsx(r,{note:"ACID stands for Atomicity, Consistency, Isolation, and Durability! These four principles are what differentiate enterprise SQL databases from naive file stores! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 2: Atomicity - All-Or-Nothing Execution\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.PreparedStatement;\r
import java.sql.SQLException;\r
\r
public class AtomicityAllOrNothingDemo {\r
\r
    public static void enrollStudentAtomically(Connection conn, int studentId, String name, double initialFee) throws SQLException {\r
        // Step 1: Disable Auto-Commit to establish Atomic Boundary:\r
        boolean originalAutoCommit = conn.getAutoCommit();\r
        conn.setAutoCommit(false);\r
\r
        String sqlStudent = "INSERT INTO students (student_id, name) VALUES (?, ?)";\r
        String sqlLedger  = "INSERT INTO fee_ledger (student_id, amount_paid, payment_date) VALUES (?, ?, NOW())";\r
\r
        try (PreparedStatement ps1 = conn.prepareStatement(sqlStudent);\r
             PreparedStatement ps2 = conn.prepareStatement(sqlLedger)) {\r
\r
            // Action 1: Insert student profile\r
            ps1.setInt(1, studentId);\r
            ps1.setString(2, name);\r
            ps1.executeUpdate();\r
\r
            // Action 2: Insert initial fee receipt\r
            ps2.setInt(1, studentId);\r
            ps2.setDouble(2, initialFee);\r
            ps2.executeUpdate();\r
\r
            // Step 2: If BOTH actions succeed, COMMIT ATOMICALLY!\r
            conn.commit();\r
            System.out.println("   [ATOMICITY]: Student enrolled and fee ledger recorded successfully! ✅");\r
\r
        } catch (SQLException ex) {\r
            // Step 3: If ANY exception occurs, ROLLBACK ATOMICALLY!\r
            conn.rollback();\r
            System.err.println("   [ATOMICITY]: Enrollment failed! Rolled back both records cleanly! ❌ (" + ex.getMessage() + ")");\r
            throw ex;\r
        } finally {\r
            // Step 4: Restore original auto-commit status\r
            conn.setAutoCommit(originalAutoCommit);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: ATOMICITY (ALL-OR-NOTHING EXECUTION) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE ATOMIC GUARANTEE:");\r
        System.out.println("  - 100% Success -> commit()");\r
        System.out.println("  - Partial Error -> rollback() -> Zero side-effects left behind in database!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 2: Atomicity: All-or-Nothing\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS ATOMICITY:\r
   - Guarantees that all statements within a transaction are treated as a single composite operation.\r
   - If any statement fails, the entire transaction is aborted and rolled back.\r
\r
2. JDBC ATOMIC WORKFLOW:\r
   - 'conn.setAutoCommit(false)'\r
   - Execute all DML statements.\r
   - 'conn.commit()' in try block.\r
   - 'conn.rollback()' in catch block.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"How is Atomicity achieved in JDBC application code?",shortAnswer:"By calling connection.setAutoCommit(false) before executing operations, calling connection.commit() when all statements succeed, and calling connection.rollback() inside the catch block if an exception occurs.",explanation:"Ensures no partial updates are committed to the database.",hint:"setAutoCommit(false) → execute statements → commit() / rollback().",level:"Beginner",codeExample:"conn.setAutoCommit(false); try { ... conn.commit(); } catch(e) { conn.rollback(); }"},{question:"What happens if a developer forgets to call conn.rollback() in the catch block when auto-commit is disabled?",shortAnswer:"The connection retains uncommitted locks on database rows. When the connection is returned to the pool or re-used, subsequent transactions might accidentally commit the aborted changes or block other threads due to unreleased row locks.",explanation:"Always invoke rollback() in catch blocks to release locks.",hint:"Leaves database row locks active and risks dirty commits on subsequent queries.",level:"Intermediate",codeExample:"catch (SQLException e) { conn.rollback(); throw e; }"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Atomicity: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"All-Or-Nothing Execution"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Indivisible state transitions: ensuring multi-table inserts, updates, and balance adjustments execute as a single inseparable atomic unit."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"AtomicityAllOrNothingDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transaction & ACID FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 011_004 Topic 2: Atomicity: All-or-Nothing",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic2_atomicity_all_or_nothing_note.txt"})}),e.jsx(r,{note:"Atomicity means indivisible — like an atom! You cannot have 50% of a transaction succeed! If you are enrolling a student, creating their user login, and generating their invoice, ALL THREE must succeed together! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 3: Consistency - Preserving Invariants & Constraints\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class ConsistencyPreservingInvariantsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: CONSISTENCY IN DATABASE SYSTEMS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 LEVELS OF CONSISTENCY ENFORCEMENT:");\r
        System.out.println("  1. SCHEMA-LEVEL CONSTRAINTS (RDBMS Engine):");\r
        System.out.println("     - PRIMARY KEY uniqueness (No duplicate student_id).");\r
        System.out.println("     - FOREIGN KEY referential integrity (Course ID must exist in courses table).");\r
        System.out.println("     - CHECK constraints (e.g. 'CHECK (fees_paid >= 0.0)').");\r
        System.out.println("     - NOT NULL column validation.\\n");\r
\r
        System.out.println("  2. BUSINESS LOGIC INVARIANTS (Application Layer):");\r
        System.out.println("     - Sum of all account balances in bank before transfer == Sum after transfer!");\r
        System.out.println("     - Total enrolled seats <= Maximum classroom capacity (40 seats at Barrackpore).\\n");\r
\r
        System.out.println("  3. DATABASE ENGINE REJECTION:");\r
        System.out.println("     - If any constraint is violated during transaction execution, the engine throws SQLException;");\r
        System.out.println("     - The transaction rolls back, preserving 100% database consistency!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 3: Consistency: Preserving Invariants\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS CONSISTENCY:\r
   - Ensures that only valid data following all rules and constraints is written to the database.\r
   - If an operation would leave the database in an illegal state, the entire transaction is rejected.\r
\r
2. SHARED RESPONSIBILITY:\r
   - Database enforces structural constraints (PK, FK, Unique, Check).\r
   - Java application enforces complex business invariants.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"How does the database engine maintain Consistency when a foreign key constraint is violated during a transaction?",shortAnswer:"The database engine immediately aborts the violating statement and raises a Constraint Violation SQLException. The application rolls back the transaction, ensuring the database remains in a consistent state.",explanation:"Prevents orphaned child records.",hint:"Raises a Constraint Violation SQLException and rolls back.",level:"Beginner",codeExample:"SQLException: Cannot add or update a child row: a foreign key constraint fails"},{question:"Give an example of an application-level business invariant that represents database consistency.",shortAnswer:"In a financial banking system, the total sum of money across all bank accounts in the system must remain constant before and after a fund transfer transaction.",explanation:"Money cannot be created or destroyed during transfers.",hint:"Total sum of balances remains identical before and after transfer.",level:"Intermediate",codeExample:"Total System Balance Before == Total System Balance After."}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Consistency: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Preserving Invariants & Constraints"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Integrity rules: ensuring transactions transition database state from one valid state satisfying all schema rules, foreign keys, and triggers to another."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"ConsistencyPreservingInvariantsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transaction & ACID FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 011_004 Topic 3: Consistency: Preserving Invariants",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic3_consistency_preserving_invariants_note.txt"})}),e.jsx(r,{note:"Consistency ensures that the database never violates business invariants! If a column has CHECK (balance >= 0) or a Foreign Key constraint, a transaction that tries to violate it will be rejected by the DB and rolled back! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),I=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 4: Isolation - Concurrent Transaction Independence\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class IsolationConcurrencyControlDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: ISOLATION & CONCURRENCY CONTROL - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. WHAT IS ISOLATION:");\r
        System.out.println("  - Ensures that concurrent transactions execute independently without observing");\r
        System.out.println("    intermediate uncommitted state changes of other transactions.\\n");\r
\r
        System.out.println(">>> 2. HOW MODERN DATABASES IMPLEMENT ISOLATION:");\r
        System.out.println("  A. TWO-PHASE LOCKING (2PL):");\r
        System.out.println("     - Shared Locks (S-Locks) for reading; Exclusive Locks (X-Locks) for writing.");\r
        System.out.println("     - Readers block writers; writers block readers.\\n");\r
\r
        System.out.println("  B. MULTI-VERSION CONCURRENCY CONTROL (MVCC - PostgreSQL / MySQL InnoDB / Oracle):");\r
        System.out.println("     - Every row has creation and deletion transaction IDs (xmin / xmax).");\r
        System.out.println("     - READERS NEVER BLOCK WRITERS, AND WRITERS NEVER BLOCK READERS!");\r
        System.out.println("     - Readers see a consistent snapshot of the data at the time the query began!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 4: Isolation: Concurrency Control\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS ISOLATION:\r
   - Controls how changes made by one transaction are visible to other concurrent transactions.\r
   - Configured in JDBC via 'conn.setTransactionIsolation(level)'.\r
\r
2. MVCC (Multi-Version Concurrency Control):\r
   - The modern standard in PostgreSQL, MySQL InnoDB, and Oracle.\r
   - Provides snapshot isolation without heavy table or row read-locking.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,C=[{question:"What is MVCC (Multi-Version Concurrency Control) and why is it used in modern relational databases?",shortAnswer:"MVCC is a concurrency control technique where the database engine maintains multiple immutable versions of row data, allowing readers to query a consistent snapshot of past committed data without locking writers or being blocked by active updates.",explanation:"Enables massive concurrent read/write throughput without deadlocks.",hint:"Maintains multiple versions of data so readers never block writers.",level:"Intermediate",codeExample:"MVCC: Readers see snapshot without acquiring exclusive row locks."},{question:"What trade-off exists between higher transaction isolation levels and database performance?",shortAnswer:"Higher isolation levels (e.g. SERIALIZABLE) eliminate concurrency anomalies but increase locking, abort rates, and serialization conflicts, whereas lower isolation levels (e.g. READ COMMITTED) provide much higher concurrent throughput with minor concurrency anomalies.",explanation:"Isolation strictness is balanced against throughput requirements.",hint:"Higher isolation increases correctness but reduces concurrency throughput.",level:"Intermediate",codeExample:"Higher Isolation = Lower Concurrency & Higher Safety."}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Isolation: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Concurrent Transaction Independence"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Preventing interference: how database engines use locks and Multi-Version Concurrency Control (MVCC) so concurrent transactions execute without cross-contamination."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:I,title:"IsolationConcurrencyControlDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Transaction & ACID FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:T,title:"Module 011_004 Topic 4: Isolation: Concurrency Control",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic4_isolation_concurrency_control_note.txt"})}),e.jsx(r,{note:"Isolation ensures that when Swadeep and Debangshu both buy course tickets simultaneously, their transactions do not step on each other's toes! Modern databases use MVCC (Multi-Version Concurrency Control) so readers never block writers! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));export{k as T,O as a,w as b,D as c,j as d};
