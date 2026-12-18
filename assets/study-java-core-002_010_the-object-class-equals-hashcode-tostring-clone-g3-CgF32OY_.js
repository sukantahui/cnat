import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 15: Why Copy Constructors & Static Factory Methods Are Preferred Over clone()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
public class CopyConstructorVsCloneDemo {\r
\r
    public static class TraineeBadge {\r
        private final int badgeId;\r
        private final String studentName;\r
\r
        // 1. Primary Constructor\r
        public TraineeBadge(int id, String name) {\r
            this.badgeId = id;\r
            this.studentName = name;\r
        }\r
\r
        // 2. COPY CONSTRUCTOR (Effective Java Item 13 Recommendation):\r
        // No Cloneable interface, no checked exceptions, no casting, supports final fields!\r
        public TraineeBadge(TraineeBadge other) {\r
            this.badgeId = other.badgeId;\r
            this.studentName = other.studentName;\r
        }\r
\r
        // 3. STATIC FACTORY COPY METHOD:\r
        public static TraineeBadge newInstance(TraineeBadge other) {\r
            return new TraineeBadge(other.badgeId, other.studentName);\r
        }\r
\r
        public void printInfo() {\r
            System.out.printf("  [BADGE] ID: %d | Name: %s\\n", badgeId, studentName);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: COPY CONSTRUCTORS VS clone() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        TraineeBadge original = new TraineeBadge(101, "Swadeep Paul");\r
\r
        // Using Copy Constructor:\r
        TraineeBadge copy1 = new TraineeBadge(original);\r
\r
        // Using Static Factory Method:\r
        TraineeBadge copy2 = TraineeBadge.newInstance(original);\r
\r
        System.out.println(">>> 1. Original:");\r
        original.printInfo();\r
\r
        System.out.println("\\n>>> 2. Cloned via Copy Constructor:");\r
        copy1.printInfo();\r
\r
        System.out.println("\\n>>> 3. Cloned via Static Factory Copy:");\r
        copy2.printInfo();\r
\r
        System.out.println("\\n>>> Why Copy Constructors Win (Joshua Bloch):");\r
        System.out.println("  ✔ They do not bypass object construction.");\r
        System.out.println("  ✔ They work seamlessly with 'final' fields (clone() cannot modify final fields!).");\r
        System.out.println("  ✔ Zero checked exceptions ('CloneNotSupportedException') or typecasting required.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 15: Copy Constructors vs clone()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COPY CONSTRUCTOR ADVANTAGES:\r
   - 'public MyClass(MyClass original) { ... }'\r
   - Works cleanly with 'final' instance variables.\r
   - No exception handling or unchecked downcasts.\r
   - Clean, explicit object creation.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"Why do Joshua Bloch (Effective Java) and modern Java standards prefer Copy Constructors over 'Object.clone()'?",shortAnswer:"1. No Cloneable or CloneNotSupportedException boilerplate. 2. Fully supports 'final' fields (which clone() cannot modify). 3. Invokes real constructors rather than bypassing constructor lifecycle. 4. Allows copying across subtype interfaces.",explanation:"Object.clone() is widely considered one of Java's most flawed legacy designs.",hint:"Avoids clone boilerplate, supports final fields, and invokes regular constructors safely.",level:"Advanced",codeExample:"public MyClass(MyClass other) { this.f = other.f; }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Best Practice"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why Copy Constructors & Static Factory Methods Are Preferred Over ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"clone()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn why Effective Java Item 13 advises replacing ",e.jsx("code",{className:"text-rose-400 font-mono",children:"clone()"})," with Copy Constructors: supporting ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"final"})," fields and avoiding exception boilerplate."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:s,title:"CopyConstructorVsCloneDemo.java",highlightLines:[19,20,25,37,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Copy Constructors FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 002_010 Topic 15: Copy Constructors",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic15_copy_constructors_note.txt"})}),e.jsx(r,{note:"In professional Java projects, almost nobody uses clone() anymore! Write a copy constructor 'public Student(Student other)' instead. It's 100x cleaner and works with final fields! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 16: The 'getClass()' Method: Inspecting Runtime Class Reflection Metadata\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
public class GetClassReflectionInspectionDemo {\r
\r
    public static class BaseAcademyMember {}\r
    public static class FullStackTrainee extends BaseAcademyMember {}\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: The getClass() METHOD - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BaseAcademyMember member = new FullStackTrainee(); // Upcasted reference\r
\r
        // 1. Inspecting runtime class metadata via getClass():\r
        Class<?> runtimeClass = member.getClass();\r
\r
        System.out.println(">>> Runtime Reflection Metadata:");\r
        System.out.println("  Simple Class Name   : " + runtimeClass.getSimpleName());\r
        System.out.println("  Full Binary Name    : " + runtimeClass.getName());\r
        System.out.println("  Canonical Name      : " + runtimeClass.getCanonicalName());\r
        System.out.println("  Superclass Name     : " + runtimeClass.getSuperclass().getSimpleName());\r
        System.out.println("  Is Interface?       : " + runtimeClass.isInterface());\r
        System.out.println("  Is Array?           : " + runtimeClass.isArray());\r
\r
        System.out.println("\\n>>> 'getClass()' vs 'instanceof' in equals() methods:");\r
        System.out.println("  - 'getClass() == other.getClass()' -> Requires EXACT same concrete class (Strict).");\r
        System.out.println("  - 'instanceof'                   -> Allows subclasses (Permissive, risks symmetry breach).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 16: The getClass() Method\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. getClass() POWERS:\r
   - 'public final Class<?> getClass()'\r
   - Returns immutable Class<?> instance loaded by JVM ClassLoader.\r
   - Used for reflection, exact type equality checking, and annotations inspection.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What does 'Object.getClass()' return in Java, and why is it marked 'final'?",shortAnswer:"'getClass()' returns the 'java.lang.Class' reflection descriptor representing the exact runtime class of the living Heap object. It is marked 'final' so that no subclass can override or tamper with JVM runtime type identification.",explanation:"Powers runtime reflection, Spring dependency injection, and JPA entity mapping.",hint:"Returns the runtime Class object; final to prevent tampering with type identification.",level:"Intermediate",codeExample:"Class<?> clazz = obj.getClass();"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Reflection Metadata"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"getClass()"})," Method: Inspecting Runtime Reflection Metadata"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"getClass()"})," unlocks runtime reflection: inspecting concrete class types, hierarchies, and defending exact symmetry in ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"equals()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"GetClassReflectionInspectionDemo.java",highlightLines:[16,18,20,21,22,23]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"getClass() FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 002_010 Topic 16: getClass() Reflection",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic16_getclass_note.txt"})}),e.jsx(r,{note:"getClass() is your object's official birth certificate in JVM memory. It tells frameworks like Spring exactly what bean type they are dealing with! — Sukanta Hui"})]})}const S=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 17: The Deprecated 'finalize()' Method & Modern Java Cleaner / AutoCloseable\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
import java.lang.ref.Cleaner;\r
\r
public class FinalizeDeprecationAndCleanerDemo {\r
\r
    // MODERN SOLUTION (Java 9+): java.lang.ref.Cleaner / AutoCloseable\r
    public static class DatabaseResourceHandler implements AutoCloseable {\r
        private static final Cleaner cleaner = Cleaner.create();\r
\r
        // Separate static state that does NOT hold a reference to outer object!\r
        private static class State implements Runnable {\r
            private String dbHandle;\r
            State(String handle) { this.dbHandle = handle; }\r
\r
            @Override\r
            public void run() {\r
                System.out.println("  [CLEANER ACTION] Safely closed underlying socket for: " + dbHandle);\r
            }\r
        }\r
\r
        private final State state;\r
        private final Cleaner.Cleanable cleanable;\r
\r
        public DatabaseResourceHandler(String handle) {\r
            this.state = new State(handle);\r
            this.cleanable = cleaner.register(this, state);\r
        }\r
\r
        @Override\r
        public void close() {\r
            cleanable.clean(); // Clean immediately when try-with-resources exits!\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 17: finalize() DEPRECATION & MODERN Cleaner - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Why 'finalize()' was DEPRECATED in Java 9 and marked for removal in Java 18:");\r
        System.out.println("  - Unpredictable Timing: Garbage collector may delay finalization indefinitely.");\r
        System.out.println("  - Zombie Resurrection: An object could assign 'this' to a static field and revive itself!");\r
        System.out.println("  - Performance Degradation: Drastically slows down GC throughput.");\r
        System.out.println();\r
        System.out.println(">>> 2. Modern Resource Management using AutoCloseable & Cleaner:");\r
        try (DatabaseResourceHandler handler = new DatabaseResourceHandler("BKP-DB-POOL-01")) {\r
            System.out.println("  [OPERATING] Performing database queries inside try-with-resources block...");\r
        } // Automatically calls close() & clean()!\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 002_010 THE OBJECT CLASS 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 17: finalize() Deprecation & Cleaners\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 002_010 SUMMARY:\r
   - 'Object' is the cosmic root superclass of Java.\r
   - Always override 'toString()' for readable logs.\r
   - '==' compares references; 'equals()' compares semantic contents.\r
   - Always override 'equals()' and 'hashCode()' together using identical fields.\r
   - Prefer Copy Constructors over 'Object.clone()'.\r
   - 'finalize()' is deprecated; use 'AutoCloseable' and 'Cleaner'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why was 'Object.finalize()' deprecated in Java 9 (and deprecated for removal in Java 18), and what replaces it?",shortAnswer:"'finalize()' was unpredictable, unreliable, could resurrect dead objects, and severely degraded garbage collection performance. It is replaced by 'AutoCloseable' with 'try-with-resources' and 'java.lang.ref.Cleaner'.",explanation:"Never use finalize() in modern Java applications.",hint:"Unpredictable timing and GC drag; replaced by try-with-resources and java.lang.ref.Cleaner.",level:"Advanced",codeExample:"try (Resource r = new Resource()) { /* auto-cleaned */ }"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 17"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern Resource Lifecycle"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Deprecated ",e.jsx("code",{className:"text-rose-400 font-mono",children:"finalize()"})," Method & Modern ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Cleaner"})," Alternatives"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand why ",e.jsx("code",{className:"text-rose-400 font-mono",children:"finalize()"})," was deprecated, its catastrophic GC performance penalties, and how modern Java uses ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"AutoCloseable"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"java.lang.ref.Cleaner"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:u,title:"FinalizeDeprecationAndCleanerDemo.java",highlightLines:[12,16,22,33,48]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"finalize() Deprecation FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 002_010 Topic 17: finalize() Deprecation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic17_finalize_cleaner_note.txt"})}),e.jsx(r,{note:"Congratulations on completing Module 002_010! You have mastered the entire Object class hierarchy, equals/hashCode contracts, deep copying, and modern resource cleaners! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"}));export{C as T,S as a,j as b};
