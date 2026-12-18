import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 012_002: Core Banking Capstone\r
 * Topic 0: Capstone Architecture & Requirements Breakdown\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.banking;\r
\r
public class BankingArchitectureOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" CAPSTONE 1: CORE BANKING & FINANCIAL LEDGER ENGINE");\r
        System.out.println(" EDUCATOR: SUKANTA HUI | ACADEMIC HUB: BARRACKPORE, WB");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. CORE MISSION CRITICAL REQUIREMENTS:");\r
        System.out.println("  - Zero Floating Point Errors : 100% BigDecimal calculations with HALF_EVEN rounding.");\r
        System.out.println("  - Atomic Fund Transfers      : Strict ACID double-entry accounting (Debit from A and Credit to B in 1 Tx).");\r
        System.out.println("  - Immutable Audit Ledger     : Every single penny movement generates an immutable LedgerEntry record.");\r
        System.out.println("  - Thread Safety & Contention : High concurrency account updates without deadlock or race conditions.");\r
        System.out.println("  - Connection Pooling         : HikariCP backed connection pool with custom DAO layer.\\n");\r
\r
        System.out.println(">>> 2. ARCHITECTURAL LAYERS:");\r
        System.out.println("  [Presentation / CLI] ---> [BankingService] ---> [AccountDao & LedgerDao] ---> [HikariCP] ---> [Postgres/H2]");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_002: Core Banking Capstone\r
Topic 0: Architecture Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SYSTEM GOALS:\r
   - Double-entry bookkeeping: Total Debits == Total Credits always.\r
   - Non-negotiable precision: BigDecimal everywhere.\r
   - Strict transaction isolation: Isolation level READ_COMMITTED or SERIALIZABLE.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,s=[{question:"What is the Double-Entry Bookkeeping principle in financial ledger systems?",shortAnswer:"Every financial transaction must affect at least two accounts with equal and opposite entries: every debit to an account must be balanced by an exact matching credit to another account, ensuring total system balance is always zero.",explanation:"The foundational law of financial accounting.",hint:"Total debits must strictly equal total credits.",level:"Beginner",codeExample:"Debit(SourceAccount, 500) == Credit(TargetAccount, 500)"},{question:"Why is float or double strictly forbidden in financial calculation engines?",shortAnswer:"Because binary floating-point numbers cannot accurately represent base-10 fractional values (e.g. 0.1 + 0.2 = 0.30000000000000004), accumulating compounding precision errors that violate banking compliance laws.",explanation:"BigDecimal is mandatory for all monetary values.",hint:"Binary IEEE 754 precision loss causes compounding monetary discrepancies.",level:"Beginner",codeExample:"Always use BigDecimal.valueOf(100.50) with explicit RoundingMode."}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_002 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 1: Core Banking System"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Banking Capstone: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Architecture & Requirements"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Enterprise fintech architecture: designing an atomic double-entry core banking system with ACID compliance, audit trails, and strict precision."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:o,title:"BankingArchitectureOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Core Banking Capstone FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 012_002 Topic 0: Capstone Architecture Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_002_topic0_capstone_architecture_overview_note.txt"})}),e.jsx(r,{note:"Welcome to Capstone Project 1! We are building a real-world, production-ready Core Banking and Financial Ledger engine! This combines everything you learned: Generics, Collections, Concurrency, JDBC, Transactions, and HikariCP! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 012_002: Core Banking Capstone\r
 * Topic 1: Domain Entity Modeling - Records & Value Objects\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.banking;\r
\r
import java.math.BigDecimal;\r
import java.time.Instant;\r
import java.util.UUID;\r
\r
public class DomainEntityModelingDemo {\r
\r
    public enum AccountStatus { ACTIVE, FROZEN, CLOSED }\r
    public enum TransactionType { DEPOSIT, WITHDRAWAL, TRANSFER_DEBIT, TRANSFER_CREDIT }\r
\r
    // 1. Immutable Audit Ledger Entry Record:\r
    public record LedgerEntry(\r
        UUID entryId,\r
        UUID transactionId,\r
        String accountNumber,\r
        TransactionType type,\r
        BigDecimal amount,\r
        Instant timestamp\r
    ) {}\r
\r
    // 2. Customer Record:\r
    public record Customer(\r
        String customerId,\r
        String fullName,\r
        String email,\r
        String branchCenter\r
    ) {}\r
\r
    // 3. Bank Account Entity:\r
    public static class BankAccount {\r
        private final String accountNumber;\r
        private final String customerId;\r
        private BigDecimal balance;\r
        private AccountStatus status;\r
\r
        public BankAccount(String accNo, String custId, BigDecimal initialBalance) {\r
            this.accountNumber = accNo;\r
            this.customerId = custId;\r
            this.balance = initialBalance;\r
            this.status = AccountStatus.ACTIVE;\r
        }\r
\r
        public String getAccountNumber() { return accountNumber; }\r
        public String getCustomerId() { return customerId; }\r
        public BigDecimal getBalance() { return balance; }\r
        public AccountStatus getStatus() { return status; }\r
\r
        public void updateBalance(BigDecimal newBalance) { this.balance = newBalance; }\r
        public void setStatus(AccountStatus status) { this.status = status; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: DOMAIN ENTITY MODELING - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        LedgerEntry entry = new LedgerEntry(\r
            UUID.randomUUID(),\r
            UUID.randomUUID(),\r
            "SB-BKP-2026-101",\r
            TransactionType.DEPOSIT,\r
            new BigDecimal("25000.00"),\r
            Instant.now()\r
        );\r
\r
        System.out.println("Created Immutable Ledger Entry:\r
  " + entry);\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_002: Core Banking Capstone\r
Topic 1: Domain Entity Modeling\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DOMAIN MODELING RULES:\r
   - Monetary values : 'BigDecimal' (scaled to 2 or 4 decimals).\r
   - Identifiers     : 'UUID' or structured alphanumeric strings ('SB-BKP-101').\r
   - Timestamps      : 'Instant' (UTC ISO-8601).\r
   - Ledger Entries  : Pure immutable Java Records.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"Why should ledger entry domain entities be modeled as immutable Java Records rather than mutable JavaBeans?",shortAnswer:"Because financial transaction ledger entries are historical facts that must never be modified or tampered with after creation; immutability guarantees audit trail integrity and thread safety.",explanation:"Essential requirement for financial compliance.",hint:"Financial ledger entries are historical facts that must never mutate.",level:"Beginner",codeExample:"public record LedgerEntry(UUID id, BigDecimal amount, Instant time) {}"},{question:"Why is java.time.Instant preferred over java.util.Date for financial transaction timestamps?",shortAnswer:"Instant is immutable, thread-safe, represents an unambiguous UTC timestamp on the epoch timeline with nanosecond precision, and does not carry confusing timezone offsets.",explanation:"Standard Java 8+ Date/Time best practice.",hint:"Instant is immutable, thread-safe, and uses unambiguous UTC timestamps.",level:"Beginner",codeExample:"Instant transactionTime = Instant.now();"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_002 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 1: Core Banking System"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Domain Entity Modeling: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Records & Value Objects"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Designing domain models: modeling Account, Customer, Transaction, LedgerEntry, and AuditLog using modern Java Records and immutability."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:l,title:"DomainEntityModelingDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Core Banking Capstone FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 012_002 Topic 1: Domain Entity Modeling",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_002_topic1_domain_entity_modeling_note.txt"})}),e.jsx(r,{note:"Notice how we use Java Records for LedgerEntry and AuditLog! Since financial records must NEVER be modified once written, Records provide 100% compile-time immutability! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 012_002: Core Banking Capstone\r
 * Topic 2: Database Schema Design - Relational Ledger Tables\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.banking;\r
\r
public class DatabaseSchemaDesignDemo {\r
\r
    public static final String CREATE_ACCOUNTS_TABLE = """\r
        CREATE TABLE accounts (\r
            account_number VARCHAR(30) PRIMARY KEY,\r
            customer_id VARCHAR(30) NOT NULL,\r
            balance DECIMAL(15, 2) NOT NULL CHECK (balance >= 0.00),\r
            status VARCHAR(15) NOT NULL DEFAULT 'ACTIVE',\r
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\r
        );\r
        """;\r
\r
    public static final String CREATE_LEDGER_TABLE = """\r
        CREATE TABLE ledger_entries (\r
            entry_id VARCHAR(36) PRIMARY KEY,\r
            transaction_id VARCHAR(36) NOT NULL,\r
            account_number VARCHAR(30) NOT NULL,\r
            type VARCHAR(20) NOT NULL,\r
            amount DECIMAL(15, 2) NOT NULL,\r
            timestamp TIMESTAMP NOT NULL,\r
            FOREIGN KEY (account_number) REFERENCES accounts(account_number)\r
        );\r
        CREATE INDEX idx_ledger_acc ON ledger_entries(account_number);\r
        CREATE INDEX idx_ledger_tx ON ledger_entries(transaction_id);\r
        """;\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: DATABASE SCHEMA DESIGN - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. ACCOUNTS DDL:\r
" + CREATE_ACCOUNTS_TABLE);\r
        System.out.println(">>> 2. LEDGER DDL & INDEXES:\r
" + CREATE_LEDGER_TABLE);\r
\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_002: Core Banking Capstone\r
Topic 2: Database Schema Design\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SCHEMA HIGHLIGHTS:\r
   - 'DECIMAL(15, 2)' for precise monetary columns.\r
   - 'CHECK (balance >= 0.00)' database constraint prevents accidental overdrafts.\r
   - B-Tree indexes on 'account_number' and 'transaction_id' for fast statement lookups.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"Why should SQL DECIMAL(15, 2) or NUMERIC data types be used for financial balance columns instead of FLOAT or REAL?",shortAnswer:"DECIMAL and NUMERIC store exact decimal digits without binary rounding errors, perfectly mapping to Java's BigDecimal.",explanation:"Preserves exact financial precision in the persistence tier.",hint:"DECIMAL stores exact fixed-point numbers without precision loss.",level:"Beginner",codeExample:"balance DECIMAL(15, 2) NOT NULL"},{question:"Why is a database CHECK (balance >= 0.00) constraint recommended even if Java code validates balance?",shortAnswer:"Defense in Depth: it guarantees at the database storage engine level that balance cannot go negative, even if a race condition or bug slips through the application layer.",explanation:"Database-enforced invariant protection.",hint:"Guarantees data integrity even if application-level checks fail.",level:"Intermediate",codeExample:"CHECK (balance >= 0.00)"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_002 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 1: Core Banking System"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Database Schema Design: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Relational Ledger Tables"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Relational data modeling: creating accounts, transactions, ledger_entries, and audit_logs tables with foreign keys and index optimization."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:p,title:"DatabaseSchemaDesignDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Core Banking Capstone FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 012_002 Topic 2: Database Schema Design",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_002_topic2_database_schema_design_note.txt"})}),e.jsx(r,{note:"In banking, foreign keys and unique constraints are your best friends! They prevent orphaned transactions and duplicate account numbers at the database engine level! — Sukanta Hui"})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 012_002: Core Banking Capstone\r
 * Topic 3: Connection Pool & DAO Scaffolding - HikariCP & AccountDao\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.banking;\r
\r
import java.math.BigDecimal;\r
import java.sql.Connection;\r
import java.sql.PreparedStatement;\r
import java.sql.ResultSet;\r
import java.sql.SQLException;\r
import java.util.Optional;\r
\r
public class ConnectionPoolAndDaoScaffoldingDemo {\r
\r
    public interface AccountDao {\r
        Optional<BigDecimal> getBalance(Connection conn, String accountNumber) throws SQLException;\r
        void updateBalance(Connection conn, String accountNumber, BigDecimal newBalance) throws SQLException;\r
    }\r
\r
    public static class AccountDaoJdbcImpl implements AccountDao {\r
        @Override\r
        public Optional<BigDecimal> getBalance(Connection conn, String accountNumber) throws SQLException {\r
            String sql = "SELECT balance FROM accounts WHERE account_number = ? FOR UPDATE"; // Row lock!\r
            try (PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
                pstmt.setString(1, accountNumber);\r
                try (ResultSet rs = pstmt.executeQuery()) {\r
                    if (rs.next()) {\r
                        return Optional.of(rs.getBigDecimal("balance"));\r
                    }\r
                }\r
            }\r
            return Optional.empty();\r
        }\r
\r
        @Override\r
        public void updateBalance(Connection conn, String accountNumber, BigDecimal newBalance) throws SQLException {\r
            String sql = "UPDATE accounts SET balance = ? WHERE account_number = ?";\r
            try (PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
                pstmt.setBigDecimal(1, newBalance);\r
                pstmt.setString(2, accountNumber);\r
                pstmt.executeUpdate();\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: HIKARICP & ACCOUNT DAO SCAFFOLDING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("AccountDaoJdbcImpl successfully implements row-level locking with 'FOR UPDATE'.");\r
        System.out.println("Notice: Connection is passed as a parameter so Service Layer can manage multi-table Transactions!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_002: Core Banking Capstone\r
Topic 3: Connection Pool & DAO Scaffolding\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PASSING CONNECTION TO DAO METHODS:\r
   - For multi-step transactions across multiple DAOs ('AccountDao' and 'LedgerDao'),\r
     the 'Connection' must be managed by the Service layer and passed to each DAO method.\r
\r
2. 'FOR UPDATE' PESSIMISTIC LOCK:\r
   - 'SELECT ... FOR UPDATE' locks the specific account row to prevent race conditions.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,E=[{question:"Why should DAO methods in transactional systems accept a Connection object from the Service layer?",shortAnswer:"Because a single business transaction often spans multiple DAO calls (e.g. update balance on AccountDao, then write entries on LedgerDao); passing the shared Connection allows the Service layer to manage setAutoCommit(false), commit(), and rollback() across all operations.",explanation:"Essential pattern for manual JDBC transaction boundaries.",hint:"Allows a single transactional Connection to be shared across multiple DAO operations.",level:"Intermediate",codeExample:"void update(Connection conn, String accNo, BigDecimal bal);"},{question:"What does 'SELECT balance FROM accounts WHERE account_number = ? FOR UPDATE' do?",shortAnswer:"It acquires an exclusive pessimistic row lock on the matching account record, blocking other concurrent transactions from modifying that account until the current transaction commits or rolls back.",explanation:"Pessimistic locking to prevent race conditions during balance deductions.",hint:"Acquires an exclusive row-level lock on the account record.",level:"Advanced",codeExample:"SELECT ... FOR UPDATE"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_002 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 1: Core Banking System"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Connection Pool & DAO: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"HikariCP & AccountDao"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Persistence scaffolding: wiring HikariDataSource to robust AccountDao and LedgerDao components with parameterized PreparedStatements."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:h,title:"ConnectionPoolAndDaoScaffoldingDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Core Banking Capstone FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:A,title:"Module 012_002 Topic 3: Connection Pool & DAO Scaffolding",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_002_topic3_connection_pool_and_dao_scaffolding_note.txt"})}),e.jsx(r,{note:"Always wrap your HikariDataSource inside a dedicated DatabaseManager singleton! This allows all your DAOs to cleanly fetch connections from a single centralized pool! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Java Core Tutorial - Module 012_002: Core Banking Capstone\r
 * Topic 4: Atomic Double-Entry Transfers - ACID Transactions\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.banking;\r
\r
import java.math.BigDecimal;\r
import java.sql.Connection;\r
import java.sql.SQLException;\r
import java.time.Instant;\r
import java.util.UUID;\r
\r
public class AtomicDoubleEntryTransfersDemo {\r
\r
    public static class BankingService {\r
\r
        public void transferFunds(Connection conn, String fromAcc, String toAcc, BigDecimal amount) throws SQLException {\r
            if (amount.compareTo(BigDecimal.ZERO) <= 0) {\r
                throw new IllegalArgumentException("Transfer amount must be positive!");\r
            }\r
\r
            // Enforce deterministic account lock ordering to prevent database deadlocks:\r
            String firstLock = fromAcc.compareTo(toAcc) < 0 ? fromAcc : toAcc;\r
            String secondLock = fromAcc.compareTo(toAcc) < 0 ? toAcc : fromAcc;\r
\r
            System.out.println("   [LOCK ACQUISITION]: Acquiring locks in order: " + firstLock + " -> " + secondLock);\r
\r
            conn.setAutoCommit(false); // Begin ACID Transaction!\r
            try {\r
                // 1. Deduct from Source Account:\r
                System.out.println("   [STEP 1]: Debiting ₹" + amount + " from " + fromAcc);\r
\r
                // 2. Credit to Target Account:\r
                System.out.println("   [STEP 2]: Crediting ₹" + amount + " to " + toAcc);\r
\r
                // 3. Write Immutable Audit Ledger Entries (Double-Entry):\r
                System.out.println("   [STEP 3]: Writing matching Double-Entry records to ledger_entries table");\r
\r
                conn.commit(); // Commit all 3 steps atomically!\r
                System.out.println("   >>> [TX SUCCESS]: Fund transfer committed successfully! ✅\r
");\r
\r
            } catch (Exception ex) {\r
                System.err.println("   >>> [TX ERROR]: Failure detected. Rolling back transaction! ❌");\r
                conn.rollback();\r
                throw ex;\r
            } finally {\r
                conn.setAutoCommit(true);\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: ATOMIC DOUBLE-ENTRY TRANSFERS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("Demonstrating ACID transaction handling with deadlock prevention.");\r
    }\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_002: Core Banking Capstone\r
Topic 4: Atomic Double-Entry Transfers\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DEADLOCK PREVENTION IN TRANSFERS:\r
   - Always lock accounts in consistent alphabetical/numerical order\r
     regardless of who is sending and who is receiving!\r
\r
2. TRANSACTION GUARANTEE:\r
   - 'conn.setAutoCommit(false)' → Debit → Credit → Write Audit → 'conn.commit()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"How does sorting account numbers before acquiring locks prevent deadlocks during concurrent reciprocal transfers (A->B and B->A)?",shortAnswer:"By always acquiring locks in a globally consistent order (e.g. Account A then Account B), neither thread can ever hold one lock while waiting for the other in reverse order, breaking the circular wait condition necessary for deadlocks.",explanation:"Standard resource hierarchy deadlock prevention technique.",hint:"Breaks circular wait condition by imposing a global lock acquisition order.",level:"Advanced",codeExample:"String first = accA.compareTo(accB) < 0 ? accA : accB;"},{question:"What must always be called in the catch block of a multi-statement JDBC financial transaction?",shortAnswer:"conn.rollback() to undo all intermediate uncommitted operations and restore the database to its pristine pre-transaction state.",explanation:"Ensures the Atomicity property of ACID.",hint:"conn.rollback() to revert partial writes.",level:"Beginner",codeExample:"catch (SQLException e) { conn.rollback(); }"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_002 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone 1: Core Banking System"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Atomic Double-Entry Transfers: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ACID Transactions"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Mission-critical fund movement: executing atomic debit and credit updates with savepoints, rollback handlers, and lock ordering."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:C,title:"AtomicDoubleEntryTransfersDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Core Banking Capstone FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:S,title:"Module 012_002 Topic 4: Atomic Double-Entry Transfers",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_002_topic4_atomic_double_entry_transfers_note.txt"})}),e.jsx(r,{note:"This is the crown jewel of banking software: an atomic fund transfer! If debiting from Account A succeeds, but crediting Account B fails, the transaction rolls back completely so not a single rupee is lost! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{v as T,I as a,B as b,R as c,j as d};
