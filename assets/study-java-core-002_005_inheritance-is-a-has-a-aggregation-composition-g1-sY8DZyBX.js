import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
 * Topic 5: The Ultimate Root of Java Class Hierarchy: java.lang.Object\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.inheritance;\r
\r
public class ObjectClassRootHierarchyDemo {\r
\r
    // Implicitly extends java.lang.Object\r
    public static class TraineeRecord {\r
        private String name;\r
        private int roll;\r
\r
        public TraineeRecord(String name, int roll) {\r
            this.name = name;\r
            this.roll = roll;\r
        }\r
\r
        @Override\r
        public String toString() {\r
            return String.format("TraineeRecord[Name='%s', Roll=%d]", name, roll);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: java.lang.Object AS ULTIMATE ROOT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        TraineeRecord swadeep = new TraineeRecord("Swadeep Paul", 101);\r
\r
        System.out.println(">>> 1. Verifying that TraineeRecord is an instance of Object:");\r
        System.out.println("  swadeep instanceof Object? " + (swadeep instanceof Object));\r
\r
        System.out.println("\\n>>> 2. Calling inherited Object methods:");\r
        System.out.println("  Class: " + swadeep.getClass().getName());\r
        System.out.println("  HashCode: " + Integer.toHexString(swadeep.hashCode()));\r
        System.out.println("  Custom toString(): " + swadeep.toString());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
Topic 5: java.lang.Object as the Cosmic Root\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. java.lang.Object FUNDAMENTALS:\r
   - Root of all classes in Java.\r
   - Automatically extended if no 'extends' clause is present.\r
   - Provides universal methods: toString(), equals(), hashCode(), getClass().\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What is the role of 'java.lang.Object' in the Java class hierarchy?",shortAnswer:"'java.lang.Object' is the cosmic root superclass of every single class in Java. If a class does not explicitly extend another class, the compiler automatically adds 'extends Object'.",explanation:"It supplies 11 core methods (e.g. toString(), equals(), hashCode(), getClass(), clone(), wait(), notify()) to all objects in the Java universe.",hint:"The root superclass of all Java classes providing 11 fundamental methods.",level:"Beginner",codeExample:"Object obj = new Trainee(); // Always valid"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_005 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Cosmic Superclass"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Ultimate Root of Java Class Hierarchy: ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"java.lang.Object"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn why every class in Java directly or indirectly inherits from ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"Object"})," and how universal contract methods govern object behavior."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:i,title:"ObjectClassRootHierarchyDemo.java",highlightLines:[12,19,31,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"java.lang.Object FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 002_005 Topic 5: java.lang.Object Root",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_005_topic5_object_root_note.txt"})}),e.jsx(r,{note:"Every class you ever create in Java is a child of java.lang.Object! It gives every object its passport, its toString(), its hashCode(), and its equals() method. — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
 * Topic 6: What is Inherited and What is NOT Inherited\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.inheritance;\r
\r
public class InheritanceScopeRulesDemo {\r
\r
    public static class BaseAccount {\r
        public String publicNotice = "Welcome to AccoTax Bank";\r
        protected double balance = 50000.0;\r
        String packageBranch = "Barrackpore Main";\r
        private String secretPin = "9876"; // NOT INHERITED / NOT DIRECTLY ACCESSIBLE\r
\r
        public BaseAccount() {\r
            System.out.println("  [BASE CONSTRUCTOR] BaseAccount initialized.");\r
        }\r
\r
        // Public getter to access private parent state\r
        public String getSecretPinMasked() {\r
            return "****";\r
        }\r
    }\r
\r
    public static class SavingsAccount extends BaseAccount {\r
        // Constructors are NOT inherited; Child must declare its own\r
        public SavingsAccount() {\r
            super(); // Parent constructor executed via super()\r
        }\r
\r
        public void printAccessibleFields() {\r
            System.out.println("  -> publicNotice: " + publicNotice); // Accessible\r
            System.out.println("  -> balance: ₹" + balance);         // Accessible\r
            System.out.println("  -> packageBranch: " + packageBranch); // Accessible (same package)\r
            // System.out.println(secretPin); // COMPILE ERROR: private field is NOT directly accessible!\r
            System.out.println("  -> Masked PIN (via public getter): " + getSecretPinMasked());\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: WHAT IS INHERITED VS NOT INHERITED - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        SavingsAccount acc = new SavingsAccount();\r
        acc.printAccessibleFields();\r
\r
        System.out.println("\\n>>> Summary of Inheritance Rules:");\r
        System.out.println("  ✔ INHERITED: public, protected, and package-private members (in same pkg)");\r
        System.out.println("  X NOT INHERITED: private members (accessible only via public getters/setters)");\r
        System.out.println("  X NOT INHERITED: Constructors (invoked via super(), never inherited)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
Topic 6: What is Inherited vs What is NOT Inherited\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INHERITANCE VISIBILITY MATRIX:\r
   - public & protected: ALWAYS inherited and directly accessible.\r
   - default (package-private): Inherited ONLY if subclass is in same package.\r
   - private: NOT directly accessible by name (must use public getters).\r
   - constructors: NEVER inherited (must be invoked via super()).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What class members are NOT inherited by subclasses in Java?",shortAnswer:"1. Private members (fields/methods are physically present in the object but not directly accessible by name in the subclass). 2. Constructors (never inherited, only invoked via super()).",explanation:"Subclasses must define their own constructors and use getters/setters to interact with private superclass state.",hint:"Private members and constructors are NOT inherited.",level:"Beginner",codeExample:"// private int secret; // Child cannot access directly by name"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_005 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Encapsulation Boundaries"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"What is Inherited and What is NOT Inherited in Java"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn the precise visibility boundaries of Java inheritance: accessible members, private encapsulation shields, and why constructors are never inherited."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:l,title:"InheritanceScopeRulesDemo.java",highlightLines:[12,13,14,15,29,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"What is Inherited FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 002_005 Topic 6: Inherited Members Scope",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_005_topic6_scope_rules_note.txt"})}),e.jsx(r,{note:"Private variables remain strictly inside the parent class. If the child wants to read them, provide a public or protected getter! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
 * Topic 7: Constructor Execution Sequence in an Inheritance Hierarchy\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.inheritance;\r
\r
public class ConstructorHierarchyExecutionSequenceDemo {\r
\r
    // Grandparent Class\r
    public static class GrandParent {\r
        public GrandParent() {\r
            System.out.println("  [1] GrandParent Constructor: Foundation established.");\r
        }\r
    }\r
\r
    // Parent Class\r
    public static class Parent extends GrandParent {\r
        public Parent() {\r
            // Implicit super() invokes GrandParent()\r
            System.out.println("  [2] Parent Constructor: Intermediate tier configured.");\r
        }\r
    }\r
\r
    // Child Class\r
    public static class Child extends Parent {\r
        public Child() {\r
            // Implicit super() invokes Parent()\r
            System.out.println("  [3] Child Constructor: Final specialized instance ready!");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: CONSTRUCTOR EXECUTION SEQUENCE IN HIERARCHY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Instantiating Child object ('new Child()'):\\n");\r
        Child c = new Child();\r
\r
        System.out.println("\\n>>> Order of Execution Rule:");\r
        System.out.println("  Constructors execute Top-Down from Object -> GrandParent -> Parent -> Child!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
Topic 7: Constructor Execution Sequence in Hierarchy\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HIERARCHY CONSTRUCTOR DISPATCH:\r
   - Invocation order: Child → Parent → GrandParent (via super() calls).\r
   - Execution order: GrandParent → Parent → Child (bodies run top-down).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What is the exact execution order of constructors in an inheritance hierarchy?",shortAnswer:"Top-down from the highest ancestor (Object) down through each intermediate class to the most derived subclass.",explanation:"Each child constructor delegates to its parent via 'super()' before executing its own body.",hint:"Top-down: Object → GrandParent → Parent → Child.",level:"Beginner",codeExample:"// Execution order: GrandParent() → Parent() → Child()"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_005 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Lifecycle Order"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Constructor Execution Sequence in an Inheritance Hierarchy"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace how the JVM coordinates multi-tier constructor dispatch: delegating bottom-up via ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"super()"})," and executing initialization bodies top-down."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:m,title:"ConstructorHierarchyExecutionSequenceDemo.java",highlightLines:[12,19,27,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Constructor Execution Sequence FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 002_005 Topic 7: Constructor Execution Order",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_005_topic7_constructor_sequence_note.txt"})}),e.jsx(r,{note:"Constructor calls travel up like a rocket (Child → Parent → Grandparent), and execute down like a waterfall (Grandparent → Parent → Child)! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
 * Topic 8: The 'final' Keyword: Preventing Inheritance and Method Overriding\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.inheritance;\r
\r
public class FinalInheritanceRulesDemo {\r
\r
    // 1. FINAL CLASS: Cannot be extended by ANY subclass!\r
    public static final class SecurityTokenVault {\r
        private String token = "SEC-998877";\r
\r
        public void validate() {\r
            System.out.println("  [VAULT] Token validated: " + token);\r
        }\r
    }\r
\r
    // Attempting: 'class SubVault extends SecurityTokenVault {}' -> COMPILE ERROR:\r
    // "cannot inherit from final com.coderaccotax.javatutorial.inheritance.FinalInheritanceRulesDemo.SecurityTokenVault"\r
\r
    // 2. CLASS WITH FINAL METHOD:\r
    public static class AcademicCertificate {\r
        // FINAL METHOD: Subclasses CANNOT override this critical method!\r
        public final void printDigitalSignature() {\r
            System.out.println("  [LEGAL SIGNATURE] Cryptographically signed by Sukanta Hui @ Barrackpore Hub");\r
        }\r
\r
        public void printCourseDetails() {\r
            System.out.println("  [COURSE] General Course Outline");\r
        }\r
    }\r
\r
    public static class JavaSpecialistCertificate extends AcademicCertificate {\r
        @Override\r
        public void printCourseDetails() {\r
            System.out.println("  [COURSE] Java Core & Full Stack Architecture Pro");\r
        }\r
\r
        // Attempting to override printDigitalSignature() -> COMPILE ERROR:\r
        // "printDigitalSignature() in JavaSpecialistCertificate cannot override printDigitalSignature() in AcademicCertificate; overridden method is final"\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: THE 'final' KEYWORD IN INHERITANCE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        JavaSpecialistCertificate cert = new JavaSpecialistCertificate();\r
        cert.printCourseDetails();\r
        cert.printDigitalSignature();\r
\r
        System.out.println("\\n>>> Key 'final' Takeaways:");\r
        System.out.println("  1. 'final class' -> Closes inheritance tree (e.g. String, Integer).");\r
        System.out.println("  2. 'final method' -> Prevents overriding / behavior tampering.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
Topic 8: The 'final' Keyword in Inheritance\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. 'final' MODIFIER RULES:\r
   - 'final class': Prevents subclassing entirely.\r
   - 'final method': Permits inheritance, but strictly prohibits '@Override'.\r
   - Used for security, immutability (String), and design locking.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"What effect does the 'final' keyword have when applied to a class vs a method?",shortAnswer:"A 'final class' cannot be extended by any subclass (e.g. java.lang.String). A 'final method' can be inherited by subclasses but CANNOT be overridden.",explanation:"Used to enforce security invariants, immutability, and prevent behavioral corruption.",hint:"Final class = no inheritance; final method = no overriding.",level:"Beginner",codeExample:`public final class ImmutableClass {}
public final void secureMethod() {}`}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_005 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Immutability & Security"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-rose-400 font-mono",children:"final"})," Keyword: Preventing Inheritance & Method Overriding"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how to lock down class architectures and enforce security invariants using ",e.jsx("code",{className:"text-rose-400 font-mono",children:"final"})," classes and ",e.jsx("code",{className:"text-rose-400 font-mono",children:"final"})," methods."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:g,title:"FinalInheritanceRulesDemo.java",highlightLines:[11,23,31,41]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"The 'final' Keyword FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:S,title:"Module 002_005 Topic 8: The final Keyword",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_005_topic8_final_rules_note.txt"})}),e.jsx(r,{note:"If a method contains a core security algorithm that must never be altered by a subclass, mark it final! If a class is immutable like String, mark the whole class final! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
 * Topic 9: IS-A Relationship (Inheritance) vs HAS-A Relationship (Association)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.inheritance;\r
\r
public class IsAvsHasARelationshipDemo {\r
\r
    // Component Component (For HAS-A)\r
    public static class AcademicBadge {\r
        private String badgeId = "BADGE-BKP-2026";\r
        public void printBadge() { System.out.println("  [BADGE] ID: " + badgeId); }\r
    }\r
\r
    // Base Entity (For IS-A)\r
    public static class AcademyPerson {\r
        protected String name;\r
        public AcademyPerson(String name) { this.name = name; }\r
    }\r
\r
    // Trainee IS-A AcademyPerson (Inheritance)\r
    // Trainee HAS-A AcademicBadge (Association)\r
    public static class Trainee extends AcademyPerson {\r
        // HAS-A Relationship: Trainee contains an AcademicBadge reference\r
        private AcademicBadge badge;\r
\r
        public Trainee(String name) {\r
            super(name); // IS-A relationship\r
            this.badge = new AcademicBadge(); // HAS-A relationship\r
        }\r
\r
        public void printIdentity() {\r
            System.out.println("  [IS-A] Trainee IS-A AcademyPerson named: " + this.name);\r
            System.out.print("  [HAS-A] Trainee HAS-A AcademicBadge: ");\r
            this.badge.printBadge();\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: IS-A VS HAS-A RELATIONSHIP - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Trainee swadeep = new Trainee("Swadeep Paul");\r
        swadeep.printIdentity();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
Topic 9: IS-A vs HAS-A Relationships\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RELATIONSHIP MODELING:\r
   - IS-A: Modeled using 'extends' / 'implements' (Inheritance).\r
   - HAS-A: Modeled using instance variable references (Association).\r
   - Rule of Thumb: If X is a type of Y, use IS-A. If X contains Y, use HAS-A.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,I=[{question:"What is the fundamental difference between an IS-A relationship and a HAS-A relationship in Java?",shortAnswer:"IS-A represents Inheritance ('extends') where a child is a specialized subtype of the parent (e.g. Dog IS-A Animal). HAS-A represents Association/Composition where an object contains a reference to another object (e.g. Car HAS-A Engine).",explanation:"IS-A binds classes tightly at compile time. HAS-A provides loose coupling and dynamic runtime flexibility.",hint:"IS-A = Inheritance ('extends'); HAS-A = Association (holding object references).",level:"Beginner",codeExample:"class Car extends Vehicle { Engine engine; } // Car IS-A Vehicle; Car HAS-A Engine"}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_005 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Relationship Modeling"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-sky-300 font-mono",children:"IS-A"})," Relationship (Inheritance) vs ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"HAS-A"})," Relationship (Association)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the foundational conceptual distinction in object-oriented domain modeling: when to inherit via ",e.jsx("code",{className:"text-sky-300 font-mono",children:"extends"})," versus when to associate via instance references."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:f,title:"IsAvsHasARelationshipDemo.java",highlightLines:[12,17,23,25,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"IS-A vs HAS-A FAQs",questions:I})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:v,title:"Module 002_005 Topic 9: IS-A vs HAS-A",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_005_topic9_is_a_has_a_note.txt"})}),e.jsx(r,{note:"Swadeep IS-A Person (Inheritance), but Swadeep HAS-A Laptop (Association). Don't make Swadeep extend Laptop! Always choose the right relationship for your domain entities. — Sukanta Hui"})]})}const H=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{O as T,k as a,E as b,w as c,H as d};
