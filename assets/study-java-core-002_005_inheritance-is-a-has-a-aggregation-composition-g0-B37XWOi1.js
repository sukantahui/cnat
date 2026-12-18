import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
 * Topic 0: What is Inheritance: Code Reusability, Extensibility & Domain Taxonomies\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.inheritance;\r
\r
public class InheritanceFoundationsDemo {\r
\r
    // Base Class: Common Academy Member\r
    public static class AcademyMember {\r
        protected int id;\r
        protected String name;\r
        protected String hubLocation;\r
\r
        public AcademyMember(int id, String name, String hubLocation) {\r
            this.id = id;\r
            this.name = name;\r
            this.hubLocation = hubLocation;\r
        }\r
\r
        public void printBadge() {\r
            System.out.printf("  [MEMBER BADGE] ID: %d | Name: %s | Hub: %s\\n", id, name, hubLocation);\r
        }\r
    }\r
\r
    // Subclass: Reuses and extends AcademyMember\r
    public static class TraineeDeveloper extends AcademyMember {\r
        private String trackSpecialization;\r
\r
        public TraineeDeveloper(int id, String name, String hubLocation, String trackSpecialization) {\r
            super(id, name, hubLocation); // Reusing parent state\r
            this.trackSpecialization = trackSpecialization;\r
        }\r
\r
        public void printTraineeDetails() {\r
            super.printBadge(); // Reusing parent functionality\r
            System.out.printf("  -> Specialization Track: %s\\n", trackSpecialization);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT IS INHERITANCE IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        TraineeDeveloper swadeep = new TraineeDeveloper(101, "Swadeep Paul", "Barrackpore Hub", "Java Full Stack");\r
        swadeep.printTraineeDetails();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
Topic 0: What is Inheritance in Java\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE PILLARS OF INHERITANCE:\r
   - Code Reusability: Write once in parent class, inherit across all children.\r
   - Extensibility: Add new specialized features in child classes.\r
   - Polymorphism Foundation: Enables runtime dynamic dispatch.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What is Inheritance in Object-Oriented Programming and Java?",shortAnswer:"A mechanism by which one class (subclass/child) acquires all accessible properties and behaviors of another class (superclass/parent), facilitating code reusability and establishing IS-A taxonomies.",explanation:"Inheritance enables developers to define general attributes in a base class and specialize them in derived classes.",hint:"Subclass acquires fields and methods of superclass for reuse and specialization.",level:"Beginner",codeExample:"class Child extends Parent { /* inherits Parent members */ }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_005 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"OOP Foundations"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"What is Inheritance: Code Reusability, Extensibility & Domain Taxonomies"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover the foundational OOP mechanism for modeling hierarchical taxonomies. Learn how inheritance eliminates code duplication, establishes type hierarchies, and enables polymorphic behavior."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:i,title:"InheritanceFoundationsDemo.java",highlightLines:[12,24,27,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Inheritance Foundations FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 002_005 Topic 0: What is Inheritance",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_005_topic0_inheritance_note.txt"})}),e.jsx(r,{note:"Inheritance allows a TraineeDeveloper to inherit all standard AcademyMember traits without rewriting ID, Name, or Hub fields! It is the cornerstone of clean domain modeling. — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
 * Topic 1: Parent (Super/Base) Class and Child (Sub/Derived) Class Relationship\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.inheritance;\r
\r
public class SuperSubclassRelationshipDemo {\r
\r
    // General Superclass\r
    public static class EducationalEntity {\r
        protected String entityType = "General Academy Entity";\r
\r
        public void printTaxonomy() {\r
            System.out.println("  [BASE ENTITY] Root taxonomy: EducationalEntity");\r
        }\r
    }\r
\r
    // Specialized Subclass\r
    public static class SoftwareDepartment extends EducationalEntity {\r
        private String leadTech = "Java Core & Spring";\r
\r
        public SoftwareDepartment() {\r
            this.entityType = "Technical Department";\r
        }\r
\r
        public void printDepartment() {\r
            super.printTaxonomy();\r
            System.out.println("  -> Department Type: " + this.entityType);\r
            System.out.println("  -> Technology Focus: " + this.leadTech);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: SUPERCLASS & SUBCLASS RELATIONSHIP - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        SoftwareDepartment dept = new SoftwareDepartment();\r
        dept.printDepartment();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
Topic 1: Superclass and Subclass Relationship\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TAXONOMICAL TERMINOLOGY:\r
   - Superclass / Base Class: General concept containing shared state and behaviors.\r
   - Subclass / Derived Class: Specific specialization extending base capabilities.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What are the common synonyms used for parent and child classes in OOP?",shortAnswer:"Parent = Superclass = Base Class. Child = Subclass = Derived Class = Extended Class.",explanation:"Java uses the term 'superclass' for the parent and 'subclass' for the child.",hint:"Super/Base class (parent) and Sub/Derived class (child).",level:"Beginner",codeExample:"class Sub extends Super {}"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_005 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Taxonomy Architecture"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Parent (Super/Base) Class & Child (Sub/Derived) Class Relationship"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understand the relational dynamics between superclasses and subclasses: generalization vs specialization and subtype polymorphism."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"SuperSubclassRelationshipDemo.java",highlightLines:[12,20,28,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Superclass & Subclass FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 002_005 Topic 1: Superclass & Subclass",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_005_topic1_supersub_note.txt"})}),e.jsx(r,{note:"The superclass represents generalization (what all members share), while the subclass represents specialization (what makes this specific role unique). — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
 * Topic 2: The 'extends' Keyword: Syntax and Rules\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.inheritance;\r
\r
public class ExtendsKeywordSyntaxRulesDemo {\r
\r
    // Valid Base Class\r
    public static class HardwareDevice {\r
        protected String deviceSerial;\r
\r
        public HardwareDevice(String serial) {\r
            this.deviceSerial = serial;\r
        }\r
    }\r
\r
    // Subclass using 'extends'\r
    public static class LabWorkstation extends HardwareDevice {\r
        private int ramGigabytes;\r
\r
        public LabWorkstation(String serial, int ram) {\r
            super(serial); // Required parent constructor invocation\r
            this.ramGigabytes = ram;\r
        }\r
\r
        public void printConfig() {\r
            System.out.printf("  [WORKSTATION] Serial: %s | RAM: %d GB\\n", deviceSerial, ramGigabytes);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: THE 'extends' KEYWORD RULES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        LabWorkstation station = new LabWorkstation("BKP-TERMINAL-01", 32);\r
        station.printConfig();\r
\r
        System.out.println("\\n>>> Core 'extends' Rules in Java:");\r
        System.out.println("  1. A class can extend ONLY ONE superclass (Single class inheritance).");\r
        System.out.println("  2. 'extends' creates a direct IS-A relationship.");\r
        System.out.println("  3. A final class cannot be extended (e.g. 'class MyString extends String' -> ERROR).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
Topic 2: The 'extends' Keyword Syntax & Rules\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. 'extends' SYNTAX RULES:\r
   - 'public class Child extends Parent { ... }'\r
   - Exactly ONE superclass allowed per class.\r
   - Final classes CANNOT be extended.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What are the primary rules when using the 'extends' keyword in Java class declarations?",shortAnswer:"1. A class can extend at most ONE direct superclass (single class inheritance). 2. Cannot extend a class marked 'final'. 3. Child must have access to at least one parent constructor.",explanation:"Java does not support multiple class inheritance ('class C extends A, B' is a compile-time error).",hint:"Single class extension only; cannot extend final classes.",level:"Beginner",codeExample:"public class Dog extends Animal { /* Valid */ }"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_005 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Syntax Rules"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-amber-400 font-mono",children:"extends"})," Keyword: Syntax and Rules"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the exact syntax and compiler restrictions of the ",e.jsx("code",{className:"text-amber-300 font-mono",children:"extends"})," keyword in Java."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:m,title:"ExtendsKeywordSyntaxRulesDemo.java",highlightLines:[12,19,23,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"'extends' Keyword FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 002_005 Topic 2: extends Keyword Rules",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_005_topic2_extends_rules_note.txt"})}),e.jsx(r,{note:"In Java, you can only extend one class! If you try to write 'class C extends A, B', the compiler will throw an error. Keep your inheritance trees single-parent! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
 * Topic 3: Types of Inheritance in Java: Single, Multilevel & Hierarchical\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.inheritance;\r
\r
public class TypesOfInheritanceDemo {\r
\r
    // 1. Root Base Class\r
    public static class Person {\r
        protected String name;\r
        public Person(String name) { this.name = name; }\r
    }\r
\r
    // 2. SINGLE INHERITANCE: Trainee IS-A Person\r
    public static class Trainee extends Person {\r
        protected int roll;\r
        public Trainee(String name, int roll) {\r
            super(name);\r
            this.roll = roll;\r
        }\r
    }\r
\r
    // 3. MULTILEVEL INHERITANCE: AdvancedJavaTrainee IS-A Trainee IS-A Person\r
    public static class AdvancedJavaTrainee extends Trainee {\r
        private String projectTitle;\r
        public AdvancedJavaTrainee(String name, int roll, String projectTitle) {\r
            super(name, roll);\r
            this.projectTitle = projectTitle;\r
        }\r
\r
        public void printMultilevel() {\r
            System.out.printf("  [MULTILEVEL] %s (Roll %d) working on project: '%s'\\n", name, roll, projectTitle);\r
        }\r
    }\r
\r
    // 4. HIERARCHICAL INHERITANCE: Instructor IS-A Person (Sibling of Trainee)\r
    public static class Instructor extends Person {\r
        private String expertise;\r
        public Instructor(String name, String expertise) {\r
            super(name);\r
            this.expertise = expertise;\r
        }\r
\r
        public void printHierarchical() {\r
            System.out.printf("  [HIERARCHICAL] Instructor: %s | Domain: %s\\n", name, expertise);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: TYPES OF INHERITANCE IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Multilevel Hierarchy (Person -> Trainee -> AdvancedJavaTrainee):");\r
        AdvancedJavaTrainee swadeep = new AdvancedJavaTrainee("Swadeep Paul", 101, "Banking Transaction Engine");\r
        swadeep.printMultilevel();\r
\r
        System.out.println("\\n>>> 2. Hierarchical Inheritance (Person -> Instructor):");\r
        Instructor mentor = new Instructor("Sukanta Hui", "Full Stack Java & JVM Internals");\r
        mentor.printHierarchical();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
Topic 3: Types of Inheritance in Java\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SUPPORTED CLASS INHERITANCE FORMS:\r
   - Single Inheritance: 1 Parent → 1 Child\r
   - Multilevel Inheritance: Grandparent → Parent → Child\r
   - Hierarchical Inheritance: 1 Parent → Multiple Child classes\r
\r
2. UNSUPPORTED FORMS (WITH CLASSES):\r
   - Multiple Inheritance (Multiple parents → 1 Child)\r
   - Hybrid Inheritance involving multiple parents\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"Which 3 types of class inheritance are directly supported in Java?",shortAnswer:"1. Single Inheritance (A → B), 2. Multilevel Inheritance (A → B → C), 3. Hierarchical Inheritance (A → B and A → C).",explanation:"Multiple Inheritance with classes and Hybrid Inheritance with classes are NOT supported to prevent ambiguity.",hint:"Single, Multilevel, and Hierarchical inheritance.",level:"Beginner",codeExample:`// Single: B extends A
// Multilevel: C extends B (where B extends A)
// Hierarchical: B extends A, C extends A`}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_005 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Hierarchy Taxonomies"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Types of Inheritance in Java: Single, Multilevel & Hierarchical"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Explore the three core inheritance models supported by Java: Single, Multilevel, and Hierarchical inheritance architectures."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:S,title:"TypesOfInheritanceDemo.java",highlightLines:[12,17,26,38,52,56]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Types of Inheritance FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 002_005 Topic 3: Types of Inheritance",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_005_topic3_types_of_inheritance_note.txt"})}),e.jsx(r,{note:"Think of Single as Father & Son, Multilevel as Grandfather → Father → Son, and Hierarchical as Father → Multiple Siblings! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
 * Topic 4: Why Multiple Inheritance with Classes is NOT Supported (The Diamond Problem)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.inheritance;\r
\r
public class DiamondProblemExplainedDemo {\r
\r
    // ========================================================================\r
    // THE DIAMOND PROBLEM EXPLAINED:\r
    // ========================================================================\r
    // Suppose Java allowed: class Child extends ParentA, ParentB\r
    //\r
    //              [ Class GrandParent ]\r
    //                 /             \\\r
    //      [ Class ParentA ]    [ Class ParentB ]\r
    //       (void show())         (void show())\r
    //                 \\             /\r
    //               [ Class Child ]\r
    //\r
    // If Child calls 'child.show()', which parent method should execute?\r
    // ParentA.show() or ParentB.show()?\r
    // This creates fatal AMBIGUITY in compiler method resolution and memory layout!\r
    //\r
    // Therefore, James Gosling and the Java design team intentionally OMITTED\r
    // multiple class inheritance to keep Java simple, robust, and unambiguous!\r
    // ========================================================================\r
\r
    public static class ParentA {\r
        public void executeTask() { System.out.println("  [PARENT A] Task executed via Strategy A"); }\r
    }\r
\r
    public static class ParentB {\r
        public void executeTask() { System.out.println("  [PARENT B] Task executed via Strategy B"); }\r
    }\r
\r
    // The Java Solution: FAVOR COMPOSITION & INTERFACES!\r
    public static class SolutionChild {\r
        private ParentA strategyA = new ParentA();\r
        private ParentB strategyB = new ParentB();\r
\r
        public void executeA() { strategyA.executeTask(); }\r
        public void executeB() { strategyB.executeTask(); }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: THE DIAMOND PROBLEM & MULTIPLE INHERITANCE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        SolutionChild child = new SolutionChild();\r
        child.executeA();\r
        child.executeB();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_005: Inheritance, IS-A vs HAS-A, Composition & Aggregation\r
Topic 4: The Diamond Problem & Why Multiple Inheritance is Disallowed\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE DIAMOND PROBLEM:\r
   - Two parent classes have methods with identical signatures.\r
   - Multiple inheritance creates ambiguity over which method the child inherits.\r
   - Java omits multiple class inheritance for simplicity and reliability.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:"What is the Diamond Problem in object-oriented programming and how does Java avoid it?",shortAnswer:"The Diamond Problem occurs when a class inherits from two parent classes that share a common ancestor and both override the same method, creating ambiguity about which method the child inherits. Java eliminates this by disallowing multiple class inheritance.",explanation:"Java solves multiple behavior needs cleanly using Interfaces with explicit conflict resolution rules.",hint:"Ambiguity arising from multiple parents with identical method signatures; avoided by disallowing multiple class inheritance.",level:"Intermediate",codeExample:"// Disallowed: class C extends A, B {}"}];function I(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_005 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Language Design Choice"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Why Multiple Inheritance with Classes is NOT Supported (The Diamond Problem)"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Deep-dive into the famous Diamond Problem that led Java's creators to omit multiple class inheritance in favor of interfaces and composition."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:T,title:"DiamondProblemExplainedDemo.java",highlightLines:[25,29,34,38,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"The Diamond Problem FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 002_005 Topic 4: The Diamond Problem",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_005_topic4_diamond_problem_note.txt"})}),e.jsx(r,{note:"If two parent classes have a method with the exact same name, the child wouldn't know which parent to listen to! Java avoids this confusion by keeping inheritance strictly single-parent. — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"}));export{N as T,j as a,k as b,P as c,R as d};
