import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
 * Topic 10: ResultSetMetaData - Inspecting Query Structure\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.PreparedStatement;\r
import java.sql.ResultSet;\r
import java.sql.ResultSetMetaData;\r
import java.sql.SQLException;\r
\r
public class ResultSetMetaDataInspectionDemo {\r
\r
    public static void inspectQuerySchema(Connection conn, String sql) throws SQLException {\r
        try (PreparedStatement pstmt = conn.prepareStatement(sql);\r
             ResultSet rs = pstmt.executeQuery()) {\r
\r
            // Obtaining Metadata from the active ResultSet:\r
            ResultSetMetaData meta = rs.getMetaData();\r
            int columnCount = meta.getColumnCount();\r
\r
            System.out.println("   [SCHEMA INSPECTION]: Query produced " + columnCount + " columns:\\n");\r
            System.out.println("   COL#  LABEL NAME            SQL TYPE NAME         PRECISION  NULLABLE?");\r
            System.out.println("   -----------------------------------------------------------------------");\r
\r
            for (int i = 1; i <= columnCount; i++) {\r
                String labelName = meta.getColumnLabel(i);\r
                String typeName  = meta.getColumnTypeName(i);\r
                int precision    = meta.getPrecision(i);\r
                int nullableCode = meta.isNullable(i);\r
                String nullable  = (nullableCode == ResultSetMetaData.columnNullable) ? "YES" : "NO";\r
\r
                System.out.printf("   %-5d %-20s %-20s %-10d %s%n", i, labelName, typeName, precision, nullable);\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: RESULTSETMETADATA INSPECTION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> KEY METHODS OF java.sql.ResultSetMetaData:");\r
        System.out.println("  1. meta.getColumnCount()          : Total number of columns in the result set.");\r
        System.out.println("  2. meta.getColumnLabel(int i)     : Alias or display title of column I.");\r
        System.out.println("  3. meta.getColumnName(int i)      : True physical database column name.");\r
        System.out.println("  4. meta.getColumnType(int i)      : Integer SQL type code from java.sql.Types.");\r
        System.out.println("  5. meta.getColumnTypeName(int i)  : Database-specific type name (e.g. 'VARCHAR', 'BIGINT').");\r
        System.out.println("  6. meta.isNullable(int i)         : Nullability constraint (columnNoNulls / columnNullable).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
Topic 10: ResultSetMetaData Inspection\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS RESULTSETMETADATA:\r
   - Interface that provides information about the types and properties of the columns in a 'ResultSet'.\r
   - Obtained via 'rs.getMetaData()'.\r
\r
2. 'getColumnLabel()' VS 'getColumnName()':\r
   - 'getColumnName()'  : The physical schema column name in the database table.\r
   - 'getColumnLabel()' : The alias assigned in SQL ('SELECT id AS student_id').\r
   - Always prefer 'getColumnLabel()' when formatting tables and CSV headers!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,l=[{question:"What is the difference between meta.getColumnLabel(i) and meta.getColumnName(i) in ResultSetMetaData?",shortAnswer:"getColumnName(i) returns the underlying physical table column name, whereas getColumnLabel(i) returns the SQL alias name provided in the query (e.g. 'AS full_name') or default display header.",explanation:"Always use getColumnLabel() when printing dynamic tables or exporting CSVs.",hint:"getColumnLabel() returns the SQL alias (AS alias); getColumnName() returns the table column name.",level:"Intermediate",codeExample:"SELECT s_name AS student_name → getColumnLabel returns 'student_name'."},{question:"How do you obtain the total number of columns in a dynamic query result?",shortAnswer:"rs.getMetaData().getColumnCount()",explanation:"Essential for iterating dynamic result set columns.",hint:"meta.getColumnCount()",level:"Beginner",codeExample:"int numCols = rs.getMetaData().getColumnCount();"}];function i(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_003 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ResultSet & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["ResultSetMetaData: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Inspecting Query Structure"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Dynamic column inspection: discovering column counts, column names, SQL types, precision, and nullability at runtime with java.sql.ResultSetMetaData."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"ResultSetMetaDataInspectionDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"ResultSet & Metadata FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 011_003 Topic 10: ResultSetMetaData Inspection",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_003_topic10_resultsetmetadata_inspection_note.txt"})}),e.jsx(r,{note:"ResultSetMetaData gives you the blueprints of your query result! You can ask: How many columns are there? What are their names? What data types are they? This is how database GUI tools like DBeaver and phpMyAdmin work! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
 * Topic 11: Generic Table Printer & CSV Exporter - ResultSetMetaData in Action\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.io.PrintWriter;\r
import java.sql.Connection;\r
import java.sql.PreparedStatement;\r
import java.sql.ResultSet;\r
import java.sql.ResultSetMetaData;\r
import java.sql.SQLException;\r
\r
public class GenericTablePrinterCsvExportDemo {\r
\r
    // Generic function that exports ANY SQL query to standard CSV format:\r
    public static void exportQueryToCsv(Connection conn, String sql, PrintWriter writer) throws SQLException {\r
        try (PreparedStatement pstmt = conn.prepareStatement(sql);\r
             ResultSet rs = pstmt.executeQuery()) {\r
\r
            ResultSetMetaData meta = rs.getMetaData();\r
            int columnCount = meta.getColumnCount();\r
\r
            // 1. Write CSV Header row:\r
            for (int i = 1; i <= columnCount; i++) {\r
                writer.print(escapeCsv(meta.getColumnLabel(i)));\r
                if (i < columnCount) writer.print(",");\r
            }\r
            writer.println();\r
\r
            // 2. Write CSV Data rows:\r
            while (rs.next()) {\r
                for (int i = 1; i <= columnCount; i++) {\r
                    Object val = rs.getObject(i);\r
                    writer.print(val == null ? "" : escapeCsv(val.toString()));\r
                    if (i < columnCount) writer.print(",");\r
                }\r
                writer.println();\r
            }\r
            writer.flush();\r
        }\r
    }\r
\r
    private static String escapeCsv(String input) {\r
        if (input.contains(",") || input.contains(""") || input.contains("\\n")) {\r
            return """ + input.replace(""", """") + """;\r
        }\r
        return input;\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: GENERIC TABLE PRINTER & CSV EXPORTER - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE POWER OF RESULTSETMETADATA FOR DYNAMIC UTILITIES:");\r
        System.out.println("  1. Schema Agnostic   : Operates on any table, join, view, or aggregated report.");\r
        System.out.println("  2. Zero Hardcoding   : No hardcoded column names or field indices.");\r
        System.out.println("  3. Enterprise Utility: Foundation for CLI tools, ETL data exporters, and GUI grids.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
Topic 11: Generic Table Printer & CSV Export\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DYNAMIC ITERATION PATTERN:\r
   'ResultSetMetaData meta = rs.getMetaData();\r
    int cols = meta.getColumnCount();\r
    for (int i = 1; i <= cols; i++) { ... }'\r
\r
2. CSV ESCAPING RULE (RFC 4180):\r
   - Values containing commas, double quotes, or newlines must be enclosed in double quotes.\r
   - Internal double quotes are escaped by doubling them ('""').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"How does ResultSetMetaData enable writing schema-agnostic generic export utilities in Java?",shortAnswer:"By dynamically discovering the total column count, column names, labels, and data types at runtime, allowing the utility to loop over all fields and format output without having any compile-time knowledge of specific database tables or schemas.",explanation:"Powers general-purpose ETL tools and database management clients.",hint:"Discovers column counts and labels dynamically at runtime.",level:"Intermediate",codeExample:"for (int i=1; i<=meta.getColumnCount(); i++) print(meta.getColumnLabel(i));"},{question:"Why should rs.getObject(i) be used when writing generic data extractors?",shortAnswer:"Because rs.getObject(i) returns the column value as a generic java.lang.Object wrapper (String, Integer, Double, Timestamp, etc.) without requiring type-specific conditional branching for every SQL data type.",explanation:"Provides universal polymorphic object extraction.",hint:"Returns any SQL column value as a standard Java Object wrapper.",level:"Intermediate",codeExample:"Object value = rs.getObject(i);"}];function d(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_003 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ResultSet & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Generic Table Printer & CSV Exporter: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ResultSetMetaData in Action"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Dynamic data formatting: building a generic table renderer and CSV export engine capable of printing any arbitrary SQL query result dynamically."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"GenericTablePrinterCsvExportDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"ResultSet & Metadata FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:u,title:"Module 011_003 Topic 11: Generic Table Printer & CSV Export",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_003_topic11_generic_table_printer_csv_export_note.txt"})}),e.jsx(r,{note:"This is one of the most useful utilities you will ever write! By using ResultSetMetaData, you can write ONE function that prints or exports ANY SQL query in formatted ASCII tables or CSV files without knowing the columns in advance! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
 * Topic 12: DatabaseMetaData - Inspecting Server Schema & Capabilities (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jdbc;\r
\r
import java.sql.Connection;\r
import java.sql.DatabaseMetaData;\r
import java.sql.ResultSet;\r
import java.sql.SQLException;\r
\r
public class DatabaseMetaDataCapstoneDemo {\r
\r
    public static void inspectFullDatabaseSchema(Connection conn) throws SQLException {\r
        DatabaseMetaData dbMeta = conn.getMetaData();\r
\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: DATABASEMETADATA INSPECTION CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. DATABASE ENGINE & DRIVER INFORMATION:");\r
        System.out.println("  - Database Product Name    : " + dbMeta.getDatabaseProductName());\r
        System.out.println("  - Database Product Version : " + dbMeta.getDatabaseProductVersion());\r
        System.out.println("  - JDBC Driver Name         : " + dbMeta.getDriverName());\r
        System.out.println("  - JDBC Driver Version      : " + dbMeta.getDriverVersion());\r
        System.out.println("  - Supports Transactions    : " + dbMeta.supportsTransactions());\r
        System.out.println("  - Supports Batch Updates   : " + dbMeta.supportsBatchUpdates() + "\\n");\r
\r
        System.out.println(">>> 2. DISCOVERING USER TABLES IN CURRENT SCHEMA:");\r
        try (ResultSet tablesRs = dbMeta.getTables(null, null, "%", new String[]{"TABLE"})) {\r
            while (tablesRs.next()) {\r
                String tableName = tablesRs.getString("TABLE_NAME");\r
                String tableType = tablesRs.getString("TABLE_TYPE");\r
                System.out.println("   [TABLE FOUND]: " + tableName + " (" + tableType + ")");\r
\r
                // Discover columns for each table:\r
                try (ResultSet colsRs = dbMeta.getColumns(null, null, tableName, "%")) {\r
                    while (colsRs.next()) {\r
                        String colName = colsRs.getString("COLUMN_NAME");\r
                        String colType = colsRs.getString("TYPE_NAME");\r
                        int colSize    = colsRs.getInt("COLUMN_SIZE");\r
                        System.out.println("      - Column: " + colName + " (" + colType + ", size=" + colSize + ")");\r
                    }\r
                }\r
            }\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 011_003 COMPLETE: RESULTSET & METADATA MASTERED!");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    public static void main(String[] args) {\r
        // Main driver demonstration\r
        System.out.println("DatabaseMetaData Capstone ready for production schema discovery.");\r
    }\r
}\r
`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 011_003: ResultSet, Scrollable, Updatable & Metadata\r
Topic 12: DatabaseMetaData Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS DATABASEMETADATA:\r
   - Comprehensive interface obtained via 'conn.getMetaData()'.\r
   - Encapsulates database server capabilities, SQL grammar limits, and catalog/schema objects.\r
\r
2. CORE INTROSPECTION METHODS:\r
   - 'getTables(catalog, schema, tablePattern, types)'\r
   - 'getColumns(catalog, schema, tablePattern, colPattern)'\r
   - 'getPrimaryKeys(catalog, schema, table)'\r
   - 'getImportedKeys(catalog, schema, table)' (Foreign keys)\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"How do you obtain the DatabaseMetaData instance for an active connection?",shortAnswer:"conn.getMetaData()",explanation:"Factory method on java.sql.Connection.",hint:"conn.getMetaData()",level:"Beginner",codeExample:"DatabaseMetaData meta = conn.getMetaData();"},{question:"How do you discover all primary key column names of a specific table using DatabaseMetaData?",shortAnswer:"By calling meta.getPrimaryKeys(catalog, schemaPattern, tableName), which returns a ResultSet where each row represents a primary key column with the column name in 'COLUMN_NAME'.",explanation:"Crucial for automated ORM schema reverse engineering.",hint:"meta.getPrimaryKeys(null, null, tableName)",level:"Intermediate",codeExample:"ResultSet pks = meta.getPrimaryKeys(null, null, 'students');"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 011_003 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ResultSet & Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["DatabaseMetaData: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Inspecting Server Schema & Capabilities"})," (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Full database introspection: discovering tables, columns, primary keys, foreign keys, database engine version, and transaction capabilities."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"DatabaseMetaDataCapstoneDemo.java",highlightLines:[18,25,34,43,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"ResultSet & Metadata FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:b,title:"Module 011_003 Topic 12: DatabaseMetaData Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"011_003_topic12_databasemetadata_capstone_note.txt"})}),e.jsx(r,{note:"Congratulations on completing Module 3 of Segment 11! You have mastered ResultSet navigation, wasNull(), and full schema introspection with DatabaseMetaData and ResultSetMetaData! Next up: Transaction Management & ACID! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"}));export{C as T,T as a,E as b};
