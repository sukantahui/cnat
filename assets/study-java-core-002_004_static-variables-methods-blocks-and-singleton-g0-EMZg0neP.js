import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 0: What Does 'static' Mean: Class-Level vs Instance-Level Association\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class StaticConceptFoundationsDemo {\r
\r
    public static class TraineePortal {\r
        // CLASS-LEVEL (STATIC): Single shared copy across all instances in Metaspace\r
        public static String organizationName = "Coder & AccoTax Academy";\r
        public static String centralHubCity = "Barrackpore";\r
\r
        // INSTANCE-LEVEL (NON-STATIC): Unique per Heap object\r
        private String traineeName;\r
        private int rollNumber;\r
\r
        public TraineePortal(String traineeName, int rollNumber) {\r
            this.traineeName = traineeName;\r
            this.rollNumber = rollNumber;\r
        }\r
\r
        public void printDetails() {\r
            System.out.printf("  -> [Trainee: %s (Roll %d)] Organization: %s | City: %s\\n",\r
                    traineeName, rollNumber, organizationName, centralHubCity);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT 'static' MEANS IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Accessing Static Members Directly via ClassName (No Object Required):");\r
        System.out.println("  Academy: " + TraineePortal.organizationName);\r
        System.out.println("  Location: " + TraineePortal.centralHubCity);\r
\r
        System.out.println("\\n>>> 2. Instantiating Individual Trainee Objects:");\r
        TraineePortal swadeep = new TraineePortal("Swadeep Paul", 101);\r
        TraineePortal tuhina = new TraineePortal("Tuhina Das", 102);\r
\r
        swadeep.printDetails();\r
        tuhina.printDetails();\r
\r
        System.out.println("\\n>>> 3. Modifying Static Variable (Affects ALL Instances Globally):");\r
        TraineePortal.centralHubCity = "Barrackpore Central IT Hub";\r
        swadeep.printDetails();\r
        tuhina.printDetails();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 0: What Does 'static' Mean in Java\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STATIC VS INSTANCE PARADIGM:\r
   - static: Belongs to the CLASS (stored in Metaspace/Class data area).\r
   - non-static: Belongs to the INSTANCE (stored in Heap memory).\r
   - Single shared copy across all objects.\r
   - Accessed directly via ClassName.member.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What does the 'static' keyword signify in Java?",shortAnswer:"'static' binds a member (variable, method, block, or nested class) directly to the Class itself in Metaspace, rather than to individual object instances on the Heap.",explanation:"Static members exist as a single shared entity per ClassLoader, accessible without creating any object instance.",hint:"Binds member to the Class in Metaspace, not individual Heap objects.",level:"Beginner",codeExample:'public class Config { public static String HUB = "Barrackpore"; }'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Class vs Instance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What Does ",e.jsx("code",{className:"text-amber-400 font-mono",children:"static"})," Mean: Class-Level vs Instance-Level Association"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Demystify the core architectural divide in Java memory: Metaspace class-level state vs Heap instance allocations. Learn why static members exist once per class and are shared across all instances."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:r,title:"StaticConceptFoundationsDemo.java",highlightLines:[12,13,16,17,30,31,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"What Does 'static' Mean FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:i,title:"Module 002_004 Topic 0: What is static",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic0_static_meaning_note.txt"})}),e.jsx(s,{note:"Class-level static variables represent common institutional knowledge (like the Academy name), while instance variables represent individual trainee attributes (like Swadeep's roll number)! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 1: Static Variables (Class Variables): Single Shared Copy in Metaspace\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class StaticVariablesSharedMemoryDemo {\r
\r
    public static class EnrollmentTracker {\r
        // STATIC COUNTER: Incremented on every object instantiation\r
        public static int totalEnrolledStudents = 0;\r
\r
        private int studentId;\r
        private String studentName;\r
\r
        public EnrollmentTracker(String studentName) {\r
            // Static variable is shared; modifying it impacts the global counter\r
            totalEnrolledStudents++;\r
            this.studentId = totalEnrolledStudents;\r
            this.studentName = studentName;\r
        }\r
\r
        public void printStatus() {\r
            System.out.printf("  -> Student: %-15s | ID: %-4d | Global Count: %d\\n",\r
                    studentName, studentId, totalEnrolledStudents);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: STATIC VARIABLES SHARED MEMORY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> Enrolling students sequentially:");\r
        EnrollmentTracker s1 = new EnrollmentTracker("Swadeep Paul");\r
        s1.printStatus();\r
\r
        EnrollmentTracker s2 = new EnrollmentTracker("Tuhina Das");\r
        s2.printStatus();\r
\r
        EnrollmentTracker s3 = new EnrollmentTracker("Debangshu Mukherjee");\r
        s3.printStatus();\r
\r
        System.out.println("\\n>>> Final Total Count via ClassName: " + EnrollmentTracker.totalEnrolledStudents);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 1: Static Variables (Class Variables)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STATIC VARIABLE MECHANICS:\r
   - Declared with 'static' modifier at class level.\r
   - Initialized when class is loaded by JVM ClassLoader.\r
   - Ideal for global counters, shared configuration, and constants (static final).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Where are static variables stored in modern Java memory (Java 8+)?",shortAnswer:"In the Metaspace (specifically in the Class mirror object on the Heap in modern JVMs), allocated once when the class is loaded.",explanation:"In Java 8+, permanent generation was replaced by native Metaspace, and static variables reside within the java.lang.Class instance.",hint:"Class object in Metaspace/Heap, allocated once upon class loading.",level:"Intermediate",codeExample:"public static int count = 0;"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Shared State"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Static Variables (Class Variables): Single Shared Copy in Metaspace"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn how static class variables provide a single source of truth across all instances, perfect for global sequence generators and institutional telemetry."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"StaticVariablesSharedMemoryDemo.java",highlightLines:[12,18,19,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Static Variables FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 002_004 Topic 1: Static Variables",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic1_static_variables_note.txt"})}),e.jsx(s,{note:"If every student object needs its own value, make it an instance variable. If all students share the exact same counter, make it static! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 2: Memory Comparison: Static Variables vs Instance Variables\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class StaticVsInstanceMemoryComparisonDemo {\r
\r
    public static class TraineeNode {\r
        // 1. Static Variable: 1 copy in Metaspace / Class mirror\r
        public static String hub = "Barrackpore";\r
\r
        // 2. Instance Variables: Copied on Heap for EVERY 'new' object\r
        private String name;\r
        private double fee;\r
\r
        public TraineeNode(String name, double fee) {\r
            this.name = name;\r
            this.fee = fee;\r
        }\r
\r
        public void print() {\r
            System.out.printf("  [0x%08X] Name: %-15s | Fee: ₹%.2f | Shared Hub: %s\\n",\r
                    System.identityHashCode(this), name, fee, hub);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: STATIC VS INSTANCE MEMORY COMPARISON - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        TraineeNode s1 = new TraineeNode("Swadeep Paul", 5000.0);\r
        TraineeNode s2 = new TraineeNode("Tuhina Das", 6000.0);\r
\r
        s1.print();\r
        s2.print();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 2: Static vs Instance Variables Memory Comparison\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MEMORY COMPARISON TABLE:\r
   -----------------------------------------------------------------------------\r
   FEATURE            STATIC VARIABLE                  INSTANCE VARIABLE\r
   -----------------------------------------------------------------------------\r
   Location           Metaspace / Class mirror         Heap (Eden / Tenured space)\r
   Copies             Exactly ONE per ClassLoader      One per object instance\r
   Created            During Class Loading             During 'new' instantiation\r
   Destroyed          When Class is unloaded           When Object is GC'd\r
   Access             ClassName.variable               objectRef.variable\r
   -----------------------------------------------------------------------------\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What is the key difference between static and instance variables regarding object lifecycle?",shortAnswer:"Static variables are created once when the class is loaded and exist until the JVM terminates. Instance variables are created when 'new' is called and destroyed when garbage collected.",explanation:"Static lifecycle is bound to the class; instance lifecycle is bound to individual Heap allocations.",hint:"Class loading lifecycle vs object garbage collection lifecycle.",level:"Beginner",codeExample:`// Static: Class load to JVM shutdown
// Instance: new to GC`}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Memory Architecture"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Memory Comparison: Static Variables vs Instance Variables"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Deep architectural comparison between Metaspace class storage and Heap instance memory layouts. Trace memory footprint and Garbage Collection lifecycles."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"StaticVsInstanceMemoryComparisonDemo.java",highlightLines:[12,15,16,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Memory Comparison FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:b,title:"Module 002_004 Topic 2: Memory Comparison",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic2_memory_comparison_note.txt"})}),e.jsx(s,{note:"1000 Trainee objects create 1000 copies of name and fee on the Heap, but only 1 single copy of hub in Metaspace! Save memory by using static for shared data. — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 3: Accessing Static Variables: ClassName.var vs objectRef.var\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class StaticAccessConventionsDemo {\r
\r
    public static class AcademicConfig {\r
        public static String hubName = "Barrackpore Academic Hub";\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: STATIC ACCESS CONVENTIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. BEST PRACTICE: Accessing via Class Name (Crystal-clear intent)\r
        System.out.println(">>> 1. Recommended: Access via Class Name:");\r
        System.out.println("  AcademicConfig.hubName = " + AcademicConfig.hubName);\r
\r
        // 2. DISCOURAGED: Accessing via Object Reference\r
        AcademicConfig ref = new AcademicConfig();\r
        System.out.println("\\n>>> 2. Discouraged: Access via object reference 'ref.hubName':");\r
        System.out.println("  ref.hubName = " + ref.hubName);\r
\r
        // 3. NULL REFERENCE TRICK:\r
        AcademicConfig nullRef = null;\r
        System.out.println("\\n>>> 3. Null Reference Access (No NullPointerException thrown!):");\r
        // The compiler replaces 'nullRef.hubName' with 'AcademicConfig.hubName' at compile time!\r
        System.out.println("  nullRef.hubName = " + nullRef.hubName);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 3: Accessing Static Variables\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ACCESS CONVENTIONS:\r
   - Always access static members via: 'ClassName.variableName'\r
   - Avoid 'objectRef.variableName' (misleading; implies instance state).\r
   - Even if 'ref = null', 'ref.staticVar' works because javac binds it to ClassName.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"Why does 'nullRef.staticVariable' NOT throw a NullPointerException in Java?",shortAnswer:"Because the Java compiler binds static member access at compile time to the declaring Class type, completely ignoring the runtime value of the reference variable.",explanation:"Bytecode uses 'getstatic AcademicConfig.hubName' directly without dereferencing the pointer.",hint:"Compiler resolves static access using the compile-time type, ignoring null.",level:"Advanced",codeExample:"Student s = null; System.out.println(s.ACADEMY); // Works fine!"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Best Practices"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Accessing Static Variables: ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"ClassName.var"})," vs ",e.jsx("code",{className:"text-rose-300 font-mono",children:"objectRef.var"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Learn why accessing static members through object references is an anti-pattern, and understand the famous JVM bytecode null-reference static access puzzle."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"StaticAccessConventionsDemo.java",highlightLines:[18,23,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Static Access Conventions FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:S,title:"Module 002_004 Topic 3: Static Access Conventions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic3_access_conventions_note.txt"})}),e.jsx(s,{note:"Always write ClassName.variableName! Writing obj.variableName is misleading and can confuse your teammates into thinking it is an instance variable. — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Java Core Tutorial - Module 002_004: Static Variables, Methods, Blocks & Singleton\r
 * Topic 4: Static Methods: Purpose, Syntax & Utility Class Design\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.statics;\r
\r
public class StaticMethodsUtilityDesignDemo {\r
\r
    // Utility Toolkit for Academy Calculations\r
    public static final class AcademyFinanceUtil {\r
        // Private Constructor prevents instantiation\r
        private AcademyFinanceUtil() {}\r
\r
        public static double computeGst(double amount) {\r
            return amount * 0.18;\r
        }\r
\r
        public static double calculateDiscountedFee(double grossFee, double discountPercent) {\r
            return grossFee - (grossFee * (discountPercent / 100.0));\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: STATIC METHODS & UTILITY DESIGN - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        double originalFee = 10000.0;\r
        double discounted = AcademyFinanceUtil.calculateDiscountedFee(originalFee, 20.0);\r
        double gst = AcademyFinanceUtil.computeGst(discounted);\r
        double finalTotal = discounted + gst;\r
\r
        System.out.printf("  Original Fee : ₹%.2f\\n", originalFee);\r
        System.out.printf("  Discount (20%%): ₹%.2f\\n", discounted);\r
        System.out.printf("  GST (18%%)    : ₹%.2f\\n", gst);\r
        System.out.printf("  Final Payable: ₹%.2f\\n", finalTotal);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,N=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_004: Static Variables, Methods, Blocks & The Singleton Pattern\r
Topic 4: Static Methods & Utility Class Design\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STATIC METHOD CHARACTERISTICS:\r
   - Invoked as 'ClassName.method(args)'.\r
   - Pure functions: Output depends strictly on input arguments.\r
   - Foundation for standard Java utility classes (java.lang.Math, java.util.Arrays).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"What is a Static Method in Java and when should you design one?",shortAnswer:"A method marked with 'static' that belongs to the class and operates purely on its input parameters without needing any instance state.",explanation:"Ideal for utility/helper operations like Math.sqrt(), Collections.sort(), or custom calculation toolkits.",hint:"Operates on parameters without requiring instance state.",level:"Beginner",codeExample:"public static int add(int a, int b) { return a + b; }"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_004 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Utility Architecture"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Static Methods: Purpose, Syntax & Utility Class Design"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how to design clean stateless helper toolkits using static methods. Understand why Java standard libraries (like ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Math"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Collections"}),") rely on static utilities."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:C,title:"StaticMethodsUtilityDesignDemo.java",highlightLines:[14,18,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Static Methods FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:N,title:"Module 002_004 Topic 4: Static Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_004_topic4_static_methods_note.txt"})}),e.jsx(s,{note:"If your calculation is stateless and only depends on its parameters (like GST calculation), make it a static method in a utility class! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{M as T,I as a,E as b,w as c,D as d};
