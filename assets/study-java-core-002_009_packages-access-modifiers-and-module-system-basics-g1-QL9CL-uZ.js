import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as a}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as s,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 002_009: Packages, Access Modifiers, JAR Packaging & Module System\r
 * Topic 5: Resolving Class Name Ambiguity with Duplicate Names (java.util.Date vs java.sql.Date)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.packages;\r
\r
// If you write both:\r
// import java.util.Date;\r
// import java.sql.Date;\r
// -> COMPILE ERROR: "Date is already defined in a single-type import"\r
\r
// RESOLUTION STRATEGY:\r
// 1. Import one (or neither) and use the Fully Qualified Class Name (FQCN) for the other!\r
import java.util.Date; // Primary utility Date\r
\r
public class ResolvingClassNameAmbiguityDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: RESOLVING CLASS NAME AMBIGUITY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Using imported simple name for java.util.Date:\r
        Date utilDate = new Date();\r
        System.out.println("  [java.util.Date] Current Timestamp: " + utilDate);\r
\r
        // 2. Using Fully Qualified Name (FQCN) for conflicting java.sql.Date:\r
        java.sql.Date sqlDate = new java.sql.Date(System.currentTimeMillis());\r
        System.out.println("  [java.sql.Date]  SQL Database Date: " + sqlDate);\r
\r
        System.out.println("\\n>>> Ambiguity Resolution Rules:");\r
        System.out.println("  - An explicit single-type import wins over wildcard imports.");\r
        System.out.println("  - When 2 conflicting classes must be used in the same method, use the FQCN for at least one!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_009: Packages, Access Modifiers & Module System\r
Topic 5: Resolving Class Name Ambiguity\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. AMBIGUITY RESOLUTION RULES:\r
   - Same simple name from 2 packages cannot both be imported explicitly.\r
   - Solution: Use Fully Qualified Class Name (FQCN): 'packageName.ClassName'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,c=[{question:"How do you resolve a naming conflict when you need to use two classes with the same simple name (e.g. 'java.util.Date' and 'java.sql.Date') in the same Java file?",shortAnswer:"Import one of the classes (or neither) and refer to the other class using its Fully Qualified Class Name (FQCN), such as 'java.sql.Date sqlDate = new java.sql.Date(...);'.",explanation:"This eliminates all compiler ambiguity.",hint:"Use Fully Qualified Class Name (FQCN) for the conflicting type.",level:"Beginner",codeExample:`Date d1 = new Date();
java.sql.Date d2 = new java.sql.Date(ms);`}];function o(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_009 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Collision Resolution"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Resolving Class Name Ambiguity: ",e.jsx("code",{className:"text-sky-300 font-mono",children:"java.util.Date"})," vs ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"java.sql.Date"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how to resolve duplicate class name collisions cleanly using Fully Qualified Class Names (FQCN) and priority import precedence."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:r,title:"ResolvingClassNameAmbiguityDemo.java",highlightLines:[15,23,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Class Ambiguity FAQs",questions:c})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:i,title:"Module 002_009 Topic 5: Resolving Class Ambiguity",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_009_topic5_ambiguity_note.txt"})}),e.jsx(n,{note:"When working with JDBC and collections together, you often need both Dates. Keep util.Date imported and write java.sql.Date explicitly for database queries! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:o},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 002_009: Packages, Access Modifiers, JAR Packaging & Module System\r
 * Topic 6: The Default Package and Why Production Code Must Never Use It\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.packages;\r
\r
public class DefaultPackageRisksDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: THE DEFAULT PACKAGE & PRODUCTION HAZARDS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> What is the 'Default Package'?");\r
        System.out.println("  - When a .java file omits the 'package' statement entirely, it belongs to the unnamed 'default package'.");\r
        System.out.println();\r
        System.out.println(">>> 4 Critical Reasons Why Production Code Must NEVER Use the Default Package:");\r
        System.out.println("  1. UNIMPORTABLE: Classes inside named packages CANNOT import classes from the default package!");\r
        System.out.println("  2. COLLISION RISK: Instant name clashes in enterprise JAR dependencies.");\r
        System.out.println("  3. JPMS INCOMPATIBILITY: Java 9+ Modules strictly forbid exporting the default package.");\r
        System.out.println("  4. FRAMEWORK FAILURES: Spring Boot, Hibernate, and JPA scanner tools require named packages.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_009: Packages, Access Modifiers & Module System\r
Topic 6: The Default Package Risks\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DEFAULT PACKAGE HAZARDS:\r
   - Created when 'package ...' statement is omitted.\r
   - Classes in named packages CANNOT import or use default package classes.\r
   - Incompatible with Java 9 Modules, Spring Boot, and Maven builds.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"Why can't classes in a named package import a class from the default (unnamed) package?",shortAnswer:"Java syntax does not support importing from an unnamed package ('import ClassName' is invalid syntax). Therefore, classes placed in the default package are invisible and inaccessible to all packaged code.",explanation:"Production Java applications must always declare explicit package names.",hint:"Cannot import classes from the default package into packaged code.",level:"Intermediate",codeExample:"// Always declare: package com.company.app;"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_009 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Production Best Practices"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"The Default Package & Why Production Code Must NEVER Use It"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn why omitting the package statement creates unimportable legacy code, breaks Spring Boot component scanning, and violates Java 9 Module System standards."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:l,title:"DefaultPackageRisksDemo.java",highlightLines:[7,14,18,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Default Package FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:d,title:"Module 002_009 Topic 6: Default Package Risks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_009_topic6_default_package_note.txt"})}),e.jsx(n,{note:"Never omit the package statement in real projects! If a class is in the default package, no other package can ever import it, making it completely useless for enterprise apps. — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 002_009: Packages, Access Modifiers, JAR Packaging & Module System\r
 * Topic 7: The 4 Access Modifiers Deep Dive (private, default, protected, public)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.packages;\r
\r
public class FourAccessModifiersDeepDiveDemo {\r
\r
    public static class EncapsulatedAccount {\r
        // 1. private: Accessible ONLY inside this class\r
        private String secretAtmPin = "4432";\r
\r
        // 2. default (package-private): Accessible inside SAME package only (no keyword)\r
        String branchCity = "Barrackpore";\r
\r
        // 3. protected: Accessible in SAME package + SUBCLASSES in ANY package\r
        protected double accountBalance = 75000.0;\r
\r
        // 4. public: Accessible EVERYWHERE in the JVM universe\r
        public String accountHolderName = "Swadeep Paul";\r
\r
        public void printInternalAccess() {\r
            System.out.println("  [SAME CLASS ALL ACCESS]:");\r
            System.out.printf("    private PIN: %s | default Branch: %s | protected Balance: ₹%.2f | public Name: %s\\n",\r
                    secretAtmPin, branchCity, accountBalance, accountHolderName);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: THE 4 ACCESS MODIFIERS IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        EncapsulatedAccount acc = new EncapsulatedAccount();\r
        acc.printInternalAccess();\r
\r
        System.out.println("\\n>>> Same Package Non-Subclass Access (Inside main):");\r
        System.out.println("  ✔ acc.branchCity (default)      : " + acc.branchCity);\r
        System.out.println("  ✔ acc.accountBalance (protected): ₹" + acc.accountBalance);\r
        System.out.println("  ✔ acc.accountHolderName (public): " + acc.accountHolderName);\r
        System.out.println("  X acc.secretAtmPin (private)    : COMPILE ERROR (Hidden inside class)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_009: Packages, Access Modifiers & Module System\r
Topic 7: The 4 Access Modifiers\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 4 ACCESS TIERS:\r
   - 'private'  : Same class only.\r
   - (default)  : Same class + same package.\r
   - 'protected': Same class + same package + subclasses in different packages.\r
   - 'public'   : Universal access across all packages.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"List the 4 Access Modifiers in Java in increasing order of visibility/accessibility.",shortAnswer:"1. private (Same Class only) < 2. default / package-private (Same Package) < 3. protected (Same Package + Subclasses in other packages) < 4. public (Anywhere).",explanation:"Default access has no keyword and is sometimes called package-private.",hint:"private < default < protected < public.",level:"Beginner",codeExample:"private int a; int b; protected int c; public int d;"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_009 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Encapsulation Pillars"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The 4 Access Modifiers Deep Dive: ",e.jsx("code",{className:"text-rose-400 font-mono",children:"private"}),", default, ",e.jsx("code",{className:"text-amber-400 font-mono",children:"protected"})," & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"public"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the four access tiers governing Java encapsulation: class isolation, package-private boundaries, subclass inheritance access, and universal public visibility."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:m,title:"FourAccessModifiersDeepDiveDemo.java",highlightLines:[12,15,18,21,34,35,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Access Modifiers FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:x,title:"Module 002_009 Topic 7: The 4 Access Modifiers",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_009_topic7_access_modifiers_note.txt"})}),e.jsx(n,{note:"Remember the four gates: Private stays inside the room, Default stays in the house (package), Protected travels to children in other houses, and Public is open to the entire street! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 002_009: Packages, Access Modifiers, JAR Packaging & Module System\r
 * Topic 8: Accessibility Matrix Table: Complete Scope Permutations\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.packages;\r
\r
public class AccessibilityMatrixTableDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: JAVA ACCESS MODIFIERS ACCESSIBILITY MATRIX - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("+---------------------------------+---------+---------+-----------+--------+");\r
        System.out.println("| Location / Relationship         | private | default | protected | public |");\r
        System.out.println("+---------------------------------+---------+---------+-----------+--------+");\r
        System.out.println("| Same Class                      |   YES   |   YES   |    YES    |  YES   |");\r
        System.out.println("| Same Package Subclass           |   NO    |   YES   |    YES    |  YES   |");\r
        System.out.println("| Same Package Non-Subclass       |   NO    |   YES   |    YES    |  YES   |");\r
        System.out.println("| Different Package Subclass      |   NO    |   NO    |    YES    |  YES   |");\r
        System.out.println("| Different Package Non-Subclass  |   NO    |   NO    |    NO     |  YES   |");\r
        System.out.println("+---------------------------------+---------+---------+-----------+--------+");\r
\r
        System.out.println("\\n>>> Crucial Observations:");\r
        System.out.println("  1. 'private' is strictly restricted to the enclosing top-level/inner class.");\r
        System.out.println("  2. 'default' (no modifier) stops right at the package boundary.");\r
        System.out.println("  3. 'protected' crosses the package boundary ONLY through INHERITANCE.");\r
        System.out.println("  4. 'public' has zero boundary restrictions.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_009: Packages, Access Modifiers & Module System\r
Topic 8: Accessibility Matrix Table\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
+---------------------------------+---------+---------+-----------+--------+\r
| Scope Scenario                  | private | default | protected | public |\r
+---------------------------------+---------+---------+-----------+--------+\r
| Same Class                      |   YES   |   YES   |    YES    |  YES   |\r
| Same Package Subclass           |   NO    |   YES   |    YES    |  YES   |\r
| Same Package Non-Subclass       |   NO    |   YES   |    YES    |  YES   |\r
| Different Package Subclass      |   NO    |   NO    |    YES    |  YES   |\r
| Different Package Non-Subclass  |   NO    |   NO    |    NO     |  YES   |\r
+---------------------------------+---------+---------+-----------+--------+\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"Which access modifier allows access from a subclass located in a DIFFERENT package, but denies access to non-subclasses in that different package?",shortAnswer:"The 'protected' access modifier.",explanation:"Protected members can be inherited and accessed through inheritance in foreign packages, but cannot be accessed via direct object reference by unrelated classes in that foreign package.",hint:"Protected allows foreign package access through inheritance only.",level:"Intermediate",codeExample:"// Different package subclass can access: super.protectedField"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_009 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Mastery Matrix"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Accessibility Matrix Table: Complete Scope Permutations"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the complete 5x4 Java accessibility matrix: visualizing exact visibility across same class, package peers, cross-package subclasses, and global callers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:b,title:"AccessibilityMatrixTableDemo.java",highlightLines:[14,15,16,17,18,19]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Accessibility Matrix FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:f,title:"Module 002_009 Topic 8: Accessibility Matrix Table",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_009_topic8_matrix_table_note.txt"})}),e.jsx(n,{note:"Print this table out and tape it above your desk! This 5x4 matrix is asked in every single Java interview from Google to TCS. — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),k=`/**\r
 * Java Core Tutorial - Module 002_009: Packages, Access Modifiers, JAR Packaging & Module System\r
 * Topic 9: The Nuances of 'protected' Access in Child Classes Across Packages\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.packages;\r
\r
public class ProtectedAccessNuancesDemo {\r
\r
    // Base class in package A (Simulated)\r
    public static class BankSecurityCore {\r
        protected String masterVaultKey = "BKP-VAULT-2026-KEY";\r
\r
        protected void openVault() {\r
            System.out.println("  [VAULT] Master vault unlocked via protected access: " + masterVaultKey);\r
        }\r
    }\r
\r
    // Subclass in package B (Simulated)\r
    public static class RegionalBranchManager extends BankSecurityCore {\r
        public void accessThroughInheritance() {\r
            // 1. VALID: Accessing inherited protected member on 'this' / 'super':\r
            System.out.println("  [VALID] Accessed via inheritance: " + this.masterVaultKey);\r
            super.openVault();\r
        }\r
\r
        public void accessThroughOtherObject(BankSecurityCore other) {\r
            // 2. ILLEGAL IN FOREIGN PACKAGE:\r
            // Attempting to access 'other.masterVaultKey' directly on a foreign parent reference\r
            // in a different package causes a COMPILE ERROR!\r
            // 'masterVaultKey has protected access in BankSecurityCore'\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: 'protected' ACCESS CROSS-PACKAGE NUANCES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        RegionalBranchManager mgr = new RegionalBranchManager();\r
        mgr.accessThroughInheritance();\r
\r
        System.out.println("\\n>>> The Subtle 'protected' Rule:");\r
        System.out.println("  - A subclass in a DIFFERENT package can access protected members ONLY through INHERITANCE (this/super).");\r
        System.out.println("  - It CANNOT access protected members through a parent reference ('parentObj.protectedField')!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_009: Packages, Access Modifiers & Module System\r
Topic 9: Nuances of 'protected' Access\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. 'protected' CROSS-PACKAGE RULE:\r
   - Allowed: Inside subclass via 'this.protectedField' or 'super.protectedMethod()'.\r
   - Disallowed: Accessing 'parentRef.protectedField' on an external parent object.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,N=[{question:"What is the subtle restriction when accessing a 'protected' member from a subclass located in a different package?",shortAnswer:"The foreign-package subclass can access the protected member ONLY through its own inherited reference ('this.field' or 'super.field'). It CANNOT access it through an explicit instance of the parent class ('Parent p = new Parent(); p.protectedField').",explanation:"This prevents foreign subclasses from tampering with instances of other sibling classes.",hint:"Accessible only via inheritance (this/super), not via parent object references.",level:"Advanced",codeExample:"// Valid: this.protectedMember; Invalid: parentObj.protectedMember;"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_009 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Advanced Encapsulation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Nuances of ",e.jsx("code",{className:"text-amber-400 font-mono",children:"protected"})," Access in Child Classes Across Packages"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Deep-dive into the most misunderstood access rule in Java: why foreign subclasses can access protected members via inheritance, but never through parent object references."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(a,{fileModule:k,title:"ProtectedAccessNuancesDemo.java",highlightLines:[12,14,21,23,27,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Protected Nuances FAQs",questions:N})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:A,title:"Module 002_009 Topic 9: Protected Access Nuances",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_009_topic9_protected_nuances_note.txt"})}),e.jsx(n,{note:"Protected means: 'My child can inherit my car, but my child cannot walk up to another person's car and unlock it with my keys!' — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{T,D as a,M as b,P as c,I as d};
