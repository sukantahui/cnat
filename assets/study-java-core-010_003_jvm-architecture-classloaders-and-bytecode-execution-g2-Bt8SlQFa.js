import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as a}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as s,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const n=`/**\r
 * Java Core Tutorial - Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
 * Topic 10: The Platform ClassLoader (Java 9+ Standard)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jvm;\r
\r
import java.sql.Driver;\r
import java.sql.DriverManager;\r
\r
public class PlatformClassLoaderDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: THE PLATFORM CLASSLOADER - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Obtaining the Platform ClassLoader directly in Java 9+:\r
        ClassLoader platformLoader = ClassLoader.getPlatformClassLoader();\r
        System.out.println("1. ClassLoader.getPlatformClassLoader() : " + platformLoader);\r
\r
        // 2. Classes loaded by the Platform ClassLoader (e.g. java.sql.Driver):\r
        System.out.println("\\n>>> 2. CLASSES LOADED BY PLATFORM CLASSLOADER:");\r
        System.out.println("  - java.sql.Driver.class ClassLoader   : " + Driver.class.getClassLoader());\r
\r
        System.out.println("\\n>>> WHY EXTENSION CLASSLOADER WAS REPLACED IN JAVA 9:");\r
        System.out.println("  1. The old extension directory ($JAVA_HOME/jre/lib/ext) allowed accidental classpath clashes.");\r
        System.out.println("  2. In Java 9, JPMS modules (java.sql, java.xml, java.desktop) are loaded cleanly via PlatformClassLoader.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
Topic 10: The Platform ClassLoader (Java 9+)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS THE PLATFORM CLASSLOADER:\r
   - Introduced in Java 9 (replacing 'Extension ClassLoader').\r
   - Accessible via 'ClassLoader.getPlatformClassLoader()'.\r
   - Loads standard Java SE platform modules that are not part of 'java.base' (e.g. 'java.sql', 'java.xml').\r
\r
2. WHY 'jre/lib/ext' WAS REMOVED:\r
   - Dropping arbitrary JARs into 'lib/ext' caused silent version conflicts across enterprise applications.\r
   - Java Module System (JPMS) replaced the extension mechanism completely.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,l=[{question:"How do you obtain a reference to the Platform ClassLoader in Java 9+?",shortAnswer:"By calling the static factory method ClassLoader.getPlatformClassLoader().",explanation:"Introduced in Java 9 as part of JPMS.",hint:"ClassLoader.getPlatformClassLoader()",level:"Beginner",codeExample:"ClassLoader pl = ClassLoader.getPlatformClassLoader();"},{question:"What happened to the jre/lib/ext directory and Extension ClassLoader in Java 9?",shortAnswer:"The extension mechanism and jre/lib/ext directory were completely removed from the JDK, and Extension ClassLoader was replaced by PlatformClassLoader to load non-base modular platform components.",explanation:"Eliminated uncontrolled classpath pollution from external JARs.",hint:"Removed and replaced by PlatformClassLoader.",level:"Intermediate",codeExample:"Extension mechanism was deprecated and removed in Java 9."}];function i(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_003 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM & ClassLoaders"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Platform ClassLoader: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Platform Modules & Extensions (Java 9+)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"From ExtClassLoader to PlatformClassLoader: how Java 9 modularity restructured extension classes, java.sql, and XML modules."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:n,title:"PlatformClassLoaderDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"JVM Architecture & ClassLoaders FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:o,title:"Module 010_003 Topic 10: The Platform ClassLoader",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_003_topic10_platform_classloader_note.txt"})}),e.jsx(r,{note:"In Java 9, the old Extension ClassLoader (which loaded JARs from jre/lib/ext) was replaced by the Platform ClassLoader to load non-base standard Java modules like java.sql and java.xml! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
 * Topic 11: The Application ClassLoader - System Classpath & User Code\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jvm;\r
\r
public class ApplicationClassLoaderDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: THE APPLICATION CLASSLOADER - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Obtaining the System / Application ClassLoader:\r
        ClassLoader sysLoader = ClassLoader.getSystemClassLoader();\r
        System.out.println("1. System ClassLoader : " + sysLoader);\r
\r
        // 2. ClassLoader of our own class:\r
        ClassLoader ourLoader = ApplicationClassLoaderDemo.class.getClassLoader();\r
        System.out.println("2. Our ClassLoader    : " + ourLoader);\r
        System.out.println("   - Is sysLoader == ourLoader? " + (sysLoader == ourLoader));\r
\r
        // 3. Inspecting java.class.path:\r
        System.out.println("\\n>>> 3. RUNTIME CLASSPATH (java.class.path):");\r
        String classPath = System.getProperty("java.class.path");\r
        String[] entries = classPath.split(";"); // Semicolon for Windows\r
        for (String entry : entries) {\r
            System.out.println("   - " + entry);\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
Topic 11: The Application ClassLoader\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT THE APPLICATION CLASSLOADER DOES:\r
   - Also known as the 'System ClassLoader'.\r
   - Loads classes from the application classpath ('-classpath', '-cp', or 'CLASSPATH' env variable).\r
   - Responsible for loading all user-written application code and third-party libraries (Maven/Gradle JARs).\r
\r
2. RETRIEVAL METHOD:\r
   - 'ClassLoader.getSystemClassLoader()'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,p=[{question:"What is the primary responsibility of the Application (System) ClassLoader?",shortAnswer:"To load all application-level user classes and third-party library JARs specified on the application classpath (-cp / -classpath).",explanation:"Default classloader for main method execution.",hint:"Loads user classes and dependency JARs from classpath.",level:"Beginner",codeExample:"ClassLoader appLoader = ClassLoader.getSystemClassLoader();"},{question:"Which system property contains the list of directories and JARs searched by the Application ClassLoader?",shortAnswer:"System.getProperty('java.class.path').",explanation:"Contains the resolved runtime classpath paths.",hint:"java.class.path",level:"Beginner",codeExample:"String cp = System.getProperty('java.class.path');"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_003 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM & ClassLoaders"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Application ClassLoader: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"System Classpath & Dependencies"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Loading user code: how the System ClassLoader loads application classes, Maven/Gradle dependencies, and handles CLASSPATH env variables."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:d,title:"ApplicationClassLoaderDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"JVM Architecture & ClassLoaders FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:c,title:"Module 010_003 Topic 11: The Application ClassLoader",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_003_topic11_application_classloader_note.txt"})}),e.jsx(r,{note:"The Application ClassLoader (also called System ClassLoader) loads everything you write and every Maven/Gradle dependency in your classpath! ClassLoader.getSystemClassLoader() returns this loader! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
 * Topic 12: The Parent-Delegation Model - Upward Request Flow\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jvm;\r
\r
public class ParentDelegationModelDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: THE PARENT-DELEGATION MODEL - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> HOW CLASS LOADING DELEGATION OPERATES STEP-BY-STEP:");\r
        System.out.println("  1. AppClassLoader receives request to load 'java.lang.String'.");\r
        System.out.println("  2. AppClassLoader checks its cache. If not found, delegates up to PlatformClassLoader.");\r
        System.out.println("  3. PlatformClassLoader checks cache. If not found, delegates up to BootstrapClassLoader.");\r
        System.out.println("  4. BootstrapClassLoader searches 'java.base' and finds 'java.lang.String'.");\r
        System.out.println("  5. BootstrapClassLoader loads and returns the Class object.");\r
        System.out.println("  6. AppClassLoader and PlatformClassLoader do NOT attempt to search locally!\\n");\r
\r
        System.out.println(">>> CORE BENEFITS OF PARENT-DELEGATION:");\r
        System.out.println("  - Single Namespace Guarantee : Prevents duplicate class definitions in memory.");\r
        System.out.println("  - Security Sandbox Protection: Ensures untrusted code cannot hijack core Java types.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
Topic 12: The Parent-Delegation Model\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE PARENT-DELEGATION ALGORITHM ('loadClass()' implementation):\r
   1. Check if class is already loaded in cache via 'findLoadedClass(name)'.\r
   2. If not loaded, delegate to parent classloader: 'parent.loadClass(name)'.\r
   3. If parent is null, delegate to Bootstrap ClassLoader.\r
   4. If parent fails ('ClassNotFoundException'), invoke own 'findClass(name)'.\r
\r
2. WHY IT MATTERS:\r
   - Guarantees class uniqueness. Two classes are only considered identical by the JVM\r
     if both their fully-qualified names AND their defining ClassLoaders match!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"How does ClassLoader.loadClass() implement the parent-delegation algorithm in Java?",shortAnswer:"It first checks if the class is already loaded, then calls parent.loadClass() (or the bootstrap loader if parent is null). If the parent throws ClassNotFoundException, it calls its own findClass() method to search locally.",explanation:"Standard implementation in java.lang.ClassLoader.",hint:"Checks cache → delegates to parent → falls back to findClass().",level:"Intermediate",codeExample:"protected Class<?> loadClass(String name) { ... parent.loadClass(name) ... findClass(name); }"},{question:"When are two class instances considered identical (equal) by the JVM?",shortAnswer:"Two classes are only identical if they have the exact same fully-qualified binary name AND were loaded by the exact same ClassLoader instance.",explanation:"Same class bytes loaded by two different classloaders are treated as distinct incompatible types.",hint:"Exact same binary name AND exact same ClassLoader instance.",level:"Advanced",codeExample:"Class1.equals(Class2) requires Class1.getClassLoader() == Class2.getClassLoader()"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_003 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM & ClassLoaders"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Parent-Delegation Model: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Delegating Upward Before Searching Locally"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"ClassLoader request flow: why a ClassLoader delegates to its parent before searching locally, avoiding duplicate classes and maintaining type safety."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:u,title:"ParentDelegationModelDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"JVM Architecture & ClassLoaders FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:h,title:"Module 010_003 Topic 12: Parent-Delegation Model",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_003_topic12_parent_delegation_model_note.txt"})}),e.jsx(r,{note:"The Parent-Delegation rule is simple: When asked to load a class, ALWAYS ask your parent first! Only if your parent and grandparents say 'I cannot find it' do you attempt to load it yourself! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
 * Topic 13: Security Benefits of Delegation - Preventing Rogue Class Hijacking\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jvm;\r
\r
public class SecurityBenefitsDelegationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: SECURITY BENEFITS OF DELEGATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> ATTEMPTING TO HIJACK java.lang.String WITH CUSTOM BYTECODE:");\r
        System.out.println("  Scenario: A rogue library includes a fake 'java.lang.String' class on classpath.");\r
        System.out.println("  Execution flow:");\r
        System.out.println("  1. AppClassLoader receives request for 'java.lang.String'.");\r
        System.out.println("  2. AppClassLoader delegates up to Platform, which delegates to Bootstrap.");\r
        System.out.println("  3. Bootstrap ClassLoader finds GENUINE JDK 'java.lang.String' in java.base.");\r
        System.out.println("  4. Fake 'java.lang.String' on classpath is IGNORED completely!\\n");\r
\r
        System.out.println(">>> WHAT IF A CUSTOM CLASSLOADER BYPASSES DELEGATION (Prohibited Packages)?");\r
        System.out.println("  - If custom classloader tries to call defineClass('java.lang.MyHackedClass', bytes):");\r
        System.out.println("  - JVM throws 'java.lang.SecurityException: Prohibited package name: java.lang'!");\r
        System.out.println("  - The 'java.*' namespace is strictly reserved and locked down by the JVM.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
Topic 13: Security Benefits of Delegation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DEFENSE AGAINST MALICIOUS BYTECODE:\r
   - Parent delegation ensures trusted core libraries (java.base) are always loaded\r
     by the trusted Bootstrap ClassLoader before any untrusted classpath JARs are examined.\r
\r
2. 'PROHIBITED PACKAGE' ENFORCEMENT:\r
   - Inside 'ClassLoader.defineClass()', the JVM checks if the class name starts with 'java.'.\r
   - If a custom classloader attempts to define a class in the 'java.*' package, the JVM\r
     immediately throws 'java.lang.SecurityException: Prohibited package name: java.lang'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,L=[{question:"What exception is thrown if a custom ClassLoader attempts to define a class named 'java.lang.FakeString' via defineClass()?",shortAnswer:"java.lang.SecurityException: Prohibited package name: java.lang. The JVM strictly reserves the 'java.*' namespace for official JDK packages.",explanation:"Enforced directly in java.lang.ClassLoader.preDefineClass().",hint:"SecurityException: Prohibited package name: java.lang",level:"Intermediate",codeExample:"defineClass('java.lang.Fake', bytes) // Throws SecurityException!"},{question:"How does the Parent-Delegation model protect enterprise applications from malicious third-party dependencies?",shortAnswer:"By delegating requests upward, the JVM ensures that trusted core platform classes are always resolved from genuine JDK runtime images rather than compromised third-party JARs on the application classpath.",explanation:"Guarantees runtime sandbox integrity.",hint:"Always resolves foundational classes from trusted JDK images first.",level:"Beginner",codeExample:"Guarantees core JDK classes cannot be overridden by classpath JARs."}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_003 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM & ClassLoaders"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Security Benefits of Delegation: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Preventing Rogue java.lang.String Hijacking"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Protecting the JVM sandbox: why creating a custom package java.lang.String fails to execute due to Parent Delegation and SecurityManager constraints."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:y,title:"SecurityBenefitsDelegationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"JVM Architecture & ClassLoaders FAQs",questions:L})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:g,title:"Module 010_003 Topic 13: Security Benefits of Delegation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_003_topic13_security_benefits_delegation_note.txt"})}),e.jsx(r,{note:"What if a hacker writes their own malicious java.lang.String class with a back-door? Parent delegation stops them completely! The JVM delegates to Bootstrap loader, which always loads the genuine JDK String! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
 * Topic 14: Thread Context ClassLoaders (TCCL) - SPI & JDBC Dynamic Resolution\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jvm;\r
\r
public class ThreadContextClassLoadersDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: THREAD CONTEXT CLASSLOADERS (TCCL) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Inspecting Thread Context ClassLoader of current executing thread:\r
        ClassLoader tccl = Thread.currentThread().getContextClassLoader();\r
        System.out.println("1. Thread Context ClassLoader (TCCL) : " + tccl);\r
\r
        System.out.println("\\n>>> THE SERVICE PROVIDER INTERFACE (SPI) DILEMMA:");\r
        System.out.println("  - Problem: Core Java class (e.g. java.sql.DriverManager) is loaded by Bootstrap/Platform loader.");\r
        System.out.println("  - Bootstrap loader CANNOT see database drivers (e.g. com.mysql.cj.jdbc.Driver) on App classpath!");\r
        System.out.println("  - Solution: TCCL allows DriverManager to reach DOWN into the Application ClassLoader to load drivers!\\n");\r
\r
        // 2. Setting a custom TCCL for plugin thread execution:\r
        Thread worker = new Thread(() -> {\r
            ClassLoader workerTccl = Thread.currentThread().getContextClassLoader();\r
            System.out.println("2. Worker Thread running with TCCL: " + workerTccl.getClass().getSimpleName());\r
        });\r
        worker.setContextClassLoader(tccl);\r
        worker.start();\r
\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_003: JVM Architecture, ClassLoaders & Bytecode Execution\r
Topic 14: Thread Context ClassLoaders (TCCL)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS TCCL (Thread Context ClassLoader):\r
   - A ClassLoader assigned to a specific Thread via 'thread.setContextClassLoader()'.\r
   - Retrieved via 'Thread.currentThread().getContextClassLoader()'.\r
\r
2. WHY TCCL WAS INVENTED (The SPI Problem):\r
   - Standard delegation only allows child loaders to see classes loaded by parents.\r
   - When core JDK interfaces (loaded by Bootstrap) need to instantiate vendor implementations\r
     (loaded by AppClassLoader, like JDBC drivers or XML parsers), standard delegation fails.\r
   - TCCL breaks the hierarchy legitimately, allowing parent code to access child loaders.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"Why was the Thread Context ClassLoader (TCCL) introduced in Java?",shortAnswer:"To solve the Service Provider Interface (SPI) dilemma, allowing core JDK classes loaded by the Bootstrap ClassLoader (such as java.sql.DriverManager) to load vendor implementation classes located on the application classpath.",explanation:"Standard parent delegation only allows lookups upward, not downward.",hint:"Allows core JDK classes to load vendor implementations on the application classpath.",level:"Advanced",codeExample:"ClassLoader cl = Thread.currentThread().getContextClassLoader();"},{question:"What does Thread.currentThread().getContextClassLoader() default to for the main thread?",shortAnswer:"It defaults to the Application (System) ClassLoader.",explanation:"New threads inherit the context classloader from their creating parent thread.",hint:"The Application (System) ClassLoader.",level:"Beginner",codeExample:"Thread.currentThread().getContextClassLoader() == ClassLoader.getSystemClassLoader()"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_003 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM & ClassLoaders"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Context ClassLoaders: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Thread.currentThread().getContextClassLoader()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Breaking parent delegation legitimately: how SPI (Service Provider Interface), JDBC, and JNDI locate third-party drivers using Context ClassLoaders."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:f,title:"ThreadContextClassLoadersDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"JVM Architecture & ClassLoaders FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:T,title:"Module 010_003 Topic 14: Thread Context ClassLoaders",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_003_topic14_thread_context_classloaders_note.txt"})}),e.jsx(r,{note:"Why does JDBC DriverManager (loaded by Bootstrap) need ContextClassLoader? Because Bootstrap loader cannot see MySQL drivers on your application classpath! Thread.currentThread().getContextClassLoader() lets core code reach down to load your drivers! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{N as T,w as a,D as b,P as c,M as d};
