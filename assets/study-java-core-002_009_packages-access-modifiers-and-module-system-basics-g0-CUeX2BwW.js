import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as a}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 002_009: Packages, Access Modifiers, JAR Packaging & Module System\r
 * Topic 0: Why Packages Are Required: Namespace Collision Prevention & Organization\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.packages;\r
\r
public class WhyPackagesAreRequiredDemo {\r
\r
    // Namespace collision prevention:\r
    // Without packages, having two classes named 'Student' would crash the compilation!\r
    // With packages, we can have:\r
    // 1. com.coderaccotax.admissions.Student\r
    // 2. com.coderaccotax.examinations.Student\r
\r
    public static class PackageNamespaceExplanation {\r
        public void explainBenefits() {\r
            System.out.println("  [BENEFIT 1] Namespace Conflict Prevention: Multiple classes with same name can coexist.");\r
            System.out.println("  [BENEFIT 2] Modular Organization: Group related classes (e.g. controllers, services, models).");\r
            System.out.println("  [BENEFIT 3] Access Protection: Enables package-private (default) and protected encapsulation.");\r
            System.out.println("  [BENEFIT 4] Easy Maintenance: Matches directory layout on physical disk.");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHY PACKAGES ARE REQUIRED IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        PackageNamespaceExplanation explainer = new PackageNamespaceExplanation();\r
        explainer.explainBenefits();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_009: Packages, Access Modifiers & Module System\r
Topic 0: Why Packages Are Required\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PACKAGES ADVANTAGES:\r
   - Namespace management (no class name clashes).\r
   - Access control boundary (package-private).\r
   - Clean architectural structuring (layers: models, repositories, services).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What are the primary reasons packages are essential in Java application development?",shortAnswer:"1. Preventing namespace collisions (allowing duplicate class names in different packages). 2. Logical modular organization. 3. Providing package-level encapsulation (package-private visibility). 4. Simplifying software distribution and security.",explanation:"Packages correspond directly to folder directories in the file system.",hint:"Prevents naming collisions and organizes code modularly.",level:"Beginner",codeExample:"package com.company.project;"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_009 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Modular Architecture"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Why Packages Are Required: Namespace Collision Prevention & Organization"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover how Java packages structure codebases, prevent naming collisions, establish access control boundaries, and map directly to physical file directories."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:s,title:"WhyPackagesAreRequiredDemo.java",highlightLines:[7,16,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Why Packages Are Required FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 002_009 Topic 0: Why Packages Are Required",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_009_topic0_why_packages_note.txt"})}),e.jsx(r,{note:"Think of packages like folders in a library: without folders, thousands of books with the same name would get mixed up! Packages keep our Barrackpore project files organized and safe. — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 002_009: Packages, Access Modifiers, JAR Packaging & Module System\r
 * Topic 1: Creating Packages Using the 'package' Statement\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
// RULE 1: The 'package' statement MUST be the FIRST non-comment line in the source file!\r
package com.coderaccotax.academy.admissions;\r
\r
public class PackageDeclarationRulesDemo {\r
\r
    public static class EnrollmentApplicant {\r
        private String applicantName;\r
        private int applicationNumber;\r
\r
        public EnrollmentApplicant(String name, int number) {\r
            this.applicantName = name;\r
            this.applicationNumber = number;\r
        }\r
\r
        public void printBadge() {\r
            System.out.printf("  [ENROLLED] #%d: %s | Package: com.coderaccotax.academy.admissions\\n",\r
                    applicationNumber, applicantName);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE 'package' STATEMENT RULES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        EnrollmentApplicant applicant = new EnrollmentApplicant("Swadeep Paul", 202601);\r
        applicant.printBadge();\r
\r
        System.out.println("\\n>>> Rules of 'package' statement:");\r
        System.out.println("  1. Must appear before any 'import' or 'class' declaration.");\r
        System.out.println("  2. Only ONE 'package' statement is permitted per file.");\r
        System.out.println("  3. Directory structure on disk MUST match: com/coderaccotax/academy/admissions/");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_009: Packages, Access Modifiers & Module System\r
Topic 1: The 'package' Statement\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. 'package' STATEMENT RULES:\r
   - First non-comment line in file.\r
   - Max 1 package declaration per file.\r
   - Fully qualified class name becomes: 'packageName.ClassName'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Where must the 'package' statement be placed in a Java source file?",shortAnswer:"The 'package' statement MUST be the very first non-comment statement in the Java source file, preceding all 'import' statements and class/interface declarations.",explanation:"Placing any code or import before the package statement results in a compilation error.",hint:"Must be the first non-comment statement in the file.",level:"Beginner",codeExample:`package com.company.app;
import java.util.*;`}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_009 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Syntax Rules"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creating Packages Using the ",e.jsx("code",{className:"text-amber-400 font-mono",children:"package"})," Statement"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the exact positioning and syntax of the ",e.jsx("code",{className:"text-amber-300 font-mono",children:"package"})," keyword, and learn how it translates into physical directory hierarchies."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:l,title:"PackageDeclarationRulesDemo.java",highlightLines:[8,10,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Package Statement FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 002_009 Topic 1: package Statement Rules",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_009_topic1_package_statement_note.txt"})}),e.jsx(r,{note:"Always write 'package ...' at the very top of your file before anything else! If you put an import above it, the Java compiler will refuse to compile your code. — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 002_009: Packages, Access Modifiers, JAR Packaging & Module System\r
 * Topic 2: Reverse Domain Name Package Naming Convention\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.packages;\r
\r
public class ReverseDomainNamingConventionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: REVERSE DOMAIN NAME PACKAGE CONVENTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Why Java Uses Reverse Domain Names (e.g. com.company.project.module):");\r
        System.out.println("  1. Global Uniqueness: Internet domain names (like coderaccotax.com) are globally registered.");\r
        System.out.println("  2. Standard Hierarchical Breakdown:");\r
        System.out.println("     - 'com'                  -> Top-Level Domain (TLD)");\r
        System.out.println("     - 'coderaccotax'         -> Organization Name");\r
        System.out.println("     - 'academy'              -> Product / Department");\r
        System.out.println("     - 'admissions'           -> Specific Functional Layer / Subsystem");\r
        System.out.println();\r
        System.out.println("  3. Naming Rules & Conventions:");\r
        System.out.println("     ✔ Always all LOWERCASE (e.g. 'com.coderaccotax', NOT 'com.CoderAccoTax')");\r
        System.out.println("     ✔ Cannot contain Java keywords (e.g. 'com.coderaccotax.int' -> ILLEGAL!)");\r
        System.out.println("     ✔ Replace hyphens with underscores if necessary.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_009: Packages, Access Modifiers & Module System\r
Topic 2: Reverse Domain Name Conventions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. REVERSE DOMAIN CONVENTION:\r
   - 'com.organization.project.layer'\r
   - Strictly all lowercase.\r
   - Prevents clashes in Maven/Gradle distributed libraries.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"Why does standard Java convention recommend using Reverse Domain Names (e.g. 'com.company.project') for packages?",shortAnswer:"Because internet domain names are globally unique, reversing the domain name (e.g. 'com.google', 'org.apache', 'com.coderaccotax') guarantees that your package names will never clash with packages developed by other organizations worldwide.",explanation:"All package names should be written in lowercase to avoid conflicts with class names.",hint:"Guarantees global uniqueness across all software organizations worldwide.",level:"Beginner",codeExample:"package com.coderaccotax.javatutorial;"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_009 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Naming Conventions"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Reverse Domain Name Package Naming Convention"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn why international Java standards enforce reverse domain prefixes (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"com.company.project"}),"): guaranteeing worldwide namespace uniqueness across open-source ecosystems."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:u,title:"ReverseDomainNamingConventionDemo.java",highlightLines:[7,14,15,16,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Reverse Domain Naming FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:x,title:"Module 002_009 Topic 2: Reverse Domain Conventions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_009_topic2_reverse_domain_note.txt"})}),e.jsx(r,{note:"If Coder & AccoTax owns 'coderaccotax.com', our package starts with 'com.coderaccotax'. This guarantees our libraries will never clash with Oracle, Google, or Apache! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 002_009: Packages, Access Modifiers, JAR Packaging & Module System\r
 * Topic 3: Importing Packages and Classes Using 'import' Statements\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.packages;\r
\r
// 1. Explicit Single-Class Import (Recommended for clarity):\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
// 2. java.lang package is AUTOMATICALLY imported by the compiler in every Java file!\r
// (e.g. String, System, Math, Object, Integer are always available without import)\r
\r
public class ImportingPackagesSyntaxDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: IMPORTING PACKAGES IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Using imported types directly without typing 'java.util.ArrayList':\r
        List<String> trainees = new ArrayList<>();\r
        trainees.add("Swadeep Paul (Barrackpore)");\r
        trainees.add("Tuhina Das (Naihati)");\r
        trainees.add("Debangshu Mukherjee (Shyamnagar)");\r
\r
        System.out.println(">>> Enrolled Trainees List:");\r
        for (String t : trainees) {\r
            System.out.println("  -> " + t);\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_009: Packages, Access Modifiers & Module System\r
Topic 3: The 'import' Statement\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. 'import' STATEMENT RULES:\r
   - Placed after 'package' and before 'class'.\r
   - 'java.lang.*' is automatically imported into every Java file.\r
   - Same package classes do NOT need an import statement.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What is the role of the 'import' statement in Java, and which package is imported automatically by default?",shortAnswer:"The 'import' statement brings classes from other packages into the current compilation scope so you can refer to them by their simple class names rather than fully qualified names. The 'java.lang' package is imported automatically into every Java file.",explanation:"Without 'import java.util.List', you would have to write 'java.util.List list = new java.util.ArrayList();'.",hint:"Enables using simple class names; java.lang is imported automatically.",level:"Beginner",codeExample:"import java.util.List; // java.lang.* is automatic"}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_009 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Scope Importation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Importing Packages & Classes Using ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"import"})," Statements"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"import"})," statements bring foreign package types into scope, and discover why ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"java.lang"})," is universally auto-imported."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:h,title:"ImportingPackagesSyntaxDemo.java",highlightLines:[7,10,11,22,23]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Import Statements FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:f,title:"Module 002_009 Topic 3: import Statements",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_009_topic3_import_statements_note.txt"})}),e.jsx(r,{note:"Import statements do not copy code or slow down your program at runtime; they simply tell the compiler: 'When I type List, I mean java.util.List!' — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 002_009: Packages, Access Modifiers, JAR Packaging & Module System\r
 * Topic 4: Explicit Class Import vs Wildcard Import (import java.util.*) Performance Myths\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.packages;\r
\r
// Wildcard Import (On-Demand Import):\r
import java.util.*;\r
\r
public class ExplicitVsWildcardImportDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: EXPLICIT VS WILDCARD IMPORT PERFORMANCE MYTHS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> list = new ArrayList<>();\r
        Map<String, Integer> map = new HashMap<>();\r
\r
        list.add("Barrackpore Hub");\r
        map.put("TraineeCount", 45);\r
\r
        System.out.println(">>> THE MYTH: 'Wildcard imports (import java.util.*) slow down runtime performance!'");\r
        System.out.println(">>> THE TRUTH: FALSE! ZERO runtime impact!");\r
        System.out.println("  1. In compiled .class bytecode, ALL class references are converted to");\r
        System.out.println("     fully qualified binary names (e.g. 'java/util/ArrayList').");\r
        System.out.println("  2. The JVM does NOT load unused classes from the package into memory.");\r
        System.out.println("  3. Only the compiler spends microseconds matching class names during javac.");\r
        System.out.println("  4. BEST PRACTICE: Use explicit imports to avoid naming conflicts and improve readability.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_009: Packages, Access Modifiers & Module System\r
Topic 4: Explicit vs Wildcard Imports\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WILDCARD IMPORT FACTS:\r
   - 'import java.util.*' imports types in that package on-demand.\r
   - It does NOT import sub-packages (e.g. 'java.util.concurrent' is NOT imported).\r
   - Bytecode contains exact fully qualified class names (Zero runtime difference).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,j=[{question:"Does using a wildcard import ('import java.util.*') slow down application execution at runtime?",shortAnswer:"No! Wildcard imports have ZERO impact on runtime execution speed or memory footprint. In bytecode, javac translates every class into its fully qualified name. Unused classes in the package are never loaded by the JVM.",explanation:"Explicit imports are preferred primarily for readability and collision prevention, not performance.",hint:"Zero runtime impact; bytecode always uses fully qualified class names.",level:"Intermediate",codeExample:"import java.util.*; // Compiled bytecode uses exact classes only"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_009 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Performance Myths"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Explicit Class Import vs Wildcard Import (",e.jsx("code",{className:"text-amber-400 font-mono",children:"import java.util.*"}),")"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Debunk the classic performance myth: why wildcard imports have zero runtime cost in compiled bytecode, and why explicit imports remain best practice for code clarity."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:v,title:"ExplicitVsWildcardImportDemo.java",highlightLines:[8,15,16,21,23]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Import Myths FAQs",questions:j})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:S,title:"Module 002_009 Topic 4: Explicit vs Wildcard Imports",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_009_topic4_wildcard_imports_note.txt"})}),e.jsx(r,{note:"Wildcard imports don't slow down the JVM! However, we use explicit imports in professional teams so anyone reading the code knows exactly which package every class comes from. — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{E as T,I as a,P as b,M as c,R as d};
