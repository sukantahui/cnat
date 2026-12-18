import{j as e,a9 as r}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";const s=`import java.sql.*;\r
\r
public class ResultSetDemo {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String query = "SELECT id, name, age, city FROM students";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             Statement stmt = conn.createStatement();\r
             ResultSet rs = stmt.executeQuery(query)) {\r
\r
            System.out.println("Student Records:");\r
            while (rs.next()) {\r
                int id = rs.getInt("id");\r
                String name = rs.getString("name");\r
                int age = rs.getInt("age");\r
                String city = rs.getString("city");\r
                System.out.printf("ID: %d, Name: %s, Age: %d, City: %s%n", id, name, age, city);\r
            }\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,i=`import java.sql.*;\r
\r
public class ResultSetMetaDataDemo {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String query = "SELECT * FROM students";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             Statement stmt = conn.createStatement();\r
             ResultSet rs = stmt.executeQuery(query)) {\r
\r
            ResultSetMetaData rsmd = rs.getMetaData();\r
            int columnCount = rsmd.getColumnCount();\r
\r
            System.out.println("Column details:");\r
            for (int i = 1; i <= columnCount; i++) {\r
                System.out.printf("Column %d: %s (%s)%n",\r
                        i,\r
                        rsmd.getColumnName(i),\r
                        rsmd.getColumnTypeName(i));\r
            }\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,o=`import java.sql.*;\r
\r
public class DatabaseMetaDataDemo {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password)) {\r
            DatabaseMetaData dbmd = conn.getMetaData();\r
\r
            System.out.println("Database: " + dbmd.getDatabaseProductName());\r
            System.out.println("Version: " + dbmd.getDatabaseProductVersion());\r
            System.out.println("Driver: " + dbmd.getDriverName());\r
\r
            // Get list of tables\r
            ResultSet tables = dbmd.getTables(null, null, "%", new String[]{"TABLE"});\r
            System.out.println("\\nTables in database:");\r
            while (tables.next()) {\r
                System.out.println("  " + tables.getString("TABLE_NAME"));\r
            }\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,l=`import java.sql.*;\r
\r
public class ScrollableResultSetDemo {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String query = "SELECT id, name, age, city FROM students";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             // Create a scrollable, read-only ResultSet\r
             Statement stmt = conn.createStatement(\r
                     ResultSet.TYPE_SCROLL_INSENSITIVE,\r
                     ResultSet.CONCUR_READ_ONLY);\r
             ResultSet rs = stmt.executeQuery(query)) {\r
\r
            // Move to last row to get row count\r
            rs.last();\r
            int rowCount = rs.getRow();\r
            System.out.println("Total rows: " + rowCount);\r
\r
            // Move to first row\r
            rs.first();\r
            System.out.println("First row: " + rs.getString("name"));\r
\r
            // Move to second last row\r
            rs.absolute(rowCount - 1);\r
            System.out.println("Second last row: " + rs.getString("name"));\r
\r
            // Move back\r
            rs.previous();\r
            System.out.println("Previous (last) row: " + rs.getString("name"));\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,c=()=>{const a=new Date().getFullYear()-1998;return e.jsxs("div",{className:"dark:bg-gray-900 dark:text-gray-200 min-h-screen py-8 px-4 transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes gentlePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}),e.jsxs("div",{className:"max-w-4xl mx-auto space-y-12",children:[e.jsxs("section",{className:"animate-[fadeSlideUp_0.6s_ease-out]","aria-label":"Introduction to ResultSet and Metadata",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-indigo-700 dark:text-indigo-300 mb-4",children:"📊 ResultSet and Metadata"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["When you execute a ",e.jsx("code",{children:"SELECT"})," query using ",e.jsx("code",{children:"Statement"})," or ",e.jsx("code",{children:"PreparedStatement"}),", the database returns the results in a ",e.jsx("code",{children:"ResultSet"})," object. The ",e.jsx("code",{children:"ResultSet"})," acts like a cursor pointing to the current row of data. Additionally, JDBC provides metadata classes to get information about the result set itself (",e.jsx("code",{children:"ResultSetMetaData"}),") and the database (",e.jsx("code",{children:"DatabaseMetaData"}),")."]}),e.jsxs("p",{className:"mt-2 text-md",children:[e.jsx("span",{className:"font-semibold",children:"Abhronila"})," from Ichapur is building a report generator. She needs to dynamically discover column names and types without knowing them in advance – that's where metadata shines."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.7s_ease-out] space-y-4","aria-label":"ResultSet navigation",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🔍 Navigating a ResultSet"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-inner flex justify-center hover:shadow-lg transition-shadow",children:e.jsxs("svg",{viewBox:"0 0 600 200",className:"w-full max-w-2xl",stroke:"currentColor",fill:"none",strokeWidth:"2",children:[e.jsx("rect",{x:"50",y:"20",width:"500",height:"120",rx:"8",className:"stroke-indigo-300 dark:stroke-indigo-700 fill-indigo-50 dark:fill-indigo-900/20"}),e.jsx("line",{x1:"50",y1:"50",x2:"550",y2:"50",className:"stroke-gray-300 dark:stroke-gray-600"}),e.jsx("line",{x1:"50",y1:"80",x2:"550",y2:"80",className:"stroke-gray-300 dark:stroke-gray-600"}),e.jsx("line",{x1:"50",y1:"110",x2:"550",y2:"110",className:"stroke-gray-300 dark:stroke-gray-600"}),e.jsx("line",{x1:"150",y1:"20",x2:"150",y2:"140",className:"stroke-gray-300 dark:stroke-gray-600"}),e.jsx("line",{x1:"300",y1:"20",x2:"300",y2:"140",className:"stroke-gray-300 dark:stroke-gray-600"}),e.jsx("line",{x1:"450",y1:"20",x2:"450",y2:"140",className:"stroke-gray-300 dark:stroke-gray-600"}),e.jsx("text",{x:"80",y:"40",className:"text-xs fill-gray-700 dark:fill-gray-300",stroke:"none",children:"ID"}),e.jsx("text",{x:"200",y:"40",className:"text-xs fill-gray-700 dark:fill-gray-300",stroke:"none",children:"Name"}),e.jsx("text",{x:"360",y:"40",className:"text-xs fill-gray-700 dark:fill-gray-300",stroke:"none",children:"Age"}),e.jsx("text",{x:"500",y:"40",className:"text-xs fill-gray-700 dark:fill-gray-300",stroke:"none",children:"City"}),e.jsx("text",{x:"80",y:"70",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"1"}),e.jsx("text",{x:"200",y:"70",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Swadeep"}),e.jsx("text",{x:"360",y:"70",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"20"}),e.jsx("text",{x:"500",y:"70",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Barrackpore"}),e.jsx("text",{x:"80",y:"100",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"2"}),e.jsx("text",{x:"200",y:"100",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Tuhina"}),e.jsx("text",{x:"360",y:"100",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"19"}),e.jsx("text",{x:"500",y:"100",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Shyamnagar"}),e.jsx("text",{x:"80",y:"130",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"3"}),e.jsx("text",{x:"200",y:"130",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Abhronila"}),e.jsx("text",{x:"360",y:"130",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"21"}),e.jsx("text",{x:"500",y:"130",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Ichapur"}),e.jsxs("path",{d:"M20 80 L40 70 L40 90 Z",fill:"green",className:"dark:fill-green-400",children:[e.jsx("animate",{attributeName:"opacity",values:"1;0.5;1",dur:"1.5s",repeatCount:"indefinite"}),e.jsx("animateMotion",{path:"M0 0 L480 0",dur:"4s",repeatCount:"indefinite"})]}),e.jsx("text",{x:"10",y:"60",className:"text-[8px] fill-green-600 dark:fill-green-400",stroke:"none",children:"cursor"})]})}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 text-center",children:["The cursor initially points before the first row. ",e.jsx("code",{children:"next()"})," moves it forward and returns true if a row exists. You can then retrieve column values by index or name."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.8s_ease-out] space-y-4","aria-label":"ResultSet methods",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🧰 Important ResultSet Methods"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition",children:[e.jsx("h3",{className:"font-bold text-lg",children:"Navigation"}),e.jsxs("ul",{className:"list-disc list-inside text-sm space-y-1 mt-2",children:[e.jsxs("li",{children:[e.jsx("code",{children:"boolean next()"})," – moves to next row"]}),e.jsxs("li",{children:[e.jsx("code",{children:"boolean previous()"})," – moves to previous row"]}),e.jsxs("li",{children:[e.jsx("code",{children:"boolean first()"})," – moves to first row"]}),e.jsxs("li",{children:[e.jsx("code",{children:"boolean last()"})," – moves to last row"]}),e.jsxs("li",{children:[e.jsx("code",{children:"boolean absolute(int row)"})," – moves to specific row"]}),e.jsxs("li",{children:[e.jsx("code",{children:"boolean relative(int rows)"})," – moves forward/backward"]})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-4 rounded-lg shadow hover:shadow-md transition",children:[e.jsx("h3",{className:"font-bold text-lg",children:"Data Retrieval"}),e.jsxs("ul",{className:"list-disc list-inside text-sm space-y-1 mt-2",children:[e.jsx("li",{children:e.jsx("code",{children:"getString(int columnIndex)"})}),e.jsx("li",{children:e.jsx("code",{children:"getInt(String columnLabel)"})}),e.jsx("li",{children:e.jsx("code",{children:"getDouble(int columnIndex)"})}),e.jsx("li",{children:e.jsx("code",{children:"getDate(String columnLabel)"})}),e.jsx("li",{children:e.jsx("code",{children:"getObject(int columnIndex)"})}),e.jsx("li",{children:"… and many more type-specific getters"})]})]})]}),e.jsx("p",{className:"text-sm text-gray-500 mt-2",children:"Note: Column indexes start at 1 (not 0). Use column labels for better readability."})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.9s_ease-out] space-y-4","aria-label":"Metadata types",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"📋 Metadata"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:r("bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700"),children:[e.jsxs("div",{className:"flex items-center space-x-3 mb-3",children:[e.jsx("svg",{className:"w-10 h-10 text-indigo-500",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M4 7h16M4 12h16M4 17h16"})}),e.jsx("h3",{className:"text-xl font-bold",children:"ResultSetMetaData"})]}),e.jsx("p",{children:"Information about the columns in a ResultSet: number of columns, column names, data types, etc."}),e.jsxs("ul",{className:"list-disc list-inside text-sm mt-2 space-y-1",children:[e.jsx("li",{children:e.jsx("code",{children:"getColumnCount()"})}),e.jsx("li",{children:e.jsx("code",{children:"getColumnName(int)"})}),e.jsx("li",{children:e.jsx("code",{children:"getColumnType(int)"})}),e.jsx("li",{children:e.jsx("code",{children:"getColumnTypeName(int)"})}),e.jsx("li",{children:e.jsx("code",{children:"isNullable(int)"})})]})]}),e.jsxs("div",{className:r("bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700"),children:[e.jsxs("div",{className:"flex items-center space-x-3 mb-3",children:[e.jsx("svg",{className:"w-10 h-10 text-emerald-500",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"})}),e.jsx("h3",{className:"text-xl font-bold",children:"DatabaseMetaData"})]}),e.jsx("p",{children:"Information about the database itself: tables, views, procedures, supported features, etc."}),e.jsxs("ul",{className:"list-disc list-inside text-sm mt-2 space-y-1",children:[e.jsx("li",{children:e.jsx("code",{children:"getTables()"})}),e.jsx("li",{children:e.jsx("code",{children:"getColumns()"})}),e.jsx("li",{children:e.jsx("code",{children:"getPrimaryKeys()"})}),e.jsx("li",{children:e.jsx("code",{children:"getDatabaseProductName()"})}),e.jsx("li",{children:e.jsx("code",{children:"supportsTransactions()"})})]})]})]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:"Metadata allows you to write generic database tools that work with any schema."})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.0s_ease-out] space-y-6","aria-label":"Code examples for ResultSet and Metadata",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"💻 Code Examples"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-medium",children:"🔹 Basic ResultSet Navigation"}),e.jsx(t,{fileModule:s,title:"ResultSetDemo.java",highlightLines:[10,11,12,13,14,15]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Using ResultSetMetaData"}),e.jsx(t,{fileModule:i,title:"ResultSetMetaDataDemo.java",highlightLines:[8,9,10,11,12,13,14]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 DatabaseMetaData in Action"}),e.jsx(t,{fileModule:o,title:"DatabaseMetaDataDemo.java",highlightLines:[7,8,9,10,11,12,13,14,15]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Scrollable ResultSet (Preview)"}),e.jsx(t,{fileModule:l,title:"ScrollableResultSetDemo.java",highlightLines:[8,9,10,11,12,15,16,17]})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg border-l-4 border-indigo-400",children:e.jsxs("p",{className:"text-sm font-medium text-indigo-800 dark:text-indigo-200",children:["💡 ",e.jsx("strong",{children:"Observe carefully:"})," In the scrollable example, we create the Statement with",e.jsx("code",{children:"ResultSet.TYPE_SCROLL_INSENSITIVE"})," and ",e.jsx("code",{children:"ResultSet.CONCUR_READ_ONLY"}),". What happens if you change the type to ",e.jsx("code",{children:"TYPE_FORWARD_ONLY"}),"?"]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.1s_ease-out] space-y-3","aria-label":"Common mistakes",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-red-200 dark:border-red-800 pb-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-red-700 dark:text-red-300",children:[e.jsxs("li",{children:["Forgetting to call ",e.jsx("code",{children:"next()"})," before accessing data – results in ",e.jsx("code",{children:"SQLException"}),"."]}),e.jsx("li",{children:"Using column index 0 (JDBC columns start at 1)."}),e.jsx("li",{children:"Assuming all ResultSets are scrollable – default is forward-only."}),e.jsx("li",{children:"Not closing ResultSet, Statement, Connection – leads to resource leaks."}),e.jsxs("li",{children:["Using ",e.jsx("code",{children:"getString()"})," for all columns, even numeric ones – can cause subtle bugs."]}),e.jsxs("li",{children:["Ignoring ",e.jsx("code",{children:"SQLException"})," when retrieving metadata – e.g., database may not support certain features."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.2s_ease-out] space-y-3","aria-label":"Best practices",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-green-200 dark:border-green-800 pb-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-green-800 dark:text-green-200",children:[e.jsx("li",{children:"Always use column labels (names) instead of indices for readability."}),e.jsxs("li",{children:["Check for null using ",e.jsx("code",{children:"rs.wasNull()"})," after reading a value."]}),e.jsx("li",{children:"Use try-with-resources to auto-close ResultSet, Statement, and Connection."}),e.jsx("li",{children:"When dealing with large datasets, consider streaming or pagination."}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"ResultSetMetaData"})," to build dynamic reports or tools."]}),e.jsx("li",{children:"For database metadata, cache results if they don't change often."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.3s_ease-out] space-y-3","aria-label":"Professional tips",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-amber-200 dark:border-amber-800 pb-2",children:"🧠 Tips & Tricks"}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Generic printer:"})," Write a method that prints any ResultSet by using metadata to iterate columns."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Check column type:"})," Use ",e.jsx("code",{children:"getColumnType()"})," to decide which getter to call (e.g., getInt vs getString)."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"DatabaseMetaData trick:"})," Use ",e.jsx("code",{children:"getTables()"})," to get a list of all tables in the database – useful for schema explorers."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Performance:"})," Fetch size – ",e.jsx("code",{children:"stmt.setFetchSize(50)"})," can optimize network round trips."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Tuhina's tip:"})," When debugging, print the row number and column count to verify cursor position."]})]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.4s_ease-out] space-y-3","aria-label":"Teacher's note",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"👩‍🏫 Teacher's Note"}),e.jsxs("div",{className:r("bg-indigo-100 dark:bg-indigo-900/40 p-5 rounded-xl","transition-all duration-300 hover:shadow-lg hover:bg-indigo-200 dark:hover:bg-indigo-800/60"),children:[e.jsx("p",{className:"font-bold text-indigo-900 dark:text-indigo-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-indigo-800 dark:text-indigo-200",children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsxs("p",{className:"text-sm mt-1",children:["💼 ",a," years of experience in Programming, RDBMS, OS, Web Development."]}),e.jsxs("p",{className:"mt-3",children:[e.jsx("span",{className:"font-semibold",children:"Point to remember:"})," Students often treat ResultSet like a collection, but it's a cursor. Emphasize that it maintains a connection to the database and must be closed.",e.jsx("br",{}),e.jsx("span",{className:"italic",children:'"Debangshu, think of ResultSet as a pointer moving through rows – you must keep calling next() until it returns false."'})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.5s_ease-out] space-y-3","aria-label":"Quick checklist",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2",children:"📋 Mini Checklist"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-800/50 p-5 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✔️ I know how to navigate a ResultSet using ",e.jsx("code",{children:"next()"})," and other methods."]}),e.jsx("li",{children:"✔️ I can retrieve column values by index and by name."}),e.jsx("li",{children:"✔️ I understand how to get metadata from a ResultSet."}),e.jsx("li",{children:"✔️ I can use DatabaseMetaData to discover database structure."}),e.jsx("li",{children:"✔️ I know the difference between forward-only and scrollable ResultSets."}),e.jsx("li",{children:"✔️ I always close ResultSet, Statement, and Connection."})]})})]})]})]})},I=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),d=`import java.sql.*;\r
\r
public class BasicTransaction {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/bankDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String debitSQL = "UPDATE accounts SET balance = balance - 200 WHERE account_id = 1";\r
        String creditSQL = "UPDATE accounts SET balance = balance + 200 WHERE account_id = 2";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password)) {\r
            // Disable auto-commit to start transaction\r
            conn.setAutoCommit(false);\r
\r
            try (Statement stmt = conn.createStatement()) {\r
                stmt.executeUpdate(debitSQL);\r
                stmt.executeUpdate(creditSQL);\r
\r
                // If both succeed, commit\r
                conn.commit();\r
                System.out.println("Transaction committed successfully.");\r
            } catch (SQLException e) {\r
                // If any error, rollback\r
                conn.rollback();\r
                System.out.println("Transaction rolled back due to error.");\r
                e.printStackTrace();\r
            }\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,m=`import java.sql.*;\r
\r
public class TransactionRollback {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/bankDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String debitSQL = "UPDATE accounts SET balance = balance - 200 WHERE account_id = 1";\r
        // Intentional error: wrong table name to trigger rollback\r
        String creditSQL = "UPDATE accounts_wrong SET balance = balance + 200 WHERE account_id = 2";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password)) {\r
            conn.setAutoCommit(false);\r
\r
            try (Statement stmt = conn.createStatement()) {\r
                stmt.executeUpdate(debitSQL);\r
                stmt.executeUpdate(creditSQL); // This will throw exception\r
                conn.commit();\r
                System.out.println("Transaction committed.");\r
            } catch (SQLException e) {\r
                conn.rollback();\r
                System.out.println("Transaction rolled back due to error: " + e.getMessage());\r
            }\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,x=`import java.sql.*;\r
\r
public class TransactionIsolationDemo {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/bankDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password)) {\r
            // Check default isolation level\r
            System.out.println("Default isolation level: " + conn.getTransactionIsolation());\r
\r
            // Set to a higher level (example: SERIALIZABLE)\r
            conn.setTransactionIsolation(Connection.TRANSACTION_SERIALIZABLE);\r
            System.out.println("New isolation level: " + conn.getTransactionIsolation());\r
\r
            // Now perform transactions...\r
            // (code omitted for brevity)\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,h=()=>{const a=new Date().getFullYear()-1998;return e.jsxs("div",{className:"dark:bg-gray-900 dark:text-gray-200 min-h-screen py-8 px-4 transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes gentlePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}),e.jsxs("div",{className:"max-w-4xl mx-auto space-y-12",children:[e.jsxs("section",{className:"animate-[fadeSlideUp_0.6s_ease-out]","aria-label":"Introduction to Transaction Management",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-indigo-700 dark:text-indigo-300 mb-4",children:"🔄 Transaction Management"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["A ",e.jsx("strong",{children:"transaction"})," is a unit of work that consists of one or more SQL statements that must be executed completely or not at all. Transaction management ensures data integrity and consistency, following the ",e.jsx("span",{className:"font-semibold",children:"ACID"})," properties."]}),e.jsxs("p",{className:"mt-2 text-md",children:[e.jsx("span",{className:"font-semibold",children:"Tuhina"})," from Shyamnagar is building a banking system. When she transfers money from Swadeep's account to Abhronila's account, both the debit and credit must succeed together. If one fails, the entire operation must be rolled back."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.7s_ease-out] space-y-4","aria-label":"ACID properties",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🧪 ACID Properties"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:r("bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700 text-center"),children:[e.jsx("div",{className:"text-4xl mb-2 text-blue-600 dark:text-blue-400",children:"⚛️"}),e.jsx("h3",{className:"text-xl font-bold",children:"Atomicity"}),e.jsx("p",{className:"text-sm mt-1",children:"All or nothing – transaction completes fully or not at all."})]}),e.jsxs("div",{className:r("bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700 text-center"),children:[e.jsx("div",{className:"text-4xl mb-2 text-green-600 dark:text-green-400",children:"📏"}),e.jsx("h3",{className:"text-xl font-bold",children:"Consistency"}),e.jsx("p",{className:"text-sm mt-1",children:"Database remains in a valid state before and after transaction."})]}),e.jsxs("div",{className:r("bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700 text-center"),children:[e.jsx("div",{className:"text-4xl mb-2 text-amber-600 dark:text-amber-400",children:"🛡️"}),e.jsx("h3",{className:"text-xl font-bold",children:"Isolation"}),e.jsx("p",{className:"text-sm mt-1",children:"Concurrent transactions don't interfere with each other."})]}),e.jsxs("div",{className:r("bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700 text-center"),children:[e.jsx("div",{className:"text-4xl mb-2 text-purple-600 dark:text-purple-400",children:"💾"}),e.jsx("h3",{className:"text-xl font-bold",children:"Durability"}),e.jsx("p",{className:"text-sm mt-1",children:"Once committed, changes persist even after system failure."})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.8s_ease-out] space-y-4","aria-label":"Transaction methods",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🛠️ Controlling Transactions"}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3",children:"Connection methods:"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2",children:[e.jsxs("li",{children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded",children:"void setAutoCommit(boolean autoCommit)"}),"– If false, starts a transaction."]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded",children:"void commit()"}),"– Makes all changes since last commit permanent."]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded",children:"void rollback()"}),"– Undoes all changes since last commit."]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded",children:"boolean getAutoCommit()"}),"– Returns current auto-commit mode."]})]}),e.jsxs("p",{className:"mt-4 text-sm text-gray-600 dark:text-gray-400",children:["By default, connections are in ",e.jsx("strong",{children:"auto-commit mode"})," – each SQL statement is treated as a separate transaction and committed immediately. For multi-statement transactions, you must disable auto-commit."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.9s_ease-out] space-y-4","aria-label":"Transaction flow diagram",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🔄 Money Transfer Transaction"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-inner flex justify-center hover:shadow-lg transition-shadow",children:e.jsxs("svg",{viewBox:"0 0 600 250",className:"w-full max-w-2xl",stroke:"currentColor",fill:"none",strokeWidth:"2",children:[e.jsx("rect",{x:"20",y:"30",width:"120",height:"80",rx:"8",className:"stroke-indigo-500 dark:stroke-indigo-400 fill-indigo-50 dark:fill-indigo-900/20"}),e.jsx("text",{x:"50",y:"70",className:"text-sm fill-gray-800 dark:fill-gray-200",stroke:"none",children:"Account A"}),e.jsx("text",{x:"40",y:"95",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"₹1000"}),e.jsx("rect",{x:"460",y:"30",width:"120",height:"80",rx:"8",className:"stroke-indigo-500 dark:stroke-indigo-400 fill-indigo-50 dark:fill-indigo-900/20"}),e.jsx("text",{x:"490",y:"70",className:"text-sm fill-gray-800 dark:fill-gray-200",stroke:"none",children:"Account B"}),e.jsx("text",{x:"480",y:"95",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"₹500"}),e.jsx("path",{d:"M140 70 L200 70",className:"stroke-amber-500 dark:stroke-amber-400",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"150",y:"50",className:"text-xs fill-amber-600 dark:fill-amber-400",stroke:"none",children:"1. Debit ₹200"}),e.jsx("path",{d:"M460 70 L400 70",className:"stroke-green-500 dark:stroke-green-400",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"320",y:"50",className:"text-xs fill-green-600 dark:fill-green-400",stroke:"none",children:"2. Credit ₹200"}),e.jsx("rect",{x:"180",y:"140",width:"240",height:"60",rx:"8",className:"stroke-purple-500 dark:stroke-purple-400 fill-purple-50 dark:fill-purple-900/20"}),e.jsx("text",{x:"200",y:"180",className:"text-sm fill-gray-800 dark:fill-gray-200",stroke:"none",children:"Both succeeded?"}),e.jsx("path",{d:"M300 200 L300 230",stroke:"green",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",begin:"2s",repeatCount:"indefinite"})}),e.jsx("circle",{cx:"300",cy:"240",r:"10",className:"stroke-green-500 fill-green-100 dark:fill-green-900/20"}),e.jsx("text",{x:"280",y:"244",className:"text-xs fill-green-600 dark:fill-green-400",stroke:"none",children:"COMMIT"}),e.jsx("path",{d:"M220 200 L220 230",stroke:"red",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",begin:"2s",repeatCount:"indefinite"})}),e.jsx("circle",{cx:"220",cy:"240",r:"10",className:"stroke-red-500 fill-red-100 dark:fill-red-900/20"}),e.jsx("text",{x:"200",y:"244",className:"text-xs fill-red-600 dark:fill-red-400",stroke:"none",children:"ROLLBACK"})]})}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 text-center",children:"If both operations succeed, we commit; if any fails, we rollback to keep accounts consistent."})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.0s_ease-out] space-y-6","aria-label":"Code examples for transactions",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"💻 Code Examples"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-medium",children:"🔹 Basic Transaction with Commit"}),e.jsx(t,{fileModule:d,title:"BasicTransaction.java",highlightLines:[10,11,12,13,14,19,20,21]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Transaction with Rollback on Error"}),e.jsx(t,{fileModule:m,title:"TransactionRollback.java",highlightLines:[11,12,13,17,18,19,22,23,24]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Transaction Isolation Levels (Preview)"}),e.jsx(t,{fileModule:x,title:"TransactionIsolationDemo.java",highlightLines:[7,8,9,10,11]})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg border-l-4 border-indigo-400",children:e.jsxs("p",{className:"text-sm font-medium text-indigo-800 dark:text-indigo-200",children:["💡 ",e.jsx("strong",{children:"Think about:"})," What happens if you forget to call ",e.jsx("code",{children:"commit()"})," after disabling auto-commit? The changes will be lost when the connection closes. Always ensure commit or rollback is called."]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.1s_ease-out] space-y-3","aria-label":"Common mistakes",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-red-200 dark:border-red-800 pb-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-red-700 dark:text-red-300",children:[e.jsx("li",{children:"Forgetting to disable auto-commit – each statement commits separately."}),e.jsxs("li",{children:["Not calling ",e.jsx("code",{children:"commit()"})," or ",e.jsx("code",{children:"rollback()"})," before closing connection – uncommitted changes are lost."]}),e.jsx("li",{children:"Mixing auto-commit and manual transaction management in same connection."}),e.jsx("li",{children:"Not handling exceptions – transaction may be left in an incomplete state."}),e.jsx("li",{children:"Assuming all databases support transactions (MyISAM engine in MySQL does not)."}),e.jsx("li",{children:"Using savepoints without checking if the database supports them (topic 7)."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.2s_ease-out] space-y-3","aria-label":"Best practices",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-green-200 dark:border-green-800 pb-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-green-800 dark:text-green-200",children:[e.jsx("li",{children:"Always use try-catch-finally or try-with-resources to ensure commit/rollback."}),e.jsx("li",{children:"Keep transactions as short as possible – don't include user think time."}),e.jsx("li",{children:"Set appropriate isolation level based on concurrency requirements."}),e.jsx("li",{children:"Test rollback scenarios by simulating failures."}),e.jsx("li",{children:"For distributed transactions, consider JTA (outside JDBC scope)."}),e.jsx("li",{children:"Log transaction boundaries for debugging and auditing."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.3s_ease-out] space-y-3","aria-label":"Professional tips",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-amber-200 dark:border-amber-800 pb-2",children:"🧠 Tips & Tricks"}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Batch with transaction:"})," Combine batch processing (topic 8) with transactions for massive performance gains."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Check transaction support:"})," Use ",e.jsx("code",{children:"DatabaseMetaData.supportsTransactions()"})," before attempting."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Deadlock handling:"})," Be prepared to retry transactions that fail due to deadlocks."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Savepoints preview:"})," In long transactions, consider savepoints (next topic) to rollback partially."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Debangshu's trick:"})," Always set a timeout for transactions to avoid indefinite locks."]})]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.4s_ease-out] space-y-3","aria-label":"Teacher's note",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"👩‍🏫 Teacher's Note"}),e.jsxs("div",{className:r("bg-indigo-100 dark:bg-indigo-900/40 p-5 rounded-xl","transition-all duration-300 hover:shadow-lg hover:bg-indigo-200 dark:hover:bg-indigo-800/60"),children:[e.jsx("p",{className:"font-bold text-indigo-900 dark:text-indigo-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-indigo-800 dark:text-indigo-200",children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsxs("p",{className:"text-sm mt-1",children:["💼 ",a," years of experience in Programming, RDBMS, OS, Web Development."]}),e.jsxs("p",{className:"mt-3",children:[e.jsx("span",{className:"font-semibold",children:"Point to remember:"})," Students often forget that auto-commit is on by default. Emphasize the three‑step pattern: ",e.jsx("code",{children:"setAutoCommit(false)"}),", perform work, then ",e.jsx("code",{children:"commit()"})," or",e.jsx("code",{children:"rollback()"}),".",e.jsx("br",{}),e.jsx("span",{className:"italic",children:`"Abhronila, think of it like writing a letter – you don't send it until you're done. Auto‑commit sends every sentence!"`})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.5s_ease-out] space-y-3","aria-label":"Quick checklist",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2",children:"📋 Mini Checklist"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-800/50 p-5 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsx("li",{children:"✔️ I understand ACID properties and why they matter."}),e.jsx("li",{children:"✔️ I know how to disable auto-commit and start a transaction."}),e.jsx("li",{children:"✔️ I can write code that commits or rolls back based on success/failure."}),e.jsx("li",{children:"✔️ I handle exceptions to ensure rollback when needed."}),e.jsx("li",{children:"✔️ I know the difference between auto-commit and manual transactions."}),e.jsx("li",{children:"✔️ I am aware of isolation levels (to be explored later)."})]})})]})]})]})},B=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),p=`import java.sql.*;\r
\r
public class SavepointExample {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String insert1 = "INSERT INTO students (name, age, city) VALUES ('Rohan', 20, 'Kolkata')";\r
        String insert2 = "INSERT INTO students (name, age, city) VALUES ('Priya', 19, 'Delhi')";\r
        String insert3 = "INSERT INTO students (name, age, city) VALUES ('Anil', 21, 'Mumbai')";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password)) {\r
            conn.setAutoCommit(false);\r
\r
            try (Statement stmt = conn.createStatement()) {\r
                stmt.executeUpdate(insert1);\r
                System.out.println("Insert 1 executed.");\r
\r
                // Create a savepoint\r
                Savepoint sp1 = conn.setSavepoint("AfterInsert1");\r
\r
                stmt.executeUpdate(insert2);\r
                System.out.println("Insert 2 executed.");\r
\r
                // Oops, something went wrong, let's rollback to sp1\r
                conn.rollback(sp1);\r
                System.out.println("Rolled back to savepoint, insert2 undone.");\r
\r
                // Now execute insert3\r
                stmt.executeUpdate(insert3);\r
                System.out.println("Insert 3 executed.");\r
\r
                // Commit everything (insert1 and insert3)\r
                conn.commit();\r
                System.out.println("Transaction committed. Only insert1 and insert3 remain.");\r
            } catch (SQLException e) {\r
                conn.rollback();\r
                e.printStackTrace();\r
            }\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,g=`import java.sql.*;\r
\r
public class RollbackToSavepoint {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String insertA = "INSERT INTO students (name, age, city) VALUES ('Amit', 22, 'Pune')";\r
        String insertB = "INSERT INTO students (name, age, city) VALUES ('Sneha', 21, 'Chennai')";\r
        String insertC = "INSERT INTO students (name, age, city) VALUES ('Raj', 23, 'Jaipur')";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password)) {\r
            conn.setAutoCommit(false);\r
\r
            Savepoint sp1 = null;\r
            try (Statement stmt = conn.createStatement()) {\r
                stmt.executeUpdate(insertA);\r
                sp1 = conn.setSavepoint("sp1");\r
\r
                stmt.executeUpdate(insertB);\r
                // Simulate an error\r
                if (true) throw new SQLException("Simulated error after insertB");\r
\r
                stmt.executeUpdate(insertC);\r
                conn.commit();\r
            } catch (SQLException e) {\r
                System.out.println("Error: " + e.getMessage());\r
                if (sp1 != null) {\r
                    conn.rollback(sp1);\r
                    System.out.println("Rolled back to savepoint. InsertA preserved.");\r
                } else {\r
                    conn.rollback();\r
                    System.out.println("No savepoint, full rollback.");\r
                }\r
                // Now commit the partial work (insertA)\r
                conn.commit();\r
            }\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,u=`import java.sql.*;\r
\r
public class ReleaseSavepointDemo {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String insertX = "INSERT INTO students (name, age, city) VALUES ('X', 20, 'Xcity')";\r
        String insertY = "INSERT INTO students (name, age, city) VALUES ('Y', 21, 'Ycity')";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password)) {\r
            conn.setAutoCommit(false);\r
\r
            try (Statement stmt = conn.createStatement()) {\r
                stmt.executeUpdate(insertX);\r
                Savepoint sp = conn.setSavepoint("sp");\r
                stmt.executeUpdate(insertY);\r
\r
                // We decide we no longer need the savepoint\r
                conn.releaseSavepoint(sp);\r
                System.out.println("Savepoint released.");\r
\r
                // Now we cannot rollback to sp\r
                try {\r
                    conn.rollback(sp); // This will throw SQLException\r
                } catch (SQLException e) {\r
                    System.out.println("Cannot rollback to released savepoint: " + e.getMessage());\r
                }\r
\r
                // Commit the transaction\r
                conn.commit();\r
                System.out.println("Transaction committed.");\r
            } catch (SQLException e) {\r
                conn.rollback();\r
                e.printStackTrace();\r
            }\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,b=()=>{const a=new Date().getFullYear()-1998;return e.jsxs("div",{className:"dark:bg-gray-900 dark:text-gray-200 min-h-screen py-8 px-4 transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes gentlePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}),e.jsxs("div",{className:"max-w-4xl mx-auto space-y-12",children:[e.jsxs("section",{className:"animate-[fadeSlideUp_0.6s_ease-out]","aria-label":"Introduction to Commit, Rollback, Savepoint",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-indigo-700 dark:text-indigo-300 mb-4",children:"💾 Commit, Rollback, and Savepoint"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["In the previous topic, we learned about transactions and the basic ",e.jsx("code",{children:"commit()"})," and ",e.jsx("code",{children:"rollback()"}),"methods. Now we go a step further: ",e.jsx("strong",{children:"savepoints"})," allow partial rollbacks within a transaction. This gives you finer control when a complex transaction needs to undo only part of its work."]}),e.jsxs("p",{className:"mt-2 text-md",children:[e.jsx("span",{className:"font-semibold",children:"Abhronila"})," from Ichapur is processing a batch of student registrations. If one registration fails, she doesn't want to lose all previous successful inserts. Savepoints let her mark a point and rollback only to that point."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.7s_ease-out] space-y-4","aria-label":"Commit and Rollback recap",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🔁 Commit & Rollback – Quick Recap"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md hover:shadow-lg transition",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx("svg",{className:"w-8 h-8 text-green-500",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M5 13l4 4L19 7"})}),e.jsx("h3",{className:"text-xl font-bold",children:"commit()"})]}),e.jsx("p",{className:"mt-2",children:"Permanently saves all changes made since the last commit/rollback. Once committed, changes are visible to other transactions and survive failures."})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md hover:shadow-lg transition",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx("svg",{className:"w-8 h-8 text-red-500",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})}),e.jsx("h3",{className:"text-xl font-bold",children:"rollback()"})]}),e.jsx("p",{className:"mt-2",children:"Undoes all changes made since the last commit/rollback, restoring the database to the state at the start of the transaction."})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.8s_ease-out] space-y-4","aria-label":"Savepoint concept",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"📍 Savepoints – Partial Rollback"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-inner flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 600 200",className:"w-full max-w-2xl",stroke:"currentColor",fill:"none",strokeWidth:"2",children:[e.jsx("line",{x1:"50",y1:"100",x2:"550",y2:"100",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4"}),e.jsx("circle",{cx:"50",cy:"100",r:"8",className:"stroke-indigo-500 fill-indigo-100 dark:fill-indigo-900/20"}),e.jsx("text",{x:"40",y:"70",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Start"}),e.jsx("circle",{cx:"200",cy:"100",r:"8",className:"stroke-amber-500 fill-amber-100 dark:fill-amber-900/20"}),e.jsx("text",{x:"190",y:"70",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"SP1"}),e.jsx("circle",{cx:"350",cy:"100",r:"8",className:"stroke-amber-500 fill-amber-100 dark:fill-amber-900/20"}),e.jsx("text",{x:"340",y:"70",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"SP2"}),e.jsx("circle",{cx:"500",cy:"100",r:"8",className:"stroke-green-500 fill-green-100 dark:fill-green-900/20"}),e.jsx("text",{x:"490",y:"70",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Commit"}),e.jsx("path",{d:"M450 120 L350 120 L350 108",stroke:"red",fill:"none",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"380",y:"140",className:"text-xs fill-red-500",stroke:"none",children:"rollback to SP2"}),e.jsx("rect",{x:"350",y:"80",width:"150",height:"40",fill:"red",fillOpacity:"0.1",stroke:"red",strokeDasharray:"2 2"}),e.jsx("text",{x:"370",y:"70",className:"text-xs fill-red-500",stroke:"none",children:"Undone"})]})}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 text-center",children:"Savepoints act as bookmarks within a transaction. You can rollback to a specific savepoint, undoing only the work done after that point, while preserving earlier changes."})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.9s_ease-out] space-y-4","aria-label":"Savepoint methods",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🧰 Savepoint API"}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3",children:"Connection methods:"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2",children:[e.jsxs("li",{children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded",children:"Savepoint setSavepoint()"}),"– Creates an unnamed savepoint and returns a Savepoint object."]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded",children:"Savepoint setSavepoint(String name)"}),"– Creates a named savepoint."]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded",children:"void rollback(Savepoint savepoint)"}),"– Undoes all changes after the given savepoint."]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded",children:"void releaseSavepoint(Savepoint savepoint)"}),"– Removes a savepoint (makes it unavailable for rollback)."]})]}),e.jsxs("p",{className:"mt-4 text-sm text-amber-600 dark:text-amber-400",children:["⚠️ Not all databases support savepoints. Check using ",e.jsx("code",{children:"DatabaseMetaData.supportsSavepoints()"}),"."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.0s_ease-out] space-y-6","aria-label":"Code examples for savepoints",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"💻 Code Examples"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-medium",children:"🔹 Basic Savepoint Usage"}),e.jsx(t,{fileModule:p,title:"SavepointExample.java",highlightLines:[9,10,11,12,13,14,15,16,17]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Rolling Back to a Savepoint on Error"}),e.jsx(t,{fileModule:g,title:"RollbackToSavepoint.java",highlightLines:[9,10,11,14,15,16,17,18,21]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Releasing Savepoints"}),e.jsx(t,{fileModule:u,title:"ReleaseSavepointDemo.java",highlightLines:[11,12,13,14,15]})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg border-l-4 border-indigo-400",children:e.jsxs("p",{className:"text-sm font-medium text-indigo-800 dark:text-indigo-200",children:["💡 ",e.jsx("strong",{children:"Observe carefully:"})," After rolling back to a savepoint, the savepoint still exists and can be used again. What happens if you try to rollback to a released savepoint?"]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.1s_ease-out] space-y-3","aria-label":"Common mistakes",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-red-200 dark:border-red-800 pb-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-red-700 dark:text-red-300",children:[e.jsx("li",{children:"Assuming all databases support savepoints – always check first."}),e.jsx("li",{children:"Using savepoints without disabling auto-commit – savepoints only work in manual transaction mode."}),e.jsx("li",{children:"Trying to rollback to a savepoint after commit – savepoints are cleared after commit or full rollback."}),e.jsx("li",{children:"Releasing a savepoint then attempting to rollback to it – causes SQLException."}),e.jsx("li",{children:"Naming savepoints with names that are not unique within the transaction."}),e.jsxs("li",{children:["Not handling ",e.jsx("code",{children:"SQLException"})," when creating savepoints – may indicate lack of support."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.2s_ease-out] space-y-3","aria-label":"Best practices",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-green-200 dark:border-green-800 pb-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-green-800 dark:text-green-200",children:[e.jsx("li",{children:"Use named savepoints for better readability and debugging."}),e.jsx("li",{children:"Always release savepoints when they are no longer needed to free resources."}),e.jsx("li",{children:"Keep the number of savepoints reasonable – too many can impact performance."}),e.jsx("li",{children:"Document the savepoint strategy in complex transactions."}),e.jsx("li",{children:"Test rollback-to-savepoint logic thoroughly, including error paths."}),e.jsx("li",{children:"Prefer savepoints over splitting transactions when partial success is acceptable."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.3s_ease-out] space-y-3","aria-label":"Professional tips",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-amber-200 dark:border-amber-800 pb-2",children:"🧠 Tips & Tricks"}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Nested savepoints:"})," You can create multiple savepoints sequentially – rolling back to an earlier one invalidates later savepoints."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Savepoint names:"}),' Use meaningful names like "before_insert_batch" or "after_validation".']}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Check support:"})," Use ",e.jsx("code",{children:"conn.getMetaData().supportsSavepoints()"})," before attempting."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Performance:"})," Savepoints add overhead – use them judiciously, not for every single row."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Swadeep's trick:"})," In long-running batch jobs, set a savepoint every 100 records; if a record fails, rollback to the last savepoint and skip the problematic record."]})]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.4s_ease-out] space-y-3","aria-label":"Teacher's note",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"👩‍🏫 Teacher's Note"}),e.jsxs("div",{className:r("bg-indigo-100 dark:bg-indigo-900/40 p-5 rounded-xl","transition-all duration-300 hover:shadow-lg hover:bg-indigo-200 dark:hover:bg-indigo-800/60"),children:[e.jsx("p",{className:"font-bold text-indigo-900 dark:text-indigo-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-indigo-800 dark:text-indigo-200",children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsxs("p",{className:"text-sm mt-1",children:["💼 ",a," years of experience in Programming, RDBMS, OS, Web Development."]}),e.jsxs("p",{className:"mt-3",children:[e.jsx("span",{className:"font-semibold",children:"Point to remember:"})," Savepoints are like bookmarks in a long document. Students often think rollback always undoes everything – savepoints give surgical precision.",e.jsx("br",{}),e.jsx("span",{className:"italic",children:`"Debangshu, imagine you're writing a long essay and you save draft versions. If you don't like the last paragraph, you can go back to the previous draft without losing the whole essay."`})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.5s_ease-out] space-y-3","aria-label":"Quick checklist",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2",children:"📋 Mini Checklist"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-800/50 p-5 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsx("li",{children:"✔️ I understand the purpose of savepoints in transactions."}),e.jsxs("li",{children:["✔️ I know how to create a savepoint using ",e.jsx("code",{children:"setSavepoint()"}),"."]}),e.jsx("li",{children:"✔️ I can rollback to a specific savepoint."}),e.jsxs("li",{children:["✔️ I understand the difference between ",e.jsx("code",{children:"rollback()"})," and ",e.jsx("code",{children:"rollback(Savepoint)"}),"."]}),e.jsx("li",{children:"✔️ I know when to release a savepoint."}),e.jsx("li",{children:"✔️ I am aware that not all databases support savepoints."})]})})]})]})]})},M=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),j=`import java.sql.*;\r
\r
public class StatementBatch {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             Statement stmt = conn.createStatement()) {\r
\r
            // Disable auto-commit for better control (optional)\r
            conn.setAutoCommit(false);\r
\r
            // Add multiple SQL commands to batch\r
            stmt.addBatch("INSERT INTO students (name, age, city) VALUES ('Ravi', 20, 'Delhi')");\r
            stmt.addBatch("INSERT INTO students (name, age, city) VALUES ('Priya', 21, 'Mumbai')");\r
            stmt.addBatch("INSERT INTO students (name, age, city) VALUES ('Amit', 22, 'Kolkata')");\r
            stmt.addBatch("UPDATE students SET age = 23 WHERE name = 'Ravi'");\r
\r
            // Execute batch\r
            int[] updateCounts = stmt.executeBatch();\r
            System.out.println("Batch executed. Number of affected rows per command:");\r
            for (int count : updateCounts) {\r
                System.out.println("  " + count);\r
            }\r
\r
            // Commit transaction\r
            conn.commit();\r
\r
        } catch (BatchUpdateException e) {\r
            // Handle batch exception\r
            System.err.println("Batch failed at command index: " + e.getUpdateCounts().length);\r
            e.printStackTrace();\r
            try (Connection conn = DriverManager.getConnection(url, user, password)) {\r
                conn.rollback(); // rollback if needed\r
            } catch (SQLException ex) {\r
                ex.printStackTrace();\r
            }\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,y=`import java.sql.*;\r
\r
public class PreparedStatementBatch {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String sql = "INSERT INTO students (name, age, city) VALUES (?, ?, ?)";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
\r
            conn.setAutoCommit(false);\r
\r
            // First record\r
            pstmt.setString(1, "Swadeep");\r
            pstmt.setInt(2, 20);\r
            pstmt.setString(3, "Barrackpore");\r
            pstmt.addBatch();\r
\r
            // Second record\r
            pstmt.setString(1, "Tuhina");\r
            pstmt.setInt(2, 19);\r
            pstmt.setString(3, "Shyamnagar");\r
            pstmt.addBatch();\r
\r
            // Third record\r
            pstmt.setString(1, "Abhronila");\r
            pstmt.setInt(2, 21);\r
            pstmt.setString(3, "Ichapur");\r
            pstmt.addBatch();\r
\r
            // Execute batch\r
            int[] counts = pstmt.executeBatch();\r
            System.out.println("Inserted " + counts.length + " records.");\r
\r
            conn.commit();\r
\r
        } catch (BatchUpdateException e) {\r
            System.err.println("Batch failed. Successful count: " + e.getUpdateCounts().length);\r
            e.printStackTrace();\r
            // rollback logic...\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,f=`import java.sql.*;\r
\r
public class TransactionBatch {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String sql = "INSERT INTO students (name, age, city) VALUES (?, ?, ?)";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
\r
            // Start transaction\r
            conn.setAutoCommit(false);\r
\r
            // Batch 100 records (simulated)\r
            for (int i = 1; i <= 100; i++) {\r
                pstmt.setString(1, "Student" + i);\r
                pstmt.setInt(2, 18 + (i % 10));\r
                pstmt.setString(3, "City" + (i % 5));\r
                pstmt.addBatch();\r
\r
                // Execute every 20 records to avoid memory buildup\r
                if (i % 20 == 0) {\r
                    int[] counts = pstmt.executeBatch();\r
                    System.out.println("Batch of 20 executed, total so far: " + i);\r
                }\r
            }\r
            // Execute remaining batch if any\r
            pstmt.executeBatch();\r
\r
            // Commit all\r
            conn.commit();\r
            System.out.println("Transaction committed.");\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
            try (Connection conn = DriverManager.getConnection(url, user, password)) {\r
                conn.rollback();\r
                System.out.println("Transaction rolled back.");\r
            } catch (SQLException ex) {\r
                ex.printStackTrace();\r
            }\r
        }\r
    }\r
}`,k=`import java.sql.*;\r
\r
public class BatchExceptionHandling {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String sql = "INSERT INTO students (name, age, city) VALUES (?, ?, ?)";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             PreparedStatement pstmt = conn.prepareStatement(sql)) {\r
\r
            conn.setAutoCommit(false);\r
\r
            // Valid record\r
            pstmt.setString(1, "Valid");\r
            pstmt.setInt(2, 25);\r
            pstmt.setString(3, "ValidCity");\r
            pstmt.addBatch();\r
\r
            // This record might cause an error if age is out of range, etc.\r
            pstmt.setString(1, "Invalid");\r
            pstmt.setInt(2, 999); // assuming age column has constraint\r
            pstmt.setString(3, "InvalidCity");\r
            pstmt.addBatch();\r
\r
            // Another valid record\r
            pstmt.setString(1, "AnotherValid");\r
            pstmt.setInt(2, 22);\r
            pstmt.setString(3, "AnotherCity");\r
            pstmt.addBatch();\r
\r
            int[] counts = pstmt.executeBatch();\r
            System.out.println("All batch commands succeeded.");\r
            conn.commit();\r
\r
        } catch (BatchUpdateException e) {\r
            System.err.println("BatchUpdateException caught!");\r
            int[] updateCounts = e.getUpdateCounts();\r
            System.out.println("Number of successful commands before failure: " + updateCounts.length);\r
            for (int i = 0; i < updateCounts.length; i++) {\r
                System.out.println("Command " + i + " returned: " + updateCounts[i]);\r
            }\r
            // Rollback entire transaction or handle partial success\r
            try (Connection conn = DriverManager.getConnection(url, user, password)) {\r
                conn.rollback();\r
                System.out.println("Transaction rolled back.");\r
            } catch (SQLException ex) {\r
                ex.printStackTrace();\r
            }\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,S=()=>{const a=new Date().getFullYear()-1998;return e.jsxs("div",{className:"dark:bg-gray-900 dark:text-gray-200 min-h-screen py-8 px-4 transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes gentlePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}),e.jsxs("div",{className:"max-w-4xl mx-auto space-y-12",children:[e.jsxs("section",{className:"animate-[fadeSlideUp_0.6s_ease-out]","aria-label":"Introduction to Batch Processing",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-indigo-700 dark:text-indigo-300 mb-4",children:"📦 Batch Processing"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["When you need to execute multiple SQL statements (especially INSERT/UPDATE/DELETE) against a database, sending them one by one creates a lot of network round trips and degrades performance.",e.jsx("strong",{className:"text-indigo-600 dark:text-indigo-400",children:" Batch processing"})," allows you to group multiple statements into a single batch and send them to the database in one go."]}),e.jsxs("p",{className:"mt-2 text-md",children:[e.jsx("span",{className:"font-semibold",children:"Swadeep"})," from Barrackpore has a CSV file with 10,000 new student records. Using individual INSERT statements would take minutes; with batch processing, it takes seconds."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.7s_ease-out] space-y-4","aria-label":"Batch processing illustration",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🏭 How Batch Processing Works"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-inner flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 600 180",className:"w-full max-w-2xl",stroke:"currentColor",fill:"none",strokeWidth:"2",children:[e.jsx("rect",{x:"20",y:"20",width:"60",height:"40",rx:"4",className:"stroke-indigo-400 fill-indigo-50 dark:fill-indigo-900/20"}),e.jsx("text",{x:"30",y:"45",className:"text-[8px] fill-gray-600 dark:fill-gray-400",stroke:"none",children:"INSERT 1"}),e.jsx("rect",{x:"20",y:"70",width:"60",height:"40",rx:"4",className:"stroke-indigo-400 fill-indigo-50 dark:fill-indigo-900/20"}),e.jsx("text",{x:"30",y:"95",className:"text-[8px] fill-gray-600 dark:fill-gray-400",stroke:"none",children:"INSERT 2"}),e.jsx("rect",{x:"20",y:"120",width:"60",height:"40",rx:"4",className:"stroke-indigo-400 fill-indigo-50 dark:fill-indigo-900/20"}),e.jsx("text",{x:"30",y:"145",className:"text-[8px] fill-gray-600 dark:fill-gray-400",stroke:"none",children:"INSERT 3"}),e.jsx("rect",{x:"120",y:"20",width:"200",height:"140",rx:"8",className:"stroke-emerald-500 fill-emerald-50 dark:fill-emerald-900/20"}),e.jsx("text",{x:"180",y:"40",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Batch"}),e.jsx("rect",{x:"140",y:"50",width:"160",height:"30",rx:"4",className:"stroke-emerald-400 fill-emerald-100 dark:fill-emerald-800/30"}),e.jsx("text",{x:"180",y:"70",className:"text-[8px] fill-gray-600 dark:fill-gray-400",stroke:"none",children:"INSERT 1; INSERT 2; INSERT 3;"}),e.jsx("path",{d:"M320 90 L420 90",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;12;0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"340",y:"70",className:"text-[8px] fill-gray-500",stroke:"none",children:"single trip"}),e.jsx("rect",{x:"440",y:"50",width:"120",height:"80",rx:"8",className:"stroke-purple-500 fill-purple-50 dark:fill-purple-900/20"}),e.jsx("text",{x:"470",y:"95",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Database"})]})}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 text-center",children:"Instead of sending 10,000 separate INSERT statements (10,000 round trips), you group them into batches, drastically reducing network overhead."})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.8s_ease-out] space-y-4","aria-label":"Batch methods",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🛠️ Batch Processing API"}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:[e.jsx("h3",{className:"text-xl font-semibold mb-3",children:"Statement methods:"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2",children:[e.jsxs("li",{children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded",children:"void addBatch(String sql)"}),"– Adds a SQL command to the current batch."]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded",children:"int[] executeBatch()"}),"– Submits the batch to the database. Returns an array of update counts."]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded",children:"void clearBatch()"}),"– Empties the current batch."]})]}),e.jsx("h3",{className:"text-xl font-semibold mt-4 mb-2",children:"PreparedStatement (same methods, but no SQL param in addBatch):"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2",children:[e.jsxs("li",{children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded",children:"void addBatch()"}),"– Adds the current set of parameters to the batch."]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded",children:"int[] executeBatch()"}),"– Executes the batch."]})]}),e.jsxs("p",{className:"mt-4 text-sm text-amber-600 dark:text-amber-400",children:["⚠️ executeBatch() clears the batch automatically after execution. The returned array contains one element per statement in the batch: either an update count or ",e.jsx("code",{children:"Statement.SUCCESS_NO_INFO"})," or",e.jsx("code",{children:"Statement.EXECUTE_FAILED"}),"."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.9s_ease-out] space-y-6","aria-label":"Code examples for batch processing",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"💻 Code Examples"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-medium",children:"🔹 Batch with Statement"}),e.jsx(t,{fileModule:j,title:"StatementBatch.java",highlightLines:[9,10,11,12,13,14]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Batch with PreparedStatement (recommended)"}),e.jsx(t,{fileModule:y,title:"PreparedStatementBatch.java",highlightLines:[8,9,10,11,12,13,14,15,16]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Batch inside a Transaction"}),e.jsx(t,{fileModule:f,title:"TransactionBatch.java",highlightLines:[8,9,10,11,14,15,16]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Handling BatchUpdateException"}),e.jsx(t,{fileModule:k,title:"BatchExceptionHandling.java",highlightLines:[10,11,12,13,14,15,16,17,18,19,20,21]})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg border-l-4 border-indigo-400",children:e.jsxs("p",{className:"text-sm font-medium text-indigo-800 dark:text-indigo-200",children:["💡 ",e.jsx("strong",{children:"Observe carefully:"})," In ",e.jsx("code",{children:"PreparedStatementBatch"}),", we call ",e.jsx("code",{children:"addBatch()"})," after setting parameters. What happens if you forget to call ",e.jsx("code",{children:"clearParameters()"})," or reuse the same parameters?"]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.0s_ease-out] space-y-3","aria-label":"Common mistakes",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-red-200 dark:border-red-800 pb-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-red-700 dark:text-red-300",children:[e.jsx("li",{children:"Adding queries that return a ResultSet (like SELECT) to a batch – not allowed."}),e.jsx("li",{children:"Not clearing the batch after execution if you plan to reuse the statement for another batch."}),e.jsx("li",{children:"Assuming all statements in the batch succeed – always check the update count array."}),e.jsxs("li",{children:["Forgetting that ",e.jsx("code",{children:"executeBatch()"})," throws ",e.jsx("code",{children:"BatchUpdateException"})," if any statement fails; the array in the exception contains results for successful ones."]}),e.jsx("li",{children:"Using auto-commit with large batches – each statement may be committed individually, causing performance issues and making rollback impossible. Better to disable auto-commit."}),e.jsx("li",{children:"Batch size too large – can cause memory issues; optimal size depends on database and network."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.1s_ease-out] space-y-3","aria-label":"Best practices",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-green-200 dark:border-green-800 pb-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-green-800 dark:text-green-200",children:[e.jsxs("li",{children:["Always use ",e.jsx("code",{children:"PreparedStatement"})," for batch inserts/updates – it's faster and safer."]}),e.jsx("li",{children:"Disable auto-commit before starting a batch, then commit after the batch to ensure atomicity."}),e.jsx("li",{children:"Choose an optimal batch size (typically 100–1000, depending on your database). Experiment."}),e.jsxs("li",{children:["Handle ",e.jsx("code",{children:"BatchUpdateException"})," to determine which records failed."]}),e.jsx("li",{children:"Clear the batch if you need to reuse the statement for a different set of parameters."}),e.jsxs("li",{children:["Consider using ",e.jsx("code",{children:"addBatch()"})," and ",e.jsx("code",{children:"executeBatch()"})," in a loop for very large datasets, resetting the batch periodically."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.2s_ease-out] space-y-3","aria-label":"Professional tips",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-amber-200 dark:border-amber-800 pb-2",children:"🧠 Tips & Tricks"}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Measure performance:"})," Always benchmark with and without batch to see the improvement."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"MySQL specific:"})," Add ",e.jsx("code",{children:"?rewriteBatchedStatements=true"})," to your JDBC URL for MySQL to truly optimize batch inserts."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Oracle:"})," Use ",e.jsx("code",{children:"PreparedStatement"})," with batch and set",e.jsx("code",{children:"oracle.jdbc.defaultBatchValue"})," as a connection property."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Large batches:"})," If you're inserting millions of rows, consider using database-specific bulk load tools (like ",e.jsx("code",{children:"LOAD DATA INFILE"})," in MySQL) for even better performance."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Tuhina's trick:"})," When processing a file, read a chunk of records, add them to batch, execute, and repeat. This keeps memory usage low."]})]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.3s_ease-out] space-y-3","aria-label":"Teacher's note",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"👩‍🏫 Teacher's Note"}),e.jsxs("div",{className:r("bg-indigo-100 dark:bg-indigo-900/40 p-5 rounded-xl","transition-all duration-300 hover:shadow-lg hover:bg-indigo-200 dark:hover:bg-indigo-800/60"),children:[e.jsx("p",{className:"font-bold text-indigo-900 dark:text-indigo-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-indigo-800 dark:text-indigo-200",children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsxs("p",{className:"text-sm mt-1",children:["💼 ",a," years of experience in Programming, RDBMS, OS, Web Development."]}),e.jsxs("p",{className:"mt-3",children:[e.jsx("span",{className:"font-semibold",children:"Point to remember:"})," Batch processing is a classic optimization technique. Students often think of it as just a convenience, but the performance gain is enormous – especially over slow networks.",e.jsx("br",{}),e.jsx("span",{className:"italic",children:'"Abhronila, think of it like mailing 100 letters: putting them all in one envelope saves 99 trips to the post office."'})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.4s_ease-out] space-y-3","aria-label":"Quick checklist",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2",children:"📋 Mini Checklist"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-800/50 p-5 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsx("li",{children:"✔️ I understand why batch processing improves performance."}),e.jsx("li",{children:"✔️ I know how to add statements to a batch using Statement and PreparedStatement."}),e.jsx("li",{children:"✔️ I can execute a batch and interpret the update counts array."}),e.jsx("li",{children:"✔️ I know how to handle BatchUpdateException."}),e.jsx("li",{children:"✔️ I understand the importance of disabling auto-commit for atomic batches."}),e.jsx("li",{children:"✔️ I can choose an appropriate batch size for my application."})]})})]})]})]})},L=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),N=`import org.apache.commons.dbcp2.BasicDataSource;\r
import java.sql.Connection;\r
import java.sql.SQLException;\r
\r
public class DBCPExample {\r
    public static void main(String[] args) {\r
        // Create and configure DBCP connection pool\r
        BasicDataSource dataSource = new BasicDataSource();\r
        dataSource.setUrl("jdbc:mysql://localhost:3306/schoolDB");\r
        dataSource.setUsername("root");\r
        dataSource.setPassword("password");\r
        dataSource.setDriverClassName("com.mysql.cj.jdbc.Driver");\r
\r
        // Pool configuration\r
        dataSource.setInitialSize(5);\r
        dataSource.setMaxTotal(20);\r
        dataSource.setMaxIdle(10);\r
        dataSource.setMinIdle(2);\r
        dataSource.setMaxWaitMillis(30000);\r
        dataSource.setValidationQuery("SELECT 1");\r
        dataSource.setTestOnBorrow(true);\r
\r
        // Use connections from the pool\r
        for (int i = 0; i < 10; i++) {\r
            try (Connection conn = dataSource.getConnection()) {\r
                System.out.println("Got connection #" + i + " from pool");\r
                // Simulate work\r
                Thread.sleep(100);\r
            } catch (SQLException | InterruptedException e) {\r
                e.printStackTrace();\r
            }\r
        }\r
\r
        // Close the pool when application shuts down\r
        try {\r
            dataSource.close();\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,v=`import com.zaxxer.hikari.HikariConfig;\r
import com.zaxxer.hikari.HikariDataSource;\r
import java.sql.Connection;\r
import java.sql.SQLException;\r
\r
public class HikariExample {\r
    public static void main(String[] args) {\r
        // HikariCP configuration\r
        HikariConfig config = new HikariConfig();\r
        config.setJdbcUrl("jdbc:mysql://localhost:3306/schoolDB");\r
        config.setUsername("root");\r
        config.setPassword("password");\r
        config.setDriverClassName("com.mysql.cj.jdbc.Driver");\r
\r
        // Pool settings\r
        config.setMaximumPoolSize(20);\r
        config.setMinimumIdle(5);\r
        config.setConnectionTimeout(30000); // maxWaitMillis equivalent\r
        config.setIdleTimeout(600000); // 10 minutes\r
        config.setConnectionTestQuery("SELECT 1");\r
        config.setConnectionInitSql("SELECT 1");\r
\r
        // Create pool\r
        try (HikariDataSource dataSource = new HikariDataSource(config)) {\r
            for (int i = 0; i < 10; i++) {\r
                try (Connection conn = dataSource.getConnection()) {\r
                    System.out.println("Got HikariCP connection #" + i);\r
                    // Simulate work\r
                    Thread.sleep(100);\r
                } catch (SQLException | InterruptedException e) {\r
                    e.printStackTrace();\r
                }\r
            }\r
        } // dataSource closed automatically\r
    }\r
}`,w=`import javax.sql.DataSource;\r
import com.mysql.cj.jdbc.MysqlDataSource;\r
import java.sql.Connection;\r
import java.sql.SQLException;\r
\r
public class DataSourceConfig {\r
    public static void main(String[] args) {\r
        // Create a MySQL DataSource (not pooled, just a simple implementation)\r
        MysqlDataSource dataSource = new MysqlDataSource();\r
        dataSource.setUrl("jdbc:mysql://localhost:3306/schoolDB");\r
        dataSource.setUser("root");\r
        dataSource.setPassword("password");\r
\r
        // Use the DataSource to get a connection\r
        try (Connection conn = dataSource.getConnection()) {\r
            System.out.println("Connected using DataSource!");\r
            System.out.println("Connection class: " + conn.getClass().getName());\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,C=`import com.zaxxer.hikari.HikariConfig;\r
import com.zaxxer.hikari.HikariDataSource;\r
import java.sql.Connection;\r
import java.sql.SQLException;\r
\r
public class ConnectionPoolDemo {\r
    public static void main(String[] args) {\r
        HikariConfig config = new HikariConfig();\r
        config.setJdbcUrl("jdbc:mysql://localhost:3306/schoolDB");\r
        config.setUsername("root");\r
        config.setPassword("password");\r
        config.setMaximumPoolSize(3); // small pool for demo\r
\r
        try (HikariDataSource dataSource = new HikariDataSource(config)) {\r
            // Borrow two connections\r
            Connection conn1 = dataSource.getConnection();\r
            Connection conn2 = dataSource.getConnection();\r
            System.out.println("Active connections: " + dataSource.getHikariPoolMXBean().getActiveConnections());\r
\r
            // Return one to the pool\r
            conn1.close(); // not actually closed, returned to pool\r
            System.out.println("After closing conn1, active: " + dataSource.getHikariPoolMXBean().getActiveConnections());\r
\r
            // Borrow a third – should reuse the returned connection\r
            Connection conn3 = dataSource.getConnection();\r
            System.out.println("After borrowing conn3, active: " + dataSource.getHikariPoolMXBean().getActiveConnections());\r
\r
            // Clean up\r
            conn2.close();\r
            conn3.close();\r
            System.out.println("All returned, active: " + dataSource.getHikariPoolMXBean().getActiveConnections());\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,D=()=>{const a=new Date().getFullYear()-1998;return e.jsxs("div",{className:"dark:bg-gray-900 dark:text-gray-200 min-h-screen py-8 px-4 transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes gentlePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}),e.jsxs("div",{className:"max-w-4xl mx-auto space-y-12",children:[e.jsxs("section",{className:"animate-[fadeSlideUp_0.6s_ease-out]","aria-label":"Introduction to Connection Pooling and DataSource",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-indigo-700 dark:text-indigo-300 mb-4",children:"🔌 Connection Pooling and DataSource"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["In real‑world applications, creating a new database connection for every request is expensive and slow.",e.jsx("strong",{className:"text-indigo-600 dark:text-indigo-400",children:" Connection pooling"})," maintains a pool of reusable connections, dramatically improving performance. The ",e.jsx("code",{children:"DataSource"})," interface provides a standard way to obtain pooled connections, replacing the old ",e.jsx("code",{children:"DriverManager"}),"."]}),e.jsxs("p",{className:"mt-2 text-md",children:[e.jsx("span",{className:"font-semibold",children:"Debangshu"})," from Naihati runs a busy college website with hundreds of concurrent users. Without connection pooling, his database would quickly run out of connections and crash."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.7s_ease-out] space-y-4","aria-label":"Why connection pooling",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🏊 The Problem: Expensive Connections"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-inner flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 600 180",className:"w-full max-w-2xl",stroke:"currentColor",fill:"none",strokeWidth:"2",children:[e.jsx("rect",{x:"20",y:"20",width:"80",height:"60",rx:"8",className:"stroke-red-400 fill-red-50 dark:fill-red-900/20"}),e.jsx("text",{x:"30",y:"55",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"App"}),e.jsx("path",{d:"M100 50 L200 50",className:"stroke-gray-400",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("rect",{x:"220",y:"20",width:"80",height:"60",rx:"8",className:"stroke-red-400 fill-red-50 dark:fill-red-900/20"}),e.jsx("text",{x:"240",y:"55",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"DB"}),e.jsx("text",{x:"120",y:"30",className:"text-[8px] fill-gray-500",stroke:"none",children:"new connection"}),e.jsx("path",{d:"M100 120 L200 120",className:"stroke-gray-400",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite",begin:"0.5s"})}),e.jsx("text",{x:"120",y:"100",className:"text-[8px] fill-gray-500",stroke:"none",children:"new connection"}),e.jsx("rect",{x:"350",y:"20",width:"80",height:"60",rx:"8",className:"stroke-green-400 fill-green-50 dark:fill-green-900/20"}),e.jsx("text",{x:"370",y:"55",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"App"}),e.jsx("rect",{x:"450",y:"50",width:"120",height:"80",rx:"8",className:"stroke-emerald-500 fill-emerald-50 dark:fill-emerald-900/20"}),e.jsx("text",{x:"480",y:"95",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"Pool"}),e.jsx("circle",{cx:"500",cy:"70",r:"6",fill:"green",className:"dark:fill-green-400"}),e.jsx("circle",{cx:"520",cy:"70",r:"6",fill:"green",className:"dark:fill-green-400"}),e.jsx("circle",{cx:"540",cy:"70",r:"6",fill:"green",className:"dark:fill-green-400"}),e.jsx("rect",{x:"590",y:"20",width:"80",height:"60",rx:"8",className:"stroke-green-400 fill-green-50 dark:fill-green-900/20"}),e.jsx("text",{x:"610",y:"55",className:"text-xs fill-gray-600 dark:fill-gray-400",stroke:"none",children:"DB"}),e.jsx("path",{d:"M430 80 L450 80",className:"stroke-gray-400",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"380",y:"70",className:"text-[8px] fill-gray-500",stroke:"none",children:"borrow"})]})}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 text-center",children:"Left: each request opens its own connection (costly). Right: connections are reused from a pool."})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.8s_ease-out] space-y-4","aria-label":"DataSource vs DriverManager",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"📋 DataSource Interface"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md hover:shadow-lg transition",children:[e.jsx("h3",{className:"text-xl font-bold text-amber-600 dark:text-amber-400",children:"DriverManager"}),e.jsxs("ul",{className:"list-disc list-inside mt-2 space-y-1",children:[e.jsx("li",{children:"Basic, simple to use"}),e.jsx("li",{children:"No connection pooling"}),e.jsx("li",{children:"Every call creates new connection"}),e.jsx("li",{children:"Not suitable for production"})]})]}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md hover:shadow-lg transition",children:[e.jsx("h3",{className:"text-xl font-bold text-green-600 dark:text-green-400",children:"DataSource"}),e.jsxs("ul",{className:"list-disc list-inside mt-2 space-y-1",children:[e.jsx("li",{children:"Standard interface for connection factories"}),e.jsx("li",{children:"Supports connection pooling"}),e.jsx("li",{children:"Can be configured via JNDI (in containers)"}),e.jsx("li",{children:"Portable across environments"})]})]})]}),e.jsx("p",{className:"text-sm text-gray-500 mt-2",children:"In Java EE / Spring, DataSource is the preferred way to obtain database connections."})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.9s_ease-out] space-y-4","aria-label":"Popular connection pools",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🏊 Popular Connection Pool Implementations"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:r("bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700"),children:[e.jsxs("div",{className:"flex items-center space-x-3 mb-2",children:[e.jsx("svg",{className:"w-8 h-8 text-indigo-500",fill:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"})}),e.jsx("h3",{className:"text-xl font-bold",children:"Apache DBCP"})]}),e.jsx("p",{className:"text-sm",children:"One of the oldest and most widely used connection pools. Comes with commons-dbcp2."}),e.jsx("p",{className:"text-xs text-gray-500 mt-2",children:"Pros: Mature, well‑documented. Cons: Can be slower under high concurrency."})]}),e.jsxs("div",{className:r("bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700"),children:[e.jsxs("div",{className:"flex items-center space-x-3 mb-2",children:[e.jsx("svg",{className:"w-8 h-8 text-emerald-500",fill:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"})}),e.jsx("h3",{className:"text-xl font-bold",children:"HikariCP"})]}),e.jsx("p",{className:"text-sm",children:"Modern, extremely fast, lightweight. Default connection pool in Spring Boot 2.x."}),e.jsx("p",{className:"text-xs text-gray-500 mt-2",children:"Pros: Blazing fast, low overhead. Cons: Slightly fewer configuration options."})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.0s_ease-out] space-y-4","aria-label":"Configuration parameters",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"⚙️ Key Pool Configuration Parameters"}),e.jsxs("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md",children:[e.jsxs("table",{className:"w-full text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-gray-300 dark:border-gray-600",children:[e.jsx("th",{className:"text-left py-2",children:"Parameter"}),e.jsx("th",{className:"text-left py-2",children:"Description"}),e.jsx("th",{className:"text-left py-2",children:"Typical Value"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{className:"border-b border-gray-200 dark:border-gray-700",children:[e.jsx("td",{className:"py-2 font-mono",children:"initialSize"}),e.jsx("td",{children:"Number of connections created when pool starts"}),e.jsx("td",{children:"5–10"})]}),e.jsxs("tr",{className:"border-b border-gray-200 dark:border-gray-700",children:[e.jsx("td",{className:"py-2 font-mono",children:"maxTotal"}),e.jsx("td",{children:"Maximum number of connections in the pool"}),e.jsx("td",{children:"20–100 (depends on DB)"})]}),e.jsxs("tr",{className:"border-b border-gray-200 dark:border-gray-700",children:[e.jsx("td",{className:"py-2 font-mono",children:"maxIdle"}),e.jsx("td",{children:"Maximum number of idle connections to keep"}),e.jsx("td",{children:"10"})]}),e.jsxs("tr",{className:"border-b border-gray-200 dark:border-gray-700",children:[e.jsx("td",{className:"py-2 font-mono",children:"minIdle"}),e.jsx("td",{children:"Minimum number of idle connections to maintain"}),e.jsx("td",{children:"2–5"})]}),e.jsxs("tr",{className:"border-b border-gray-200 dark:border-gray-700",children:[e.jsx("td",{className:"py-2 font-mono",children:"maxWaitMillis"}),e.jsx("td",{children:"Maximum time to wait for a connection before throwing exception"}),e.jsx("td",{children:"30000 (30 sec)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"py-2 font-mono",children:"validationQuery"}),e.jsx("td",{children:'SQL query to test if a connection is valid (e.g., "SELECT 1")'}),e.jsx("td",{children:"SELECT 1"})]})]})]}),e.jsxs("p",{className:"text-xs text-gray-500 mt-3",children:["Note: Parameter names may differ slightly between DBCP and HikariCP (e.g., Hikari uses",e.jsx("code",{children:"maximumPoolSize"})," instead of ",e.jsx("code",{children:"maxTotal"}),")."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.1s_ease-out] space-y-6","aria-label":"Code examples for connection pooling",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"💻 Code Examples"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-medium",children:"🔹 Basic DataSource Setup (Standalone)"}),e.jsx(t,{fileModule:w,title:"DataSourceConfig.java",highlightLines:[5,6,7,8,9,10,11,14]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Using Apache DBCP2"}),e.jsx(t,{fileModule:N,title:"DBCPExample.java",highlightLines:[5,6,7,8,9,10,11,12,13,14,15,18]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Using HikariCP"}),e.jsx(t,{fileModule:v,title:"HikariExample.java",highlightLines:[5,6,7,8,9,10,11,12,13,14,17]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Demonstrating Pool Reuse"}),e.jsx(t,{fileModule:C,title:"ConnectionPoolDemo.java",highlightLines:[7,8,9,12,13,14,15,16,17,18,19]})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg border-l-4 border-indigo-400",children:e.jsxs("p",{className:"text-sm font-medium text-indigo-800 dark:text-indigo-200",children:["💡 ",e.jsx("strong",{children:"Observe carefully:"})," In the pool demo, we never actually close the physical connection – we just return it to the pool. The ",e.jsx("code",{children:"close()"})," method on a pooled connection is overridden to return it to the pool, not to close it."]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.2s_ease-out] space-y-3","aria-label":"Common mistakes",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-red-200 dark:border-red-800 pb-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-red-700 dark:text-red-300",children:[e.jsx("li",{children:"Not closing connections (or forgetting to return them to the pool) – leads to pool exhaustion."}),e.jsx("li",{children:"Setting pool sizes too high – can overwhelm the database with too many connections."}),e.jsx("li",{children:"Not configuring validation queries – connections may become stale and cause errors."}),e.jsx("li",{children:"Using the same DataSource instance without proper synchronization in multithreaded environments (DataSource is thread-safe, but care needed with config)."}),e.jsx("li",{children:"Mixing up parameter names between DBCP and HikariCP – leads to ineffective configuration."}),e.jsxs("li",{children:["Not handling ",e.jsx("code",{children:"SQLException"})," when borrowing a connection – the pool may be empty or timeout."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.3s_ease-out] space-y-3","aria-label":"Best practices",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-green-200 dark:border-green-800 pb-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-green-800 dark:text-green-200",children:[e.jsx("li",{children:"Always close connections, statements, and result sets in finally blocks or try-with-resources."}),e.jsx("li",{children:"Choose HikariCP for new projects – it's fast and actively maintained."}),e.jsx("li",{children:"Set appropriate pool size based on database max connections and application concurrency."}),e.jsx("li",{children:"Enable connection validation (testOnBorrow or testWhileIdle) to avoid handing out dead connections."}),e.jsx("li",{children:"Monitor pool usage (active/idle counts) in production."}),e.jsx("li",{children:"Externalize DataSource configuration (properties files, environment variables) for different environments."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.4s_ease-out] space-y-3","aria-label":"Professional tips",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-amber-200 dark:border-amber-800 pb-2",children:"🧠 Tips & Tricks"}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Connection leak detection:"})," HikariCP can log leaks if you enable ",e.jsx("code",{children:"leakDetectionThreshold"}),"."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"PreparedStatement pooling:"})," Some pools support pooling of PreparedStatements as well – can boost performance further."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"JMX monitoring:"})," Both DBCP and HikariCP expose JMX beans to monitor pool health."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Graceful shutdown:"})," When shutting down your app, close the DataSource to release all connections."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Tuhina's trick:"})," Use a connection pool in your development environment too – it mimics production behavior and catches pool-related bugs early."]})]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.5s_ease-out] space-y-3","aria-label":"Teacher's note",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"👩‍🏫 Teacher's Note"}),e.jsxs("div",{className:r("bg-indigo-100 dark:bg-indigo-900/40 p-5 rounded-xl","transition-all duration-300 hover:shadow-lg hover:bg-indigo-200 dark:hover:bg-indigo-800/60"),children:[e.jsx("p",{className:"font-bold text-indigo-900 dark:text-indigo-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-indigo-800 dark:text-indigo-200",children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsxs("p",{className:"text-sm mt-1",children:["💼 ",a," years of experience in Programming, RDBMS, OS, Web Development."]}),e.jsxs("p",{className:"mt-3",children:[e.jsx("span",{className:"font-semibold",children:"Point to remember:"})," Connection pooling is not just an optimization – it's essential for any production application with more than a handful of users. Students often think DriverManager is fine until they deploy and the database crashes.",e.jsx("br",{}),e.jsx("span",{className:"italic",children:'"Abhronila, think of connection pooling as a library – you borrow a book, read it, and return it so others can use it. DriverManager is like buying a new book for every reader – expensive and wasteful."'})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.6s_ease-out] space-y-3","aria-label":"Quick checklist",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2",children:"📋 Mini Checklist"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-800/50 p-5 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsx("li",{children:"✔️ I understand why connection pooling is necessary."}),e.jsx("li",{children:"✔️ I know the difference between DriverManager and DataSource."}),e.jsx("li",{children:"✔️ I can configure Apache DBCP or HikariCP in a Java application."}),e.jsx("li",{children:"✔️ I understand key pool parameters and how to set them."}),e.jsx("li",{children:"✔️ I know how to properly return connections to the pool (by calling close)."}),e.jsx("li",{children:"✔️ I am aware of common pool-related pitfalls and how to avoid them."})]})})]})]})]})},_=Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"}));export{I as T,B as a,M as b,L as c,_ as d};
