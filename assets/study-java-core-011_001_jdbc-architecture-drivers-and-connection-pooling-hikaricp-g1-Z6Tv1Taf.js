import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as o,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
 * Topic 5: The Connection Interface - java.sql.Connection\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class ConnectionInterfaceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: THE java.sql.Connection INTERFACE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> KEY METHODS OF THE java.sql.Connection INTERFACE:");\r
        System.out.println("  1. STATEMENT FACTORIES:");\r
        System.out.println("     - conn.createStatement()                    : Creates generic SQL statement.");\r
        System.out.println("     - conn.prepareStatement(sql)                : Creates pre-compiled parametrized statement.");\r
        System.out.println("     - conn.prepareCall(sql)                     : Creates stored procedure call statement.\\n");\r
\r
        System.out.println("  2. TRANSACTION MANAGEMENT:");\r
        System.out.println("     - conn.setAutoCommit(false)                 : Disables auto-commit; begins manual transaction.");\r
        System.out.println("     - conn.commit()                             : Flushes and permanently persists transaction changes.");\r
        System.out.println("     - conn.rollback()                           : Reverts all uncommitted changes upon error.\\n");\r
\r
        System.out.println("  3. HEALTH & SESSION METADATA:");\r
        System.out.println("     - conn.isValid(int timeoutSeconds)          : Checks if TCP socket and DB session are active.");\r
        System.out.println("     - conn.getMetaData()                        : Returns DatabaseMetaData (tables, versions, dialects).");\r
        System.out.println("     - conn.close()                              : Closes socket (or returns connection to connection pool).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
Topic 5: The java.sql.Connection Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS CONNECTION:\r
   - Extends 'java.lang.AutoCloseable' and 'java.sql.Wrapper'.\r
   - Encapsulates stateful database session context (current user, transaction state, temporary tables).\r
\r
2. AUTO-COMMIT DEFAULT:\r
   - Default is 'autoCommit = true' (every single SQL statement commits immediately).\r
   - In enterprise apps, disable auto-commit to execute multi-step atomic transactions!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"Why does java.sql.Connection implement java.lang.AutoCloseable?",shortAnswer:"To support Java's try-with-resources statement, ensuring that database connections, sockets, and server session handles are automatically closed and returned to the connection pool even if runtime exceptions occur.",explanation:"Eliminates database connection leaks.",hint:"Enables automatic cleanup with try-with-resources.",level:"Beginner",codeExample:"try (Connection conn = dataSource.getConnection()) { ... }"},{question:"What is the default auto-commit mode of a newly opened JDBC Connection?",shortAnswer:"True (auto-commit enabled), which means every individual SQL update or insert statement commits immediately to the database as its own independent transaction.",explanation:"Must be set to false for manual multi-statement transaction management.",hint:"True (enabled by default).",level:"Beginner",codeExample:"conn.setAutoCommit(false); // Begin manual transaction"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_001 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JDBC & Data Access"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Connection Interface: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.sql.Connection"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The database session gateway: creating statements, managing auto-commit transactions, checking connection validity, and closing sessions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:r,title:"ConnectionInterfaceDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"JDBC Architecture FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(o,{content:s,title:"Module 011_001 Topic 5: The java.sql.Connection Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_001_topic5_connection_interface_note.txt"})}),e.jsx(a,{note:"The java.sql.Connection represents an open TCP socket to your database server! It is the factory for creating Statements, PreparedStatements, and managing transactions with setAutoCommit(false)! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
 * Topic 6: The Connection Bottleneck - TCP Handshakes & Auth Latency\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class ConnectionBottleneckLatencyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: THE CONNECTION BOTTLENECK - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 7 EXPENSIVE STEPS OF OPENING A PHYSICAL DB CONNECTION:");\r
        System.out.println("  1. DNS Resolution              : Resolving DB hostname to IP (1 - 5 ms)");\r
        System.out.println("  2. TCP 3-Way Handshake         : SYN, SYN-ACK, ACK network round-trips (5 - 20 ms)");\r
        System.out.println("  3. TLS / SSL Handshake         : Certificate exchange, cipher negotiation (10 - 40 ms)");\r
        System.out.println("  4. Authentication Protocol     : Password hashing, challenge-response token (10 - 30 ms)");\r
        System.out.println("  5. Server Process / Thread Fork: DB allocates memory buffers and backend worker process (20 - 50 ms)");\r
        System.out.println("  6. Session Initialization      : Loading session variables, character encoding (5 - 15 ms)");\r
        System.out.println("  7. TOTAL OPENING OVERHEAD      : 50 ms - 200 ms PER CONNECTION!\\n");\r
\r
        System.out.println(">>> THE DISASTER SCENARIO (Manual DriverManager in Web Server):");\r
        System.out.println("  - 1,000 HTTP Requests / sec x 100ms connection latency = 100 SECONDS of wasted wait time!");\r
        System.out.println("  - Database server process crashes due to 'max_connections' exhaustion!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
Topic 6: The Connection Bottleneck\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY CREATING NEW CONNECTIONS PER REQUEST IS FATAL:\r
   - High Latency : 50ms - 200ms per connection creation (versus &lt;1ms for cached pool connections).\r
   - High DB CPU  : Cryptographic TLS handshakes and process fork overhead exhaust database CPU.\r
   - Resource Cap : Database server 'max_connections' limit (e.g. 151 in MySQL) is quickly breached.\r
\r
2. SOLUTION:\r
   - Connection Pooling (pre-establishing a fixed pool of persistent warm connections).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"Why is calling DriverManager.getConnection() on every incoming HTTP request considered a severe architectural anti-pattern in production web applications?",shortAnswer:"Because creating a physical database connection involves heavy network latency (TCP 3-way handshake, TLS cryptographic handshake, user authentication, and DB server worker process spawning), adding 50–200ms of latency per request and quickly exhausting database server connection limits.",explanation:"Connection creation is one of the most expensive operations in enterprise computing.",hint:"High latency (TCP/TLS/Auth) and database server process exhaustion.",level:"Beginner",codeExample:"Anti-pattern: creating new physical connection on every HTTP request."},{question:"What error occurs on the database server when too many applications open unpooled direct connections simultaneously?",shortAnswer:"The database server rejects connections and throws errors such as 'Too many connections' (MySQL error 1040) or 'FATAL: sorry, too many clients already' (PostgreSQL), crashing application traffic.",explanation:"Databases have strict concurrent connection limits.",hint:"MySQL 'Too many connections' error 1040.",level:"Intermediate",codeExample:"java.sql.SQLException: Too many connections (MySQL 1040)"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_001 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JDBC & Data Access"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Connection Bottleneck: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"TCP Handshakes & Auth Latency"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Why manual connections kill performance: analyzing the 50–200ms latency penalty of creating new database connections for every web request."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:l,title:"ConnectionBottleneckLatencyDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"JDBC Architecture FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(o,{content:d,title:"Module 011_001 Topic 6: The Connection Bottleneck",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_001_topic6_connection_bottleneck_latency_note.txt"})}),e.jsx(a,{note:"Creating a new physical DB connection takes 50 to 200 milliseconds! It requires DNS lookup, 3-way TCP handshake, TLS handshake, SSL certificate verification, and user password hashing! In a web app with 1,000 requests/sec, opening connections manually will CRASH your server! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
 * Topic 7: Introduction to Connection Pooling - Pre-Warmed Pool Architecture\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class ConnectionPoolingIntroductionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: CONNECTION POOLING INTRODUCTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> HOW A CONNECTION POOL OPERATES:");\r
        System.out.println("  1. INITIALIZATION : Pool opens a pre-warmed set of physical TCP connections (e.g. 10 connections) at startup.");\r
        System.out.println("  2. BORROW (Lease) : Application thread calls 'dataSource.getConnection()' -> Pool hands over an available connection in < 1ms!");\r
        System.out.println("  3. EXECUTION      : Thread executes SQL queries over the warm TCP socket.");\r
        System.out.println("  4. RETURN (Close) : Thread calls 'connection.close()' -> Pool PROXY intercepts the call and RETURNS the connection to the pool rather than severing the TCP socket!\\n");\r
\r
        System.out.println(">>> DRAMATIC METRICS COMPARISON:");\r
        System.out.println("  - Direct DriverManager Connection : ~150 ms latency per request.");\r
        System.out.println("  - Connection Pool (HikariCP)      : ~0.002 ms (2 microseconds!) lease latency!");\r
        System.out.println("  - 75,000x faster connection acquisition! ⚡");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
Topic 7: Connection Pooling Introduction\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE MECHANISM:\r
   - Maintains a queue of open, authenticated physical database connections.\r
   - Wraps physical connections in Dynamic Proxies ('ProxyConnection').\r
\r
2. THE PROXY 'close()' INTERCEPTION:\r
   - When user code calls 'connection.close()', the proxy does NOT close the underlying TCP socket.\r
   - Instead, it resets session state (auto-commit, rollback uncommitted work) and returns the physical\r
     connection back to the pool queue for reuse!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"What actually happens when an application calls connection.close() on a connection obtained from a connection pool?",shortAnswer:"The connection pool proxy intercepts the close() invocation, resets any modified session parameters (such as auto-commit status), and returns the underlying physical connection to the idle pool for reuse, rather than closing the physical TCP socket.",explanation:"Keeps the socket connection warm for the next request.",hint:"Returns the connection to the idle pool rather than closing the physical socket.",level:"Beginner",codeExample:"conn.close(); // Proxy returns connection back to HikariCP pool"},{question:"What is the typical connection acquisition latency when using a high-performance connection pool compared to direct DriverManager?",shortAnswer:"A high-performance connection pool provides connection leasing in microseconds (under 0.01ms), compared to 50–200ms when establishing a new physical connection via DriverManager.",explanation:"Multi-thousand-fold speedup.",hint:"Microseconds (<0.01ms) versus 50-200ms.",level:"Intermediate",codeExample:"Pool lease: 0.002ms; DriverManager: 100ms."}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_001 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JDBC & Data Access"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Introduction to Connection Pooling: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Pre-Warmed Pool Architecture"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Reusing active sockets: how connection pools maintain persistent physical connections and transparently intercept connection.close() to return sockets to the pool."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:m,title:"ConnectionPoolingIntroductionDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"JDBC Architecture FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(o,{content:h,title:"Module 011_001 Topic 7: Connection Pooling Introduction",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_001_topic7_connection_pooling_introduction_note.txt"})}),e.jsx(a,{note:"A Connection Pool is like a fleet of rental cars! Instead of buying a new car and throwing it away after every trip, your thread borrows a car from the pool, drives it, and returns it to the parking lot with connection.close()! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
 * Topic 8: The DataSource Interface - javax.sql.DataSource\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import javax.sql.DataSource;\r
import java.sql.Connection;\r
import java.sql.SQLException;\r
\r
public class DataSourceInterfaceDemo {\r
\r
    // Service class depends strictly on the DataSource interface abstraction:\r
    public static class StudentDataService {\r
        private final DataSource dataSource;\r
\r
        public StudentDataService(DataSource dataSource) {\r
            this.dataSource = dataSource;\r
        }\r
\r
        public void printActiveStudentCount() {\r
            try (Connection conn = dataSource.getConnection()) {\r
                System.out.println("   [SERVICE]: Borrowed connection from DataSource successfully: " + conn.getClass().getSimpleName());\r
            } catch (SQLException ex) {\r
                System.err.println("   [SERVICE ERROR]: " + ex.getMessage());\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: THE javax.sql.DataSource INTERFACE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> DRIVERMANAGER VS DATASOURCE:");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  FEATURE               DriverManager                 javax.sql.DataSource");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  Connection Strategy   Creates new physical socket   Borrows from pre-warmed pool");\r
        System.out.println("  Design Pattern        Static utility methods        Factory Interface (Polymorphic)");\r
        System.out.println("  Dependency Injection  Hard to mock / inject         Easily injected via Spring / Guice");\r
        System.out.println("  JNDI Lookup           Not supported                 Native JNDI resource support");\r
        System.out.println("  Enterprise Standard   Legacy / CLI only             Modern Production Standard (100%)");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
Topic 8: The javax.sql.DataSource Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS DATASOURCE:\r
   - Factory interface defined in 'javax.sql.DataSource'.\r
   - Represents a source of physical or pooled database connections.\r
\r
2. CORE METHOD:\r
   - 'Connection getConnection()'\r
   - 'Connection getConnection(String username, String password)'\r
\r
3. THREE TYPES OF DATASOURCE IMPLEMENTATIONS:\r
   - Basic DataSource            : Produces unpooled connections.\r
   - ConnectionPoolDataSource    : Produces pooled connections (HikariCP, Commons DBCP2).\r
   - XADataSource                : Produces distributed 2-phase commit transactions.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,C=[{question:"Why is javax.sql.DataSource preferred over DriverManager in modern Java enterprise applications?",shortAnswer:"DataSource is an interface that supports dependency injection, configuration externalization, JNDI lookups, and transparent connection pooling, whereas DriverManager relies on rigid static methods and creates expensive unpooled physical connections.",explanation:"Standard data access factory pattern in Spring and Jakarta EE.",hint:"Supports dependency injection, connection pooling, and configuration externalization.",level:"Beginner",codeExample:"public MyService(DataSource ds) { this.ds = ds; }"},{question:"What is the difference between DataSource and XADataSource?",shortAnswer:"A standard DataSource produces standard single-database connections, whereas an XADataSource produces connections capable of participating in distributed, multi-database two-phase commit (2PC) transactions coordinated by a transaction manager.",explanation:"XA represents the Open Group distributed transaction protocol.",hint:"XADataSource supports distributed two-phase commit transactions.",level:"Intermediate",codeExample:"XADataSource xaDs = new PgXADataSource();"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_001 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JDBC & Data Access"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The DataSource Interface: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"javax.sql.DataSource"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The enterprise standard factory: why DataSource completely replaces DriverManager in modern enterprise architecture, dependency injection, and JNDI."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:S,title:"DataSourceInterfaceDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"JDBC Architecture FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(o,{content:g,title:"Module 011_001 Topic 8: The javax.sql.DataSource Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_001_topic8_datasource_interface_note.txt"})}),e.jsx(a,{note:"Never inject DriverManager into your services! In modern Java and Spring, always inject javax.sql.DataSource! DataSource decouples your code from database connection mechanics and gives you connection pooling for free! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
 * Topic 9: HikariCP - Industry Standard Zero-Overhead Connection Pool\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class HikariCpConnectionPoolDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: HIKARICP ZERO-OVERHEAD CONNECTION POOL - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 ARCHITECTURAL INNOVATIONS BEHIND HIKARICP'S SPEED:");\r
        System.out.println("  1. BYTECODE GENERATION (Javassist):");\r
        System.out.println("     - Strips out 90% of dynamic proxy overhead; compiles proxy delegates directly to bytecode!\\n");\r
\r
        System.out.println("  2. ConcurrentBag (Lock-Free Data Structure):");\r
        System.out.println("     - Custom lock-free lock-stealing collection based on ThreadLocals.");\r
        System.out.println("     - Zero lock contention between competing threads!\\n");\r
\r
        System.out.println("  3. FastList (ArrayList Replacement):");\r
        System.out.println("     - Eliminates range checking in remove() and scans from tail to head (LIFO removal in O(1)).\\n");\r
\r
        System.out.println("  4. MICRO-OPTIMIZED TO CPU CACHE LINES:");\r
        System.out.println("     - Classes padded to align perfectly with 64-byte L1/L2 CPU cache lines!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
Topic 9: HikariCP Connection Pool\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS HIKARICP:\r
   - High-performance, zero-overhead JDBC connection pool created by Brett Wooldridge.\r
   - The default connection pool in Spring Boot 2.x and 3.x.\r
\r
2. WHY IT DOMINATES BENCHMARKS:\r
   - 'ConcurrentBag' data structure avoids lock contention across CPU cores.\r
   - 'FastList' speeds up Statement tracking by 2x.\r
   - Eliminates reflection overhead via direct Javassist bytecode synthesis.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"Why is HikariCP the default connection pool chosen by the Spring Boot team?",shortAnswer:"Because independent benchmarks proved HikariCP is significantly faster, uses less memory, and exhibits virtually zero lock contention under heavy multi-threaded workloads compared to older pools like Commons DBCP, c3p0, and Tomcat JDBC.",explanation:"Micro-benchmarked with Java Microbenchmark Harness (JMH).",hint:"Fastest execution, lowest memory footprint, and zero lock contention.",level:"Beginner",codeExample:"Spring Boot default: HikariDataSource"},{question:"What custom lock-free collection does HikariCP use to manage connection leasing without thread contention?",shortAnswer:"ConcurrentBag, a specialized lock-free data structure that provides thread-local connection caching with work-stealing semantics.",explanation:"Eliminates global lock synchronization when borrowing connections.",hint:"ConcurrentBag",level:"Advanced",codeExample:"ConcurrentBag: ThreadLocal caching + work-stealing."}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_001 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JDBC & Data Access"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Industry Standard: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"HikariCP Zero-Overhead Connection Pool"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The fastest connection pool on earth: analyzing bytecode-level micro-optimizations, FastList, concurrent bag, and why Spring Boot made it default."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:T,title:"HikariCpConnectionPoolDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"JDBC Architecture FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(o,{content:v,title:"Module 011_001 Topic 9: HikariCP Connection Pool",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_001_topic9_hikaricp_connection_pool_note.txt"})}),e.jsx(a,{note:"HikariCP is Japanese for 'Light / Shining Speed'! It is the default connection pool in Spring Boot because its author engineered it at the bytecode and CPU cache-line level! It is orders of magnitude faster than Tomcat CP or c3p0! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"}));export{N as T,P as a,j as b,I as c,w as d};
