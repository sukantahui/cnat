import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
 * Topic 5: TYPE_FORWARD_ONLY - Stream Processing & Memory Efficiency\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class TypeForwardOnlyProcessingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: TYPE_FORWARD_ONLY STREAM PROCESSING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHY TYPE_FORWARD_ONLY IS ARCHITECTURALLY SUPERIOR:");\r
        System.out.println("  1. STREAMING PIPELINE:");\r
        System.out.println("     - Rows are fetched across the network in small batches (fetchSize, e.g. 50 rows).");\r
        System.out.println("     - Once a row is read and the cursor moves forward, the old row buffer is immediately eligible for GC!\\n");\r
\r
        System.out.println("  2. ZERO CLIENT MEMORY OVERHEAD:");\r
        System.out.println("     - Can export 50,000,000 student invoice records to CSV on a machine with only 64MB of RAM!");\r
        System.out.println("     - Scrollable ResultSets, by contrast, must cache all rows on the client, risking OutOfMemoryError!\\n");\r
\r
        System.out.println("  3. MAXIMUM DATABASE SPEED:");\r
        System.out.println("     - Database engine can stream rows straight off disk without maintaining expensive server-side cursor state.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
Topic 5: TYPE_FORWARD_ONLY Processing\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CHARACTERISTICS:\r
   - Cursor moves exclusively forward with 'rs.next()'.\r
   - 'rs.previous()', 'rs.first()', 'rs.last()', and 'rs.absolute()' are unsupported.\r
\r
2. STREAMING MYSQL / POSTGRESQL TRICK:\r
   - In MySQL, set 'statement.setFetchSize(Integer.MIN_VALUE)' to enable true streaming mode without client buffering!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"Why should TYPE_FORWARD_ONLY always be preferred over scrollable result sets when exporting massive datasets (e.g. 10 million rows)?",shortAnswer:"Because forward-only result sets do not retain previously read rows in memory, allowing the JVM to stream and garbage-collect rows continuously in constant O(1) memory, preventing OutOfMemoryErrors.",explanation:"Scrollable result sets buffer rows in client RAM to allow backward seeking.",hint:"Streams data in constant O(1) memory without buffering history.",level:"Intermediate",codeExample:"conn.createStatement(ResultSet.TYPE_FORWARD_ONLY, ResultSet.CONCUR_READ_ONLY);"},{question:"How do you enable true row-by-row streaming in MySQL Connector/J with TYPE_FORWARD_ONLY?",shortAnswer:"By setting stmt.setFetchSize(Integer.MIN_VALUE) on a forward-only, read-only statement.",explanation:"Special MySQL Connector/J driver convention for stream processing.",hint:"stmt.setFetchSize(Integer.MIN_VALUE)",level:"Advanced",codeExample:"stmt.setFetchSize(Integer.MIN_VALUE); // MySQL streaming trigger"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_003 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ResultSet & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["TYPE_FORWARD_ONLY: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Stream Processing & Memory Efficiency"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The high-performance baseline: streaming millions of rows with minimal client RAM, continuous buffer pipelining, and one-pass processing."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"TypeForwardOnlyProcessingDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"ResultSet & Metadata FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 011_003 Topic 5: TYPE_FORWARD_ONLY Processing",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_003_topic5_type_forward_only_processing_note.txt"})}),e.jsx(a,{note:"Why is TYPE_FORWARD_ONLY the default in 99.9% of enterprise systems? Because the JDBC driver does not need to buffer previous rows in memory! It can stream 10 million rows continuously without running out of RAM! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
 * Topic 6: TYPE_SCROLL_INSENSITIVE - Bidirectional Cursor Navigation\r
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
public class TypeScrollInsensitiveNavigationDemo {\r
\r
    public static void demonstrateScrollableNavigation(Connection conn) throws SQLException {\r
        String sql = "SELECT student_id, name, score FROM students ORDER BY score DESC";\r
\r
        try (PreparedStatement pstmt = conn.prepareStatement(\r
                sql,\r
                ResultSet.TYPE_SCROLL_INSENSITIVE,\r
                ResultSet.CONCUR_READ_ONLY);\r
             ResultSet rs = pstmt.executeQuery()) {\r
\r
            // 1. Move to last row to find total count:\r
            if (rs.last()) {\r
                int totalRows = rs.getRow();\r
                System.out.println("   [SCROLL]: Total matching students = " + totalRows);\r
                System.out.println("   [LAST ROW]: Lowest ranked: " + rs.getString("name"));\r
            }\r
\r
            // 2. Jump to the first row (Top Rank):\r
            if (rs.first()) {\r
                System.out.println("   [FIRST ROW]: Top ranked student: " + rs.getString("name") + " (" + rs.getDouble("score") + ")");\r
            }\r
\r
            // 3. Jump directly to absolute row index 5:\r
            if (rs.absolute(5)) {\r
                System.out.println("   [ABSOLUTE 5]: Rank #5 student: " + rs.getString("name"));\r
            }\r
\r
            // 4. Move relative offset (+2 rows forward):\r
            if (rs.relative(2)) {\r
                System.out.println("   [RELATIVE +2]: Rank #7 student: " + rs.getString("name"));\r
            }\r
\r
            // 5. Navigate backwards:\r
            while (rs.previous()) {\r
                System.out.println("   [BACKWARD]: Step back to Row #" + rs.getRow() + ": " + rs.getString("name"));\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: TYPE_SCROLL_INSENSITIVE NAVIGATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> KEY SCROLLABLE CURSOR METHODS:");\r
        System.out.println("  - rs.first()        : Moves cursor to row 1.");\r
        System.out.println("  - rs.last()         : Moves cursor to the final row.");\r
        System.out.println("  - rs.previous()     : Moves cursor backward by 1 row.");\r
        System.out.println("  - rs.absolute(int n): Jumps directly to row N (negative N counts from end!).");\r
        System.out.println("  - rs.relative(int n): Jumps forward (+n) or backward (-n) from current row.");\r
        System.out.println("  - rs.beforeFirst()  : Resets cursor before row 1.");\r
        System.out.println("  - rs.afterLast()    : Resets cursor after last row.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
Topic 6: TYPE_SCROLL_INSENSITIVE Navigation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT 'INSENSITIVE' MEANS:\r
   - The result set is insensitive to changes made to the database while it is open.\r
   - It sees a static snapshot of data as it existed when the query was executed.\r
\r
2. ABSOLUTE VS RELATIVE:\r
   - 'rs.absolute(10)'  : Moves cursor to row 10 from the beginning.\r
   - 'rs.absolute(-1)'  : Moves cursor to the last row (-2 is second from last!).\r
   - 'rs.relative(3)'   : Moves cursor 3 rows forward from current position.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"How do you jump directly to the last row of a scrollable ResultSet and obtain the total number of rows returned?",shortAnswer:"Call rs.last() to move the cursor to the final row, and then call rs.getRow() to obtain the total row count.",explanation:"Standard pattern for calculating row counts in desktop GUI tables.",hint:"Call rs.last() followed by rs.getRow().",level:"Intermediate",codeExample:"if (rs.last()) { int total = rs.getRow(); }"},{question:"What happens if you pass a negative integer to rs.absolute(int row), such as rs.absolute(-1)?",shortAnswer:"The cursor positions itself relative to the end of the ResultSet: -1 moves to the last row, -2 moves to the second-to-last row, and so forth.",explanation:"Negative indices provide backward absolute positioning.",hint:"-1 positions the cursor on the last row of the result set.",level:"Intermediate",codeExample:"rs.absolute(-1); // Positions on the last row"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_003 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ResultSet & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["TYPE_SCROLL_INSENSITIVE: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Bidirectional Cursor Navigation"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Navigating anywhere: moving backward with rs.previous(), jumping to row numbers with rs.absolute(), and seeking relative offsets."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"TypeScrollInsensitiveNavigationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"ResultSet & Metadata FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 011_003 Topic 6: TYPE_SCROLL_INSENSITIVE Navigation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_003_topic6_type_scroll_insensitive_navigation_note.txt"})}),e.jsx(a,{note:"With TYPE_SCROLL_INSENSITIVE, your ResultSet becomes like a random-access array! You can call rs.last() to find the total row count, rs.first() to jump back to start, or rs.absolute(50) to jump straight to row 50! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
 * Topic 7: TYPE_SCROLL_SENSITIVE - Live Database Synchronization\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
public class TypeScrollSensitiveNavigationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: TYPE_SCROLL_SENSITIVE SYNCHRONIZATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> TYPE_SCROLL_INSENSITIVE VS TYPE_SCROLL_SENSITIVE:");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  FEATURE                     TYPE_SCROLL_INSENSITIVE       TYPE_SCROLL_SENSITIVE");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  Bidirectional Scrolling     Yes (next, previous, jump)    Yes (next, previous, jump)");\r
        System.out.println("  Client-Side Data Snapshot   Static snapshot at query time Live dynamic cursor");\r
        System.out.println("  Sees External Row Updates   NO (Cached values)            YES (Fetches live DB updates)");\r
        System.out.println("  Sees External Deletions     NO                            YES (Row marked deleted)");\r
        System.out.println("  Database Server Overhead    Low                           High (Requires server keyset/locks)");\r
        System.out.println("  Driver Support              Widely Supported              Driver-dependent (Often emulated)");\r
        System.out.println("  -----------------------------------------------------------------------------------------\\n");\r
\r
        System.out.println(">>> CHECKING DRIVER SUPPORT FOR SENSITIVE CURSORS:");\r
        System.out.println("  DatabaseMetaData meta = conn.getMetaData();");\r
        System.out.println("  boolean supported = meta.supportsResultSetType(ResultSet.TYPE_SCROLL_SENSITIVE);");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
Topic 7: TYPE_SCROLL_SENSITIVE Navigation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HOW SENSITIVE CURSORS WORK:\r
   - The driver maintains a 'keyset' of primary keys rather than copying all row data.\r
   - When the cursor lands on a row, it re-queries the database columns using the keyset to retrieve fresh values.\r
\r
2. METHODS FOR DETECTING LIVE CHANGES:\r
   - 'rs.rowUpdated()' : True if current row was modified since query opened.\r
   - 'rs.rowDeleted()' : True if current row was deleted by another transaction.\r
   - 'rs.rowInserted()' : True if current row is a new insertion.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,h=[{question:"How does a TYPE_SCROLL_SENSITIVE ResultSet differ from TYPE_SCROLL_INSENSITIVE?",shortAnswer:"TYPE_SCROLL_SENSITIVE dynamically reflects updates and deletions made to the underlying database rows by concurrent transactions while the ResultSet remains open, whereas TYPE_SCROLL_INSENSITIVE displays a static snapshot taken at query execution time.",explanation:"Requires database server lock/keyset cursor support.",hint:"Reflects live concurrent updates and deletions made to the database.",level:"Intermediate",codeExample:"conn.createStatement(ResultSet.TYPE_SCROLL_SENSITIVE, ResultSet.CONCUR_READ_ONLY);"},{question:"What method on DatabaseMetaData checks if the connected database driver supports sensitive scrollable cursors?",shortAnswer:"meta.supportsResultSetType(ResultSet.TYPE_SCROLL_SENSITIVE)",explanation:"Many drivers (like SQLite) only support TYPE_FORWARD_ONLY.",hint:"meta.supportsResultSetType(ResultSet.TYPE_SCROLL_SENSITIVE)",level:"Advanced",codeExample:"boolean ok = conn.getMetaData().supportsResultSetType(ResultSet.TYPE_SCROLL_SENSITIVE);"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_003 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ResultSet & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["TYPE_SCROLL_SENSITIVE: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Live Database Synchronization"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Real-time telemetry: cursors that automatically reflect row updates, modifications, and deletions made by concurrent transactions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"TypeScrollSensitiveNavigationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"ResultSet & Metadata FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:S,title:"Module 011_003 Topic 7: TYPE_SCROLL_SENSITIVE Navigation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_003_topic7_type_scroll_sensitive_navigation_note.txt"})}),e.jsx(a,{note:"TYPE_SCROLL_SENSITIVE is a live window into the database! If another thread updates a student's fees while your ResultSet is open, scrolling onto that row fetches the updated value immediately! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),R=`/**\r
 * Java Core Tutorial - Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
 * Topic 8: CONCUR_UPDATABLE - Mutating Database Rows via ResultSet\r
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
public class ConcurUpdatableOperationsDemo {\r
\r
    public static void applyScholarshipBonusViaResultSet(Connection conn) throws SQLException {\r
        // Query MUST include Primary Key column for updatable result sets:\r
        String sql = "SELECT student_id, name, score FROM students WHERE score >= 90.0";\r
\r
        try (PreparedStatement pstmt = conn.prepareStatement(\r
                sql,\r
                ResultSet.TYPE_SCROLL_INSENSITIVE,\r
                ResultSet.CONCUR_UPDATABLE);\r
             ResultSet rs = pstmt.executeQuery()) {\r
\r
            while (rs.next()) {\r
                double currentScore = rs.getDouble("score");\r
                if (currentScore < 100.0) {\r
                    // Mutating the column on the current row buffer:\r
                    rs.updateDouble("score", currentScore + 2.0);\r
\r
                    // Persisting the update directly back to the database engine:\r
                    rs.updateRow();\r
                    System.out.println("   [UPDATED]: Student " + rs.getString("name") + " score boosted to " + (currentScore + 2.0));\r
                }\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: CONCUR_UPDATABLE MUTATIONS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> KEY METHODS OF CONCUR_UPDATABLE RESULTSETS:");\r
        System.out.println("  1. rs.updateString(col, val)  : Modifies string value in current row buffer.");\r
        System.out.println("  2. rs.updateDouble(col, val)  : Modifies numeric value in current row buffer.");\r
        System.out.println("  3. rs.updateRow()             : Flushes modified values to database table (Executes SQL UPDATE).");\r
        System.out.println("  4. rs.deleteRow()             : Deletes current row from database table (Executes SQL DELETE).");\r
        System.out.println("  5. rs.moveToInsertRow()       : Switches cursor to special buffer for inserting new row.");\r
        System.out.println("  6. rs.insertRow()             : Persists newly constructed insert row into table.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
Topic 8: CONCUR_UPDATABLE Operations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PREREQUISITES FOR CONCUR_UPDATABLE:\r
   - The SELECT query MUST include the table's Primary Key column (needed to locate the row for UPDATE).\r
   - The query must select from a single table (no joins or aggregates).\r
\r
2. WORKFLOW:\r
   - 'rs.updateXxx(column, value)' → modifies the buffer.\r
   - 'rs.updateRow()' → commits the update to the physical database.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"What crucial method must be called after rs.updateDouble('score', 95.0) to actually commit the change to the database table?",shortAnswer:"rs.updateRow() (Calling rs.updateXxx() only modifies the in-memory row buffer; rs.updateRow() issues the SQL UPDATE to the database server).",explanation:"Moving to another row without calling updateRow() discards the changes.",hint:"rs.updateRow()",level:"Beginner",codeExample:"rs.updateDouble('score', 95.0); rs.updateRow();"},{question:"Why must the SELECT query include the primary key column when using CONCUR_UPDATABLE?",shortAnswer:"Because the JDBC driver requires the primary key column to generate the underlying SQL 'WHERE primary_key = ?' clause when executing rs.updateRow() or rs.deleteRow().",explanation:"Without a unique primary key, the driver cannot uniquely identify which row to mutate.",hint:"The driver needs the primary key to generate the WHERE clause for updateRow().",level:"Intermediate",codeExample:"SELECT student_id, name, score FROM students"}];function E(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_003 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ResultSet & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["CONCUR_UPDATABLE: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Mutating Database Rows via ResultSet"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Direct CRUD via cursor: updating columns with rs.updateDouble(), persisting with rs.updateRow(), and deleting with rs.deleteRow()."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:R,title:"ConcurUpdatableOperationsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"ResultSet & Metadata FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:b,title:"Module 011_003 Topic 8: CONCUR_UPDATABLE Operations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_003_topic8_concur_updatable_operations_note.txt"})}),e.jsx(a,{note:"Did you know you can update the database without writing an UPDATE SQL query? With ResultSet.CONCUR_UPDATABLE, you can call rs.updateDouble('score', 98.5) and rs.updateRow()! The driver writes the UPDATE statement for you! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
 * Topic 9: Mapping ResultSets to Domain Objects - RowMapper & Records\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.PreparedStatement;\r
import java.sql.ResultSet;\r
import java.sql.SQLException;\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class MappingResultSetsToRecordsDemo {\r
\r
    // 1. Immutable Domain Record (Java 16+):\r
    public record StudentRecord(\r
        int studentId,\r
        String name,\r
        String course,\r
        double score,\r
        String center\r
    ) {}\r
\r
    // 2. Functional Interface for Row Mapping (Spring RowMapper pattern):\r
    @FunctionalInterface\r
    public interface RowMapper<T> {\r
        T mapRow(ResultSet rs) throws SQLException;\r
    }\r
\r
    // 3. Reusable Generic Query Runner:\r
    public static <T> List<T> executeQueryList(Connection conn, String sql, RowMapper<T> mapper, Object... params) throws SQLException {\r
        List<T> results = new ArrayList<>();\r
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
            for (int i = 0; i < params.length; i++) {\r
                pstmt.setObject(i + 1, params[i]);\r
            }\r
            try (ResultSet rs = pstmt.executeQuery()) {\r
                while (rs.next()) {\r
                    results.add(mapper.mapRow(rs)); // Clean mapping!\r
                }\r
            }\r
        }\r
        return results;\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: MAPPING RESULTSETS TO IMMUTABLE RECORDS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE CLEAN ROWMAPPER PATTERN (Spring / JDBI Style):");\r
        System.out.println("  RowMapper<StudentRecord> studentMapper = rs -> new StudentRecord(");\r
        System.out.println("      rs.getInt("student_id"),");\r
        System.out.println("      rs.getString("name"),");\r
        System.out.println("      rs.getString("course"),");\r
        System.out.println("      rs.getDouble("score"),");\r
        System.out.println("      rs.getString("center")");\r
        System.out.println("  );\\n");\r
\r
        System.out.println(">>> ARCHITECTURAL BENEFIT:");\r
        System.out.println("  - 100% Encapsulation: Database cursors are closed immediately.");\r
        System.out.println("  - Business logic receives pure, strongly typed, immutable Java collections!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
Topic 9: Mapping ResultSets to Records\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY USE THE ROWMAPPER PATTERN:\r
   - Eliminates boilerplate repetition of 'rs.getInt()' across DAO methods.\r
   - Decouples SQL database mechanics from business domain models.\r
\r
2. COMBINING WITH JAVA RECORDS:\r
   - Java Records (introduced in Java 16) provide compact, immutable, thread-safe DTO carriers\r
     for tabular database data.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,w=[{question:"Why should a DAO method return domain objects or Java Records instead of returning the live ResultSet to service callers?",shortAnswer:"Because a ResultSet requires an open database Connection and Statement. Returning a ResultSet leaks database connection resources and forces service layers to manage low-level SQLExceptions, violating encapsulation and separation of concerns.",explanation:"Always map and close ResultSets within the data access layer.",hint:"Prevents leaking connection resources and decouples service logic from JDBC.",level:"Beginner",codeExample:"public List<Student> findAll() { return query(mapper); } // Returns domain list"},{question:"What is the RowMapper pattern popularized by Spring JdbcTemplate?",shortAnswer:"A functional interface with a single method (mapRow(ResultSet rs, int rowNum)) that encapsulates the logic of extracting column values from the current row of a ResultSet and constructing a domain object.",explanation:"Allows clean functional decomposition of data mapping.",hint:"A functional interface that transforms a single ResultSet row into a domain object.",level:"Intermediate",codeExample:"RowMapper<Student> mapper = (rs, rowNum) → new Student(rs.getInt(1), rs.getString(2));"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_003 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ResultSet & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Mapping ResultSets to Domain Objects: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"RowMapper & Records"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"From SQL rows to clean Java: implementing the RowMapper pattern to map database tuples into immutable Java Records and DTO domain models."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"MappingResultSetsToRecordsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"ResultSet & Metadata FAQs",questions:w})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:T,title:"Module 011_003 Topic 9: Mapping ResultSets to Records",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_003_topic9_mapping_resultsets_to_records_note.txt"})}),e.jsx(a,{note:"Never leak ResultSet objects into your business services or controller layer! Always convert ResultSet rows into immutable Java Records or DTOs using a clean RowMapper lambda function! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));export{O as T,I as a,A as b,L as c,C as d};
