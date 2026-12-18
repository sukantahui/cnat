import{j as e,a9 as t}from"./vendor-react-core-ChRuzK86.js";import{J as r}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";const n=()=>e.jsxs("div",{className:"bg-gray-950 text-gray-200 min-h-screen px-6 py-10 leading-relaxed",children:[e.jsx("style",{children:`
                @keyframes fadeSlideUp {
                    0% { opacity: 0; transform: translateY(20px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
            `}),e.jsxs("section",{className:"mb-10 motion-safe:animate-[fadeSlideUp_0.8s_ease-out]",children:[e.jsx("h1",{className:"text-3xl font-semibold text-blue-400 mb-4",children:"Introduction to JDBC"}),e.jsx("p",{className:"text-gray-400",children:"JDBC is the backbone of Java database connectivity. It allows Java applications to communicate with databases like MySQL, Oracle, PostgreSQL, etc."})]}),e.jsx("section",{className:"mb-10 motion-safe:animate-[fadeSlideUp_0.8s_ease-out] animation-delay-[100ms]",children:e.jsxs("div",{className:"p-6 rounded-xl bg-gray-900 hover:bg-gray-800 transition-all duration-300 shadow-md",children:[e.jsx("h2",{className:"text-xl text-green-400 mb-3",children:"What is JDBC?"}),e.jsxs("p",{children:["JDBC stands for ",e.jsx("span",{className:"text-yellow-400",children:"Java Database Connectivity"}),". It is an API provided by Java to connect and interact with databases."]}),e.jsxs("ul",{className:"list-disc ml-6 mt-4 text-gray-400",children:[e.jsx("li",{children:"Send SQL queries"}),e.jsx("li",{children:"Retrieve results"}),e.jsx("li",{children:"Update database records"}),e.jsx("li",{children:"Handle transactions"})]})]})}),e.jsx("section",{className:"mb-10 motion-safe:animate-[fadeSlideUp_0.8s_ease-out] animation-delay-[200ms]",children:e.jsxs("div",{className:"p-6 rounded-xl bg-gray-900 hover:bg-gray-800 transition-all duration-300 shadow-md",children:[e.jsx("h2",{className:"text-xl text-purple-400 mb-3",children:"Real-Life Analogy"}),e.jsxs("p",{children:["Imagine ",e.jsx("strong",{children:"Swadeep"})," from Barrackpore wants to check his exam result stored in a school database."]}),e.jsx("div",{className:"mt-4",children:e.jsxs("svg",{viewBox:"0 0 400 120",className:"w-full h-32",children:[e.jsx("text",{x:"10",y:"60",fill:"#60a5fa",children:"Java Program"}),e.jsx("text",{x:"150",y:"60",fill:"#34d399",children:"JDBC"}),e.jsx("text",{x:"280",y:"60",fill:"#facc15",children:"Database"}),e.jsx("line",{x1:"90",y1:"55",x2:"140",y2:"55",stroke:"#9ca3af",strokeWidth:"2",children:e.jsx("animate",{attributeName:"x2",values:"90;140",dur:"1s",repeatCount:"indefinite"})}),e.jsx("line",{x1:"220",y1:"55",x2:"270",y2:"55",stroke:"#9ca3af",strokeWidth:"2",children:e.jsx("animate",{attributeName:"x2",values:"220;270",dur:"1s",repeatCount:"indefinite"})})]})}),e.jsxs("p",{className:"mt-4 text-gray-400",children:["JDBC acts like a ",e.jsx("strong",{children:"translator"})," between Java and the database."]})]})}),e.jsx("section",{className:"mb-10 motion-safe:animate-[fadeSlideUp_0.8s_ease-out] animation-delay-[300ms]",children:e.jsxs("div",{className:"p-6 rounded-xl bg-gray-900 hover:bg-gray-800 transition-all duration-300 shadow-md",children:[e.jsx("h2",{className:"text-xl text-cyan-400 mb-3",children:"Core Components of JDBC"}),e.jsxs("ul",{className:"space-y-3 text-gray-400",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"DriverManager"})," → Manages database drivers"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Connection"})," → Establishes connection"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Statement"})," → Executes SQL queries"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"ResultSet"})," → Stores query results"]})]})]})}),e.jsx("section",{className:"mb-10 motion-safe:animate-[fadeSlideUp_0.8s_ease-out] animation-delay-[400ms]",children:e.jsxs("div",{className:"p-6 rounded-xl bg-gray-900 hover:bg-gray-800 transition-all duration-300 shadow-md",children:[e.jsx("h2",{className:"text-xl text-orange-400 mb-3",children:"Why JDBC is Important?"}),e.jsxs("ul",{className:"list-disc ml-6 text-gray-400",children:[e.jsx("li",{children:"Used in almost every enterprise Java application"}),e.jsx("li",{children:"Foundation for frameworks like Hibernate, Spring"}),e.jsx("li",{children:"Direct control over database operations"})]})]})}),e.jsx("section",{className:"mb-10 motion-safe:animate-[fadeSlideUp_0.8s_ease-out] animation-delay-[500ms]",children:e.jsxs("div",{className:"p-6 rounded-xl bg-gray-900 hover:bg-gray-800 transition-all duration-300 shadow-md",children:[e.jsx("h2",{className:"text-xl text-pink-400 mb-3",children:"Important Method Prototype"}),e.jsx("pre",{className:"bg-black p-4 rounded text-sm text-green-400",children:"Connection getConnection(String url, String user, String password)"}),e.jsxs("p",{className:"mt-3 text-gray-400",children:[e.jsx("strong",{children:"Return Type:"})," Connection ",e.jsx("br",{}),e.jsx("strong",{children:"Purpose:"})," Establish connection with database ",e.jsx("br",{}),e.jsx("strong",{children:"Used When:"})," Starting any JDBC operation"]})]})}),e.jsx("section",{className:"mb-10 motion-safe:animate-[fadeSlideUp_0.8s_ease-out] animation-delay-[600ms]",children:e.jsxs("div",{className:"p-6 rounded-xl bg-gray-900 hover:bg-gray-800 transition-all duration-300 shadow-md",children:[e.jsx("h2",{className:"text-xl text-green-300 mb-3",children:"Tips & Tricks (Professional)"}),e.jsxs("ul",{className:"list-disc ml-6 text-gray-400",children:[e.jsx("li",{children:"Always close connection (use try-with-resources)"}),e.jsx("li",{children:"Use PreparedStatement instead of Statement"}),e.jsx("li",{children:"Never hardcode DB credentials"})]})]})}),e.jsx("section",{className:"mb-10 motion-safe:animate-[fadeSlideUp_0.8s_ease-out] animation-delay-[700ms]",children:e.jsxs("div",{className:"p-6 rounded-xl bg-gray-900 hover:bg-gray-800 transition-all duration-300 shadow-md",children:[e.jsx("h2",{className:"text-xl text-red-400 mb-3",children:"Common Pitfalls"}),e.jsxs("ul",{className:"list-disc ml-6 text-gray-400",children:[e.jsx("li",{children:"Forgetting to close Connection → Memory leaks"}),e.jsx("li",{children:"Using wrong driver class"}),e.jsx("li",{children:"SQL syntax errors"})]})]})}),e.jsx("section",{className:"mb-10 motion-safe:animate-[fadeSlideUp_0.8s_ease-out] animation-delay-[800ms]",children:e.jsxs("div",{className:"p-6 rounded-xl bg-gray-900 hover:bg-gray-800 transition-all duration-300 shadow-md",children:[e.jsx("h2",{className:"text-xl text-yellow-300 mb-3",children:"Hint"}),e.jsx("p",{className:"text-gray-400",children:"Think about how a translator works between two people speaking different languages. JDBC plays a similar role between Java and databases."})]})}),e.jsx("section",{className:"mb-10 motion-safe:animate-[fadeSlideUp_0.8s_ease-out] animation-delay-[900ms]",children:e.jsxs("div",{className:"p-6 rounded-xl bg-gray-900 hover:bg-gray-800 transition-all duration-300 shadow-md",children:[e.jsx("h2",{className:"text-xl text-blue-300 mb-3",children:"Checklist"}),e.jsxs("ul",{className:"list-disc ml-6 text-gray-400",children:[e.jsx("li",{children:"Understand what JDBC is"}),e.jsx("li",{children:"Know its role in Java applications"}),e.jsx("li",{children:"Remember core components"}),e.jsx("li",{children:"Understand connection process"})]})]})}),e.jsx("section",{className:"motion-safe:animate-[fadeSlideUp_0.8s_ease-out] animation-delay-[1000ms]",children:e.jsxs("div",{className:"p-6 rounded-xl bg-blue-900/30 hover:bg-blue-900/50 transition-all duration-300 border border-blue-500",children:[e.jsx("h2",{className:"text-xl text-blue-300 mb-3",children:"Teacher’s Note"}),e.jsx("p",{className:"text-gray-300",children:"JDBC is not just a topic — it is the foundation of backend development. If you understand this properly, future topics like Spring Boot and Hibernate will become much easier. Focus on understanding connection flow rather than memorizing syntax."}),e.jsxs("p",{className:"mt-3 text-sm text-gray-400",children:["Experience: ",new Date().getFullYear()-1998," years"]})]})})]}),D=Object.freeze(Object.defineProperty({__proto__:null,default:n},Symbol.toStringTag,{value:"Module"})),i=`// Demonstrates driver registration (old vs new)\r
import java.sql.DriverManager;\r
import java.sql.SQLException;\r
\r
public class DriverRegistration {\r
    public static void main(String[] args) {\r
        // Old way: explicitly load driver class (pre-JDBC 4.0)\r
        try {\r
            Class.forName("com.mysql.cj.jdbc.Driver"); // MySQL Type 4 driver\r
            System.out.println("Driver loaded using Class.forName()");\r
        } catch (ClassNotFoundException e) {\r
            System.out.println("Driver not found! Add JAR to classpath.");\r
        }\r
\r
        // New way: since JDBC 4.0, drivers are auto-registered if JAR contains META-INF/services/java.sql.Driver\r
        // DriverManager will automatically discover any driver in classpath.\r
        // You can just request a connection.\r
        try {\r
            // DriverManager.getConnection(...) will automatically load suitable driver.\r
            // This line is just to illustrate; actual connection in next example.\r
            System.out.println("DriverManager automatically discovers drivers from classpath.");\r
        } catch (Exception e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,l=`import java.sql.Connection;\r
import java.sql.DriverManager;\r
import java.sql.SQLException;\r
\r
public class ConnectionExample {\r
    public static void main(String[] args) {\r
        // Database credentials\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String username = "root";\r
        String password = "password";\r
\r
        Connection conn = null;\r
        try {\r
            // Establishing connection (driver auto-loaded)\r
            conn = DriverManager.getConnection(url, username, password);\r
            System.out.println("✅ Connection successful!");\r
        } catch (SQLException e) {\r
            System.out.println("❌ Connection failed!");\r
            e.printStackTrace();\r
        } finally {\r
            // Always close connection\r
            if (conn != null) {\r
                try {\r
                    conn.close();\r
                    System.out.println("Connection closed.");\r
                } catch (SQLException e) {\r
                    e.printStackTrace();\r
                }\r
            }\r
        }\r
    }\r
}`,o=`// This file demonstrates the JDBC architecture in action.\r
// Application -> DriverManager -> Driver -> Database\r
import java.sql.*;\r
\r
public class ArchitectureDemo {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String pass = "password";\r
\r
        // 1. DriverManager locates a suitable driver for the URL\r
        // 2. That driver establishes connection\r
        // 3. Connection object returned to application\r
        try (Connection conn = DriverManager.getConnection(url, user, pass)) {\r
            System.out.println("Connected using: " + conn.getClass().getName());\r
\r
            // Simple query to show interaction\r
            Statement stmt = conn.createStatement();\r
            ResultSet rs = stmt.executeQuery("SELECT 1");\r
            if (rs.next()) {\r
                System.out.println("Database responded: " + rs.getInt(1));\r
            }\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,c=()=>{const s=new Date().getFullYear()-1998;return e.jsxs("div",{className:"dark:bg-gray-900 dark:text-gray-200 min-h-screen py-8 px-4 transition-colors duration-300",children:[e.jsx("style",{children:`
          @keyframes fadeSlideUp {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes gentlePulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.8; }
          }
          @media (prefers-reduced-motion: reduce) {
            * {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
            }
          }
        `}),e.jsxs("div",{className:"max-w-4xl mx-auto space-y-12",children:[e.jsxs("section",{className:"animate-[fadeSlideUp_0.6s_ease-out]","aria-label":"Introduction to JDBC Drivers",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-indigo-700 dark:text-indigo-300 mb-4",children:"🔌 JDBC Drivers & Architecture"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["JDBC (Java Database Connectivity) is the bridge between your Java application and a database.",e.jsx("strong",{className:"text-indigo-600 dark:text-indigo-400",children:" JDBC drivers"})," are the concrete implementations that handle the communication. Think of them as translators: your Java code speaks JDBC, the driver translates it to the database's native protocol."]}),e.jsxs("p",{className:"mt-2 text-md",children:["Imagine ",e.jsx("span",{className:"font-semibold",children:"Swadeep"})," from Barrackpore wants to store student records in MySQL. Without a driver, Java and MySQL would be like two people speaking different languages. The driver acts as the interpreter."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.7s_ease-out] space-y-4","aria-label":"Four types of JDBC drivers",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🚗 Types of JDBC Drivers"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsx("div",{className:t("bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700"),children:e.jsxs("div",{className:"flex items-start space-x-4",children:[e.jsxs("svg",{className:"w-16 h-16 flex-shrink-0 text-indigo-500 dark:text-indigo-400",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:[e.jsx("path",{d:"M4 12h16M8 8v8M16 8v8M6 20h12",strokeLinecap:"round"}),e.jsx("circle",{cx:"12",cy:"12",r:"2",fill:"currentColor"}),e.jsx("circle",{cx:"4",cy:"12",r:"1",fill:"currentColor",children:e.jsx("animate",{attributeName:"opacity",values:"0.3;1;0.3",dur:"2s",repeatCount:"indefinite"})}),e.jsx("circle",{cx:"20",cy:"12",r:"1",fill:"currentColor",children:e.jsx("animate",{attributeName:"opacity",values:"0.3;1;0.3",dur:"2s",repeatCount:"indefinite"})})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold",children:"Type 1: JDBC-ODBC Bridge"}),e.jsxs("p",{className:"mt-1",children:["Uses ODBC driver under the hood. Requires ODBC configuration on client.",e.jsx("span",{className:"block text-sm text-amber-600 dark:text-amber-400 mt-1",children:"⚠️ Deprecated in Java 8 – only for legacy systems."})]}),e.jsxs("p",{className:"text-sm italic mt-2",children:[e.jsx("span",{className:"font-medium",children:"Real‑world:"})," Tuhina's school still uses an old Access database; this bridge was the only way to connect from Java before migration."]})]})]})}),e.jsx("div",{className:t("bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700"),children:e.jsxs("div",{className:"flex items-start space-x-4",children:[e.jsxs("svg",{className:"w-16 h-16 flex-shrink-0 text-emerald-500 dark:text-emerald-400",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:[e.jsx("rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",stroke:"currentColor"}),e.jsx("path",{d:"M12 8v8M8 12h8",stroke:"currentColor"}),e.jsx("circle",{cx:"12",cy:"12",r:"1",fill:"currentColor",children:e.jsx("animate",{attributeName:"r",values:"1;1.5;1",dur:"1.5s",repeatCount:"indefinite"})})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold",children:"Type 2: Native-API Driver"}),e.jsx("p",{className:"mt-1",children:"Converts JDBC calls to database client API (e.g., Oracle OCI). Requires native libraries on client."}),e.jsxs("p",{className:"text-sm italic mt-2",children:[e.jsx("span",{className:"font-medium",children:"Real‑world:"})," Debangshu's banking application uses Type 2 for Oracle because of extra features exposed by native client."]})]})]})}),e.jsx("div",{className:t("bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700"),children:e.jsxs("div",{className:"flex items-start space-x-4",children:[e.jsxs("svg",{className:"w-16 h-16 flex-shrink-0 text-sky-500 dark:text-sky-400",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:[e.jsx("circle",{cx:"6",cy:"12",r:"2",stroke:"currentColor"}),e.jsx("circle",{cx:"18",cy:"12",r:"2",stroke:"currentColor"}),e.jsx("path",{d:"M6 10L18 6M6 14L18 18",stroke:"currentColor"}),e.jsx("circle",{cx:"12",cy:"12",r:"1",fill:"currentColor",children:e.jsx("animate",{attributeName:"opacity",values:"0.5;1;0.5",dur:"2s",repeatCount:"indefinite"})})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold",children:"Type 3: Network-Protocol Driver"}),e.jsx("p",{className:"mt-1",children:"Uses a middleware server that converts JDBC calls to DB‑specific protocol. Pure Java client."}),e.jsxs("p",{className:"text-sm italic mt-2",children:[e.jsx("span",{className:"font-medium",children:"Real‑world:"})," Abhronila's cloud app uses Type 3 to connect to multiple database types behind a firewall."]})]})]})}),e.jsx("div",{className:t("bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700"),children:e.jsxs("div",{className:"flex items-start space-x-4",children:[e.jsxs("svg",{className:"w-16 h-16 flex-shrink-0 text-purple-500 dark:text-purple-400",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:[e.jsx("path",{d:"M4 4h16v16H4z",stroke:"currentColor"}),e.jsx("path",{d:"M8 8h8v8H8z",stroke:"currentColor",fill:"currentColor",fillOpacity:"0.2"}),e.jsx("circle",{cx:"12",cy:"12",r:"1",fill:"currentColor",children:e.jsx("animate",{attributeName:"r",values:"1;1.8;1",dur:"1.8s",repeatCount:"indefinite"})})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-xl font-bold",children:"Type 4: Pure Java (Thin) Driver"}),e.jsx("p",{className:"mt-1",children:"Converts JDBC calls directly to database network protocol. No extra libraries, platform‑independent."}),e.jsxs("p",{className:"text-sm italic mt-2",children:[e.jsx("span",{className:"font-medium",children:"Real‑world:"})," Most modern apps (including Ichapur's library management) use MySQL Connector/J – a Type 4 driver."]})]})]})})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.8s_ease-out] space-y-4","aria-label":"JDBC Architecture diagram",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🏛️ JDBC Architecture"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-inner flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 600 200",className:"w-full max-w-2xl",stroke:"currentColor",fill:"none",strokeWidth:"2",children:[e.jsx("rect",{x:"20",y:"40",width:"100",height:"50",rx:"8",className:"stroke-indigo-500 dark:stroke-indigo-400"}),e.jsx("text",{x:"45",y:"75",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"Application"}),e.jsx("rect",{x:"160",y:"40",width:"120",height:"50",rx:"8",className:"stroke-emerald-500 dark:stroke-emerald-400"}),e.jsx("text",{x:"180",y:"75",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"DriverManager"}),e.jsx("rect",{x:"320",y:"40",width:"100",height:"50",rx:"8",className:"stroke-sky-500 dark:stroke-sky-400"}),e.jsx("text",{x:"340",y:"75",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"Driver"}),e.jsx("rect",{x:"460",y:"40",width:"100",height:"50",rx:"8",className:"stroke-purple-500 dark:stroke-purple-400"}),e.jsx("text",{x:"480",y:"75",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"Database"}),e.jsx("line",{x1:"120",y1:"65",x2:"160",y2:"65",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("line",{x1:"280",y1:"65",x2:"320",y2:"65",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("line",{x1:"420",y1:"65",x2:"460",y2:"65",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"130",y:"45",className:"text-[8px] fill-gray-500",stroke:"none",children:"getConnection()"}),e.jsx("text",{x:"290",y:"45",className:"text-[8px] fill-gray-500",stroke:"none",children:"connect()"}),e.jsx("text",{x:"430",y:"45",className:"text-[8px] fill-gray-500",stroke:"none",children:"native protocol"})]})}),e.jsxs("p",{className:"text-center text-sm text-gray-600 dark:text-gray-400",children:["The application asks ",e.jsx("code",{children:"DriverManager"})," for a connection; it locates the appropriate driver, which then talks to the database."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.9s_ease-out] space-y-6","aria-label":"Practical code examples",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"💻 Code in Action"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-medium",children:"🔹 Registering a Driver (Old way vs New way)"}),e.jsx(r,{fileModule:i,title:"DriverRegistration.java",highlightLines:[5,9]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Obtaining a Connection"}),e.jsx(r,{fileModule:l,title:"ConnectionExample.java",highlightLines:[4,7]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Architecture Overview Demo"}),e.jsx(r,{fileModule:o,title:"ArchitectureDemo.java",highlightLines:[3,8,12]})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg border-l-4 border-indigo-400",children:e.jsxs("p",{className:"text-sm font-medium text-indigo-800 dark:text-indigo-200",children:["💡 Hint: Observe how ",e.jsx("code",{children:"Class.forName()"})," was used in older JDBC versions to load the driver. In modern Java, drivers are loaded automatically if the JAR is in the classpath."]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1s_ease-out] space-y-3","aria-label":"Common mistakes beginners make",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-red-200 dark:border-red-800 pb-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-red-700 dark:text-red-300",children:[e.jsxs("li",{children:["Forgetting to add the driver JAR to the classpath → ",e.jsx("code",{children:"ClassNotFoundException"}),"."]}),e.jsx("li",{children:"Using Type 1 driver in production (deprecated, slow)."}),e.jsx("li",{children:"Hardcoding database credentials (security risk)."}),e.jsx("li",{children:"Not closing resources (connections, statements) – leads to leaks."}),e.jsx("li",{children:"Assuming all drivers are Type 4 – some databases still need middleware."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.1s_ease-out] space-y-3","aria-label":"Best practices for JDBC drivers",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-green-200 dark:border-green-800 pb-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-green-800 dark:text-green-200",children:[e.jsx("li",{children:"Always use Type 4 (pure Java) drivers for new projects."}),e.jsxs("li",{children:["Load drivers implicitly using ",e.jsx("code",{children:"DriverManager"})," (don't call ",e.jsx("code",{children:"Class.forName()"})," unless necessary)."]}),e.jsx("li",{children:"Store connection details in properties files (see Topic 15)."}),e.jsx("li",{children:"Use connection pooling (Topic 9) for production."}),e.jsxs("li",{children:["Handle ",e.jsx("code",{children:"SQLException"})," properly – never swallow exceptions."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.2s_ease-out] space-y-3","aria-label":"Professional tips",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-amber-200 dark:border-amber-800 pb-2",children:"🧠 Tips & Tricks"}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Driver Spy:"})," Some drivers (like MySQL) allow logging by adding ",e.jsx("code",{children:"?logger=..."})," in URL."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Multiple drivers:"})," ",e.jsx("code",{children:"DriverManager"})," picks the first driver that accepts the URL. You can force a specific driver by instantiating it directly."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Debugging:"})," Enable ",e.jsx("code",{children:"DriverManager.setLogWriter()"})," to trace driver registration."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Placeholder thinking:"})," When Tuhina couldn't connect, she checked if the driver JAR was compatible with her Java version – a common oversight."]})]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.3s_ease-out] space-y-3","aria-label":"Teacher's note",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"👩‍🏫 Teacher's Note"}),e.jsxs("div",{className:t("bg-indigo-100 dark:bg-indigo-900/40 p-5 rounded-xl","transition-all duration-300 hover:shadow-lg hover:bg-indigo-200 dark:hover:bg-indigo-800/60"),children:[e.jsx("p",{className:"font-bold text-indigo-900 dark:text-indigo-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-indigo-800 dark:text-indigo-200",children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsxs("p",{className:"text-sm mt-1",children:["💼 ",s," years of experience in Programming, RDBMS, OS, Web Development."]}),e.jsxs("p",{className:"mt-3",children:[e.jsx("span",{className:"font-semibold",children:"Point to remember:"})," Students often confuse the driver types. Use the analogy of translators: Type 1 (human translator who knows ODBC), Type 2 (native speaker with local dialect), Type 3 (phone interpreter), Type 4 (universal translator from Star Trek).",e.jsx("br",{}),e.jsx("span",{className:"italic",children:'"Abhronila, think of Type 4 as the ultimate thin client – no extra baggage."'})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.4s_ease-out] space-y-3","aria-label":"Quick checklist",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2",children:"📋 Mini Checklist"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-800/50 p-5 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsx("li",{children:"✔️ I can explain the four JDBC driver types."}),e.jsx("li",{children:"✔️ I understand why Type 4 is preferred."}),e.jsxs("li",{children:["✔️ I know how ",e.jsx("code",{children:"DriverManager"})," locates a driver."]}),e.jsx("li",{children:"✔️ I have seen code that registers a driver and opens a connection."}),e.jsx("li",{children:"✔️ I remember to always close resources."}),e.jsx("li",{children:"✔️ I am aware of the pitfalls with old JDBC-ODBC bridge."})]})})]})]})]})},T=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),d=`import java.sql.Connection;\r
import java.sql.DriverManager;\r
import java.sql.SQLException;\r
\r
public class SimpleConnection {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        // Try-with-resources ensures connection is closed automatically\r
        try (Connection conn = DriverManager.getConnection(url, user, password)) {\r
            System.out.println("✅ Connected to database successfully!");\r
            System.out.println("Connection object: " + conn.getClass().getName());\r
        } catch (SQLException e) {\r
            System.err.println("❌ Connection failed!");\r
            e.printStackTrace();\r
        }\r
    }\r
}`,x=`import java.sql.Connection;\r
import java.sql.DriverManager;\r
import java.sql.SQLException;\r
import java.util.Properties;\r
\r
public class ConnectionProperties {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        Properties props = new Properties();\r
        props.setProperty("user", "root");\r
        props.setProperty("password", "password");\r
        props.setProperty("useSSL", "false");\r
        props.setProperty("serverTimezone", "UTC");\r
\r
        try (Connection conn = DriverManager.getConnection(url, props)) {\r
            System.out.println("✅ Connected using Properties object!");\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,m=`import java.sql.Connection;\r
import java.sql.DriverManager;\r
import java.sql.SQLException;\r
\r
public class ConnectionURLDemo {\r
    public static void main(String[] args) {\r
        // MySQL\r
        String mysqlURL = "jdbc:mysql://localhost:3306/schoolDB?useSSL=false&serverTimezone=UTC";\r
        // PostgreSQL\r
        String postgresURL = "jdbc:postgresql://localhost:5432/schoolDB";\r
        // Oracle (thin)\r
        String oracleURL = "jdbc:oracle:thin:@localhost:1521:xe";\r
        // H2 (embedded)\r
        String h2URL = "jdbc:h2:~/test";\r
\r
        System.out.println("MySQL URL: " + mysqlURL);\r
        System.out.println("PostgreSQL URL: " + postgresURL);\r
        System.out.println("Oracle URL: " + oracleURL);\r
        System.out.println("H2 URL: " + h2URL);\r
\r
        // Attempt MySQL connection (example)\r
        try (Connection conn = DriverManager.getConnection(mysqlURL, "root", "password")) {\r
            System.out.println("✅ MySQL connection established.");\r
        } catch (SQLException e) {\r
            System.out.println("❌ MySQL connection failed (ensure driver is in classpath).");\r
            e.printStackTrace();\r
        }\r
    }\r
}`,h=`import java.sql.Connection;\r
import java.sql.DriverManager;\r
import java.sql.SQLException;\r
\r
public class ConnectionCloseExample {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        Connection conn = null;\r
        try {\r
            conn = DriverManager.getConnection(url, user, password);\r
            System.out.println("✅ Connected.");\r
            // do some work...\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        } finally {\r
            if (conn != null) {\r
                try {\r
                    conn.close();\r
                    System.out.println("Connection closed.");\r
                } catch (SQLException e) {\r
                    e.printStackTrace();\r
                }\r
            }\r
        }\r
    }\r
}`,p=()=>{const s=new Date().getFullYear()-1998;return e.jsxs("div",{className:"dark:bg-gray-900 dark:text-gray-200 min-h-screen py-8 px-4 transition-colors duration-300",children:[e.jsx("style",{children:`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}),e.jsxs("div",{className:"max-w-4xl mx-auto space-y-12",children:[e.jsxs("section",{className:"animate-[fadeSlideUp_0.6s_ease-out]","aria-label":"Introduction to Connecting Java with Databases",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-indigo-700 dark:text-indigo-300 mb-4",children:"🔗 Connecting Java with Databases"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["After understanding JDBC drivers and architecture, the next step is to actually",e.jsx("strong",{className:"text-indigo-600 dark:text-indigo-400",children:" establish a connection"})," between your Java application and a database. This is done using the ",e.jsx("code",{children:"DriverManager"})," class or a ",e.jsx("code",{children:"DataSource"})," (covered later)."]}),e.jsxs("p",{className:"mt-2 text-md",children:["Think of it like making a phone call: you need the correct number (URL), credentials (user/password), and a working network (driver). ",e.jsx("span",{className:"font-semibold",children:"Swadeep"})," from Barrackpore uses this to store his school project data."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.7s_ease-out] space-y-4","aria-label":"Steps to connect",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🧭 Steps to Establish a Connection"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-inner flex justify-center hover:shadow-lg transition-shadow duration-300",children:e.jsxs("svg",{viewBox:"0 0 600 180",className:"w-full max-w-2xl",stroke:"currentColor",fill:"none",strokeWidth:"2",children:[e.jsx("rect",{x:"20",y:"20",width:"120",height:"60",rx:"8",className:"stroke-indigo-500 dark:stroke-indigo-400"}),e.jsx("text",{x:"50",y:"55",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"Java App"}),e.jsx("rect",{x:"180",y:"20",width:"120",height:"60",rx:"8",className:"stroke-emerald-500 dark:stroke-emerald-400"}),e.jsx("text",{x:"200",y:"55",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"DriverManager"}),e.jsx("rect",{x:"340",y:"20",width:"120",height:"60",rx:"8",className:"stroke-sky-500 dark:stroke-sky-400"}),e.jsx("text",{x:"370",y:"55",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"Driver"}),e.jsx("rect",{x:"500",y:"20",width:"80",height:"60",rx:"8",className:"stroke-purple-500 dark:stroke-purple-400"}),e.jsx("text",{x:"520",y:"55",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"DB"}),e.jsx("line",{x1:"140",y1:"50",x2:"180",y2:"50",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("line",{x1:"300",y1:"50",x2:"340",y2:"50",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("line",{x1:"460",y1:"50",x2:"500",y2:"50",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"2s",repeatCount:"indefinite"})}),e.jsx("text",{x:"150",y:"30",className:"text-[8px] fill-gray-500",stroke:"none",children:"1. getConnection()"}),e.jsx("text",{x:"310",y:"30",className:"text-[8px] fill-gray-500",stroke:"none",children:"2. connect()"}),e.jsx("text",{x:"470",y:"30",className:"text-[8px] fill-gray-500",stroke:"none",children:"3. native protocol"}),e.jsx("path",{d:"M540 80 L540 110 L100 110 L100 80",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",fill:"none",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;12;0",dur:"2.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"250",y:"130",className:"text-[8px] fill-gray-500",stroke:"none",children:"4. Connection object returned"})]})}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 text-center",children:["The application calls ",e.jsx("code",{children:"DriverManager.getConnection()"}),", which finds a suitable driver, establishes a network connection, and returns a ",e.jsx("code",{children:"Connection"})," object."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.8s_ease-out] space-y-6","aria-label":"Code examples",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"💻 Code Examples"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-medium",children:"🔹 Simple Connection (try-with-resources)"}),e.jsx(r,{fileModule:d,title:"SimpleConnection.java",highlightLines:[6,7,8,9]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Using Properties Object"}),e.jsx(r,{fileModule:x,title:"ConnectionProperties.java",highlightLines:[8,9,10,11,14]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Different Database URLs"}),e.jsx(r,{fileModule:m,title:"ConnectionURLDemo.java",highlightLines:[7,8,9,10]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Manual Connection Closing (finally block)"}),e.jsx(r,{fileModule:h,title:"ConnectionCloseExample.java",highlightLines:[12,15,16,17,18]})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg border-l-4 border-indigo-400",children:e.jsxs("p",{className:"text-sm font-medium text-indigo-800 dark:text-indigo-200",children:["💡 ",e.jsx("strong",{children:"Think about…"})," Why is try-with-resources preferred over manually closing in finally? Observe that it automatically closes the connection even if an exception occurs."]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.9s_ease-out] space-y-3","aria-label":"Common mistakes",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-red-200 dark:border-red-800 pb-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-red-700 dark:text-red-300",children:[e.jsxs("li",{children:["Forgetting to add the JDBC driver JAR to the classpath → ",e.jsx("code",{children:"No suitable driver found"}),"."]}),e.jsx("li",{children:"Using wrong URL format (e.g., missing database name, wrong port)."}),e.jsx("li",{children:"Hardcoding credentials in source code (security risk)."}),e.jsx("li",{children:"Not closing the connection → resource leaks, database may run out of connections."}),e.jsxs("li",{children:["Ignoring ",e.jsx("code",{children:"SQLException"})," – always handle or log it."]}),e.jsxs("li",{children:["Using ",e.jsx("code",{children:"Class.forName()"})," unnecessarily in JDBC 4.0+."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.0s_ease-out] space-y-3","aria-label":"Best practices",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-green-200 dark:border-green-800 pb-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-green-800 dark:text-green-200",children:[e.jsx("li",{children:"Always use try-with-resources (Java 7+) to auto-close connections."}),e.jsx("li",{children:"Store database credentials in configuration files (see Topic 15)."}),e.jsx("li",{children:"Use connection pooling in production (Topic 9)."}),e.jsxs("li",{children:["Set reasonable timeout values in the URL (e.g., ",e.jsx("code",{children:"connectTimeout=5000"}),")."]}),e.jsxs("li",{children:["Test connection before heavy operations (",e.jsx("code",{children:"conn.isValid(5)"}),")."]}),e.jsx("li",{children:"Close resources in the reverse order of opening (ResultSet → Statement → Connection)."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.1s_ease-out] space-y-3","aria-label":"Professional tips",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-amber-200 dark:border-amber-800 pb-2",children:"🧠 Tips & Tricks"}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"URL parameters:"})," Append ",e.jsx("code",{children:"?useSSL=false&serverTimezone=UTC"})," to MySQL URLs to avoid common warnings."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Debugging connections:"})," Enable ",e.jsx("code",{children:"DriverManager.setLogWriter(new PrintWriter(System.out))"})," to see which driver is used."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Check driver version:"})," Always use the driver version compatible with your database server."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Connection timeout:"})," Add ",e.jsx("code",{children:"connectTimeout=5000"})," to the URL to avoid hanging."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Swadeep's tip:"})," Keep a pool of connection strings for different environments (dev, test, prod)."]})]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.2s_ease-out] space-y-3","aria-label":"Teacher's note",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"👩‍🏫 Teacher's Note"}),e.jsxs("div",{className:t("bg-indigo-100 dark:bg-indigo-900/40 p-5 rounded-xl","transition-all duration-300 hover:shadow-lg hover:bg-indigo-200 dark:hover:bg-indigo-800/60"),children:[e.jsx("p",{className:"font-bold text-indigo-900 dark:text-indigo-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-indigo-800 dark:text-indigo-200",children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsxs("p",{className:"text-sm mt-1",children:["💼 ",s," years of experience in Programming, RDBMS, OS, Web Development."]}),e.jsxs("p",{className:"mt-3",children:[e.jsx("span",{className:"font-semibold",children:"Point to remember:"})," Students often forget that the connection must be closed. Emphasize the try-with-resources pattern from the start.",e.jsx("br",{}),e.jsx("span",{className:"italic",children:`"Abhronila, think of a database connection like a phone call – you must hang up when done, otherwise you'll block the line."`})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.3s_ease-out] space-y-3","aria-label":"Quick checklist",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2",children:"📋 Mini Checklist"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-800/50 p-5 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsx("li",{children:"✔️ I know the correct URL format for my database."}),e.jsx("li",{children:"✔️ I have added the driver JAR to the classpath."}),e.jsxs("li",{children:["✔️ I can write code using ",e.jsx("code",{children:"DriverManager.getConnection()"}),"."]}),e.jsx("li",{children:"✔️ I understand try-with-resources and manual closing."}),e.jsx("li",{children:"✔️ I know common connection pitfalls and how to avoid them."}),e.jsxs("li",{children:["✔️ I can pass connection properties via a ",e.jsx("code",{children:"Properties"})," object."]})]})})]})]})]})},E=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),g=`import java.sql.Connection;\r
import java.sql.DriverManager;\r
import java.sql.SQLException;\r
import java.sql.Statement;\r
\r
public class CreateTable {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String createTableSQL = "CREATE TABLE IF NOT EXISTS students (" +\r
                "id INT AUTO_INCREMENT PRIMARY KEY, " +\r
                "name VARCHAR(100) NOT NULL, " +\r
                "age INT, " +\r
                "city VARCHAR(50))";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             Statement stmt = conn.createStatement()) {\r
\r
            // executeUpdate() used for DDL (CREATE, ALTER, DROP) as well\r
            int result = stmt.executeUpdate(createTableSQL);\r
            System.out.println("Table 'students' created successfully. Result: " + result);\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,u=`import java.sql.Connection;\r
import java.sql.DriverManager;\r
import java.sql.SQLException;\r
import java.sql.Statement;\r
\r
public class InsertRecord {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String insertSQL = "INSERT INTO students (name, age, city) VALUES " +\r
                "('Swadeep', 20, 'Barrackpore'), " +\r
                "('Tuhina', 19, 'Shyamnagar'), " +\r
                "('Abhronila', 21, 'Ichapur')";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             Statement stmt = conn.createStatement()) {\r
\r
            int rowsAffected = stmt.executeUpdate(insertSQL);\r
            System.out.println(rowsAffected + " row(s) inserted.");\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}\r
`,j=`import java.sql.*;\r
\r
public class SelectRecords {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String selectSQL = "SELECT id, name, age, city FROM students";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             Statement stmt = conn.createStatement();\r
             ResultSet rs = stmt.executeQuery(selectSQL)) {\r
\r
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
}`,b=`import java.sql.Connection;\r
import java.sql.DriverManager;\r
import java.sql.SQLException;\r
import java.sql.Statement;\r
\r
public class UpdateDeleteExample {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String updateSQL = "UPDATE students SET age = 22 WHERE name = 'Swadeep'";\r
        String deleteSQL = "DELETE FROM students WHERE name = 'Abhronila'";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             Statement stmt = conn.createStatement()) {\r
\r
            // Update\r
            int updatedRows = stmt.executeUpdate(updateSQL);\r
            System.out.println(updatedRows + " row(s) updated.");\r
\r
            // Delete\r
            int deletedRows = stmt.executeUpdate(deleteSQL);\r
            System.out.println(deletedRows + " row(s) deleted.");\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,y=()=>{const s=new Date().getFullYear()-1998;return e.jsxs("div",{className:"dark:bg-gray-900 dark:text-gray-200 min-h-screen py-8 px-4 transition-colors duration-300",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("div",{className:"max-w-4xl mx-auto space-y-12",children:[e.jsxs("section",{className:"animate-[fadeSlideUp_0.6s_ease-out]","aria-label":"Introduction to Executing SQL Queries",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-indigo-700 dark:text-indigo-300 mb-4",children:"📝 Executing SQL Queries (CRUD)"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["Once a connection is established, you can execute SQL statements using",e.jsx("code",{className:"mx-1",children:"Statement"}),", ",e.jsx("code",{children:"PreparedStatement"})," (next topic), or",e.jsx("code",{children:"CallableStatement"}),". This topic focuses on the basic CRUD operations",e.jsx("strong",{className:"text-indigo-600 dark:text-indigo-400",children:" Create, Read, Update, Delete"})," using",e.jsx("code",{children:"Statement"}),"."]}),e.jsxs("p",{className:"mt-2 text-md",children:[e.jsx("span",{className:"font-semibold",children:"Tuhina"})," from Shyamnagar wants to build a student management system. She needs to add new students (INSERT), view them (SELECT), update details (UPDATE), and remove old records (DELETE). These four operations are the foundation of any database application."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.7s_ease-out] space-y-4","aria-label":"CRUD operations explained",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🔄 CRUD Operations"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:t("bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700 text-center"),children:[e.jsx("div",{className:"text-4xl mb-2 text-green-600 dark:text-green-400",children:"➕"}),e.jsx("h3",{className:"text-xl font-bold",children:"CREATE"}),e.jsx("p",{className:"text-sm mt-1",children:"INSERT new records"}),e.jsx("code",{className:"text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded mt-2 inline-block",children:"INSERT INTO table ..."})]}),e.jsxs("div",{className:t("bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700 text-center"),children:[e.jsx("div",{className:"text-4xl mb-2 text-blue-600 dark:text-blue-400",children:"🔍"}),e.jsx("h3",{className:"text-xl font-bold",children:"READ"}),e.jsx("p",{className:"text-sm mt-1",children:"Retrieve records"}),e.jsx("code",{className:"text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded mt-2 inline-block",children:"SELECT ... FROM ..."})]}),e.jsxs("div",{className:t("bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700 text-center"),children:[e.jsx("div",{className:"text-4xl mb-2 text-amber-600 dark:text-amber-400",children:"✏️"}),e.jsx("h3",{className:"text-xl font-bold",children:"UPDATE"}),e.jsx("p",{className:"text-sm mt-1",children:"Modify existing records"}),e.jsx("code",{className:"text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded mt-2 inline-block",children:"UPDATE table SET ..."})]}),e.jsxs("div",{className:t("bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md","transition-all duration-300 hover:shadow-xl hover:scale-[1.02]","border border-gray-200 dark:border-gray-700 text-center"),children:[e.jsx("div",{className:"text-4xl mb-2 text-red-600 dark:text-red-400",children:"❌"}),e.jsx("h3",{className:"text-xl font-bold",children:"DELETE"}),e.jsx("p",{className:"text-sm mt-1",children:"Remove records"}),e.jsx("code",{className:"text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded mt-2 inline-block",children:"DELETE FROM table ..."})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.8s_ease-out] space-y-4","aria-label":"Steps to execute SQL using Statement",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"⚙️ How to Execute SQL with Statement"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-inner flex justify-center hover:shadow-lg transition-shadow duration-300",children:e.jsxs("svg",{viewBox:"0 0 600 200",className:"w-full max-w-2xl",stroke:"currentColor",fill:"none",strokeWidth:"2",children:[e.jsx("rect",{x:"20",y:"20",width:"120",height:"60",rx:"8",className:"stroke-indigo-500 dark:stroke-indigo-400"}),e.jsx("text",{x:"40",y:"55",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"Connection"}),e.jsx("rect",{x:"180",y:"20",width:"120",height:"60",rx:"8",className:"stroke-emerald-500 dark:stroke-emerald-400"}),e.jsx("text",{x:"210",y:"55",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"Statement"}),e.jsx("rect",{x:"340",y:"20",width:"120",height:"60",rx:"8",className:"stroke-sky-500 dark:stroke-sky-400"}),e.jsx("text",{x:"370",y:"55",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"executeQuery()"}),e.jsx("rect",{x:"500",y:"20",width:"80",height:"60",rx:"8",className:"stroke-purple-500 dark:stroke-purple-400"}),e.jsx("text",{x:"520",y:"55",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"ResultSet"}),e.jsx("line",{x1:"140",y1:"50",x2:"180",y2:"50",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("line",{x1:"300",y1:"50",x2:"340",y2:"50",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("line",{x1:"460",y1:"50",x2:"500",y2:"50",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("text",{x:"150",y:"15",className:"text-[8px] fill-gray-500",stroke:"none",children:"createStatement()"}),e.jsx("text",{x:"310",y:"15",className:"text-[8px] fill-gray-500",stroke:"none",children:"SQL"}),e.jsx("text",{x:"470",y:"15",className:"text-[8px] fill-gray-500",stroke:"none",children:"data"})]})}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 text-center",children:["From a ",e.jsx("code",{children:"Connection"}),", create a ",e.jsx("code",{children:"Statement"}),". Then call",e.jsx("code",{children:"executeQuery()"})," for SELECT or ",e.jsx("code",{children:"executeUpdate()"})," for INSERT/UPDATE/DELETE."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.9s_ease-out] space-y-6","aria-label":"Code examples for CRUD",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"💻 Code Examples"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-medium",children:"🔹 Creating a Table (DDL)"}),e.jsx(r,{fileModule:g,title:"CreateTable.java",highlightLines:[8,9,10]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Inserting a Record (INSERT)"}),e.jsx(r,{fileModule:u,title:"InsertRecord.java",highlightLines:[10,11,12]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Selecting Records (SELECT)"}),e.jsx(r,{fileModule:j,title:"SelectRecords.java",highlightLines:[9,12,13,14]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🔹 Updating and Deleting Records"}),e.jsx(r,{fileModule:b,title:"UpdateDeleteExample.java",highlightLines:[9,10,14,15]})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg border-l-4 border-indigo-400",children:e.jsxs("p",{className:"text-sm font-medium text-indigo-800 dark:text-indigo-200",children:["💡 ",e.jsx("strong",{children:"Observe carefully:"})," ",e.jsx("code",{children:"executeUpdate()"})," returns the number of affected rows. For SELECT, we use ",e.jsx("code",{children:"executeQuery()"})," which returns a ",e.jsx("code",{children:"ResultSet"}),". Why do you think there are two different methods?"]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.0s_ease-out] space-y-3","aria-label":"Common mistakes",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-red-200 dark:border-red-800 pb-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-red-700 dark:text-red-300",children:[e.jsxs("li",{children:["Using ",e.jsx("code",{children:"executeQuery()"})," for INSERT/UPDATE/DELETE → throws ",e.jsx("code",{children:"SQLException"}),"."]}),e.jsxs("li",{children:["Not closing ",e.jsx("code",{children:"Statement"})," and ",e.jsx("code",{children:"ResultSet"})," objects → resource leaks."]}),e.jsxs("li",{children:["Forgetting to handle ",e.jsx("code",{children:"SQLException"})," – always use try-catch or declare throws."]}),e.jsx("li",{children:"SQL injection vulnerability when concatenating user input into query strings (use PreparedStatement instead)."}),e.jsx("li",{children:"Assuming the table already exists before running INSERT/SELECT."}),e.jsxs("li",{children:["Not moving the cursor with ",e.jsx("code",{children:"ResultSet.next()"})," before reading data."]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.1s_ease-out] space-y-3","aria-label":"Best practices",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-green-200 dark:border-green-800 pb-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-green-800 dark:text-green-200",children:[e.jsx("li",{children:"Always use try-with-resources to auto-close Statement and ResultSet."}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"executeUpdate()"})," for INSERT, UPDATE, DELETE; ",e.jsx("code",{children:"executeQuery()"})," for SELECT."]}),e.jsxs("li",{children:["Validate user input and consider using ",e.jsx("code",{children:"PreparedStatement"})," (next topic) to prevent SQL injection."]}),e.jsx("li",{children:"Process ResultSet efficiently – avoid loading huge datasets into memory."}),e.jsx("li",{children:"Use meaningful names for SQL variables and constants."}),e.jsx("li",{children:"Log SQL queries during development for debugging."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.2s_ease-out] space-y-3","aria-label":"Professional tips",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-amber-200 dark:border-amber-800 pb-2",children:"🧠 Tips & Tricks"}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Batch updates:"})," For multiple INSERT/UPDATE, use ",e.jsx("code",{children:"addBatch()"})," and ",e.jsx("code",{children:"executeBatch()"})," (Topic 8)."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Auto-generated keys:"})," After INSERT, retrieve generated keys using ",e.jsx("code",{children:"Statement.RETURN_GENERATED_KEYS"}),"."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Scrollable ResultSet:"})," You can create Statement that returns scrollable ResultSet (Topic 14)."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Query timeout:"})," Set ",e.jsx("code",{children:"stmt.setQueryTimeout(5)"})," to avoid long-running queries."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Debangshu's trick:"})," When debugging, print the SQL query before execution to catch syntax errors."]})]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.3s_ease-out] space-y-3","aria-label":"Teacher's note",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"👩‍🏫 Teacher's Note"}),e.jsxs("div",{className:t("bg-indigo-100 dark:bg-indigo-900/40 p-5 rounded-xl","transition-all duration-300 hover:shadow-lg hover:bg-indigo-200 dark:hover:bg-indigo-800/60"),children:[e.jsx("p",{className:"font-bold text-indigo-900 dark:text-indigo-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-indigo-800 dark:text-indigo-200",children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsxs("p",{className:"text-sm mt-1",children:["💼 ",s," years of experience in Programming, RDBMS, OS, Web Development."]}),e.jsxs("p",{className:"mt-3",children:[e.jsx("span",{className:"font-semibold",children:"Point to remember:"})," Students often mix up ",e.jsx("code",{children:"executeQuery()"})," and",e.jsx("code",{children:"executeUpdate()"}),". Remind them: Query = SELECT (returns data), Update = INSERT/UPDATE/DELETE (returns count).",e.jsx("br",{}),e.jsx("span",{className:"italic",children:'"Abhronila, think of it like asking a question (query) vs. giving a command (update)."'})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.4s_ease-out] space-y-3","aria-label":"Quick checklist",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2",children:"📋 Mini Checklist"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-800/50 p-5 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsx("li",{children:"✔️ I can explain CRUD operations in SQL."}),e.jsxs("li",{children:["✔️ I know how to create a ",e.jsx("code",{children:"Statement"})," from a ",e.jsx("code",{children:"Connection"}),"."]}),e.jsx("li",{children:"✔️ I can write code to INSERT, SELECT, UPDATE, DELETE records."}),e.jsxs("li",{children:["✔️ I understand the difference between ",e.jsx("code",{children:"executeQuery()"})," and ",e.jsx("code",{children:"executeUpdate()"}),"."]}),e.jsxs("li",{children:["✔️ I know how to process a ",e.jsx("code",{children:"ResultSet"})," using ",e.jsx("code",{children:"next()"})," and getters."]}),e.jsx("li",{children:"✔️ I am aware of SQL injection risks and why we need PreparedStatement."})]})})]})]})]})},L=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),f=`import java.sql.*;\r
\r
public class StatementExample {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        // Simulate user input (e.g., from a login form)\r
        String userInput = "admin' OR '1'='1"; // malicious input\r
\r
        // Vulnerable query concatenation\r
        String query = "SELECT * FROM users WHERE username = '" + userInput + "'";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             Statement stmt = conn.createStatement();\r
             ResultSet rs = stmt.executeQuery(query)) {\r
\r
            System.out.println("Executing: " + query);\r
            if (rs.next()) {\r
                System.out.println("⚠️ Login successful without valid credentials!");\r
            } else {\r
                System.out.println("Login failed.");\r
            }\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,S=`import java.sql.*;\r
\r
public class PreparedStatementExample {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        // Simulate safe user input\r
        String userInput = "admin' OR '1'='1"; // same malicious input\r
\r
        // Safe query with placeholder\r
        String query = "SELECT * FROM users WHERE username = ?";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             PreparedStatement pstmt = conn.prepareStatement(query)) {\r
\r
            pstmt.setString(1, userInput); // input is treated as data, not SQL\r
            ResultSet rs = pstmt.executeQuery();\r
\r
            if (rs.next()) {\r
                System.out.println("Login successful.");\r
            } else {\r
                System.out.println("✅ Login failed – malicious input didn't work.");\r
            }\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,k=`import java.sql.*;\r
\r
public class BatchExample {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        String insertSQL = "INSERT INTO students (name, age, city) VALUES (?, ?, ?)";\r
\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             PreparedStatement pstmt = conn.prepareStatement(insertSQL)) {\r
\r
            // First student\r
            pstmt.setString(1, "Debangshu");\r
            pstmt.setInt(2, 22);\r
            pstmt.setString(3, "Naihati");\r
            pstmt.addBatch();\r
\r
            // Second student\r
            pstmt.setString(1, "Swadeep");\r
            pstmt.setInt(2, 20);\r
            pstmt.setString(3, "Barrackpore");\r
            pstmt.addBatch();\r
\r
            // Third student\r
            pstmt.setString(1, "Tuhina");\r
            pstmt.setInt(2, 19);\r
            pstmt.setString(3, "Shyamnagar");\r
            pstmt.addBatch();\r
\r
            int[] results = pstmt.executeBatch();\r
            System.out.println("Batch executed. Affected rows: " + results.length);\r
\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
    }\r
}`,v=`import java.sql.*;\r
\r
public class ComparisonDemo {\r
    public static void main(String[] args) {\r
        String url = "jdbc:mysql://localhost:3306/schoolDB";\r
        String user = "root";\r
        String password = "password";\r
\r
        // Measure Statement performance for repeated inserts\r
        long start = System.currentTimeMillis();\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             Statement stmt = conn.createStatement()) {\r
\r
            for (int i = 0; i < 100; i++) {\r
                String sql = "INSERT INTO log (message) VALUES ('Statement " + i + "')";\r
                stmt.executeUpdate(sql);\r
            }\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
        long statementTime = System.currentTimeMillis() - start;\r
        System.out.println("Statement time: " + statementTime + " ms");\r
\r
        // Measure PreparedStatement performance for repeated inserts\r
        start = System.currentTimeMillis();\r
        String insertSQL = "INSERT INTO log (message) VALUES (?)";\r
        try (Connection conn = DriverManager.getConnection(url, user, password);\r
             PreparedStatement pstmt = conn.prepareStatement(insertSQL)) {\r
\r
            for (int i = 0; i < 100; i++) {\r
                pstmt.setString(1, "PreparedStatement " + i);\r
                pstmt.executeUpdate();\r
            }\r
        } catch (SQLException e) {\r
            e.printStackTrace();\r
        }\r
        long preparedTime = System.currentTimeMillis() - start;\r
        System.out.println("PreparedStatement time: " + preparedTime + " ms");\r
    }\r
}`,N=()=>{const s=new Date().getFullYear()-1998;return e.jsxs("div",{className:"dark:bg-gray-900 dark:text-gray-200 min-h-screen py-8 px-4 transition-colors duration-300",children:[e.jsx("style",{children:`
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
      `}),e.jsxs("div",{className:"max-w-4xl mx-auto space-y-12",children:[e.jsxs("section",{className:"animate-[fadeSlideUp_0.6s_ease-out]","aria-label":"Introduction to Statement vs PreparedStatement",children:[e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-indigo-700 dark:text-indigo-300 mb-4",children:"⚖️ Statement vs PreparedStatement"}),e.jsxs("p",{className:"text-lg leading-relaxed",children:["In the previous topic, we used ",e.jsx("code",{children:"Statement"})," to execute SQL queries. However, Java provides a more powerful and safer alternative:",e.jsx("code",{className:"mx-1",children:"PreparedStatement"}),". This topic explores the key differences, when to use each, and why",e.jsx("code",{children:"PreparedStatement"})," is almost always the better choice in real-world applications."]}),e.jsxs("p",{className:"mt-2 text-md",children:[e.jsx("span",{className:"font-semibold",children:"Debangshu"})," from Naihati is building a login system for his college. If he uses plain ",e.jsx("code",{children:"Statement"})," and concatenates user input, his system could be hacked via",e.jsx("strong",{className:"text-red-600 dark:text-red-400",children:" SQL injection"}),". ",e.jsx("code",{children:"PreparedStatement"})," prevents this."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.7s_ease-out] space-y-4","aria-label":"Comparison table",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"📊 Key Differences"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full border-collapse bg-white dark:bg-gray-800 rounded-xl shadow-md",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-indigo-100 dark:bg-indigo-900/40",children:[e.jsx("th",{className:"p-3 text-left font-semibold",children:"Feature"}),e.jsx("th",{className:"p-3 text-left font-semibold",children:"Statement"}),e.jsx("th",{className:"p-3 text-left font-semibold",children:"PreparedStatement"})]})}),e.jsxs("tbody",{className:"divide-y divide-gray-200 dark:divide-gray-700",children:[e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors",children:[e.jsx("td",{className:"p-3 font-medium",children:"SQL Injection"}),e.jsx("td",{className:"p-3 text-red-600 dark:text-red-400",children:"❌ Vulnerable"}),e.jsx("td",{className:"p-3 text-green-600 dark:text-green-400",children:"✅ Safe (precompiled)"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors",children:[e.jsx("td",{className:"p-3 font-medium",children:"Performance (repeated queries)"}),e.jsx("td",{className:"p-3",children:"Parsed every time → slower"}),e.jsx("td",{className:"p-3",children:"Precompiled once → faster"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors",children:[e.jsx("td",{className:"p-3 font-medium",children:"Type safety"}),e.jsx("td",{className:"p-3",children:"No; values concatenated as strings"}),e.jsx("td",{className:"p-3",children:"Yes; setXxx() methods enforce types"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors",children:[e.jsx("td",{className:"p-3 font-medium",children:"Readability"}),e.jsx("td",{className:"p-3",children:"SQL string messy with concatenation"}),e.jsx("td",{className:"p-3",children:"Clean SQL with placeholders (?)"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors",children:[e.jsx("td",{className:"p-3 font-medium",children:"Binary data (BLOB)"}),e.jsx("td",{className:"p-3",children:"Difficult to handle"}),e.jsx("td",{className:"p-3",children:"Easy with setBinaryStream()"})]}),e.jsxs("tr",{className:"hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors",children:[e.jsx("td",{className:"p-3 font-medium",children:"When to use"}),e.jsx("td",{className:"p-3",children:"DDL, no parameters, one-time execution"}),e.jsx("td",{className:"p-3",children:"All DML with parameters, repeated executions"})]})]})]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.8s_ease-out] space-y-4","aria-label":"SQL injection explained",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"🎭 SQL Injection Attack"}),e.jsx("div",{className:"bg-white dark:bg-gray-800 rounded-xl p-6 shadow-inner flex justify-center",children:e.jsxs("svg",{viewBox:"0 0 600 180",className:"w-full max-w-2xl",stroke:"currentColor",fill:"none",strokeWidth:"2",children:[e.jsx("rect",{x:"20",y:"20",width:"120",height:"60",rx:"8",className:"stroke-indigo-500 dark:stroke-indigo-400"}),e.jsx("text",{x:"40",y:"55",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"User Input"}),e.jsx("text",{x:"30",y:"75",className:"text-[8px] fill-gray-500",stroke:"none",children:"' OR '1'='1"}),e.jsx("rect",{x:"180",y:"20",width:"160",height:"60",rx:"8",className:"stroke-red-500 dark:stroke-red-400"}),e.jsx("text",{x:"200",y:"55",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"String concatenation"}),e.jsx("text",{x:"190",y:"75",className:"text-[8px] fill-gray-500",stroke:"none",children:`"SELECT * FROM users WHERE name = '" + input + "'"`}),e.jsx("rect",{x:"380",y:"20",width:"200",height:"60",rx:"8",className:"stroke-red-500 dark:stroke-red-400"}),e.jsx("text",{x:"400",y:"55",className:"text-xs fill-gray-800 dark:fill-gray-200",stroke:"none",children:"Dangerous Query"}),e.jsx("text",{x:"390",y:"75",className:"text-[8px] fill-gray-500",stroke:"none",children:"SELECT * FROM users WHERE name = '' OR '1'='1'"}),e.jsx("line",{x1:"140",y1:"50",x2:"180",y2:"50",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("line",{x1:"340",y1:"50",x2:"380",y2:"50",className:"stroke-gray-400 dark:stroke-gray-500",strokeDasharray:"4 4",children:e.jsx("animate",{attributeName:"strokeDashoffset",values:"0;8;0",dur:"1.5s",repeatCount:"indefinite"})}),e.jsx("circle",{cx:"540",cy:"90",r:"15",className:"stroke-red-500 fill-red-100 dark:fill-red-900/30"}),e.jsx("path",{d:"M535 85 L545 95 M545 85 L535 95",stroke:"red",strokeWidth:"2"})]})}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400 text-center",children:["Concatenating user input directly into SQL allows attackers to alter the query logic.",e.jsx("code",{children:"PreparedStatement"})," treats input as data only, never as part of the SQL command."]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_0.9s_ease-out] space-y-6","aria-label":"Code examples comparing Statement and PreparedStatement",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"💻 Code Examples"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h3",{className:"text-xl font-medium",children:"🔴 Statement (Vulnerable)"}),e.jsx(r,{fileModule:f,title:"StatementExample.java",highlightLines:[9,10,11]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"🟢 PreparedStatement (Safe & Efficient)"}),e.jsx(r,{fileModule:S,title:"PreparedStatementExample.java",highlightLines:[8,9,10,11,12,15]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"📦 Batch Processing with PreparedStatement"}),e.jsx(r,{fileModule:k,title:"BatchExample.java",highlightLines:[11,12,13,14,16]}),e.jsx("h3",{className:"text-xl font-medium mt-6",children:"⏱️ Performance Comparison Demo"}),e.jsx(r,{fileModule:v,title:"ComparisonDemo.java",highlightLines:[9,15,20,21]})]}),e.jsx("div",{className:"bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-lg border-l-4 border-indigo-400",children:e.jsxs("p",{className:"text-sm font-medium text-indigo-800 dark:text-indigo-200",children:["💡 ",e.jsx("strong",{children:"Try changing this:"})," In the Statement example, replace the username with",e.jsx("code",{children:"' OR '1'='1"})," and see what happens. Then try the same with PreparedStatement – it won't work."]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.0s_ease-out] space-y-3","aria-label":"Common mistakes",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-red-200 dark:border-red-800 pb-2",children:"⚠️ Common Pitfalls"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-red-700 dark:text-red-300",children:[e.jsxs("li",{children:["Still concatenating parameters even when using ",e.jsx("code",{children:"PreparedStatement"})," – defeats the purpose."]}),e.jsxs("li",{children:["Using ",e.jsx("code",{children:"setXxx()"})," with wrong type (e.g., ",e.jsx("code",{children:"setString"})," for an integer column)."]}),e.jsxs("li",{children:["Forgetting to call ",e.jsx("code",{children:"executeUpdate()"})," or ",e.jsx("code",{children:"executeQuery()"})," after setting parameters."]}),e.jsxs("li",{children:["Not reusing ",e.jsx("code",{children:"PreparedStatement"})," for batch operations – creates overhead."]}),e.jsxs("li",{children:["Using ",e.jsx("code",{children:"Statement"})," for dynamic table/column names (can't use PreparedStatement for those)."]}),e.jsx("li",{children:"Ignoring SQL injection risks in reporting tools that use dynamic queries."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.1s_ease-out] space-y-3","aria-label":"Best practices",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-green-200 dark:border-green-800 pb-2",children:"✅ Best Practices"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2 text-green-800 dark:text-green-200",children:[e.jsxs("li",{children:["Always use ",e.jsx("code",{children:"PreparedStatement"})," for queries with user input."]}),e.jsxs("li",{children:["Use ",e.jsx("code",{children:"Statement"})," only for DDL (CREATE, ALTER) or when no parameters are needed."]}),e.jsxs("li",{children:["Set parameter types explicitly (",e.jsx("code",{children:"setString"}),", ",e.jsx("code",{children:"setInt"}),", etc.) – don't rely on conversion."]}),e.jsxs("li",{children:["Reuse ",e.jsx("code",{children:"PreparedStatement"})," in loops or batches for performance."]}),e.jsxs("li",{children:["Close ",e.jsx("code",{children:"PreparedStatement"})," in finally block or try-with-resources."]}),e.jsx("li",{children:"For dynamic table/column names, validate against a whitelist."})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.2s_ease-out] space-y-3","aria-label":"Professional tips",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-amber-200 dark:border-amber-800 pb-2",children:"🧠 Tips & Tricks"}),e.jsx("div",{className:"bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Generated keys:"})," Use ",e.jsx("code",{children:"PreparedStatement.RETURN_GENERATED_KEYS"})," to retrieve auto-increment IDs."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Named parameters:"})," Some databases support named parameters via vendor-specific extensions."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Logging:"})," To debug, log the SQL with parameter values (but be careful not to log sensitive data)."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Performance tip:"})," For repeated inserts, use batch with ",e.jsx("code",{children:"PreparedStatement"})," (Topic 8)."]}),e.jsxs("li",{children:["🔹 ",e.jsx("strong",{children:"Swadeep's trick:"})," Use ",e.jsx("code",{children:"setObject()"})," when the type is dynamic, but prefer typed methods for clarity."]})]})})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.3s_ease-out] space-y-3","aria-label":"Teacher's note",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-indigo-200 dark:border-indigo-800 pb-2",children:"👩‍🏫 Teacher's Note"}),e.jsxs("div",{className:t("bg-indigo-100 dark:bg-indigo-900/40 p-5 rounded-xl","transition-all duration-300 hover:shadow-lg hover:bg-indigo-200 dark:hover:bg-indigo-800/60"),children:[e.jsx("p",{className:"font-bold text-indigo-900 dark:text-indigo-100",children:"Sukanta Hui"}),e.jsx("p",{className:"text-sm text-indigo-800 dark:text-indigo-200",children:"📧 sukantahui@codernaccotax.co.in | 📞 7003756860"}),e.jsxs("p",{className:"text-sm mt-1",children:["💼 ",s," years of experience in Programming, RDBMS, OS, Web Development."]}),e.jsxs("p",{className:"mt-3",children:[e.jsx("span",{className:"font-semibold",children:"Point to remember:"})," SQL injection is one of the most critical web vulnerabilities. Teach students to ",e.jsx("strong",{children:"never trust user input"}),". PreparedStatement is their first line of defense.",e.jsx("br",{}),e.jsx("span",{className:"italic",children:'"Abhronila, think of PreparedStatement as a template with blanks – you fill in the blanks with safe values, but the structure remains fixed."'})]})]})]}),e.jsxs("section",{className:"animate-[fadeSlideUp_1.4s_ease-out] space-y-3","aria-label":"Quick checklist",children:[e.jsx("h2",{className:"text-3xl font-semibold border-b-2 border-gray-300 dark:border-gray-600 pb-2",children:"📋 Mini Checklist"}),e.jsx("div",{className:"bg-gray-50 dark:bg-gray-800/50 p-5 rounded-lg",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsx("li",{children:"✔️ I understand SQL injection and why it's dangerous."}),e.jsx("li",{children:"✔️ I can explain the difference between Statement and PreparedStatement."}),e.jsx("li",{children:"✔️ I know how to create and use PreparedStatement with placeholders."}),e.jsxs("li",{children:["✔️ I can use ",e.jsx("code",{children:"setXxx()"})," methods correctly."]}),e.jsx("li",{children:"✔️ I know when to use Statement vs PreparedStatement."}),e.jsx("li",{children:"✔️ I can implement batch updates with PreparedStatement."})]})})]})]})]})},R=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{D as T,T as a,E as b,L as c,R as d};
