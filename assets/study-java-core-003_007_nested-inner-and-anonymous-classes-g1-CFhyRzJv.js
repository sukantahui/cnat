import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as s,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 5: Static Nested Class: Architecture, Independence & Instantiation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
public class StaticNestedClassArchitectureDemo {\r
\r
    private static String institutionType = "Higher Technical Education";\r
    private String campusName = "Naihati Center";\r
\r
    // Static Nested Class:\r
    public static class CourseCatalog {\r
        private String courseTitle = "Java Core Fullstack Pro";\r
\r
        public void printDetails() {\r
            // Can access outer STATIC fields:\r
            System.out.println("  Institution Type : " + institutionType);\r
            System.out.println("  Course Title     : " + courseTitle);\r
\r
            // COMPILE ERROR if we try to access non-static 'campusName' directly:\r
            // System.out.println(campusName); // Cannot make a static reference!\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: STATIC NESTED CLASS ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Instantiating Static Nested class WITHOUT an Outer class instance:\r
        StaticNestedClassArchitectureDemo.CourseCatalog catalog =\r
                new StaticNestedClassArchitectureDemo.CourseCatalog();\r
\r
        System.out.println(">>> Executing Static Nested CourseCatalog Method:");\r
        catalog.printDetails();\r
\r
        System.out.println("\\n>>> ARCHITECTURAL TRAIT:");\r
        System.out.println("  Static nested classes do NOT hold a hidden reference to an outer object,");\r
        System.out.println("  making them lightweight, memory-efficient, and immune to memory leaks!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 5: Static Nested Class\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STATIC NESTED CLASS:\r
   - Holds NO reference to outer instance.\r
   - Can access outer static members only.\r
   - Instantiation: 'new Outer.StaticNested()'.\r
   - Highly memory efficient (prevents memory leaks).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"How does a Static Nested Class differ from a Non-Static Member Inner Class in memory and reference holding?",shortAnswer:"A Static Nested Class behaves like a regular top-level class packaged inside another class for namespace convenience. It does NOT hold a hidden reference to an outer instance, cannot access non-static outer fields directly, and can be instantiated directly using 'new Outer.StaticNested()'.",explanation:"Favored in Effective Java (Item 24: Favor static member classes over non-static).",hint:"Holds no hidden outer reference; instantiated without an outer object.",level:"Beginner",codeExample:"Outer.StaticNested nested = new Outer.StaticNested();"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Static Architecture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Static Nested Class"}),": Zero Outer Reference & Direct Instantiation"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master standalone nested architecture: constructing static nested objects with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"new Outer.StaticNested()"}),", memory efficiency, and eliminating outer reference leaks."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:a,title:"StaticNestedClassArchitectureDemo.java",highlightLines:[7,10,14,18,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Static Nested Class FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:i,title:"Module 003_007 Topic 5: Static Nested Class",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic5_static_nested_class_note.txt"})}),e.jsx(r,{note:"If your nested class does not need to access non-static fields of the outer class, ALWAYS mark it 'static'! Joshua Bloch calls this one of the most important rules in Effective Java! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 6: When to Choose Static Nested Classes: The Builder Pattern & Map.Entry Architecture\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
public class StudentAdmissionProfile {\r
\r
    private final String studentName;\r
    private final String enrollmentId;\r
    private final String courseName;\r
    private final double scholarshipPercent;\r
\r
    // Private constructor called strictly by the Static Nested Builder:\r
    private StudentAdmissionProfile(Builder builder) {\r
        this.studentName = builder.studentName;\r
        this.enrollmentId = builder.enrollmentId;\r
        this.courseName = builder.courseName;\r
        this.scholarshipPercent = builder.scholarshipPercent;\r
    }\r
\r
    // STATIC NESTED CLASS: The Builder Pattern\r
    public static class Builder {\r
        private String studentName;\r
        private String enrollmentId;\r
        private String courseName;\r
        private double scholarshipPercent;\r
\r
        public Builder setStudentName(String studentName) {\r
            this.studentName = studentName;\r
            return this;\r
        }\r
\r
        public Builder setEnrollmentId(String enrollmentId) {\r
            this.enrollmentId = enrollmentId;\r
            return this;\r
        }\r
\r
        public Builder setCourseName(String courseName) {\r
            this.courseName = courseName;\r
            return this;\r
        }\r
\r
        public Builder setScholarshipPercent(double scholarshipPercent) {\r
            this.scholarshipPercent = scholarshipPercent;\r
            return this;\r
        }\r
\r
        public StudentAdmissionProfile build() {\r
            return new StudentAdmissionProfile(this);\r
        }\r
    }\r
\r
    @Override\r
    public String toString() {\r
        return String.format("Student[ID=%s, Name=%s, Course=%s, Scholarship=%.1f%%]",\r
                enrollmentId, studentName, courseName, scholarshipPercent);\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: STATIC NESTED BUILDER PATTERN - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Constructing immutable StudentProfile using Fluent Static Builder:\r
        StudentAdmissionProfile profile = new StudentAdmissionProfile.Builder()\r
                .setStudentName("Swadeep Paul")\r
                .setEnrollmentId("BKP-2026-001")\r
                .setCourseName("Java Core & Spring Microservices")\r
                .setScholarshipPercent(25.0)\r
                .build();\r
\r
        System.out.println(">>> Constructed Immutable Student Profile via Static Nested Builder:");\r
        System.out.println("  " + profile);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 6: Static Nested Class Best Practices\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. REAL-WORLD USE CASES:\r
   - The Builder Pattern ('new User.Builder().build()').\r
   - Map.Entry key-value pair helper ('java.util.Map.Entry').\r
   - LinkedList node container ('static class Node<E>').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"Why is the Builder Pattern implemented using a 'public static class Builder' rather than a non-static inner class?",shortAnswer:"Because the Builder must be instantiated BEFORE the target outer object exists (e.g. 'new Student.Builder()'). A non-static inner class would require an existing outer object first, defeating the purpose of a constructor helper.",explanation:"Static nested classes are also used for Map.Entry and LinkedList.Node.",hint:"The builder constructs the outer object, so it cannot depend on an outer instance existing first.",level:"Intermediate",codeExample:'Student s = new Student.Builder().setName("Swadeep").build();'}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Enterprise Design Patterns"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["When to Choose Static Nested Classes: The ",e.jsx("code",{className:"text-purple-400 font-mono",children:"Builder Pattern"})," & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Map.Entry"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Build immutable enterprise models: leveraging static nested classes for fluent builder pattern pipelines and understanding standard library ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Map.Entry"})," architecture."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"StudentAdmissionProfile.java",highlightLines:[7,13,20,26,43,44,57,58,59,60,61,62]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Builder Pattern FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:d,title:"Module 003_007 Topic 6: Static Nested Builder Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic6_builder_pattern_note.txt"})}),e.jsx(r,{note:"Look at Lombok's @Builder annotation or java.util.Map.Entry! They are all powered by static nested classes. They make code so clean and eliminate telescoping constructors! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 7: Method-Local Inner Class: Scoped Class Declarations & Effectively Final Capture\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
public class MethodLocalInnerClassDemo {\r
\r
    private String institutionName = "Coder & AccoTax Barrackpore";\r
\r
    public void processScholarshipEvaluation(final String studentName, double rawScore) {\r
        // Local variable (effectively final):\r
        int graceMarks = 5;\r
\r
        // METHOD-LOCAL INNER CLASS: Declared right inside the method body!\r
        class ScholarshipEvaluator {\r
            public void computeAndDisplay() {\r
                double finalScore = rawScore + graceMarks;\r
                boolean isEligible = finalScore >= 80.0;\r
\r
                System.out.println("  Evaluating Trainee : " + studentName);\r
                System.out.println("  Institution        : " + institutionName);\r
                System.out.println("  Final Score (Grace): " + finalScore);\r
                System.out.println("  Scholarship Awarded: " + (isEligible ? "YES (50% Grant)" : "NO"));\r
            }\r
        }\r
\r
        // Instantiate and run the method-local class within its scope:\r
        ScholarshipEvaluator evaluator = new ScholarshipEvaluator();\r
        evaluator.computeAndDisplay();\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: METHOD-LOCAL INNER CLASS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        MethodLocalInnerClassDemo processor = new MethodLocalInnerClassDemo();\r
\r
        System.out.println(">>> Executing Method with Enclosed Method-Local Class:");\r
        processor.processScholarshipEvaluation("Swadeep Paul", 78.5);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 7: Method-Local Inner Class\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD-LOCAL CLASS RULES:\r
   - Declared inside a method body.\r
   - Scope is restricted solely to that method.\r
   - Cannot have access modifiers (public/private/protected).\r
   - Can access 'effectively final' local variables.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What is a Method-Local Inner Class and what are its scope boundaries in Java?",shortAnswer:"A Method-Local Inner Class is a class defined completely inside a method block. It is only visible and instantiable within that specific method execution. It can access outer class members as well as local method variables, provided those local variables are 'final' or 'effectively final'.",explanation:"Method-local classes cannot have access modifiers (public, private, protected) or be declared static.",hint:"Declared inside a method body; scoped only to that method.",level:"Intermediate",codeExample:"void m() { class LocalHelper { ... } new LocalHelper().run(); }"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Method-Scoped Classes"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-amber-400 font-mono",children:"Method-Local Inner Class"}),": Scoped Declarations & Variable Capture"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how to declare classes inside execution method blocks: scoping specialized helper algorithms and capturing effectively final parameters."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:p,title:"MethodLocalInnerClassDemo.java",highlightLines:[7,10,14,15,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Method-Local FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:x,title:"Module 003_007 Topic 7: Method-Local Inner Class",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic7_method_local_note.txt"})}),e.jsx(r,{note:"A method-local inner class is like a temporary tool created inside a single function. Once the method finishes execution, that class definition is completely inaccessible outside! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 8: Anonymous Inner Class: Declaring & Instantiating Unnamed Classes on the Fly\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
interface NotificationService {\r
    void sendNotification(String message, String recipient);\r
}\r
\r
public class AnonymousInnerClassFoundationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: ANONYMOUS INNER CLASS FOUNDATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Declaring and instantiating an Anonymous Inner Class implementing NotificationService on the fly:\r
        NotificationService smsService = new NotificationService() {\r
            @Override\r
            public void sendNotification(String message, String recipient) {\r
                System.out.printf("  [SMS GATEWAY] To: %s | Message: '%s'%n", recipient, message);\r
            }\r
        };\r
\r
        // Another distinct Anonymous Inner Class instance:\r
        NotificationService emailService = new NotificationService() {\r
            @Override\r
            public void sendNotification(String message, String recipient) {\r
                System.out.printf("  [EMAIL SERVER] To: %s | Subject: '%s'%n", recipient, message);\r
            }\r
        };\r
\r
        System.out.println(">>> Executing Anonymous Inner Class Implementations:");\r
        smsService.sendNotification("Barrackpore Batch Starts Tomorrow at 10 AM", "+919830012345");\r
        emailService.sendNotification("Welcome to Java Core Pro", "swadeep.paul@coderaccotax.com");\r
\r
        System.out.println("\\n>>> NOTE: Anonymous classes have NO class name in source code (compiled to Outer$1.class)!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 8: Anonymous Inner Class Foundations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ANONYMOUS INNER CLASS:\r
   - No explicit class name.\r
   - Declared and instantiated simultaneously in one expression.\r
   - Implements an interface or extends a class on the fly.\r
   - Compiled to synthetic 'Outer$1.class', 'Outer$2.class'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"What is an Anonymous Inner Class in Java and how does it differ from a named class?",shortAnswer:"An Anonymous Inner Class is a local inner class with NO explicit name in source code. It is declared and instantiated simultaneously in a single expression using 'new SuperType() { ... }'. It is typically used for one-off implementations of interfaces or abstract classes.",explanation:"The compiler generates synthetic class files like 'Outer$1.class'.",hint:"An unnamed class declared and instantiated in a single expression.",level:"Beginner",codeExample:"Runnable r = new Runnable() { public void run() { ... } };"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Inline Subclasses"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-purple-400 font-mono",children:"Anonymous Inner Class"}),": Declaring & Instantiating on the Fly"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master unnamed inline class declarations: creating single-use implementations of interfaces with ",e.jsxs("code",{className:"text-purple-300 font-mono",children:["new Interface() ","{ ... }"]}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:S,title:"AnonymousInnerClassFoundationsDemo.java",highlightLines:[7,18,19,20,26,27,28,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Anonymous Inner Class FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:y,title:"Module 003_007 Topic 8: Anonymous Inner Class",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic8_anonymous_inner_class_note.txt"})}),e.jsx(r,{note:"Before Java 8 lambdas existed, anonymous inner classes were the ONLY way to pass customized behavior into methods! They remain essential for multi-method interfaces! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 003_007: Nested & Inner Classes\r
 * Topic 9: Anonymous Classes: Implementing Interfaces vs Extending Abstract Classes\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.nested;\r
\r
abstract class TaxCalculator {\r
    protected double taxRate = 0.18; // 18% GST base\r
    public abstract double calculateTax(double amount);\r
}\r
\r
public class AnonymousSubclassingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: ANONYMOUS INTERFACES vs ABSTRACT CLASSES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Extending Abstract Class Anonymously (Can access abstract class state):\r
        TaxCalculator luxuryGstCalculator = new TaxCalculator() {\r
            @Override\r
            public double calculateTax(double amount) {\r
                // Modifying behavior by applying 28% Luxury GST rate:\r
                return amount * 0.28;\r
            }\r
        };\r
\r
        // 2. Extending Concrete Class Anonymously (Method overriding on the fly):\r
        Object customToString = new Object() {\r
            @Override\r
            public String toString() {\r
                return "Custom Anonymous Object generated at Barrackpore Hub!";\r
            }\r
        };\r
\r
        double invoiceAmount = 10000.0;\r
        System.out.println(">>> 1. Luxury Tax on 10,000 INR (28% Rate): " + luxuryGstCalculator.calculateTax(invoiceAmount) + " INR");\r
        System.out.println(">>> 2. Custom Overridden toString(): " + customToString);\r
\r
        System.out.println("\\n>>> SYNTAX CONSTRAINT: An anonymous class can implement EXACTLY ONE interface OR extend ONE class (Never both)!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,C=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_007: Nested & Inner Classes\r
Topic 9: Anonymous Subclassing Rules\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SUBCLASSING RULES:\r
   - Exactly ONE superclass OR ONE interface (never both).\r
   - No explicit constructor (can use instance initializer blocks).\r
   - Can access protected/public fields of the extended abstract class.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,A=[{question:"Can an anonymous inner class extend a class AND implement an interface simultaneously in Java?",shortAnswer:"NO. An anonymous inner class can either extend exactly ONE superclass (abstract or concrete) OR implement exactly ONE interface. It can never implement multiple interfaces or extend a class and implement an interface at the same time.",explanation:"Also, anonymous inner classes cannot have explicit constructors because they have no class name.",hint:"An anonymous class can extend 1 class OR implement 1 interface, never both.",level:"Intermediate",codeExample:"AbstractClass a = new AbstractClass() { void foo() { ... } };"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_007 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Subclassing Rules"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Anonymous Classes: Implementing Interfaces vs Extending Abstract Classes"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Explore polymorphic anonymous expressions: overriding methods in abstract classes, inheritance access, and the single-type inheritance constraint."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:f,title:"AnonymousSubclassingDemo.java",highlightLines:[7,18,19,20,27,28,29,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Anonymous Subclassing FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(s,{content:C,title:"Module 003_007 Topic 9: Anonymous Subclassing",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_007_topic9_anonymous_subclassing_note.txt"})}),e.jsx(r,{note:"Since anonymous classes have no name, you cannot write a constructor like 'public MyAnon()'! If you need initialization logic, use an instance initializer block '{ ... }'! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{E as T,O as a,k as b,w as c,M as d};
