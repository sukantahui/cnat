import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 20: 4. TRANSACTION_SERIALIZABLE - Total Strict Isolation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.SQLException;\r
\r
public class TransactionSerializableDemo {\r
\r
    public static void configureSerializable(Connection conn) throws SQLException {\r
        conn.setTransactionIsolation(Connection.TRANSACTION_SERIALIZABLE);\r
        System.out.println("   [ISOLATION]: Configured to TRANSACTION_SERIALIZABLE (8).");\r
        System.out.println("   - 100% Protection against ALL concurrency anomalies.");\r
        System.out.println("   - Transactions execute with strict serial equivalence.");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 20: TRANSACTION_SERIALIZABLE - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE SERIALIZABLE CONTRACT:");\r
        System.out.println("  1. Strict Serial Equivalence : The execution schedule is mathematically proven identical to running transactions one-at-a-time.");\r
        System.out.println("  2. Serialization Failures   : In modern SSI (Serializable Snapshot Isolation in PostgreSQL):");\r
        System.out.println("     - If two concurrent transactions read overlapping data and write conflicting updates,");\r
        System.out.println("       the DB aborts one with 'SQLState: 40001 (serialization_failure)'.");\r
        System.out.println("  3. Application Retry Loop   : Client applications using SERIALIZABLE MUST implement automatic retry loops!\\n");\r
\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 20: TRANSACTION_SERIALIZABLE\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT SERIALIZABLE GUARANTEES:\r
   - Eliminates all Dirty Reads, Non-Repeatable Reads, and Phantom Reads.\r
   - Highest consistency, lowest concurrent throughput.\r
\r
2. RETRY OBLIGATION:\r
   - Applications running on SERIALIZABLE must catch SQLState '40001' serialization errors\r
     and automatically retry the transaction.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,s=[{question:"What must client applications be prepared to handle when using TRANSACTION_SERIALIZABLE under modern engines like PostgreSQL SSI?",shortAnswer:"They must handle serialization failure exceptions (SQLState '40001' / 'could not serialize access due to read/write dependencies') by implementing an automatic retry loop that re-executes the transaction from the beginning.",explanation:"Serializable engines use optimistic conflict detection and abort conflicting transactions.",hint:"Must implement retry loops to handle serialization failure exceptions (SQLState 40001).",level:"Advanced",codeExample:"while (retries < MAX) { try { ... commit(); break; } catch (SerializationException e) { retries++; } }"},{question:"Does TRANSACTION_SERIALIZABLE guarantee that transactions actually run single-threaded on the database server?",shortAnswer:"No, transactions execute concurrently in parallel, but the engine uses lock graphs or Serializable Snapshot Isolation (SSI) to ensure the observable outcome is identical to some serial sequence.",explanation:"Concurrent execution with serial equivalence.",hint:"Runs concurrently in parallel while mathematically guaranteeing serial outcome equivalence.",level:"Intermediate",codeExample:"Concurrent Parallel Execution + Strict Serial Equivalence."}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 20"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["4. TRANSACTION_SERIALIZABLE: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Total Strict Isolation"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Zero anomalies: the highest isolation level that guarantees concurrent transactions produce results identical to serial one-by-one execution."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:o,title:"TransactionSerializableDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Transaction & ACID FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 011_004 Topic 20: TRANSACTION_SERIALIZABLE",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic20_transaction_serializable_note.txt"})}),e.jsx(r,{note:"SERIALIZABLE is the Fort Knox of database isolation! It completely prevents Dirty Reads, Non-Repeatable Reads, and Phantom Reads! But beware: if two transactions conflict, the database will abort one with a serialization failure error! — Sukanta Hui"})]})}const h=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 21: Configuring Isolation Levels - conn.setTransactionIsolation()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.DatabaseMetaData;\r
import java.sql.SQLException;\r
\r
public class ConfiguringIsolationLevelsDemo {\r
\r
    public static void inspectAndConfigureIsolation(Connection conn) throws SQLException {\r
        DatabaseMetaData meta = conn.getMetaData();\r
\r
        // 1. Inspect default and supported levels:\r
        System.out.println("   [DB INFO]: Default Isolation Level = " + meta.getDefaultTransactionIsolation());\r
        System.out.println("   [DB INFO]: Supports READ COMMITTED  = " + meta.supportsTransactionIsolationLevel(Connection.TRANSACTION_READ_COMMITTED));\r
        System.out.println("   [DB INFO]: Supports SERIALIZABLE    = " + meta.supportsTransactionIsolationLevel(Connection.TRANSACTION_SERIALIZABLE));\r
\r
        // 2. Read current connection isolation:\r
        int currentLevel = conn.getTransactionIsolation();\r
        System.out.println("   [CONNECTION]: Current Active Level  = " + currentLevel);\r
\r
        // 3. Change connection isolation level:\r
        conn.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);\r
        System.out.println("   [CONNECTION]: Successfully updated to READ_COMMITTED! ✅");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 21: CONFIGURING ISOLATION LEVELS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> KEY RULES FOR SETTING ISOLATION IN JDBC:");\r
        System.out.println("  1. Timing Rule : Call setTransactionIsolation() BEFORE beginning a transaction.");\r
        System.out.println("  2. Scope Rule  : The setting applies to all subsequent transactions on THIS connection.");\r
        System.out.println("  3. Pool Rule   : HikariCP allows configuring default isolation across the entire pool: 'config.setTransactionIsolation("TRANSACTION_READ_COMMITTED");'");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 21: Configuring Isolation Levels\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. API METHODS:\r
   - 'conn.getTransactionIsolation()' : Returns current integer level.\r
   - 'conn.setTransactionIsolation(int level)' : Sets new level.\r
   - 'meta.supportsTransactionIsolationLevel(int level)' : Checks database engine compatibility.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,d=[{question:"When should connection.setTransactionIsolation(level) be called during a transaction lifecycle?",shortAnswer:"It must be called before beginning a transaction or while no transaction is active on the connection. Changing isolation level mid-transaction can cause driver exceptions or an implicit commit depending on the RDBMS.",explanation:"Must establish isolation level prior to starting work.",hint:"Call before starting the transaction or while auto-commit is enabled.",level:"Intermediate",codeExample:"conn.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED); conn.setAutoCommit(false);"},{question:"How do you inspect the current transaction isolation level of a Connection object?",shortAnswer:"conn.getTransactionIsolation()",explanation:"Returns the integer constant corresponding to the active level.",hint:"conn.getTransactionIsolation()",level:"Beginner",codeExample:"int level = conn.getTransactionIsolation();"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 21"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Configuring Isolation Levels: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"conn.setTransactionIsolation()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Dynamic isolation management: checking database metadata support, changing connection isolation levels, and inspecting current isolation state."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"ConfiguringIsolationLevelsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Transaction & ACID FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:u,title:"Module 011_004 Topic 21: Configuring Isolation Levels",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic21_configuring_isolation_levels_note.txt"})}),e.jsx(r,{note:"Always check if your database supports an isolation level before setting it using dbMeta.supportsTransactionIsolationLevel()! And remember: setTransactionIsolation() MUST be called BEFORE the transaction begins! — Sukanta Hui"})]})}const b=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
 * Topic 22: Inter-Bank Transfer - Debit/Credit Atomicity Transaction Capstone\r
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
public class InterbankTransferCapstoneDemo {\r
\r
    public static boolean transferFunds(Connection conn, String fromAccount, String toAccount, double amount) throws SQLException {\r
        if (amount <= 0.0) {\r
            throw new IllegalArgumentException("Transfer amount must be positive!");\r
        }\r
\r
        boolean previousAutoCommit = conn.getAutoCommit();\r
        conn.setAutoCommit(false); // START ATOMIC TRANSACTION\r
\r
        String checkBalanceSql = "SELECT balance FROM accounts WHERE account_num = ? FOR UPDATE"; // Exclusive Row Lock!\r
        String debitSql        = "UPDATE accounts SET balance = balance - ? WHERE account_num = ?";\r
        String creditSql       = "UPDATE accounts SET balance = balance + ? WHERE account_num = ?";\r
        String auditSql        = "INSERT INTO transfer_logs (sender, receiver, amount, timestamp) VALUES (?, ?, ?, NOW())";\r
\r
        try (PreparedStatement psCheck = conn.prepareStatement(checkBalanceSql);\r
             PreparedStatement psDebit = conn.prepareStatement(debitSql);\r
             PreparedStatement psCredit = conn.prepareStatement(creditSql);\r
             PreparedStatement psAudit = conn.prepareStatement(auditSql)) {\r
\r
            // Step 1: Lock and check sender's balance (FOR UPDATE)\r
            psCheck.setString(1, fromAccount);\r
            try (ResultSet rs = psCheck.executeQuery()) {\r
                if (!rs.next()) {\r
                    throw new SQLException("Sender account not found: " + fromAccount);\r
                }\r
                double currentBalance = rs.getDouble("balance");\r
                if (currentBalance < amount) {\r
                    throw new SQLException("Insufficient funds! Available: ₹" + currentBalance + ", Requested: ₹" + amount);\r
                }\r
            }\r
\r
            // Step 2: Debit sender account\r
            psDebit.setDouble(1, amount);\r
            psDebit.setString(2, fromAccount);\r
            psDebit.executeUpdate();\r
\r
            // Step 3: Credit receiver account\r
            psCredit.setDouble(1, amount);\r
            psCredit.setString(2, toAccount);\r
            int updatedReceiver = psCredit.executeUpdate();\r
            if (updatedReceiver == 0) {\r
                throw new SQLException("Receiver account not found: " + toAccount);\r
            }\r
\r
            // Step 4: Write audit log\r
            psAudit.setString(1, fromAccount);\r
            psAudit.setString(2, toAccount);\r
            psAudit.setDouble(3, amount);\r
            psAudit.executeUpdate();\r
\r
            // Step 5: ALL STEPS SUCCEEDED -> COMMIT ATOMIC TRANSACTION!\r
            conn.commit();\r
            System.out.println("   [TRANSFER SUCCESS]: ₹" + amount + " transferred atomically from " + fromAccount + " to " + toAccount + "! ✅");\r
            return true;\r
\r
        } catch (Exception ex) {\r
            // Step 6: ANY FAILURE -> ROLLBACK COMPLETELY!\r
            System.err.println("   [TRANSFER FAILED]: " + ex.getMessage() + " -> Rolling back entire transaction! 🛡️");\r
            conn.rollback();\r
            return false;\r
\r
        } finally {\r
            // Step 7: Restore connection auto-commit\r
            conn.setAutoCommit(previousAutoCommit);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 22: INTER-BANK TRANSFER ATOMICITY CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE COMPLETE 7-STEP FINANCIAL TRANSACTION BLUEPRINT:");\r
        System.out.println("  1. conn.setAutoCommit(false);");\r
        System.out.println("  2. 'SELECT ... FOR UPDATE' to acquire pessimistic exclusive lock and verify balance.");\r
        System.out.println("  3. Execute Debit DML.");\r
        System.out.println("  4. Execute Credit DML.");\r
        System.out.println("  5. Insert Audit Trail DML.");\r
        System.out.println("  6. conn.commit() in try block; conn.rollback() in catch block.");\r
        System.out.println("  7. Restore conn.setAutoCommit(true) in finally block.\\n");\r
\r
        System.out.println("==========================================================================");\r
        System.out.println(" MODULE 011_004 COMPLETE: TRANSACTION MANAGEMENT & ACID MASTERED!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_004: Transaction Management, ACID, Isolation Levels & Savepoints\r
Topic 22: Inter-Bank Transfer Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PESSIMISTIC LOCKING WITH 'FOR UPDATE':\r
   - 'SELECT ... FOR UPDATE' locks the matching rows, preventing race conditions (e.g. double spending)\r
     where two concurrent transfers attempt to spend the same balance simultaneously.\r
\r
2. AUDIT TRAIL IMMUTABILITY:\r
   - Audit logging inside the same transaction ensures that the audit record exists if and only if\r
     the financial transfer itself successfully committed!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"Why is 'SELECT ... FOR UPDATE' critical when reading account balances in a financial transfer transaction?",shortAnswer:"It acquires an exclusive pessimistic lock (X-Lock) on the account row, preventing concurrent transactions from reading or modifying the same balance until this transaction commits, eliminating race conditions and double-spending bugs.",explanation:"Pessimistic concurrency control for financial integrity.",hint:"Acquires an exclusive lock on the row to prevent concurrent race conditions.",level:"Intermediate",codeExample:"SELECT balance FROM accounts WHERE id = ? FOR UPDATE;"},{question:"Why should the financial audit log INSERT be included in the same transaction as the transfer operations?",shortAnswer:"To guarantee atomicity between the balance modification and the audit record: if the transfer fails and rolls back, the audit record is also rolled back; if the transfer succeeds, the audit trail is guaranteed to exist.",explanation:"Preserves 1-to-1 correspondence between ledger movements and audit logs.",hint:"Guarantees audit records exist if and only if the transfer actually committed.",level:"Intermediate",codeExample:"Debit + Credit + Audit Log = Single Atomic Transaction."}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_004 · Topic 22"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Transactions & ACID"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Inter-Bank Transfer: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Debit/Credit Atomicity Transaction"})," (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Mission-critical money movement: building an enterprise atomic fund transfer engine with balance checks, row locking, and rollback safeguards."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:m,title:"InterbankTransferCapstoneDemo.java",highlightLines:[18,25,34,43,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Transaction & ACID FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:S,title:"Module 011_004 Topic 22: Inter-Bank Transfer Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_004_topic22_interbank_transfer_capstone_note.txt"})}),e.jsx(r,{note:"Congratulations on completing Module 4 of Segment 11! You now understand the full power of ACID transactions, isolation levels, MVCC, savepoints, and financial safety! Next up: Batch Processing & Large-Scale Data Handling! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{h as T,b as a,E as b};
