import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as t,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 005_006: CSV, JSON, Properties & Config Files\r
 * Topic 5: Loading Properties from Application Classpath via ClassLoader.getResourceAsStream()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.config;\r
\r
import java.io.ByteArrayInputStream;\r
import java.io.InputStream;\r
import java.io.InputStreamReader;\r
import java.nio.charset.StandardCharsets;\r
import java.util.Properties;\r
\r
public class ClasspathPropertiesLoadingDemo {\r
\r
    public static Properties loadConfigFromClasspathSimulation(String resourcePath) throws Exception {\r
        Properties props = new Properties();\r
\r
        // 1. Simulating ClassLoader.getResourceAsStream() stream:\r
        // In real apps: InputStream is = MyClass.class.getClassLoader().getResourceAsStream(resourcePath);\r
        String embeddedClasspathContent =\r
                "app.environment=PRODUCTION\\n" +\r
                "app.datacenter.region=ap-south-1-kolkata\\n" +\r
                "app.batch.mentor=Sukanta Hui (Barrackpore)\\n";\r
\r
        try (InputStream is = new ByteArrayInputStream(embeddedClasspathContent.getBytes(StandardCharsets.UTF_8))) {\r
            if (is == null) {\r
                throw new IllegalArgumentException("Resource file not found on classpath: " + resourcePath);\r
            }\r
            // Load via UTF-8 Reader:\r
            try (InputStreamReader isr = new InputStreamReader(is, StandardCharsets.UTF_8)) {\r
                props.load(isr);\r
            }\r
        }\r
        return props;\r
    }\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: CLASSPATH PROPERTIES LOADING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Properties classpathConfig = loadConfigFromClasspathSimulation("config/application.properties");\r
\r
        System.out.println(">>> Successfully Loaded Embedded Classpath Properties:");\r
        System.out.println("  Environment       : " + classpathConfig.getProperty("app.environment"));\r
        System.out.println("  Datacenter Region : " + classpathConfig.getProperty("app.datacenter.region"));\r
        System.out.println("  Lead Mentor       : " + classpathConfig.getProperty("app.batch.mentor"));\r
\r
        System.out.println("\\n>>> WHY CLASSPATH LOADING IS MANDATORY FOR PACKAGED APPS (JAR / WAR):");\r
        System.out.println("  1. Inside a packaged JAR file, files are NOT physical disk files (new File() fails!).");\r
        System.out.println("  2. 'ClassLoader.getResourceAsStream()' reads resources packaged directly inside the JAR archive.");\r
        System.out.println("  3. Always check if the returned InputStream is 'null' to handle missing resource errors gracefully.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_006: CSV, JSON, Properties & Config Files\r
Topic 5: Classpath Properties Loading\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CLASSPATH RESOURCE LOADING:\r
   - 'InputStream is = ClassLoader.getResourceAsStream("path")'.\r
   - Mandatory for files bundled inside JAR/WAR archives.\r
   - Always check 'if (is == null)' for missing resources.\r
   - Wrap in InputStreamReader with StandardCharsets.UTF_8.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:`Why does 'new File("application.properties")' fail when an application is packaged and deployed inside a JAR file, and how does 'getResourceAsStream()' fix it?`,shortAnswer:`Inside a packaged JAR file, resources exist as compressed entries within an archive, not independent physical files on the host OS filesystem. 'new File()' looks for a physical disk file and fails. 'ClassLoader.getResourceAsStream("application.properties")' delegates to the ClassLoader to stream the embedded resource directly out of the JAR.`,explanation:"Standard resource loading mechanism across Spring Boot, Maven, and Gradle projects.",hint:"JAR entries are not physical disk files; ClassLoader.getResourceAsStream reads them from the archive.",level:"Intermediate",codeExample:'InputStream is = MyClass.class.getClassLoader().getResourceAsStream("app.properties");'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_006 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Classpath Resources"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Loading Properties from Application Classpath via ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"getResourceAsStream()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Package production-ready applications: streaming embedded configuration files directly out of packaged JAR/WAR archives using Java ClassLoader APIs."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:s,title:"ClasspathPropertiesLoadingDemo.java",highlightLines:[7,10,15,23,24,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Classpath Loading FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:i,title:"Module 005_006 Topic 5: Classpath Properties Loading",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_006_topic5_classpath_properties_loading_note.txt"})}),e.jsx(a,{note:"When building a Spring Boot JAR or Maven app, your config files are bundled inside the JAR! 'new File()' will crash, but 'getClassLoader().getResourceAsStream()' will read them effortlessly! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 005_006: CSV, JSON, Properties & Config Files\r
 * Topic 6: Parsing CSV Files Manually in Java: RFC 4180 Rules (Quotes & Embedded Commas)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.config;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class ManualCsvParsingRfc4180Demo {\r
\r
    // RFC 4180 Compliant CSV Line Parser (Handles commas inside quotes & escaped double quotes):\r
    public static List<String> parseCsvLine(String line) {\r
        List<String> tokens = new ArrayList<>();\r
        StringBuilder currentToken = new StringBuilder();\r
        boolean inQuotes = false;\r
\r
        for (int i = 0; i < line.length(); i++) {\r
            char c = line.charAt(i);\r
\r
            if (c == '"') {\r
                // Check for escaped quote (""):\r
                if (inQuotes && i + 1 < line.length() && line.charAt(i + 1) == '"') {\r
                    currentToken.append('"');\r
                    i++; // Skip the second quote\r
                } else {\r
                    inQuotes = !inQuotes; // Toggle quote state\r
                }\r
            } else if (c == ',' && !inQuotes) {\r
                // Delimiter encountered OUTSIDE quotes:\r
                tokens.add(currentToken.toString().trim());\r
                currentToken.setLength(0); // Reset buffer\r
            } else {\r
                currentToken.append(c);\r
            }\r
        }\r
        tokens.add(currentToken.toString().trim()); // Add final token\r
        return tokens;\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: RFC 4180 MANUAL CSV PARSING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Tricky CSV lines with embedded commas and escaped quotes:\r
        String[] testCsvLines = {\r
                "STU_101,Swadeep Paul,8500.00,Active",\r
                "STU_102,"Das, Tuhina (Top Scorer)",9200.00,Active",\r
                "STU_103,"Mukherjee, Debangshu ""The Architect""",9800.00,Active"\r
        };\r
\r
        for (int i = 0; i < testCsvLines.length; i++) {\r
            System.out.println(">>> Parsing CSV Row #" + (i + 1) + ":");\r
            System.out.println("  Raw Line : " + testCsvLines[i]);\r
            List<String> parsed = parseCsvLine(testCsvLines[i]);\r
            System.out.println("  Tokens   : " + parsed);\r
            System.out.println("  Fields (4): [ID=" + parsed.get(0) + " | Name=" + parsed.get(1) + " | Fee=" + parsed.get(2) + " | Status=" + parsed.get(3) + "]\\n");\r
        }\r
\r
        System.out.println("==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_006: CSV, JSON, Properties & Config Files\r
Topic 6: Manual CSV Parsing (RFC 4180)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RFC 4180 CSV RULES:\r
   - Fields containing commas must be enclosed in double quotes '"..."'.\r
   - Quotes inside quoted fields are escaped by doubling them '""'.\r
   - Avoid naive 'line.split(",")' on complex data.\r
   - Use character-by-character state parsing for robust token extraction.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:`Why does simple 'line.split(",")' fail when parsing real-world CSV files according to RFC 4180?`,shortAnswer:`'line.split(",")' naively splits on every comma character. Real-world CSV files (RFC 4180) frequently contain fields with embedded commas enclosed in quotes (e.g. "Das, Tuhina"), escaped double quotes (""), or multi-line values. Simple split() chops quoted text in half and produces corrupted field columns.`,explanation:"A proper state-machine parser or library (like Apache Commons CSV) is required.",hint:`Embedded commas inside quoted text ('"Das, Tuhina"') get incorrectly split by line.split(',').`,level:"Intermediate",codeExample:`String s = "1,\\"Das, Tuhina\\",100"; // split(',') creates 3 tokens instead of 2`}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_006 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"RFC 4180 CSV"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Parsing CSV Files Manually in Java: RFC 4180 Rules (Quotes & Embedded Commas)"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build robust CSV parsers: implementing character state-machine scanners to handle embedded commas inside quotes and escaped double-quote sequences."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"ManualCsvParsingRfc4180Demo.java",highlightLines:[7,10,11,17,18,19,23,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"CSV Parsing FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:d,title:"Module 005_006 Topic 6: Manual CSV Parsing",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_006_topic6_manual_csv_parsing_note.txt"})}),e.jsx(a,{note:"Never use 'line.split(',')' in production for CSV files! If a student's address is '12, Ghoshpara Road, Barrackpore', split() will break the address into 3 pieces! Build a state-machine parser instead! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 005_006: CSV, JSON, Properties & Config Files\r
 * Topic 7: Writing Clean CSV Files: RFC 4180 Field Escaping & Header Generation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.config;\r
\r
import java.io.PrintWriter;\r
import java.io.StringWriter;\r
import java.util.List;\r
\r
public class WritingCleanEscapedCsvDemo {\r
\r
    // RFC 4180 Field Escaper:\r
    public static String escapeCsvField(String field) {\r
        if (field == null) return "";\r
        // If field contains comma, quote, or newline, enclose in quotes and escape internal quotes:\r
        if (field.contains(",") || field.contains(""") || field.contains("\\n") || field.contains("\\r")) {\r
            return """ + field.replace(""", """") + """;\r
        }\r
        return field;\r
    }\r
\r
    public static void writeCsvRecord(PrintWriter pw, List<String> fields) {\r
        StringBuilder row = new StringBuilder();\r
        for (int i = 0; i < fields.size(); i++) {\r
            row.append(escapeCsvField(fields.get(i)));\r
            if (i < fields.size() - 1) row.append(",");\r
        }\r
        pw.println(row.toString());\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: WRITING CLEAN ESCAPED CSV FILES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StringWriter buffer = new StringWriter();\r
        try (PrintWriter pw = new PrintWriter(buffer)) {\r
            // Header:\r
            writeCsvRecord(pw, List.of("ROLL_NO", "STUDENT_NAME", "BRANCH_LOCATION", "FEE_PAID"));\r
\r
            // Records with tricky characters (commas, quotes):\r
            writeCsvRecord(pw, List.of("101", "Swadeep Paul", "Barrackpore Central", "8500.00"));\r
            writeCsvRecord(pw, List.of("102", "Tuhina Das", "Naihati, West Bengal", "9200.00"));\r
            writeCsvRecord(pw, List.of("103", "Abhronila "Top Scorer" Das", "Shyamnagar", "8500.00"));\r
        }\r
\r
        System.out.println(">>> Generated RFC 4180 Compliant CSV File Output:");\r
        System.out.println(buffer.toString());\r
\r
        System.out.println(">>> ESCAPING RULES VERIFIED:");\r
        System.out.println("  - 'Naihati, West Bengal' was wrapped in quotes -> "Naihati, West Bengal"");\r
        System.out.println("  - Quotes inside Abhronila were doubled -> "Abhronila ""Top Scorer"" Das"");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_006: CSV, JSON, Properties & Config Files\r
Topic 7: Writing Clean Escaped CSV Files\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CSV WRITING RULES (RFC 4180):\r
   - Check if field contains ',', '"', or '\\n'.\r
   - Double internal quotes: 'val.replace("\\"", "\\"\\"")'.\r
   - Enclose in outer quotes: '"' + escaped + '"'.\r
   - Join with commas and write platform newline.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"What is the standard escaping rule when writing a field containing double quotes or commas into a CSV file according to RFC 4180?",shortAnswer:`If a field contains a comma (,), newline (\\n), or double quote ("), the entire field MUST be enclosed in double quotes. Any internal double quote character (") within that field must be escaped by doubling it (replacing each '"' with '""').`,explanation:"Ensures spreadsheet applications like Microsoft Excel, LibreOffice, and Google Sheets parse fields accurately.",hint:'Enclose field in quotes and replace every internal quote with two quotes ("").',level:"Intermediate",codeExample:'String escaped = "\\"" + val.replace("\\"", "\\"\\"") + "\\"";'}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_006 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"CSV Generation"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Writing Clean CSV Files: RFC 4180 Field Escaping & Header Generation"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Generate compliant spreadsheet data: applying RFC 4180 escaping algorithms to quote embedded commas and double internal quotation marks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:m,title:"WritingCleanEscapedCsvDemo.java",highlightLines:[7,10,11,12,13,14,19,20,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"CSV Writing FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:S,title:"Module 005_006 Topic 7: Writing Escaped CSV",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_006_topic7_writing_escaped_csv_note.txt"})}),e.jsx(a,{note:"When exporting billing reports for AccoTax clients in Barrackpore, always double-escape quotes in customer company names! This guarantees the CSV opens perfectly in Microsoft Excel without misaligned columns! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 005_006: CSV, JSON, Properties & Config Files\r
 * Topic 8: Overview of JSON (JavaScript Object Notation) Format Architecture\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.config;\r
\r
public class JsonFormatStructureOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: JSON FORMAT STRUCTURE OVERVIEW - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String sampleJson =\r
                "{\\n" +\r
                "  "academy": "Barrackpore Central Academy",\\n" +\r
                "  "active": true,\\n" +\r
                "  "established": 2018,\\n" +\r
                "  "rating": 4.95,\\n" +\r
                "  "leadInstructor": {\\n" +\r
                "    "name": "Sukanta Hui",\\n" +\r
                "    "role": "Chief Architect",\\n" +\r
                "    "specializations": ["Java Core", "Spring Boot", "Microservices"]\\n" +\r
                "  },\\n" +\r
                "  "students": [\\n" +\r
                "    { "id": 101, "name": "Swadeep Paul", "status": "PROMOTED" },\\n" +\r
                "    { "id": 102, "name": "Tuhina Das", "status": "PROMOTED" },\\n" +\r
                "    { "id": 103, "name": "Abhronila Das", "status": "DISTINCTION" }\\n" +\r
                "  ]\\n" +\r
                "}";\r
\r
        System.out.println(">>> Sample Enterprise JSON Structure:");\r
        System.out.println(sampleJson);\r
\r
        System.out.println("\\n>>> THE 6 PRIMITIVE & STRUCTURAL JSON TYPES (RFC 8259):");\r
        System.out.println("  1. Object  : Unordered key-value collection wrapped in curly braces '{ }'.");\r
        System.out.println("  2. Array   : Ordered list of values wrapped in square brackets '[ ]'.");\r
        System.out.println("  3. String  : Text enclosed in double quotes '"..."' with backslash escapes.");\r
        System.out.println("  4. Number  : Integer or floating point (e.g. 2018, 4.95).");\r
        System.out.println("  5. Boolean : Literal 'true' or 'false'.");\r
        System.out.println("  6. Null    : Literal 'null'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_006: CSV, JSON, Properties & Config Files\r
Topic 8: JSON Format Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JSON DATA MODEL (RFC 8259):\r
   - Objects: '{ "key": value }'.\r
   - Arrays: '[ item1, item2 ]'.\r
   - Primitives: Strings (double-quoted), Numbers, Booleans, Null.\r
   - Strictly requires double quotes for keys and string values.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What are the 6 primitive and composite data types supported by the JSON specification (RFC 8259)?",shortAnswer:"1. 'Object' (key-value map in '{ }'). 2. 'Array' (ordered list in '[ ]'). 3. 'String' (double-quoted text). 4. 'Number' (integers and floats). 5. 'Boolean' (true or false). 6. 'Null' (null literal).",explanation:"Universal data exchange format for modern REST APIs and cloud microservices.",hint:"Object, Array, String, Number, Boolean, and Null.",level:"Beginner",codeExample:'{"name": "Swadeep", "score": 95, "active": true, "skills": ["Java"]}'}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_006 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JSON Architecture"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Overview of JSON Format Structure: Objects, Arrays & Primitives"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master web data interchange: exploring the 6 core JSON data types conforming to RFC 8259 and mapping JSON trees to Java domain models."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:x,title:"JsonFormatStructureOverviewDemo.java",highlightLines:[7,10,15,16,20,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"JSON Format FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:b,title:"Module 005_006 Topic 8: JSON Format Structure",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_006_topic8_json_format_structure_note.txt"})}),e.jsx(a,{note:"JSON is the universal language of modern web and mobile apps! Knowing how to map JSON objects and arrays into Java records or classes is a vital skill for every backend engineer! — Sukanta Hui"})]})}const J=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Java Core Tutorial - Module 005_006: CSV, JSON, Properties & Config Files\r
 * Topic 9: Manual JSON Generation vs Enterprise Libraries (Jackson, Gson Concepts)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.config;\r
\r
import java.util.List;\r
\r
// Simple Java Domain Record/Class:\r
class StudentRecord {\r
    public final int id;\r
    public final String name;\r
    public final double fee;\r
    public final List<String> courses;\r
\r
    public StudentRecord(int id, String name, double fee, List<String> courses) {\r
        this.id = id;\r
        this.name = name;\r
        this.fee = fee;\r
        this.courses = courses;\r
    }\r
\r
    // Manual Lightweight JSON Generator (Zero-Dependency Pure Core Java):\r
    public String toJson() {\r
        StringBuilder sb = new StringBuilder();\r
        sb.append("{\\n");\r
        sb.append("  "id": ").append(id).append(",\\n");\r
        sb.append("  "name": "").append(name.replace(""", "\\\\"")).append("",\\n");\r
        sb.append("  "fee": ").append(String.format("%.2f", fee)).append(",\\n");\r
        sb.append("  "courses": [");\r
        for (int i = 0; i < courses.size(); i++) {\r
            sb.append(""").append(courses.get(i)).append(""");\r
            if (i < courses.size() - 1) sb.append(", ");\r
        }\r
        sb.append("]\\n");\r
        sb.append("}");\r
        return sb.toString();\r
    }\r
}\r
\r
public class ManualJsonVsJacksonConceptsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: MANUAL JSON GENERATION VS JACKSON/GSON - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StudentRecord student = new StudentRecord(\r
                101, "Swadeep Paul", 8500.0, List.of("Java Core", "Spring Boot", "PostgreSQL")\r
        );\r
\r
        System.out.println(">>> 1. Manual Zero-Dependency JSON Generation (Core Java):");\r
        String jsonPayload = student.toJson();\r
        System.out.println(jsonPayload);\r
\r
        System.out.println("\\n>>> 2. ENTERPRISE COMPARISON MATRIX:");\r
        System.out.println("+----------------------+---------------------------------+---------------------------------+");\r
        System.out.println("| Feature              | Manual Core Java JSON           | Enterprise Libraries (Jackson)  |");\r
        System.out.println("+----------------------+---------------------------------+---------------------------------+");\r
        System.out.println("| External Jars        | Zero dependencies               | Requires jackson-databind JARs  |");\r
        System.out.println("| Complexity           | Error-prone string formatting   | Automated via ObjectMapper      |");\r
        System.out.println("| Deep Object Graphs   | Tedious manual nested loops     | Automatic recursive traversal   |");\r
        System.out.println("| Performance          | Blazing fast for simple DTOs    | Optimized bytecode generation   |");\r
        System.out.println("+----------------------+---------------------------------+---------------------------------+");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,N=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_006: CSV, JSON, Properties & Config Files\r
Topic 9: Manual JSON vs Jackson/Gson\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JSON PARSING OPTIONS:\r
   - Core Java Manual: StringBuilder formatting (zero dependency).\r
   - Jackson ('ObjectMapper'): Industry standard in Spring Boot.\r
   - Google Gson: Lightweight library for Android and desktop apps.\r
   - Escape double quotes with '\\"' when formatting manually.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:"When is manual JSON generation acceptable in Core Java, and when should you use an enterprise library like Jackson (ObjectMapper) or Google Gson?",shortAnswer:"Manual JSON generation is suitable for lightweight, zero-dependency command-line utilities, simple HTTP webhook dispatchers, or micro-benchmarks. For complex enterprise web apps with nested object graphs, polymorphic types, date formats, and bidirectional parsing, industry-standard libraries like Jackson ('ObjectMapper') or Gson are mandatory.",explanation:"Jackson is the default JSON engine integrated into Spring Boot.",hint:"Manual JSON is fine for simple zero-dependency scripts; Jackson/Gson is essential for enterprise web services.",level:"Intermediate",codeExample:"ObjectMapper mapper = new ObjectMapper(); String json = mapper.writeValueAsString(obj);"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_006 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JSON Libraries"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Manual JSON Serialization vs Enterprise Libraries (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Jackson"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Gson"}),")"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Evaluate JSON serialization options: building zero-dependency manual JSON generators in Core Java and comparing with enterprise ObjectMapper paradigms."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:C,title:"ManualJsonVsJacksonConceptsDemo.java",highlightLines:[7,10,20,21,22,23,24,25,26,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"JSON Libraries FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{content:N,title:"Module 005_006 Topic 9: Manual JSON vs Jackson",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_006_topic9_manual_json_vs_jackson_note.txt"})}),e.jsx(a,{note:"Writing a simple JSON string manually is great practice for understanding how JSON works under the hood! In full-scale enterprise microservices, you will use Jackson's ObjectMapper! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{O as T,R as a,T as b,J as c,P as d};
