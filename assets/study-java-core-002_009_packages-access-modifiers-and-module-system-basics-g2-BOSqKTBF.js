import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as a}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 002_009: Packages, Access Modifiers, JAR Packaging & Module System\r
 * Topic 10: Compiling and Running Packaged Java Files from Command Line ('javac -d .' & 'java')\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.packages;\r
\r
public class CommandLinePackagingCompilationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: COMPILING & RUNNING PACKAGED JAVA CODE (CLI) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. The '-d' (Destination) Flag with 'javac':");\r
        System.out.println("  Command: javac -d bin src/com/coderaccotax/academy/Main.java");\r
        System.out.println("  Effect : Automatically generates folder hierarchy 'bin/com/coderaccotax/academy/'");\r
        System.out.println("           and places 'Main.class' inside it!");\r
        System.out.println();\r
        System.out.println(">>> 2. Running Packaged Bytecode with 'java':");\r
        System.out.println("  Command: java -cp bin com.coderaccotax.academy.Main");\r
        System.out.println("  Rules  :");\r
        System.out.println("    ✔ '-cp bin' specifies the root classpath folder.");\r
        System.out.println("    ✔ MUST use the Fully Qualified Class Name ('com.coderaccotax.academy.Main').");\r
        System.out.println("    X Do NOT use slashes ('com/coderaccotax/academy/Main') or '.class' extension!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_009: Packages, Access Modifiers & Module System\r
Topic 10: Compiling & Running Packaged Code\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMMAND LINE PACKAGING WORKFLOW:\r
   - Compilation : 'javac -d bin src/com/company/App.java'\r
   - Execution   : 'java -cp bin com.company.App'\r
   - Always run using the Fully Qualified Class Name from the root classpath.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What is the purpose of the '-d' flag when running the 'javac' compiler on packaged Java files?",shortAnswer:"The '-d <directory>' flag tells javac to automatically create the package directory structure (e.g. 'com/company/app/') inside the specified target folder and place the compiled '.class' files in their correct folder hierarchy.",explanation:"Without '-d', javac simply outputs the .class file in the current folder without creating package folders.",hint:"Automatically creates package folder hierarchies for compiled .class files.",level:"Beginner",codeExample:`javac -d out src/com/app/Main.java
java -cp out com.app.Main`}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_009 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"CLI Tooling"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Compiling & Running Packaged Java Files: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"javac -d"})," & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java -cp"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master terminal build workflows: using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"javac -d"})," for automatic package directory creation and running fully qualified class names via classpath flags."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:s,title:"CommandLinePackagingCompilationDemo.java",highlightLines:[7,14,15,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"CLI Packaging FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 002_009 Topic 10: CLI Packaging Compilation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_009_topic10_cli_packaging_note.txt"})}),e.jsx(r,{note:"Never cd into the package folder and type 'java Main'! Always stay in the root folder, set -cp bin, and run 'com.coderaccotax.Main'. That is how real JVM servers execute code! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_009: Packages, Access Modifiers, JAR Packaging & Module System\r
 * Topic 11: Creating and Executing JAR (Java Archive) Files Using 'jar' Tool\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.packages;\r
\r
public class JarPackagingToolingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: CREATING & EXECUTING JAR (JAVA ARCHIVE) FILES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> What is a JAR File?");\r
        System.out.println("  - A JAR (Java Archive) is a compressed ZIP archive containing compiled .class files,");\r
        System.out.println("    resources (images, XML, properties), and metadata.");\r
        System.out.println();\r
        System.out.println(">>> Essential JAR CLI Commands:");\r
        System.out.println("  1. Create Executable JAR:");\r
        System.out.println("     jar --create --file academy-app.jar --main-class com.coderaccotax.Main -C bin .");\r
        System.out.println("     (or legacy flags: jar cfe academy-app.jar com.coderaccotax.Main -C bin .)");\r
        System.out.println();\r
        System.out.println("  2. Run Executable JAR:");\r
        System.out.println("     java -jar academy-app.jar");\r
        System.out.println();\r
        System.out.println("  3. Inspect Contents of a JAR:");\r
        System.out.println("     jar --list --file academy-app.jar (or: jar tf academy-app.jar)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_009: Packages, Access Modifiers & Module System\r
Topic 11: JAR Packaging & Execution\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JAR TOOL SYNTAX:\r
   - Create: 'jar cfe app.jar com.company.Main -C bin .'\r
   - List  : 'jar tf app.jar'\r
   - Extract: 'jar xf app.jar'\r
   - Run   : 'java -jar app.jar'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What is a JAR file in Java and how do you execute an executable JAR from the terminal?",shortAnswer:"A JAR (Java Archive) is a zip-compressed package of compiled .class files, resources, and manifest metadata. You execute an executable JAR using the command: 'java -jar app.jar'.",explanation:"The JAR must contain a MANIFEST.MF file declaring the 'Main-Class' entry.",hint:"ZIP-compressed archive of bytecode; executed via 'java -jar filename.jar'.",level:"Beginner",codeExample:`jar cfe app.jar com.company.Main -C bin .
java -jar app.jar`}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_009 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Deployment Packaging"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creating & Executing JAR (Java Archive) Files Using the ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"jar"})," Tool"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how to bundle enterprise applications into self-contained, executable JAR files: packaging bytecode, embedding metadata, and running with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"java -jar"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:c,title:"JarPackagingToolingDemo.java",highlightLines:[7,15,18,22]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"JAR Packaging FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 002_009 Topic 11: JAR Packaging & Execution",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_009_topic11_jar_packaging_note.txt"})}),e.jsx(r,{note:"A JAR file is just a zip file with a manifest! When you deliver software to a client or upload a microservice to Docker, you package it as an executable JAR. — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 002_009: Packages, Access Modifiers, JAR Packaging & Module System\r
 * Topic 12: Understanding the MANIFEST.MF File & the 'Main-Class' Entry\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.packages;\r
\r
public class ManifestFileStructureDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: UNDERSTANDING MANIFEST.MF & Main-Class - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> What is META-INF/MANIFEST.MF?");\r
        System.out.println("  - A special header metadata file located at the root of every JAR file.");\r
        System.out.println("  - Key-value header pairs configuring JVM runtime parameters.");\r
        System.out.println();\r
        System.out.println(">>> Sample MANIFEST.MF Anatomy:");\r
        System.out.println("  Manifest-Version: 1.0");\r
        System.out.println("  Created-By: 21.0.2 (Oracle Corporation)");\r
        System.out.println("  Main-Class: com.coderaccotax.academy.admissions.ApplicationLauncher");\r
        System.out.println("  Class-Path: lib/mysql-connector-j-8.3.0.jar lib/lombok.jar");\r
        System.out.println();\r
        System.out.println(">>> CRITICAL SYNTAX RULE:");\r
        System.out.println("  - Every MANIFEST.MF file MUST end with an empty NEWLINE (CRLF/LF)!");\r
        System.out.println("  - If the trailing newline is missing, javac ignores the last line (e.g. Main-Class)!\\n");\r
\r
        System.out.println("==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_009: Packages, Access Modifiers & Module System\r
Topic 12: MANIFEST.MF Structure & Main-Class\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MANIFEST.MF RULES:\r
   - Located at: 'META-INF/MANIFEST.MF' inside the JAR.\r
   - 'Main-Class: com.company.Main' → Entry point.\r
   - 'Class-Path: lib/a.jar lib/b.jar' → Dependency bundle.\r
   - Trailing newline is MANDATORY.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What is the role of the 'Main-Class' entry in the 'META-INF/MANIFEST.MF' file?",shortAnswer:"The 'Main-Class' entry designates the entry point (the fully qualified class containing 'public static void main(String[] args)') to be executed when the JAR is launched via 'java -jar app.jar'.",explanation:"Also requires an empty trailing newline at the end of the manifest file.",hint:"Specifies the entry-point class for 'java -jar' execution.",level:"Beginner",codeExample:`Main-Class: com.coderaccotax.Main
`}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_009 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Manifest Configuration"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Understanding the ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"MANIFEST.MF"})," File & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Main-Class"})," Entry"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how JVM archives configure entry points: header attributes, classpath referencing, and avoiding the infamous missing-newline bug."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:u,title:"ManifestFileStructureDemo.java",highlightLines:[7,16,17,18,22]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"MANIFEST.MF FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:x,title:"Module 002_009 Topic 12: MANIFEST.MF Structure",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_009_topic12_manifest_note.txt"})}),e.jsx(r,{note:"If your JAR fails with 'no main manifest attribute in app.jar', 99% of the time you forgot to add an empty newline at the end of MANIFEST.MF! Always hit enter at the end of the file. — Sukanta Hui"})]})}const J=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 002_009: Packages, Access Modifiers, JAR Packaging & Module System\r
 * Topic 13: Introduction to Java 9 Platform Module System (JPMS / Project Jigsaw)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.packages;\r
\r
public class Java9ModuleSystemOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: JAVA 9 MODULE SYSTEM (JPMS / PROJECT JIGSAW) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> The 3 Historical Problems of Classpath (Before Java 9):");\r
        System.out.println("  1. 'JAR HELL' / Classpath Hell: Silent runtime NoClassDefFoundError crashes.");\r
        System.out.println("  2. Weak Encapsulation: If a class was 'public', every JAR on classpath could access its internals!");\r
        System.out.println("  3. Monolithic rt.jar: JDK runtime was huge (60MB+), impossible to run on small IoT devices.");\r
        System.out.println();\r
        System.out.println(">>> The Java 9 JPMS Solution (Project Jigsaw):");\r
        System.out.println("  ✔ Modular JDK: JDK split into ~90 modular chunks (java.base, java.sql, java.net.http, etc.).");\r
        System.out.println("  ✔ Reliable Configuration: Missing dependencies are caught during STARTUP, not runtime.");\r
        System.out.println("  ✔ Strong Encapsulation: Public classes are HIDDEN unless explicitly exported in 'module-info.java'!");\r
        System.out.println("  ✔ Custom JREs: Create ultra-lightweight 20MB microservice images using 'jlink' tool!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_009: Packages, Access Modifiers & Module System\r
Topic 13: Java 9 Platform Module System (JPMS)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JPMS ARCHITECTURE:\r
   - Module = Packages + Resources + module-info.java metadata.\r
   - Root Module: 'java.base' (automatically required by all modules).\r
   - Tooling: 'jlink' (create custom lightweight runtime images).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,j=[{question:"What major problems did the Java 9 Module System (JPMS / Project Jigsaw) solve in enterprise Java?",shortAnswer:"1. Eliminated 'Classpath Hell' by validating dependencies at boot time. 2. Introduced Strong Encapsulation (public classes are private to the module unless exported). 3. Modularized the monolithic JDK (rt.jar) enabling custom minimal runtimes via 'jlink'.",explanation:"JPMS is the most significant architectural evolution of the Java platform since Java 5.",hint:"Solves classpath hell, enforces strong encapsulation, and enables minimal jlink runtimes.",level:"Intermediate",codeExample:"// module com.company.app { requires java.sql; }"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_009 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Modern Java Architecture"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Introduction to Java 9 Platform Module System (JPMS / Project Jigsaw)"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understand the greatest architectural evolution in modern Java: ending classpath hell, modularizing the JDK, and introducing strong encapsulation across module boundaries."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:g,title:"Java9ModuleSystemOverviewDemo.java",highlightLines:[7,14,15,16,20,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Java 9 JPMS FAQs",questions:j})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:f,title:"Module 002_009 Topic 13: JPMS Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_009_topic13_jpms_note.txt"})}),e.jsx(r,{note:"Before Java 9, rt.jar was a massive 60MB monolith containing everything from CORBA to Swing. Java 9 broke it into clean modules, allowing us to build tiny 20MB microservices for Docker! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 002_009: Packages, Access Modifiers, JAR Packaging & Module System\r
 * Topic 14: module-info.java Syntax: 'module', 'requires', 'exports', 'opens'\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.packages;\r
\r
public class ModuleDescriptorSyntaxDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: module-info.java DESCRIPTOR SYNTAX - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> The 4 Core Directives in 'module-info.java':");\r
        System.out.println();\r
        System.out.println("  1. 'module <module.name> { ... }'");\r
        System.out.println("     Declares a named module.");\r
        System.out.println();\r
        System.out.println("  2. 'requires <module.name>;'");\r
        System.out.println("     Declares a DEPENDENCY on another module (e.g. 'requires java.sql;').");\r
        System.out.println();\r
        System.out.println("  3. 'exports <package.name>;'");\r
        System.out.println("     EXPOSES all public types in that package to other modules.");\r
        System.out.println("     (Unexported packages remain STRICTLY PRIVATE inside the module!).");\r
        System.out.println();\r
        System.out.println("  4. 'opens <package.name>;'");\r
        System.out.println("     Permits runtime DEEP REFLECTION (e.g. for Spring Boot / Hibernate / Jackson).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,M=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_009: Packages, Access Modifiers & Module System\r
Topic 14: module-info.java Syntax & Directives\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE DIRECTIVES CHEATSHEET:\r
   - 'requires M;'        → Module depends on M.\r
   - 'requires transitive M;' → Anyone requiring this module also gets M.\r
   - 'exports P;'         → Package P public types accessible to callers.\r
   - 'exports P to M1, M2;' → Qualified export to specific modules only.\r
   - 'opens P;'           → Opens package P for runtime reflection.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:"What is the difference between 'exports' and 'opens' in a 'module-info.java' descriptor?",shortAnswer:"'exports' makes public classes in the package accessible at both compile-time and runtime. 'opens' allows runtime deep reflection (including private field access) by frameworks like Spring Boot or Jackson without exposing compile-time access.",explanation:"If you don't 'open' a package, reflection frameworks like Hibernate will fail with an IllegalAccessException.",hint:"'exports' for compile-time public API; 'opens' for runtime reflection by frameworks.",level:"Advanced",codeExample:"module com.app { exports com.app.api; opens com.app.model to spring.core; }"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_009 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"JPMS Directives"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-purple-400 font-mono",children:"module-info.java"})," Syntax: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"requires"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"exports"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"opens"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the configuration grammar of Java 9 module descriptors: declaring dependency graphs with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"requires"}),", exposing APIs with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"exports"}),", and granting reflection with ",e.jsx("code",{className:"text-amber-300 font-mono",children:"opens"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:b,title:"ModuleDescriptorSyntaxDemo.java",highlightLines:[7,14,17,20,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"module-info.java FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:M,title:"Module 002_009 Topic 14: module-info.java Directives",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_009_topic14_module_info_note.txt"})}),e.jsx(r,{note:"If you are using Spring Boot or Jackson to convert objects to JSON, always remember to 'opens com.app.model;' in your module-info so Jackson can reflectively inspect your fields! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{E as T,C as a,J as b,P as c,w as d};
