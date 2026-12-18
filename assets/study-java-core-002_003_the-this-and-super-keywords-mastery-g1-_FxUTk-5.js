import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 002_003: The 'this' and 'super' Keywords Mastery\r
 * Topic 5: Passing 'this' as an Argument in Constructor Calls (Bi-directional Association)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.thissuper;\r
\r
public class PassingThisInConstructorDemo {\r
\r
    // Helper / Child Component\r
    public static class StudentFeeLedger {\r
        private final StudentProfile student; // Holds reference back to parent\r
        private double totalDue = 5000.0;\r
\r
        // Constructor accepting parent 'this'\r
        public StudentFeeLedger(StudentProfile student) {\r
            this.student = student;\r
            System.out.printf("  [LEDGER CREATED] Bound ledger to student: %s (Roll: %d)\\n",\r
                    this.student.getName(), this.student.getRoll());\r
        }\r
\r
        public void printLedger() {\r
            System.out.printf("  -> Ledger for %s | Balance Due: ₹%.2f\\n", student.getName(), totalDue);\r
        }\r
    }\r
\r
    // Parent Domain Entity\r
    public static class StudentProfile {\r
        private final int roll;\r
        private final String name;\r
        private final StudentFeeLedger ledger;\r
\r
        public StudentProfile(int roll, String name) {\r
            this.roll = roll;\r
            this.name = name;\r
            // Passing 'this' (current instance) into the constructor of another class\r
            this.ledger = new StudentFeeLedger(this);\r
        }\r
\r
        public int getRoll() { return roll; }\r
        public String getName() { return name; }\r
        public StudentFeeLedger getLedger() { return ledger; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: PASSING 'this' IN CONSTRUCTOR CALLS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StudentProfile s1 = new StudentProfile(101, "Swadeep Paul");\r
        s1.getLedger().printLedger();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_003: The 'this' and 'super' Keywords Mastery\r
Topic 5: Passing 'this' as an Argument in Constructor Calls\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PASSING 'this' IN CONSTRUCTOR CALLS:\r
   - Syntax: 'this.child = new ChildComponent(this);'\r
   - Binds child component to parent instance for bi-directional navigation.\r
   - CAUTION: Ensure fields are initialized before passing 'this' to avoid\r
     exposing partially constructed state.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why pass 'this' as an argument into another object's constructor?",shortAnswer:"To establish a bi-directional association or parent-child relationship (e.g. a Ledger holding a reference back to its Student owner).",explanation:"When an object instantiates its own helper component, passing 'this' allows the helper to maintain a back-reference to its creator.",hint:"Establishes bi-directional parent-child association.",level:"Intermediate",codeExample:"this.ledger = new Ledger(this);"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_003 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Bi-directional Modeling"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Passing ",e.jsx("code",{className:"text-sky-400 font-mono",children:"this"})," as an Argument in Constructor Calls"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Build tightly-coupled domain relationships by passing ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this"})," to child constructors, establishing parent-child back-pointers cleanly and safely."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"PassingThisInConstructorDemo.java",highlightLines:[13,29,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Passing 'this' in Constructor Calls FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 002_003 Topic 5: Passing this in Constructor Calls",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_003_topic5_passing_this_constructor_note.txt"})}),e.jsx(a,{note:"When a parent creates a child ledger, passing this lets the child know who its parent is. Just ensure all your parent fields are populated first! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_003: The 'this' and 'super' Keywords Mastery\r
 * Topic 6: Returning 'this' from Methods to Enable Fluent Method Chaining\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.thissuper;\r
\r
public class FluentMethodChainingThisDemo {\r
\r
    // Fluent Builder Class\r
    public static class TraineeRegistrationBuilder {\r
        private String name;\r
        private String hub = "Barrackpore";\r
        private String course = "Core Java";\r
        private double feeDiscount = 0.0;\r
        private boolean hostelRequired = false;\r
\r
        // Methods return 'this' (the current builder instance)\r
        public TraineeRegistrationBuilder setName(String name) {\r
            this.name = name;\r
            return this; // Enables chaining!\r
        }\r
\r
        public TraineeRegistrationBuilder setHub(String hub) {\r
            this.hub = hub;\r
            return this;\r
        }\r
\r
        public TraineeRegistrationBuilder setCourse(String course) {\r
            this.course = course;\r
            return this;\r
        }\r
\r
        public TraineeRegistrationBuilder setFeeDiscount(double feeDiscount) {\r
            this.feeDiscount = feeDiscount;\r
            return this;\r
        }\r
\r
        public TraineeRegistrationBuilder setHostelRequired(boolean hostelRequired) {\r
            this.hostelRequired = hostelRequired;\r
            return this;\r
        }\r
\r
        public void printSummary() {\r
            System.out.printf("  -> Registered: %s | Hub: %s | Course: %s | Discount: ₹%.2f | Hostel: %b\\n",\r
                    name, hub, course, feeDiscount, hostelRequired);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: FLUENT METHOD CHAINING VIA 'return this' - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Creating Trainee Registration via Fluent Chaining:");\r
        TraineeRegistrationBuilder builder = new TraineeRegistrationBuilder();\r
\r
        // Beautiful fluent method chaining in a single expressive statement!\r
        builder.setName("Swadeep Paul")\r
               .setHub("Barrackpore Central")\r
               .setCourse("Full Stack Java 2026")\r
               .setFeeDiscount(1500.0)\r
               .setHostelRequired(false);\r
\r
        builder.printSummary();\r
\r
        System.out.println("\\n>>> 2. Creating another Trainee for Tuhina at Naihati:");\r
        new TraineeRegistrationBuilder()\r
                .setName("Tuhina Das")\r
                .setHub("Naihati East")\r
                .setCourse("Spring Boot Pro")\r
                .setHostelRequired(true)\r
                .printSummary();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_003: The 'this' and 'super' Keywords Mastery\r
Topic 6: Returning 'this' to Enable Fluent Method Chaining\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FLUENT CHAINING MECHANICS:\r
   - Method return type matches the class type (e.g. 'public MyClass setX(int x)').\r
   - Last statement in method: 'return this;'\r
   - Enables dot chaining: 'new MyClass().setA(1).setB(2).setC(3);'\r
   - Used extensively in Builder patterns and StringBuilder.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What is the Fluent Interface Pattern and how does 'return this' enable it?",shortAnswer:"A design pattern where methods return 'this' (the current object reference), allowing callers to chain method calls sequentially like 'obj.setA().setB().setC()'.",explanation:"Returning 'this' provides an expressive, readable API commonly used in Builders, StringBuilder, and Streams.",hint:"Methods return 'this' to allow sequential dot operator chaining.",level:"Beginner",codeExample:"public Builder setName(String n) { this.name = n; return this; }"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_003 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Fluent Interface Design"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Returning ",e.jsx("code",{className:"text-sky-400 font-mono",children:"this"})," for Fluent Method Chaining"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Build expressive, readable Java APIs. Discover how ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"return this;"})," powers Fluent Interfaces, StringBuilder pipelines, and modern Builder patterns."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"FluentMethodChainingThisDemo.java",highlightLines:[18,23,28,48,49,50]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Fluent Method Chaining FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 002_003 Topic 6: Fluent Method Chaining",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_003_topic6_fluent_chaining_note.txt"})}),e.jsx(a,{note:"return this; is the secret ingredient behind clean, readable code like StringBuilder.append().append() and modern Builder APIs! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 002_003: The 'this' and 'super' Keywords Mastery\r
 * Topic 7: Why 'this' Cannot Be Used Inside Static Contexts\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.thissuper;\r
\r
public class StaticContextNoThisDemo {\r
\r
    public static class CampusConfig {\r
        private static String academicCenter = "Barrackpore Central Hub";\r
        private String traineeName;\r
\r
        public CampusConfig(String traineeName) {\r
            this.traineeName = traineeName; // VALID: Instance context has 'this'\r
        }\r
\r
        // STATIC METHOD (Class-level context in Metaspace)\r
        public static void printCenterInfo() {\r
            System.out.println("  [STATIC METHOD] Academic Center: " + academicCenter);\r
\r
            // ================================================================\r
            // WHY 'this' IS STRICTLY FORBIDDEN IN STATIC CONTEXTS:\r
            // ================================================================\r
            // 1. Static methods belong to the Class and are invoked on the class,\r
            //    not on any Heap object (e.g. 'CampusConfig.printCenterInfo()').\r
            // 2. No Heap instance reference exists in local variable slot 0!\r
            // 3. Writing 'this.traineeName' causes a COMPILE-TIME ERROR:\r
            //    "non-static variable this cannot be referenced from a static context"\r
            // ================================================================\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: WHY 'this' IS FORBIDDEN IN STATIC CONTEXTS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        CampusConfig.printCenterInfo();\r
\r
        CampusConfig s1 = new CampusConfig("Swadeep Paul");\r
        System.out.println("  Created instance for Swadeep. Instance context has 'this', static does not.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_003: The 'this' and 'super' Keywords Mastery\r
Topic 7: Why 'this' Cannot Be Used Inside Static Contexts\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STATIC VS 'this':\r
   -----------------------------------------------------------------------------\r
   - Static methods/blocks execute at the CLASS level (Metaspace).\r
   - 'this' requires a living OBJECT on the Heap (Eden space).\r
   - Calling 'this' inside static context triggers:\r
     "compile-time error: non-static variable this cannot be referenced from a static context"\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why does Java prohibit the use of 'this' inside static methods and static blocks?",shortAnswer:"Because static members belong to the class in Metaspace and execute without any Heap instance; there is no object instance in slot 0 to point to.",explanation:"Static methods are called via 'ClassName.method()'. Since zero instances may exist, referencing 'this' is conceptually and mechanically impossible.",hint:"Static context has no Heap instance and no slot 0 receiver.",level:"Beginner",codeExample:"// Compile Error: static void run() { System.out.println(this); }"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_003 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Static Context Constraints"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why ",e.jsx("code",{className:"text-sky-400 font-mono",children:"this"})," Cannot Be Used Inside Static Contexts"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Deep-dive into the architectural divide between Metaspace class-level static routines and Heap-level instance execution. Understand why static frames have no ",e.jsx("code",{className:"text-rose-400 font-mono",children:"this"})," receiver pointer."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"StaticContextNoThisDemo.java",highlightLines:[12,16,22,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Static Context and 'this' FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:m,title:"Module 002_003 Topic 7: Static Context and 'this'",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_003_topic7_static_no_this_note.txt"})}),e.jsx(a,{note:"Static methods belong to the whole classroom, while this belongs to an individual student. You cannot point to an individual student's desk when you are addressing the entire building! — Sukanta Hui"})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 002_003: The 'this' and 'super' Keywords Mastery\r
 * Topic 8: Introduction to the 'super' Keyword in Java Inheritance\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.thissuper;\r
\r
public class SuperKeywordIntroductionDemo {\r
\r
    // Parent Class: Foundation Academy\r
    public static class AcademyBase {\r
        protected String institutionName = "Coder & AccoTax Academy";\r
        protected String centralHub = "Barrackpore Main Campus";\r
\r
        public void printFoundationInfo() {\r
            System.out.printf("  [BASE ACADEMY] %s | HQ: %s\\n", institutionName, centralHub);\r
        }\r
    }\r
\r
    // Child Class: Specialized Branch\r
    public static class SoftwareEngineeringBranch extends AcademyBase {\r
        private String branchTrack = "Java Pro & Cloud Engineering";\r
\r
        public void displayBranchDetails() {\r
            System.out.println("  [CHILD BRANCH] Accessing parent members using 'super':");\r
            // 1. Accessing parent fields via 'super.fieldName'\r
            System.out.println("  -> Parent Institution: " + super.institutionName);\r
            System.out.println("  -> Parent Hub Location: " + super.centralHub);\r
\r
            // 2. Invoking parent methods via 'super.methodName()'\r
            super.printFoundationInfo();\r
\r
            System.out.println("  -> Specialized Track: " + this.branchTrack);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: INTRODUCTION TO 'super' KEYWORD - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        SoftwareEngineeringBranch branch = new SoftwareEngineeringBranch();\r
        branch.displayBranchDetails();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_003: The 'this' and 'super' Keywords Mastery\r
Topic 8: Introduction to the 'super' Keyword in Java Inheritance\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS 'super':\r
   - A reference variable targeting the IMMEDIATE SUPERCLASS of the current object.\r
   - Used to:\r
     1. Access shadowed parent instance variables ('super.field').\r
     2. Invoke overridden parent methods ('super.method()').\r
     3. Invoke parent constructors ('super()').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"What is the 'super' keyword in Java and what does it represent?",shortAnswer:"'super' is an implicit reference variable used in subclass methods and constructors to access members (fields, methods, constructors) of the direct parent superclass.",explanation:"While 'this' refers to the current class instance, 'super' acts as a direct bridge to access overridden or shadowed parent class members.",hint:"Reference variable targeting the direct superclass members.",level:"Beginner",codeExample:"super.display(); // Calls parent display() method"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_003 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Inheritance Bridge"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Introduction to the ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"super"})," Keyword in Java Inheritance"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Discover the parent-access gateway in Java OOP. Learn how ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"super"})," bridges subclass execution to superclass fields, methods, and constructors."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"SuperKeywordIntroductionDemo.java",highlightLines:[24,25,28,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Introduction to 'super' FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:f,title:"Module 002_003 Topic 8: Introduction to super",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_003_topic8_super_intro_note.txt"})}),e.jsx(a,{note:"While this looks at the current class, super looks up to the parent. It is your direct telephone line to the superclass! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Java Core Tutorial - Module 002_003: The 'this' and 'super' Keywords Mastery\r
 * Topic 9: Using 'super' to Access Shadowed Parent Class Instance Variables\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.thissuper;\r
\r
public class SuperFieldShadowingDemo {\r
\r
    // Parent Class\r
    public static class StandardCourse {\r
        protected double baseFee = 6000.0; // Parent Field\r
    }\r
\r
    // Child Class (Declares field with identical name -> Hides/Shadows Parent Field!)\r
    public static class PremiumSpecialization extends StandardCourse {\r
        protected double baseFee = 12000.0; // Child Field shadows parent baseFee\r
\r
        public void printFeeComparison() {\r
            // 'baseFee' or 'this.baseFee' refers to Child field\r
            System.out.printf("  [CHILD FIELD] Current Specialization Fee (this.baseFee): ₹%.2f\\n", this.baseFee);\r
\r
            // 'super.baseFee' explicitly bypasses shadowing to read Parent field\r
            System.out.printf("  [PARENT FIELD] Standard Foundation Fee (super.baseFee): ₹%.2f\\n", super.baseFee);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: ACCESSING SHADOWED PARENT FIELDS VIA 'super' - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        PremiumSpecialization javaPro = new PremiumSpecialization();\r
        javaPro.printFeeComparison();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_003: The 'this' and 'super' Keywords Mastery\r
Topic 9: Using 'super' to Access Shadowed Parent Instance Variables\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FIELD SHADOWING IN INHERITANCE:\r
   - Fields are NOT polymorphic and are NEVER overridden.\r
   - If Child declares 'int fee = 200;', it shadows Parent 'int fee = 100;'.\r
   - 'this.fee' → Child's field (200).\r
   - 'super.fee' → Parent's field (100).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,N=[{question:"What happens when a child class declares an instance variable with the exact same name as a parent class variable?",shortAnswer:"The child field hides (shadows) the parent field. The child class object actually contains BOTH variables in memory; 'super.field' accesses the parent variable.",explanation:"Fields in Java are NOT overridden polymorphically; they are shadowed. Both fields exist in the Heap object.",hint:"Both fields exist in memory; super.fieldName accesses the parent field.",level:"Intermediate",codeExample:"class Child extends Parent { int x = 20; void print() { System.out.println(super.x); } }"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_003 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Field Shadowing"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Using ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"super"})," to Access Shadowed Parent Instance Variables"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand why fields in Java cannot be overridden. Learn how both parent and child fields coexist in Heap memory and how ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"super.field"})," accesses shadowed superclass state."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:C,title:"SuperFieldShadowingDemo.java",highlightLines:[12,17,21,24,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Field Shadowing & 'super' FAQs",questions:N})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:T,title:"Module 002_003 Topic 9: Shadowed Parent Fields",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_003_topic9_shadowed_fields_note.txt"})}),e.jsx(a,{note:"Remember: Methods can be overridden polymorphically, but variables are only shadowed! Both parent and child variables live together in memory. — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{A as T,k as a,B as b,E as c,R as d};
