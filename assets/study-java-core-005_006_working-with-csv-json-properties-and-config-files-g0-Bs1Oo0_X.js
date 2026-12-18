import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 005_006: CSV, JSON, Properties & Config Files\r
 * Topic 0: Configuration File Management: java.util.Properties Class Architecture\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.config;\r
\r
import java.util.Hashtable;\r
import java.util.Properties;\r
\r
public class PropertiesClassArchitectureDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: java.util.Properties ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Properties config = new Properties();\r
\r
        // 1. Setting string key-value properties:\r
        config.setProperty("app.name", "AccoTax Ledger Pro");\r
        config.setProperty("app.hub.location", "Barrackpore, West Bengal");\r
        config.setProperty("server.port", "8080");\r
        config.setProperty("security.jwt.expiration.minutes", "60");\r
\r
        System.out.println(">>> 1. Populated Properties Object:");\r
        System.out.println("  Total Key-Value Pairs : " + config.size());\r
        System.out.println("  Class Superclass      : " + Properties.class.getSuperclass().getName() + " (Extends Hashtable<Object, Object>)");\r
\r
        System.out.println("\\n>>> 2. Reading Configuration Settings:");\r
        System.out.println("  app.name             : " + config.getProperty("app.name"));\r
        System.out.println("  app.hub.location     : " + config.getProperty("app.hub.location"));\r
        System.out.println("  server.port          : " + config.getProperty("server.port"));\r
\r
        System.out.println("\\n>>> WHY Properties CLASS IS UBIQUITOUS:");\r
        System.out.println("  1. Key-Value Storage: Specifically tailored for String keys and String values.");\r
        System.out.println("  2. Built-in I/O: Native load() and store() methods for persistent .properties files.");\r
        System.out.println("  3. Thread-Safe: Inherits thread synchronization from Hashtable.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_006: CSV, JSON, Properties & Config Files\r
Topic 0: Properties Class Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PROPERTIES CLASS ARCHITECTURE:\r
   - Extends 'Hashtable<Object, Object>'.\r
   - Dedicated methods: 'setProperty(String, String)' & 'getProperty(String)'.\r
   - Thread-safe key-value configuration repository.\r
   - Foundation for 'application.properties' in Spring Boot and JDBC.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What is the class inheritance hierarchy of 'java.util.Properties' and what data types should be stored in it?",shortAnswer:"'java.util.Properties' directly extends 'java.util.Hashtable<Object, Object>'. Although Hashtable allows arbitrary Objects, Properties is strictly designed to store String keys mapped to String values. You should always use 'setProperty(key, value)' and 'getProperty(key)' rather than Hashtable's put()/get() to prevent non-String object pollution.",explanation:"Standard configuration carrier in Spring Boot, Log4j, and JDBC database drivers.",hint:"Extends Hashtable<Object, Object> and is designed specifically for String-to-String key-values.",level:"Beginner",codeExample:'Properties props = new Properties(); props.setProperty("key", "val");'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_006 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Config Architecture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Configuration File Management: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.Properties"})," Class"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master enterprise configuration: understanding the ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"java.util.Properties"})," Hashtable hierarchy and setting string configuration pairs."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"PropertiesClassArchitectureDemo.java",highlightLines:[7,10,16,17,18,19,20,26,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Properties Class FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:i,title:"Module 005_006 Topic 0: Properties Class Architecture",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_006_topic0_properties_class_note.txt"})}),e.jsx(a,{note:"Never use Hashtable's put() method with Properties! Always use 'props.setProperty('key', 'value')' to ensure all keys and values remain type-safe Strings! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 005_006: CSV, JSON, Properties & Config Files\r
 * Topic 1: Structure & Syntax Rules of .properties Files (Delimiters, Escapes, Comments)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.config;\r
\r
import java.io.StringReader;\r
import java.util.Properties;\r
\r
public class PropertiesFileSyntaxRulesDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: .properties FILE SYNTAX RULES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Raw .properties text content showing all standard syntax rules:\r
        String propertiesContent =\r
                "# =====================================================\\n" +\r
                "# BARRACKPORE ACADEMY APPLICATION CONFIGURATION\\n" +\r
                "# =====================================================\\n" +\r
                "! Exclamation marks are also valid comment characters!\\n" +\r
                "\\n" +\r
                "# Standard key=value delimiter:\\n" +\r
                "database.url=jdbc:postgresql://localhost:5432/accotax_db\\n" +\r
                "\\n" +\r
                "# Colon ':' is an equally valid delimiter:\\n" +\r
                "database.username: postgres\\n" +\r
                "\\n" +\r
                "# Whitespace delimiter (space between key and value):\\n" +\r
                "database.pool.size 25\\n" +\r
                "\\n" +\r
                "# Multi-line value using backslash '\\\\':\\n" +\r
                "welcome.message=Welcome to Barrackpore Academy! \\\\\\n" +\r
                "               Master Java Core and Spring Boot with Sukanta Hui.\\n" +\r
                "\\n" +\r
                "# Escaped special characters (colon in key):\\n" +\r
                "tax\\\\:rate.gst=18.0";\r
\r
        Properties props = new Properties();\r
        try (StringReader reader = new StringReader(propertiesContent)) {\r
            props.load(reader);\r
        }\r
\r
        System.out.println(">>> Parsed Configuration Keys & Values:");\r
        System.out.println("  database.url     : " + props.getProperty("database.url"));\r
        System.out.println("  database.username: " + props.getProperty("database.username"));\r
        System.out.println("  database.pool.size: " + props.getProperty("database.pool.size"));\r
        System.out.println("  welcome.message  : " + props.getProperty("welcome.message"));\r
        System.out.println("  tax:rate.gst     : " + props.getProperty("tax:rate.gst"));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_006: CSV, JSON, Properties & Config Files\r
Topic 1: .properties File Syntax Rules\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. .PROPERTIES SYNTAX SPEC:\r
   - Delimiters : '=', ':', or whitespace ' '.\r
   - Comments   : Lines starting with '#' or '!'.\r
   - Multi-line : Trailing backslash '\\' escapes newline.\r
   - Escaping   : Escaping colons or equals in keys (e.g. 'tax\\:rate').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,d=[{question:"What are the permissible key-value separator characters and comment markers in standard Java .properties files?",shortAnswer:"1. Separators: Key and value can be separated by '=', ':', or unquoted whitespace (' '). 2. Comments: Any line beginning with '#' or '!' is treated as a comment and ignored. 3. Multi-line: Long values can span multiple lines by escaping the line break with a trailing backslash ('\\').",explanation:"Defined by the ISO-8859-1 / UTF-8 Properties file specification.",hint:"Separators are '=', ':', or spaces; comment markers are '#' and '!'; multi-line uses trailing backslash.",level:"Beginner",codeExample:`# Comment\\nkey1=val1\\nkey2: val2\\nkey3 val3\\nmultiline=line1\\\\
  line2`}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_006 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Syntax Specification"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Structure & Syntax Rules of ",e.jsx("code",{className:"text-emerald-400 font-mono",children:".properties"})," Files"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master property file syntax: parsing key-value delimiters (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"="}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:":"}),", spaces), handling ",e.jsx("code",{className:"text-amber-300 font-mono",children:"#"})," and ",e.jsx("code",{className:"text-rose-300 font-mono",children:"!"})," comments, and escaping multi-line values."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"PropertiesFileSyntaxRulesDemo.java",highlightLines:[7,10,16,17,21,24,27,30,31,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Syntax Rules FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:c,title:"Module 005_006 Topic 1: .properties Syntax Rules",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_006_topic1_properties_syntax_rules_note.txt"})}),e.jsx(a,{note:"Did you know you can use both '=' and ':' in .properties files? Even a simple space 'db.port 5432' is a valid delimiter! Use '=' consistently for clean code readability! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 005_006: CSV, JSON, Properties & Config Files\r
 * Topic 2: Loading Properties from Disk: properties.load(InputStream / Reader) & UTF-8\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.config;\r
\r
import java.io.File;\r
import java.io.FileReader;\r
import java.io.FileWriter;\r
import java.io.IOException;\r
import java.nio.charset.StandardCharsets;\r
import java.util.Properties;\r
\r
public class LoadingPropertiesFileDiskDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: properties.load(Reader) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        File configFile = new File("application.properties");\r
\r
        // Write sample config with international UTF-8 characters:\r
        try (FileWriter fw = new FileWriter(configFile, StandardCharsets.UTF_8)) {\r
            fw.write("academy.hub=ব্যারাকপুর (Barrackpore)\\n");\r
            fw.write("academy.mentor=Sukanta Hui\\n");\r
            fw.write("academy.students.active=4\\n");\r
        }\r
\r
        // LOAD PROPERTIES WITH EXPLICIT UTF-8 READER:\r
        Properties appProps = new Properties();\r
        try (FileReader reader = new FileReader(configFile, StandardCharsets.UTF_8)) {\r
            appProps.load(reader); // Ingests and parses all key-values cleanly!\r
        }\r
\r
        System.out.println(">>> Successfully Loaded Properties from File:");\r
        System.out.println("  academy.hub            : " + appProps.getProperty("academy.hub"));\r
        System.out.println("  academy.mentor         : " + appProps.getProperty("academy.mentor"));\r
        System.out.println("  academy.students.active: " + appProps.getProperty("academy.students.active"));\r
\r
        // Cleanup:\r
        configFile.delete();\r
\r
        System.out.println("\\n>>> BEST PRACTICE NOTE:");\r
        System.out.println("  - Always use 'properties.load(Reader)' with explicit 'StandardCharsets.UTF_8'!");\r
        System.out.println("  - Legacy 'properties.load(InputStream)' assumes ISO-8859-1 encoding and corrupts non-English characters.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_006: CSV, JSON, Properties & Config Files\r
Topic 2: Loading Properties Files\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOADING PROPERTIES:\r
   - 'props.load(new FileReader(file, StandardCharsets.UTF_8))'.\r
   - Avoid legacy 'load(InputStream)' for non-English UTF-8 files.\r
   - Seamlessly populates all key-value entries into memory.\r
   - Closes automatically via Try-with-Resources.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why is 'properties.load(Reader)' preferred over 'properties.load(InputStream)' when reading international config files?",shortAnswer:"Legacy 'properties.load(InputStream)' is hardcoded by the Java specification to decode bytes using ISO-8859-1 (Latin-1) encoding, corrupting non-ASCII text (like Bengali, Hindi, or Chinese). 'properties.load(Reader)' allows you to wrap the file in a FileReader with 'StandardCharsets.UTF_8', ensuring full international character support without corruption.",explanation:"Added in Java 6 to rectify historical Latin-1 encoding limitations.",hint:"load(Reader) allows passing explicit UTF-8 charset, preventing ISO-8859-1 character corruption.",level:"Intermediate",codeExample:"props.load(new FileReader(file, StandardCharsets.UTF_8));"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_006 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Property Loading"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Loading Properties from Disk: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"properties.load(Reader)"})," & UTF-8"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Ingest persistent configuration: loading ",e.jsx("code",{className:"text-emerald-300 font-mono",children:".properties"})," files from disk using UTF-8 character readers to prevent character corruption."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"LoadingPropertiesFileDiskDemo.java",highlightLines:[7,10,20,21,28,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Loading Properties FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 005_006 Topic 2: Loading Properties",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_006_topic2_loading_properties_note.txt"})}),e.jsx(a,{note:"Always use 'props.load(new FileReader(file, StandardCharsets.UTF_8))'! If your configuration file contains Bengali or Hindi text, this ensures it loads 100% cleanly without corruption! — Sukanta Hui"})]})}const F=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 005_006: CSV, JSON, Properties & Config Files\r
 * Topic 3: Accessing Properties with Fallback Defaults: getProperty(key, defaultValue)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.config;\r
\r
import java.util.Properties;\r
\r
public class PropertiesDefaultFallbackDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: getProperty() WITH FALLBACK DEFAULTS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Properties userConfig = new Properties();\r
        userConfig.setProperty("server.port", "9090");\r
        userConfig.setProperty("security.enabled", "true");\r
\r
        // 1. Key exists:\r
        String port = userConfig.getProperty("server.port", "8080");\r
        System.out.println(">>> 1. Existing Key with Default Supplier:");\r
        System.out.println("  server.port (found) : " + port);\r
\r
        // 2. Key is MISSING (Fallback default used):\r
        String timeout = userConfig.getProperty("server.timeout.seconds", "30");\r
        String maxThreads = userConfig.getProperty("threadpool.max", "100");\r
        String clusterName = userConfig.getProperty("cluster.name", "Barrackpore_Primary_Cluster");\r
\r
        System.out.println("\\n>>> 2. Missing Keys Falling Back to Safe Defaults:");\r
        System.out.println("  server.timeout.seconds : " + timeout + " (Fallback default)");\r
        System.out.println("  threadpool.max         : " + maxThreads + " (Fallback default)");\r
        System.out.println("  cluster.name           : " + clusterName + " (Fallback default)");\r
\r
        // 3. Hierarchical Default Properties (Parent-Child Fallback):\r
        Properties defaultParent = new Properties();\r
        defaultParent.setProperty("environment", "DEVELOPMENT");\r
        defaultParent.setProperty("log.level", "DEBUG");\r
\r
        Properties childEnvConfig = new Properties(defaultParent); // Chains parent as fallback!\r
        childEnvConfig.setProperty("environment", "PRODUCTION");   // Overrides parent\r
\r
        System.out.println("\\n>>> 3. Hierarchical Parent Fallback Pattern:");\r
        System.out.println("  environment (Overridden) : " + childEnvConfig.getProperty("environment"));\r
        System.out.println("  log.level   (Inherited)  : " + childEnvConfig.getProperty("log.level"));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_006: CSV, JSON, Properties & Config Files\r
Topic 3: Properties Fallback Defaults\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FALLBACK DEFAULTS:\r
   - 'props.getProperty("key", "defaultVal")': Returns default if key is absent.\r
   - Prevents 'null' returns and NPEs.\r
   - Hierarchical chaining: 'new Properties(defaultParentProps)'.\r
   - Clean, resilient application startup architecture.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"How does 'properties.getProperty(key, defaultValue)' prevent NullPointerExceptions in application bootstrap logic?",shortAnswer:`If the requested key does NOT exist in the Properties table, 'getProperty(key, defaultValue)' returns the provided fallback default String instead of 'null'. This prevents downstream code from throwing NullPointerExceptions when parsing numeric integers or booleans (e.g. 'Integer.parseInt(props.getProperty("port", "8080"))').`,explanation:"Standard defensive pattern for all microservice configuration parameters.",hint:"Returns the safe default string instead of null when the key is missing.",level:"Beginner",codeExample:'int port = Integer.parseInt(props.getProperty("port", "8080"));'}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_006 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Fallback Defaults"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Accessing Properties with Fallback Defaults: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"getProperty(key, defaultVal)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build resilient application bootstrap routines: providing safe default fallback strings and chaining hierarchical parent property dictionaries."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"PropertiesDefaultFallbackDemo.java",highlightLines:[7,10,15,16,20,24,25,26,32,35,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Fallback Defaults FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:f,title:"Module 005_006 Topic 3: Properties Fallback Defaults",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_006_topic3_properties_fallback_defaults_note.txt"})}),e.jsx(a,{note:"Never do 'Integer.parseInt(props.getProperty('port'))' without a default! If the user forgot to add 'port' to the file, getProperty() returns null and Integer.parseInt throws NumberFormatException! Always supply a fallback like '8080'! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),P=`/**\r
 * Java Core Tutorial - Module 005_006: CSV, JSON, Properties & Config Files\r
 * Topic 4: Storing Properties to Disk: properties.store(Writer, comments) & UTF-8\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.config;\r
\r
import java.io.File;\r
import java.io.FileReader;\r
import java.io.FileWriter;\r
import java.io.IOException;\r
import java.nio.charset.StandardCharsets;\r
import java.util.Properties;\r
\r
public class StoringPropertiesFileDiskDemo {\r
\r
    public static void main(String[] args) throws IOException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: properties.store(Writer) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Properties runtimeConfig = new Properties();\r
\r
        // 1. Setting runtime properties:\r
        runtimeConfig.setProperty("hub.name", "Barrackpore Central Academy");\r
        runtimeConfig.setProperty("hub.lead.instructor", "Sukanta Hui");\r
        runtimeConfig.setProperty("hub.capacity.seats", "45");\r
        runtimeConfig.setProperty("hub.status", "ACTIVE_ACCREDITED");\r
\r
        File destination = new File("hub_runtime_config.properties");\r
\r
        // 2. Storing to disk with header comments and UTF-8 Writer:\r
        System.out.println(">>> 1. Writing configuration to disk with properties.store():");\r
        try (FileWriter writer = new FileWriter(destination, StandardCharsets.UTF_8)) {\r
            runtimeConfig.store(writer, "ACCOTAX ENTERPRISE HUB CONFIGURATION - AUTO-GENERATED");\r
        }\r
\r
        System.out.println("  Saved to: " + destination.getName() + " (" + destination.length() + " bytes)");\r
\r
        // 3. Inspecting generated file contents:\r
        System.out.println("\\n>>> 2. Physical File Content on Disk:");\r
        try (FileReader reader = new FileReader(destination, StandardCharsets.UTF_8)) {\r
            char[] buffer = new char[256];\r
            int read;\r
            while ((read = reader.read(buffer)) != -1) {\r
                System.out.print(new String(buffer, 0, read));\r
            }\r
        }\r
\r
        // Cleanup:\r
        destination.delete();\r
\r
        System.out.println("\\n\\n>>> CRITICAL store() BEHAVIOR:");\r
        System.out.println("  1. Automatically prepends the header comment supplied in the 2nd argument (prefixed with '#').");\r
        System.out.println("  2. Automatically appends a timestamp comment (e.g. '#Tue Aug 27 01:15:00 IST 2026').");\r
        System.out.println("  3. Always use 'store(Writer, comments)' with UTF-8 for cross-platform international safety.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,j=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 005_006: CSV, JSON, Properties & Config Files\r
Topic 4: Storing Properties to Disk\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PROPERTIES STORE PROTOCOL:\r
   - 'props.store(new FileWriter(file, StandardCharsets.UTF_8), "Comments")'.\r
   - Automatically writes '# Comments' header.\r
   - Automatically writes '# Date timestamp' line.\r
   - Saves all key-value entries with proper escaping.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,C=[{question:"What automatic comments does 'properties.store(Writer writer, String comments)' write at the top of the generated .properties file?",shortAnswer:"1. The descriptive comment string supplied as the second parameter (prefixed with '# '). 2. An automatic second comment line containing the exact current date and timestamp generated by the JVM.",explanation:"Standard persistence mechanism for Java desktop preferences and server properties.",hint:"Writes the custom comment header followed by an auto-generated current timestamp comment line.",level:"Beginner",codeExample:'props.store(writer, "Application Database Config");'}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 005_006 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Property Storage"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Setting & Storing Properties to Disk: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"properties.store(Writer, comments)"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Persist runtime configuration state: saving modified ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Properties"})," tables to disk with custom comment headers and automatic timestamp stamping."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:P,title:"StoringPropertiesFileDiskDemo.java",highlightLines:[7,10,20,21,22,23,29,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Property Storage FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:j,title:"Module 005_006 Topic 4: Storing Properties",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"005_006_topic4_storing_properties_note.txt"})}),e.jsx(a,{note:"Whenever you save configuration changes, 'props.store(writer, 'Header')' automatically inserts the date and time in the file! It gives you a built-in audit trail of when the config was last updated! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"}));export{N as T,A as a,F as b,E as c,I as d};
