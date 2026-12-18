import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 10: Static Imports: Benefits and Cautions\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
// 1. Static imports of Math utilities\r
import static java.lang.Math.PI;\r
import static java.lang.Math.sqrt;\r
import static java.lang.Math.pow;\r
\r
public class StaticImportsDemonstrationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: STATIC IMPORTS IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        double radius = 7.0;\r
\r
        // Using static imports directly without 'Math.' prefix\r
        double circleArea = PI * pow(radius, 2);\r
        double hypotenuse = sqrt(pow(3, 2) + pow(4, 2));\r
\r
        System.out.printf("  Radius: %.1f | Circle Area: %.4f (using direct PI & pow)\\n", radius, circleArea);\r
        System.out.printf("  Hypotenuse of (3, 4): %.1f (using direct sqrt & pow)\\n", hypotenuse);\r
\r
        System.out.println("\\n>>> Best Practice Warning:");\r
        System.out.println("  - Use static imports sparingly (e.g. Math, Assertions in JUnit tests).");\r
        System.out.println("  - Overusing static wildcard imports ('import static ...*') pollutes namespace!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 10: Static Imports\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STATIC IMPORT SYNTAX:\r
   - Single member: 'import static java.lang.Math.PI;'\r
   - All static members: 'import static java.lang.Math.*;'\r
   - Caution: Avoid polluting namespaces or obscuring where methods come from.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What is a Static Import in Java (introduced in Java 5)?",shortAnswer:"A syntax feature ('import static packageName.ClassName.member;') that allows static members to be used directly in code without qualifying them with their class name.",explanation:"Commonly used in math formulas ('sqrt(x)') and unit testing frameworks ('assertEquals(a, b)').",hint:"Allows direct use of static members without ClassName prefix.",level:"Beginner",codeExample:`import static java.lang.Math.PI;
double a = PI * r * r;`}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Syntax Sugar"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Static Imports (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"import static java.lang.Math.*"}),"): Benefits & Cautions"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how to write concise mathematical and test assertion code using static imports, while avoiding namespace pollution and readability pitfalls."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"StaticImportsDemonstrationDemo.java",highlightLines:[9,10,11,20,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Static Imports FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 002_004 Topic 10: Static Imports",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic10_static_imports_note.txt"})}),e.jsx(r,{note:"Use static imports for mathematical formulas and JUnit test assertions (like assertEquals). Avoid wildcard static imports in enterprise code! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 11: Designing Utility Classes: Private Constructor + All Static Methods\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class UtilityClassDesignPatternDemo {\r
\r
    // PROPER UTILITY CLASS: Marked 'final', private constructor, all static methods\r
    public static final class AcademyValidationUtil {\r
\r
        // Private constructor prevents external 'new' instantiation\r
        private AcademyValidationUtil() {\r
            throw new AssertionError("Utility class cannot be instantiated!");\r
        }\r
\r
        public static boolean isValidRoll(int roll) {\r
            return roll >= 100 && roll <= 999;\r
        }\r
\r
        public static boolean isValidEmail(String email) {\r
            return email != null && email.contains("@") && email.endsWith(".com");\r
        }\r
\r
        public static String sanitizeName(String name) {\r
            return name == null ? "" : name.trim().toUpperCase();\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: PROPER UTILITY CLASS DESIGN - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Validating Swadeep's Enrollment Data:");\r
        boolean validRoll = AcademyValidationUtil.isValidRoll(101);\r
        boolean validEmail = AcademyValidationUtil.isValidEmail("swadeep@coderaccotax.com");\r
        String sanitized = AcademyValidationUtil.sanitizeName("  swadeep paul  ");\r
\r
        System.out.println("  Is Roll 101 Valid? " + validRoll);\r
        System.out.println("  Is Email Valid? " + validEmail);\r
        System.out.println("  Sanitized Name: '" + sanitized + "'");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 11: Designing Utility Classes\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. UTILITY CLASS BLUEPRINT:\r
   - 'public final class ToolkitName { ... }'\r
   - 'private ToolkitName() { throw new AssertionError(); }'\r
   - All methods declared as 'public static ...'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What are the 3 mandatory design rules for writing a professional Utility Class in Java?",shortAnswer:"1. Declare the class 'public final'. 2. Declare a 'private' no-arg constructor that throws an AssertionError/UnsupportedOperationException. 3. Make all methods and fields 'static'.",explanation:"This prevents subclassing, prevents instantiation (even via reflection), and exposes stateless toolkits.",hint:"final class, private throwing constructor, all static methods.",level:"Intermediate",codeExample:"public final class StringUtils { private StringUtils() { throw new AssertionError(); } }"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Design Patterns"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Designing Utility Classes: Private Constructor + All Static Methods"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the industry-standard blueprint for utility classes: preventing instantiation, blocking subclassing with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"final"}),", and providing pure static helper methods."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"UtilityClassDesignPatternDemo.java",highlightLines:[10,13,14,17,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Utility Class Design FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 002_004 Topic 11: Utility Class Design",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic11_utility_class_note.txt"})}),e.jsx(r,{note:"Never let clients instantiate a utility class. Make it final, add a private constructor throwing AssertionError, and make all methods static! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 12: The Singleton Design Pattern: Ensuring Exactly One Instance\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class SingletonPatternFoundationsDemo {\r
\r
    public static class CentralDatabaseConnectionPool {\r
        // Static variable to hold the ONE instance\r
        private static CentralDatabaseConnectionPool instance;\r
\r
        private String connectionString;\r
\r
        // 1. Private Constructor\r
        private CentralDatabaseConnectionPool() {\r
            this.connectionString = "jdbc:mysql://localhost:3306/coderaccotax_db";\r
            System.out.println("  [SINGLETON BORN] Central Connection Pool created on Heap!");\r
        }\r
\r
        // 2. Global Static Access Point\r
        public static CentralDatabaseConnectionPool getInstance() {\r
            if (instance == null) {\r
                instance = new CentralDatabaseConnectionPool();\r
            }\r
            return instance;\r
        }\r
\r
        public void printStatus() {\r
            System.out.println("  -> Pool active: " + connectionString + " (HashCode: " + System.identityHashCode(this) + ")");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: SINGLETON DESIGN PATTERN FOUNDATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Requesting instance 1:");\r
        CentralDatabaseConnectionPool p1 = CentralDatabaseConnectionPool.getInstance();\r
        p1.printStatus();\r
\r
        System.out.println("\\n>>> 2. Requesting instance 2:");\r
        CentralDatabaseConnectionPool p2 = CentralDatabaseConnectionPool.getInstance();\r
        p2.printStatus();\r
\r
        System.out.println("\\n>>> 3. Verifying Identity (Both point to exact same memory):");\r
        System.out.println("  Is p1 == p2? " + (p1 == p2));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 12: The Singleton Design Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SINGLETON ESSENTIALS:\r
   - Private constructor (blocks 'new').\r
   - Private static variable (holds the single instance).\r
   - Public static method 'getInstance()' (returns the single instance).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What is the primary intent of the Singleton Design Pattern in Java?",shortAnswer:"To guarantee that a class has only one instance in memory throughout the application lifecycle, and to provide a global static point of access to it.",explanation:"Used for resource-heavy managers like thread pools, database connection pools, cache managers, and hardware controllers.",hint:"Guarantees exactly one instance in memory with a global access point.",level:"Beginner",codeExample:"Singleton s = Singleton.getInstance();"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Creational Pattern"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"The Singleton Design Pattern: Ensuring Exactly One Instance"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn the foundational architecture of the Singleton Pattern in Java. Discover how private constructors and static access points coordinate global resource sharing."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"SingletonPatternFoundationsDemo.java",highlightLines:[12,17,23,24,38,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Singleton Pattern FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 002_004 Topic 12: Singleton Pattern Foundations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic12_singleton_note.txt"})}),e.jsx(r,{note:"A Singleton is like having one central AC remote for the whole Barrackpore lab: everyone shares the exact same controller! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 13: Eager Initialization Singleton Implementation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class EagerSingletonImplementationDemo {\r
\r
    public static class EagerGlobalConfig {\r
        // EAGER INITIALIZATION: Instance created immediately when class is loaded into memory\r
        private static final EagerGlobalConfig INSTANCE = new EagerGlobalConfig();\r
\r
        private String academyVersion = "v2026.1";\r
\r
        // Private constructor\r
        private EagerGlobalConfig() {\r
            System.out.println("  [EAGER SINGLETON] Instance created immediately at Class Loading time!");\r
        }\r
\r
        // Global access point\r
        public static EagerGlobalConfig getInstance() {\r
            return INSTANCE;\r
        }\r
\r
        public void printConfig() {\r
            System.out.println("  -> Config Version: " + academyVersion + " (Hash: " + System.identityHashCode(this) + ")");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: EAGER INITIALIZATION SINGLETON - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Accessing Eager Singleton for the first time:");\r
        EagerGlobalConfig c1 = EagerGlobalConfig.getInstance();\r
        c1.printConfig();\r
\r
        System.out.println("\\n>>> 2. Accessing Eager Singleton again:");\r
        EagerGlobalConfig c2 = EagerGlobalConfig.getInstance();\r
        c2.printConfig();\r
\r
        System.out.println("\\n>>> Is c1 == c2? " + (c1 == c2));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 13: Eager Initialization Singleton\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. EAGER INITIALIZATION BLUEPRINT:\r
   - 'private static final Singleton INSTANCE = new Singleton();'\r
   - Thread-safe by virtue of JVM ClassLoader specification.\r
   - Trade-off: Potential memory waste if never requested.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"What is Eager Initialization in the Singleton pattern and what are its pros and cons?",shortAnswer:"The singleton instance is created as a 'private static final' field at the moment the class is loaded by the ClassLoader. Pro: Simple and inherently thread-safe. Con: Wastes memory if the application never actually uses the instance.",explanation:"If the class has other static methods, accessing them triggers eager instantiation even if the singleton itself isn't needed.",hint:"Created at class loading time; simple & thread-safe, but may waste memory.",level:"Intermediate",codeExample:"private static final Singleton INSTANCE = new Singleton();"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Eager Singleton"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Eager Initialization Singleton Implementation"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn the simplest thread-safe Singleton model: instant allocation at class loading time, its architectural simplicity, and memory overhead trade-offs."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"EagerSingletonImplementationDemo.java",highlightLines:[13,18,23,34,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Eager Singleton FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:b,title:"Module 002_004 Topic 13: Eager Singleton",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic13_eager_singleton_note.txt"})}),e.jsx(r,{note:"If your singleton is lightweight and always needed at startup, Eager Initialization is fantastic because the ClassLoader guarantees 100% thread safety for free! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),I=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 14: Lazy Initialization Singleton Implementation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class LazySingletonImplementationDemo {\r
\r
    public static class LazyAuditLogger {\r
        // Variable initialized to null initially (Zero memory allocated)\r
        private static LazyAuditLogger instance;\r
\r
        private LazyAuditLogger() {\r
            System.out.println("  [LAZY SINGLETON] Instance born on demand (first call to getInstance())!");\r
        }\r
\r
        // LAZY INITIALIZATION: Allocated ONLY when requested\r
        public static LazyAuditLogger getInstance() {\r
            if (instance == null) {\r
                instance = new LazyAuditLogger(); // Born on demand!\r
            }\r
            return instance;\r
        }\r
\r
        public void log(String message) {\r
            System.out.println("  [AUDIT LOG] " + message + " (Instance Hash: " + System.identityHashCode(this) + ")");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: LAZY INITIALIZATION SINGLETON - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. First call to getInstance() creates the instance:");\r
        LazyAuditLogger logger1 = LazyAuditLogger.getInstance();\r
        logger1.log("Swadeep enrolled in Java Pro");\r
\r
        System.out.println("\\n>>> 2. Second call reuses existing instance:");\r
        LazyAuditLogger logger2 = LazyAuditLogger.getInstance();\r
        logger2.log("Tuhina enrolled in Spring Boot");\r
\r
        System.out.println("\\n>>> Is logger1 == logger2? " + (logger1 == logger2));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 14: Lazy Initialization Singleton\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LAZY INITIALIZATION:\r
   - Defers creation until 'getInstance()' is called.\r
   - Saves memory if resource is never used.\r
   - Thread-Safety Warning: Standard lazy check is NOT thread-safe!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,N=[{question:"What is Lazy Initialization in the Singleton pattern and what is its major limitation in multi-threaded environments?",shortAnswer:"The instance is created only when 'getInstance()' is called for the first time. Limitation: In a multi-threaded environment without synchronization, two threads can simultaneously enter 'if (instance == null)' and create two separate instances (Race Condition).",explanation:"Basic lazy initialization is not thread-safe and must be guarded.",hint:"Created on first call; saves memory but vulnerable to multithreading race conditions.",level:"Intermediate",codeExample:"public static Singleton getInstance() { if (instance == null) instance = new Singleton(); return instance; }"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"On-Demand Allocation"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Lazy Initialization Singleton Implementation"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how to defer heavy resource initialization until the exact moment of first use, and understand the multithreading race conditions that arise without synchronization."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:I,title:"LazySingletonImplementationDemo.java",highlightLines:[12,18,19,32,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Lazy Singleton FAQs",questions:N})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:T,title:"Module 002_004 Topic 14: Lazy Singleton",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic14_lazy_singleton_note.txt"})}),e.jsx(r,{note:"Lazy initialization is great for heavy database connections, but remember: in multithreaded systems, basic lazy initialization can create duplicates! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{w as T,E as a,k as b,P as c,L as d};
