import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 011_005: Batch Updates & DAO Pattern\r
 * Topic 0: The Network Round-Trip Problem - Loop Latency Bottleneck\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class NetworkRoundtripProblemDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: THE NETWORK ROUND-TRIP BOTTLENECK - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE MATHEMATICS OF LOOP LATENCY:");\r
        System.out.println("  - Dataset Size       : 10,000 Student Records");\r
        System.out.println("  - Network RTT Latency: 5 milliseconds (Client -> DB Server -> Client)\\n");\r
\r
        System.out.println(">>> SCENARIO A: INDIVIDUAL INSERTS IN A FOR-LOOP:");\r
        System.out.println("  - 10,000 separate TCP request/response packets.");\r
        System.out.println("  - Total Time: 10,000 * 5ms = 50,000 ms = 50.0 SECONDS! (Unusable in production)\\n");\r
\r
        System.out.println(">>> SCENARIO B: JDBC BATCH PROCESSING (addBatch / executeBatch):");\r
        System.out.println("  - 10 batches of 1,000 rows each = 10 network roundtrips.");\r
        System.out.println("  - Total Time: 10 * 5ms + DB write time = ~0.65 SECONDS! (75x Speedup!) 🚀");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_005: Batch Updates & DAO Pattern\r
Topic 0: Network Round-Trip Problem\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE LATENCY OVERHEAD:\r
   - Every individual 'executeUpdate()' requires:\r
     * Serialization of SQL packet\r
     * Network socket transit\r
     * Database parse and execute\r
     * Disk write and return packet\r
   - In a loop of N iterations, latency multiplies N times!\r
\r
2. THE SOLUTION:\r
   - Group statements in client buffer using JDBC Batching!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"Why does inserting 5,000 rows in a standard for-loop with executeUpdate() perform poorly in distributed environments?",shortAnswer:"Because each executeUpdate() requires an independent synchronous network round-trip (RTT) between the Java client and the database server, causing the overall execution time to be dominated by network packet transit latency rather than database processing.",explanation:"Network round-trips multiply with every loop iteration.",hint:"Each loop iteration incurs an individual network round-trip latency.",level:"Beginner",codeExample:"for(Student s : list) { pstmt.executeUpdate(); } // 5,000 network roundtrips!"},{question:"How does JDBC Batch Processing eliminate the network round-trip bottleneck?",shortAnswer:"By accumulating multiple parameterized SQL statement executions in a local memory buffer and sending them across the network in a single consolidated payload.",explanation:"Reduces thousands of network hops into a handful of batch packets.",hint:"Sends hundreds or thousands of rows in a single network transmission.",level:"Beginner",codeExample:"ps.addBatch(); ... ps.executeBatch();"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_005 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Batch Updates & DAO Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Network Round-Trip Problem: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Loop Latency Bottleneck"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Why loops kill throughput: analyzing the performance penalty of executing individual SQL INSERT statements across network sockets."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"NetworkRoundtripProblemDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Batch Updates & DAO FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 011_005 Topic 0: Network Round-Trip Problem",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_005_topic0_network_roundtrip_problem_note.txt"})}),e.jsx(a,{note:"If your database server is across the network with 10ms latency, inserting 10,000 records in a for-loop takes 100 SECONDS of pure waiting for network packets! Batching sends all 10,000 rows in ONE network roundtrip taking less than 1 second! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 011_005: Batch Updates & DAO Pattern\r
 * Topic 1: JDBC Batch Processing - Consolidating Network Payloads\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class JdbcBatchProcessingOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: JDBC BATCH PROCESSING OVERVIEW - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 2 FLAVORS OF JDBC BATCHING:");\r
        System.out.println("  1. Statement.addBatch(String sql):");\r
        System.out.println("     - Groups multiple arbitrary static SQL statements (INSERT, UPDATE, DELETE).");\r
        System.out.println("     - Example: stmt.addBatch("INSERT INTO a VALUES (1)"); stmt.addBatch("UPDATE b SET x=2");\\n");\r
\r
        System.out.println("  2. PreparedStatement.addBatch():");\r
        System.out.println("     - Reuses ONE compiled SQL statement and passes multiple sets of parameter arguments.");\r
        System.out.println("     - 10x to 50x faster than Statement batching due to pre-compilation and wire compression!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_005: Batch Updates & DAO Pattern\r
Topic 1: JDBC Batch Processing Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS BATCH PROCESSING:\r
   - The capability of grouping multiple SQL operations together and executing them in a single call.\r
\r
2. DRIVER-LEVEL OPTIMIZATION (rewriteBatchedStatements):\r
   - In MySQL Connector/J, add '?rewriteBatchedStatements=true' to the JDBC URL to rewrite batch\r
     inserts into multi-value SQL ('INSERT INTO t VALUES (1), (2), (3)...') for massive 10x throughput!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"What is the crucial connection property in MySQL Connector/J that maximizes batch insert performance?",shortAnswer:"rewriteBatchedStatements=true (e.g. jdbc:mysql://localhost:3306/db?rewriteBatchedStatements=true).",explanation:"Rewrites individual batch inserts into consolidated multi-row SQL INSERT statements.",hint:"rewriteBatchedStatements=true",level:"Intermediate",codeExample:"jdbc:mysql://localhost:3306/academy?rewriteBatchedStatements=true"},{question:"Why is PreparedStatement batching superior to Statement batching for bulk data loading?",shortAnswer:"Because PreparedStatement compiles the SQL query once on the database server, sending only binary parameter values in each batch, whereas Statement sends full SQL text strings for every operation.",explanation:"Pre-compilation and compact binary serialization save bandwidth and CPU.",hint:"PreparedStatement sends only binary parameters for a pre-compiled query.",level:"Intermediate",codeExample:"PreparedStatement compiles once; Statement re-parses every SQL string."}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_005 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Batch Updates & DAO Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["JDBC Batch Processing: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Consolidating Network Payloads"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"High-throughput data ingestion: how JDBC drivers package hundreds of parameter sets into unified wire protocol packets."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"JdbcBatchProcessingOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Batch Updates & DAO FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 011_005 Topic 1: JDBC Batch Processing Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_005_topic1_jdbc_batch_processing_overview_note.txt"})}),e.jsx(a,{note:"Think of JDBC Batching like Amazon delivery! Instead of the delivery truck driving to your house 500 times for 500 pencils, it packs all 500 pencils in ONE box and delivers them in a single trip! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 011_005: Batch Updates & DAO Pattern\r
 * Topic 2: PreparedStatement Batching - ps.addBatch() & executeBatch()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.PreparedStatement;\r
import java.sql.SQLException;\r
import java.util.Arrays;\r
\r
public class PreparedStatementBatchOperationsDemo {\r
\r
    public record StudentRecord(int id, String name, String center) {}\r
\r
    public static void insertBatchStudents(Connection conn, StudentRecord[] students) throws SQLException {\r
        String sql = "INSERT INTO students (student_id, name, center) VALUES (?, ?, ?)";\r
\r
        boolean prevAutoCommit = conn.getAutoCommit();\r
        conn.setAutoCommit(false); // Combine batching with manual transaction!\r
\r
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
            for (StudentRecord s : students) {\r
                pstmt.setInt(1, s.id());\r
                pstmt.setString(2, s.name());\r
                pstmt.setString(3, s.center());\r
\r
                // Buffer parameter set in memory:\r
                pstmt.addBatch();\r
            }\r
\r
            // Flush and execute all buffered statements in one network trip:\r
            int[] updateCounts = pstmt.executeBatch();\r
            conn.commit(); // Commit transaction\r
\r
            System.out.println("   [BATCH RESULT]: Executed " + updateCounts.length + " statements successfully.");\r
            System.out.println("   [UPDATE COUNTS]: " + Arrays.toString(updateCounts));\r
\r
        } catch (SQLException ex) {\r
            conn.rollback();\r
            throw ex;\r
        } finally {\r
            conn.setAutoCommit(prevAutoCommit);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: PREPAREDSTATEMENT BATCH OPERATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StudentRecord[] students = {\r
            new StudentRecord(101, "Swadeep Paul", "Barrackpore"),\r
            new StudentRecord(102, "Tuhina Das", "Naihati"),\r
            new StudentRecord(103, "Abhronila Das", "Shyamnagar"),\r
            new StudentRecord(104, "Debangshu Mukherjee", "Ichapur")\r
        };\r
\r
        System.out.println("Ready to batch insert " + students.length + " students in a single network transmission.");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_005: Batch Updates & DAO Pattern\r
Topic 2: PreparedStatement Batch Operations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BATCH API METHODS:\r
   - 'pstmt.addBatch()'    : Appends current parameter values to the internal batch buffer.\r
   - 'pstmt.executeBatch()': Submits the batch to the database engine. Returns 'int[]'.\r
\r
2. RETURN VALUE OF 'executeBatch()':\r
   - An array of integers ('int[]') containing the update count for each command in the batch:\r
     * &gt;= 0 : Successfully executed; value is number of affected rows.\r
     * 'Statement.SUCCESS_NO_INFO' (-2) : Successfully executed, but affected row count is unknown.\r
     * 'Statement.EXECUTE_FAILED' (-3)  : Command failed.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"What does PreparedStatement.executeBatch() return upon successful execution?",shortAnswer:"An integer array (int[]) containing the number of rows affected by each individual statement in the batch.",explanation:"Each element corresponds to one statement in the batch sequence.",hint:"An array of integer update counts (int[]).",level:"Beginner",codeExample:"int[] results = pstmt.executeBatch();"},{question:"What does the constant Statement.SUCCESS_NO_INFO (-2) mean in the int[] returned by executeBatch()?",shortAnswer:"It indicates that the command executed successfully on the database server, but the server or driver does not provide the exact count of modified rows.",explanation:"Common when MySQL rewrites batch inserts into multi-value statements.",hint:"The statement executed successfully, but affected row count is unavailable.",level:"Intermediate",codeExample:"if (results[i] == Statement.SUCCESS_NO_INFO) { /* Success */ }"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_005 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Batch Updates & DAO Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["PreparedStatement Batching: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ps.addBatch() & executeBatch()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The canonical batching syntax: binding parameters, buffering with addBatch(), and executing with executeBatch() returning int[] update counts."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"PreparedStatementBatchOperationsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Batch Updates & DAO FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 011_005 Topic 2: PreparedStatement Batch Operations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_005_topic2_preparedstatement_batch_operations_note.txt"})}),e.jsx(a,{note:"The addBatch() and executeBatch() methods are the workhorses of large ETL systems! executeBatch() returns an int[] array where each integer is the number of rows affected by that specific batch item! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 011_005: Batch Updates & DAO Pattern\r
 * Topic 3: Tuning Batch Sizes - Finding the Golden Chunk Size\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.PreparedStatement;\r
import java.sql.SQLException;\r
import java.util.List;\r
\r
public class TuningBatchSizesDemo {\r
\r
    public static final int BATCH_CHUNK_SIZE = 1000; // Industry Golden Batch Size\r
\r
    public static void insertLargeStudentRoster(Connection conn, List<String> studentNames) throws SQLException {\r
        String sql = "INSERT INTO student_roster (name) VALUES (?)";\r
        conn.setAutoCommit(false);\r
\r
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
            int count = 0;\r
            for (String name : studentNames) {\r
                pstmt.setString(1, name);\r
                pstmt.addBatch();\r
                count++;\r
\r
                // Execute and flush when chunk threshold is reached:\r
                if (count % BATCH_CHUNK_SIZE == 0) {\r
                    pstmt.executeBatch();\r
                    conn.commit(); // Intermediate transaction commit\r
                    System.out.println("   [CHUNK FLUSH]: Processed " + count + " records...");\r
                }\r
            }\r
\r
            // Flush any remaining records that did not fill a full batch chunk:\r
            if (count % BATCH_CHUNK_SIZE != 0) {\r
                pstmt.executeBatch();\r
                conn.commit();\r
                System.out.println("   [FINAL FLUSH]: Completed remaining records. Total: " + count);\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: TUNING BATCH SIZES - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHY BATCH CHUNK TUNING MATTERS:");\r
        System.out.println("  1. Too Small (e.g. 5 rows)     : Still too many network roundtrips.");\r
        System.out.println("  2. Too Large (e.g. 500,000 rows): Driver memory consumption causes Java OutOfMemoryError;");\r
        System.out.println("                                   Database server buffer locks increase dramatically.");\r
        System.out.println("  3. The Golden Sweet Spot       : 500 to 2,000 rows per batch chunk balances RAM and TCP payload sizes!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_005: Batch Updates & DAO Pattern\r
Topic 3: Tuning Batch Sizes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE CHUNKING PATTERN:\r
   'if (++count % BATCH_SIZE == 0) {\r
        pstmt.executeBatch();\r
        conn.commit();\r
    }'\r
\r
2. DON'T FORGET THE TAIL FLUSH:\r
   - Always check 'if (count % BATCH_SIZE != 0)' after the loop to flush trailing records!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"What is the typical recommended batch chunk size for JDBC bulk insertions?",shortAnswer:"500 to 1,000 rows per batch chunk.",explanation:"Provides optimal throughput without overwhelming client JVM RAM or database transaction logs.",hint:"500 to 1,000 rows.",level:"Beginner",codeExample:"int BATCH_SIZE = 1000;"},{question:"Why is a tail flush necessary when batching records in fixed chunk intervals?",shortAnswer:"Because the total number of records processed may not be an exact multiple of the chunk size (e.g. 2,450 records with a batch size of 1,000 leaves 450 unflushed records in the buffer at the end of the loop).",explanation:"Without a tail flush, the remaining records will never be executed.",hint:"Flushes the remaining records that did not make up a full batch interval.",level:"Beginner",codeExample:"if (count % BATCH_SIZE != 0) pstmt.executeBatch();"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_005 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Batch Updates & DAO Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Tuning Batch Sizes: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Finding the Golden Chunk Size"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Balancing RAM and network packets: why 500 to 1,000 items is the industry sweet spot for high-throughput batching."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"TuningBatchSizesDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Batch Updates & DAO FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 011_005 Topic 3: Tuning Batch Sizes",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_005_topic3_tuning_batch_sizes_note.txt"})}),e.jsx(a,{note:"Don't try to batch 1,000,000 records in a single batch! Your JVM heap will run out of memory! Chunk your data into batches of 500 or 1,000 rows, execute each batch, commit, and repeat! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),B=`/**\r
 * Java Core Tutorial - Module 011_005: Batch Updates & DAO Pattern\r
 * Topic 4: Clearing Batches - ps.clearBatch() & Memory Management\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.PreparedStatement;\r
import java.sql.SQLException;\r
\r
public class ClearingBatchesMemoryManagementDemo {\r
\r
    public static void executeSafeBatchWithCleanup(Connection conn) throws SQLException {\r
        String sql = "INSERT INTO audit_archive (msg) VALUES (?)";\r
\r
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
            pstmt.setString(1, "Log Entry 1");\r
            pstmt.addBatch();\r
\r
            pstmt.setString(1, "Log Entry 2");\r
            pstmt.addBatch();\r
\r
            // Explicitly discarding buffered statements before execution if needed:\r
            boolean shouldDiscard = false;\r
            if (shouldDiscard) {\r
                pstmt.clearBatch();\r
                System.out.println("   [CLEAR]: Batch buffer emptied successfully.");\r
            } else {\r
                pstmt.executeBatch();\r
                System.out.println("   [EXEC]: Batch submitted to server.");\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: CLEARING BATCHES & MEMORY MANAGEMENT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHEN TO CALL ps.clearBatch():");\r
        System.out.println("  1. In Catch Blocks  : If executeBatch() throws an exception, call clearBatch() to purge buffered statements.");\r
        System.out.println("  2. Driver Recycling : Some JDBC drivers do not automatically empty the internal parameter list after executeBatch();");\r
        System.out.println("                        clearBatch() explicitly frees memory for GC.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_005: Batch Updates & DAO Pattern\r
Topic 4: Clearing Batches & Memory Management\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD SIGNATURE:\r
   - 'pstmt.clearBatch()': Empties the current batch list of commands for this Statement object.\r
\r
2. CATCH BLOCK PATTERN:\r
   'catch (BatchUpdateException bue) {\r
        pstmt.clearBatch(); // Reset buffer\r
        conn.rollback();\r
    }'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,E=[{question:"What does PreparedStatement.clearBatch() do?",shortAnswer:"It removes all buffered statements and parameter sets currently queued in the Statement's batch list, resetting the batch buffer to an empty state.",explanation:"Frees statement memory and discards queued commands.",hint:"Empties the queued statement batch buffer.",level:"Beginner",codeExample:"pstmt.clearBatch(); // Clears all buffered batch commands"},{question:"Why should clearBatch() be called inside the catch block when a batch operation fails?",shortAnswer:"To ensure that failed or unexecuted parameter sets remaining in the driver's memory buffer are discarded before reusing the PreparedStatement, preventing accidental re-execution of corrupt statements.",explanation:"Prevents buffer pollution across retry attempts.",hint:"Prevents re-executing corrupt or failed commands when the statement is reused.",level:"Intermediate",codeExample:"catch(SQLException e) { pstmt.clearBatch(); conn.rollback(); }"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_005 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Batch Updates & DAO Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Clearing Batches: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ps.clearBatch() & Memory Management"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Freeing statement buffers: managing memory during long-running ETL processes and discarding aborted batches on error."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:B,title:"ClearingBatchesMemoryManagementDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Batch Updates & DAO FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:T,title:"Module 011_005 Topic 4: Clearing Batches Memory Management",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_005_topic4_clearing_batches_memory_management_note.txt"})}),e.jsx(a,{note:"When an exception occurs during batch processing, the un-executed statements stay trapped in the PreparedStatement buffer! Calling ps.clearBatch() empties the buffer so you can start clean without duplicate insertions! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{k as T,j as a,v as b,O as c,P as d};
