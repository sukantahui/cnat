import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
 * Topic 0: What is JDBC - Java Database Connectivity Overview\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Driver;\r
import java.sql.DriverManager;\r
import java.util.Enumeration;\r
\r
public class WhatIsJdbcOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT IS JDBC (JAVA DATABASE CONNECTIVITY) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. DEFINITION & PHILOSOPHY OF JDBC:");\r
        System.out.println("  - JDBC (Java Database Connectivity) is the core Java standard API (java.sql & javax.sql)");\r
        System.out.println("  - It provides a vendor-neutral interface for executing SQL queries, managing transactions,");\r
        System.out.println("    and processing relational tabular result sets.\\n");\r
\r
        System.out.println(">>> 2. REGISTERED JDBC DRIVERS IN CURRENT RUNTIME ENVIRONMENT:");\r
        Enumeration<Driver> drivers = DriverManager.getDrivers();\r
        int count = 0;\r
        while (drivers.hasMoreElements()) {\r
            Driver driver = drivers.nextElement();\r
            System.out.println("  - Driver: " + driver.getClass().getName() + " (Version: " + driver.getMajorVersion() + "." + driver.getMinorVersion() + ")");\r
            count++;\r
        }\r
        if (count == 0) {\r
            System.out.println("  - (No external database driver JARs currently loaded on system classpath)");\r
        }\r
\r
        System.out.println("\\n>>> 3. THE JDBC CONTRACT:");\r
        System.out.println("  - Write standard Java code against JDBC interfaces (Connection, Statement, ResultSet).");\r
        System.out.println("  - Swap database backends (MySQL <-> PostgreSQL) by merely changing the driver JAR & JDBC URL!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
Topic 0: What is JDBC Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS JDBC:\r
   - Specification and API developed by Sun Microsystems / Oracle.\r
   - Core packages: 'java.sql' (core interfaces) and 'javax.sql' (advanced server data source APIs).\r
\r
2. KEY CORE INTERFACES:\r
   - 'Driver'          : Database vendor adapter.\r
   - 'Connection'      : Active socket connection to the database.\r
   - 'Statement'       : Container for executing SQL commands.\r
   - 'ResultSet'       : Tabular cursor over SQL query results.\r
   - 'SQLException'    : Root checked exception for all database errors.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"What two primary packages form the standard JDBC API in the Java Standard Edition library?",shortAnswer:"java.sql (containing fundamental interfaces like Connection, Statement, and ResultSet) and javax.sql (containing enterprise extensions like DataSource, ConnectionPoolDataSource, and RowSet).",explanation:"Standard Java SE enterprise data access foundation.",hint:"java.sql and javax.sql.",level:"Beginner",codeExample:"import java.sql.*; import javax.sql.*;"},{question:"Why is JDBC called a vendor-neutral database API?",shortAnswer:"Because developers write code against standardized Java interfaces (java.sql.Connection, Statement, ResultSet), while database vendors provide concrete driver implementations (MySQL Connector, pgJDBC, ojdbc) that translate standard calls into vendor-specific network protocols.",explanation:"Allows switching database vendors without rewriting business query logic.",hint:"Code uses standard Java interfaces while vendor drivers handle network protocols.",level:"Intermediate",codeExample:"Connection conn = DriverManager.getConnection(url, user, pass);"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_001 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JDBC & Data Access"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What is JDBC: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Java Database Connectivity Overview"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Bridging Java and Relational Databases: the universal SQL standard API connecting Java applications to MySQL, PostgreSQL, Oracle, SQLite, and SQL Server."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"WhatIsJdbcOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"JDBC Architecture FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 011_001 Topic 0: What is JDBC Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_001_topic0_what_is_jdbc_overview_note.txt"})}),e.jsx(a,{note:"Welcome to Segment 11 (JDBC & Data Access)! JDBC is the foundation of all Java database connectivity — Hibernate, Spring Data, and JPA all sit on top of JDBC! Master the fundamentals first! — Sukanta Hui"})]})}const f=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
 * Topic 1: JDBC Architecture - From Application to Database Engine\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class JdbcArchitectureLayersDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: JDBC ARCHITECTURE LAYERS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4-LAYER JDBC ARCHITECTURAL STACK:");\r
        System.out.println("  ┌─────────────────────────────────────────────────────────────┐");\r
        System.out.println("  │ 1. APPLICATION LAYER (Your Business Code / Spring / DAO)    │");\r
        System.out.println("  │    - Calls: connection.prepareStatement("SELECT ...");       │");\r
        System.out.println("  ├─────────────────────────────────────────────────────────────┤");\r
        System.out.println("  │ 2. JDBC API LAYER (java.sql.* Standard Interfaces)          │");\r
        System.out.println("  │    - Defines: Connection, PreparedStatement, ResultSet.     │");\r
        System.out.println("  ├─────────────────────────────────────────────────────────────┤");\r
        System.out.println("  │ 3. JDBC DRIVER MANAGER / DATASOURCE LAYER                   │");\r
        System.out.println("  │    - Discovers drivers, establishes connections via URL.    │");\r
        System.out.println("  ├─────────────────────────────────────────────────────────────┤");\r
        System.out.println("  │ 4. VENDOR JDBC DRIVER LAYER (MySQL, PostgreSQL, Oracle JAR) │");\r
        System.out.println("  │    - Implements interfaces, encodes TCP wire protocol.      │");\r
        System.out.println("  ├─────────────────────────────────────────────────────────────┤");\r
        System.out.println("  │ 5. DATABASE SERVER ENGINE (RDBMS Engine)                    │");\r
        System.out.println("  │    - Executes SQL, manages B-Tree indexes, returns rows.    │");\r
        System.out.println("  └─────────────────────────────────────────────────────────────┘");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
Topic 1: JDBC Architecture Layers\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LAYER ROLES:\r
   - Application Code : Interacts exclusively with standard interfaces.\r
   - 'DriverManager'  : Manages a list of database drivers and matches the connection URL.\r
   - Driver JAR       : Translates method calls (e.g. 'executeQuery()') into binary database network packets.\r
   - Database Engine  : Processes query plans and returns row buffers.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,p=[{question:"What is the primary role of the java.sql.DriverManager class in the JDBC architecture?",shortAnswer:"DriverManager acts as the factory service locator that registers available database drivers and iterates through them to find one that recognizes the requested JDBC connection URL when DriverManager.getConnection() is called.",explanation:"Coordinates driver registration and initial connection bootstrapping.",hint:"Manages registered drivers and selects the correct one for the given URL.",level:"Beginner",codeExample:"DriverManager.getConnection('jdbc:postgresql://localhost/db', 'user', 'pass')"},{question:"Why is the JDBC API composed almost entirely of interfaces rather than concrete classes?",shortAnswer:"To achieve loose coupling and polymorphism. Java defines the abstract specification, allowing database vendors (Oracle, MySQL, Microsoft, Postgres) to write concrete implementations optimized for their specific database network protocols.",explanation:"Separation of specification from vendor implementation.",hint:"Defines the specification while vendor drivers provide the concrete implementations.",level:"Intermediate",codeExample:"Interface: java.sql.Connection; Impl: org.postgresql.jdbc.PgConnection"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_001 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JDBC & Data Access"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["JDBC Architecture: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"From Application to Database Engine"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The 4-tier layer model: Application Code → JDBC API (Interfaces) → DriverManager → Vendor Driver → Database Server."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"JdbcArchitectureLayersDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"JDBC Architecture FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 011_001 Topic 1: JDBC Architecture Layers",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_001_topic1_jdbc_architecture_layers_note.txt"})}),e.jsx(a,{note:"Think of JDBC as a universal plug socket! Your Java app talks to the JDBC API interfaces, DriverManager chooses the right driver, and the Driver translates your SQL into wire packets sent to MySQL or PostgreSQL! — Sukanta Hui"})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 010_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
 * Topic 2: The 4 Types of JDBC Drivers - From Type 1 to Type 4 Pure Java Thin Driver\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class FourTypesJdbcDriversDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: THE 4 TYPES OF JDBC DRIVERS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 HISTORICAL DRIVER TYPES:");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  DRIVER TYPE    NAME                    ARCHITECTURE                     MODERN STATUS");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  Type 1         JDBC-ODBC Bridge        Java -> ODBC C Driver -> DB      OBSOLETE (Removed in Java 8)");\r
        System.out.println("  Type 2         Native-API Driver       Java -> Native C++ Client -> DB  RARE (Requires C++ client installed)");\r
        System.out.println("  Type 3         Network-Protocol Driver Java -> Middleware Server -> DB  RARE (Three-tier proxy model)");\r
        System.out.println("  Type 4         Direct Pure Java Thin   Java -> Direct TCP Socket -> DB  UNIVERSAL STANDARD (100% Industry Default)");\r
        System.out.println("  -----------------------------------------------------------------------------------------\\n");\r
\r
        System.out.println(">>> WHY TYPE 4 WENT ON TO WIN THE INDUSTRY:");\r
        System.out.println("  1. 100% Pure Java bytecode (zero platform-specific native C/C++ binaries).");\r
        System.out.println("  2. Zero client-side installation (simply add one Maven dependency!).");\r
        System.out.println("  3. Direct TCP network socket connection to the database server.");\r
        System.out.println("  4. Platform independent across Linux, Windows, macOS, Docker containers, and Cloud.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
Topic 2: The 4 Types of JDBC Drivers\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DRIVER TAXONOMY:\r
   - Type 1 : JDBC-ODBC Bridge (obsolete, dropped in JDK 8).\r
   - Type 2 : Native-API Driver (uses JNI C/C++ client libraries like OCI).\r
   - Type 3 : Network-Protocol Driver (communicates via middle-tier application server).\r
   - Type 4 : Native-Protocol Pure Java Driver (Direct TCP socket communication).\r
\r
2. COMMON TYPE 4 DRIVER CLASSES:\r
   - MySQL      : 'com.mysql.cj.jdbc.Driver'\r
   - PostgreSQL : 'org.postgresql.Driver'\r
   - Oracle     : 'oracle.jdbc.OracleDriver'\r
   - SQLite     : 'org.sqlite.JDBC'\r
   - H2         : 'org.h2.Driver'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"Why are Type 4 JDBC drivers (Pure Java Thin Drivers) the universal industry standard today?",shortAnswer:"Because they are written 100% in pure Java, require zero native C/C++ client software or ODBC installation on client machines, and communicate directly with the database server over TCP/IP sockets, providing complete cross-platform portability.",explanation:"Can be deployed anywhere simply by including a single JAR file.",hint:"100% pure Java, zero native client libraries, direct TCP communication.",level:"Beginner",codeExample:"Dependency: org.postgresql:postgresql:42.7.2 (Type 4 Driver)"},{question:"What happened to the Type 1 JDBC-ODBC Bridge driver in modern Java releases?",shortAnswer:"It was completely removed in Java 8 because ODBC is outdated, platform-dependent, insecure, and requires native 32-bit/64-bit OS DLLs.",explanation:"Java SE 8 dropped sun.jdbc.odbc.JdbcOdbcDriver entirely.",hint:"Removed in Java 8.",level:"Beginner",codeExample:"Type 1 was removed in Java 8."}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_001 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JDBC & Data Access"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The 4 Types of JDBC Drivers: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"From Type 1 to Type 4 Pure Java Thin Driver"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Driver taxonomy: Type 1 (JDBC-ODBC bridge), Type 2 (Native API), Type 3 (Network Protocol), and Type 4 (Direct Pure Java Thin Driver)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"FourTypesJdbcDriversDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"JDBC Architecture FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:v,title:"Module 011_001 Topic 2: The 4 Types of JDBC Drivers",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_001_topic2_four_types_jdbc_drivers_note.txt"})}),e.jsx(a,{note:"In modern Java, Type 4 Pure Java Thin Drivers are the 100% undisputed standard! They need no client software, no C++ libraries, and speak pure TCP directly to the database! Type 1 was removed in Java 8! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
 * Topic 3: Connecting via DriverManager - DriverManager.getConnection()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.DriverManager;\r
import java.sql.SQLException;\r
\r
public class ConnectingViaDriverManagerDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: CONNECTING VIA DRIVERMANAGER - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. JDBC 4.0+ AUTOMATIC DRIVER DISCOVERY (ServiceLoader):");\r
        System.out.println("  - Old Java (JDBC 3.0): Required 'Class.forName("com.mysql.cj.jdbc.Driver");'");\r
        System.out.println("  - Modern Java (JDBC 4.0+): Driver JAR contains 'META-INF/services/java.sql.Driver'");\r
        System.out.println("  - DriverManager automatically discovers and registers all drivers on classpath!\\n");\r
\r
        System.out.println(">>> 2. ESTABLISHING A CONNECTION SYNTAX:");\r
        System.out.println("  String url  = "jdbc:mysql://localhost:3306/barrackpore_academy";");\r
        System.out.println("  String user = "admin";");\r
        System.out.println("  String pass = "secure_pass_123";\\n");\r
        System.out.println("  try (Connection conn = DriverManager.getConnection(url, user, pass)) {");\r
        System.out.println("      System.out.println("Connected successfully: " + conn.isValid(2));");\r
        System.out.println("  } catch (SQLException ex) {");\r
        System.out.println("      System.err.println("Connection failed: " + ex.getMessage());");\r
        System.out.println("  }");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
Topic 3: Connecting via DriverManager\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DRIVER REGISTRATION:\r
   - Modern JDBC (Java 6+) uses 'java.util.ServiceLoader' to discover driver classes automatically.\r
   - Calling 'Class.forName()' is obsolete and no longer necessary.\r
\r
2. 'DriverManager.getConnection()' SIGNATURES:\r
   - 'getConnection(String url)'\r
   - 'getConnection(String url, String user, String password)'\r
   - 'getConnection(String url, Properties info)'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,D=[{question:"Why is calling Class.forName('com.mysql.cj.jdbc.Driver') no longer required in modern Java applications?",shortAnswer:"Because JDBC 4.0 introduced automatic driver discovery via the standard Java ServiceLoader mechanism. When the driver JAR is placed on the classpath, the JVM automatically scans META-INF/services/java.sql.Driver and registers the driver with DriverManager at startup.",explanation:"Eliminates boilerplate reflection code in applications.",hint:"Automatic driver discovery via Java ServiceLoader in META-INF/services.",level:"Intermediate",codeExample:"Connection conn = DriverManager.getConnection(url, user, pass);"},{question:"What checked exception is thrown if DriverManager cannot connect to the database?",shortAnswer:"java.sql.SQLException",explanation:"All JDBC operations declare and throw SQLException upon error.",hint:"java.sql.SQLException",level:"Beginner",codeExample:"try { ... } catch (SQLException e) { e.printStackTrace(); }"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_001 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JDBC & Data Access"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Connecting via DriverManager: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"DriverManager.getConnection()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Establishing the first connection: Class.forName() driver loading vs automatic JDBC 4.0 ServiceLoader discovery, credentials, and connection lifecycle."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"ConnectingViaDriverManagerDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"JDBC Architecture FAQs",questions:D})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:C,title:"Module 011_001 Topic 3: Connecting via DriverManager",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_001_topic3_connecting_via_drivermanager_note.txt"})}),e.jsx(a,{note:"In old Java (before JDBC 4.0), you had to write Class.forName('com.mysql.cj.jdbc.Driver') to load the driver! In modern Java, JDBC uses Java ServiceLoader (META-INF/services/java.sql.Driver) to load drivers automatically! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
 * Topic 4: Understanding JDBC Connection URLs - Syntax & Parameters\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class JdbcConnectionUrlsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: UNDERSTANDING JDBC CONNECTION URLS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. ANATOMY OF A JDBC URL:");\r
        System.out.println("  Pattern: jdbc:<subprotocol>:<subname/connection-details>");\r
        System.out.println("  Example: jdbc:mysql://localhost:3306/barrackpore_db?useSSL=true&serverTimezone=UTC\\n");\r
\r
        System.out.println(">>> 2. PRODUCTION JDBC URL EXAMPLES BY DATABASE ENGINE:");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
        System.out.println("  DATABASE     DEFAULT PORT   JDBC CONNECTION URL PATTERN");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
        System.out.println("  MySQL        3306           jdbc:mysql://localhost:3306/academy_db?serverTimezone=UTC");\r
        System.out.println("  PostgreSQL   5432           jdbc:postgresql://localhost:5432/academy_db?sslmode=verify-full");\r
        System.out.println("  Oracle       1521           jdbc:oracle:thin:@localhost:1521:xe (or @//localhost:1521/ORCL)");\r
        System.out.println("  SQL Server   1433           jdbc:sqlserver://localhost:1433;databaseName=academy_db");\r
        System.out.println("  SQLite       N/A (File)     jdbc:sqlite:/var/data/academy.db");\r
        System.out.println("  H2 In-Memory N/A (RAM)      jdbc:h2:mem:testdb;DB_CLOSE_DELAY=-1");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_001: JDBC Architecture, Drivers & Connection Pooling (HikariCP)\r
Topic 4: JDBC Connection URLs\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. GENERAL SYNTAX FORMAT:\r
   - 'jdbc:<subprotocol>://<host>:<port>/<database>?<param1>=<val1>&<param2>=<val2>'\r
\r
2. ESSENTIAL PRODUCTION PARAMETERS:\r
   - 'serverTimezone=UTC' (prevents date/time offset discrepancies).\r
   - 'useSSL=true / sslmode=require' (enforces encrypted transport).\r
   - 'connectTimeout=5000' (caps TCP connect wait time).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,T=[{question:"What are the three main components of every JDBC connection URL?",shortAnswer:"1. The 'jdbc:' prefix (identifies the protocol), 2. The subprotocol (identifies the database driver type, e.g. 'mysql', 'postgresql', 'oracle'), and 3. The subname (host, port, database name, and connection parameters).",explanation:"Standard uniform resource locator pattern in JDBC.",hint:"1. 'jdbc:', 2. subprotocol (db vendor), 3. subname (host/port/db).",level:"Beginner",codeExample:"jdbc:postgresql://localhost:5432/mydb"},{question:"What is the format of an in-memory embedded H2 database JDBC URL?",shortAnswer:"jdbc:h2:mem:<dbname>;DB_CLOSE_DELAY=-1",explanation:"Widely used for unit and integration testing without spinning up external database servers.",hint:"jdbc:h2:mem:testdb",level:"Beginner",codeExample:"jdbc:h2:mem:testdb;DB_CLOSE_DELAY=-1"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_001 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JDBC & Data Access"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Understanding JDBC Connection URLs: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Syntax & Parameters"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Connecting to database engines: analyzing jdbc:subprotocol:subname patterns for MySQL, PostgreSQL, Oracle, SQLite, and H2 with query tuning flags."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"JdbcConnectionUrlsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"JDBC Architecture FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 011_001 Topic 4: JDBC Connection URLs",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_001_topic4_jdbc_connection_urls_note.txt"})}),e.jsx(a,{note:"Every JDBC URL starts with 'jdbc:' followed by the subprotocol like 'mysql:' or 'postgresql:' and the server host, port, and database name! You can append parameters like ?sslmode=require&serverTimezone=UTC! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{f as T,B as a,N as b,R as c,I as d};
