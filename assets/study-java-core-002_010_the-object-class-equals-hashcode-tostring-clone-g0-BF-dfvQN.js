import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 0: java.lang.Object as the Cosmic Root Superclass\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
public class ObjectCosmicRootDemo {\r
\r
    // Implicitly extends java.lang.Object:\r
    public static class TraineeProfile {\r
        private String name;\r
        public TraineeProfile(String name) { this.name = name; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: java.lang.Object AS THE COSMIC ROOT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        TraineeProfile swadeep = new TraineeProfile("Swadeep Paul");\r
\r
        // 1. Any object reference can be assigned to an 'Object' type:\r
        Object cosmicRef = swadeep;\r
\r
        System.out.println(">>> 1. Object Type Polymorphism:");\r
        System.out.println("  cosmicRef instanceof Object        : " + (cosmicRef instanceof Object));\r
        System.out.println("  cosmicRef instanceof TraineeProfile: " + (cosmicRef instanceof TraineeProfile));\r
\r
        System.out.println("\\n>>> 2. Calling universal Object methods:");\r
        System.out.println("  Runtime Class: " + cosmicRef.getClass().getName());\r
        System.out.println("  Hash Code    : " + Integer.toHexString(cosmicRef.hashCode()));\r
        System.out.println("  toString()   : " + cosmicRef.toString());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 0: java.lang.Object Cosmic Root\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COSMIC ROOT ESSENTIALS:\r
   - Root of all reference types in Java.\r
   - Automatically extended if no 'extends' keyword is written.\r
   - Supplies 11 universal methods to all objects.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What is 'java.lang.Object' and why is it referred to as the 'cosmic root superclass'?",shortAnswer:"'java.lang.Object' sits at the very apex of the Java class hierarchy. Every single class in Java (including user-defined classes and arrays) directly or indirectly extends Object.",explanation:"If no 'extends' clause is written, the compiler automatically inserts 'extends java.lang.Object'.",hint:"The root superclass of every class and array in the Java language.",level:"Beginner",codeExample:'Object obj = new String(\\"test\\"); // Universal reference'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Cosmic Superclass"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-indigo-400 font-mono",children:"java.lang.Object"})," as the Cosmic Root Superclass"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn why every class and array in the Java universe inherits from ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"java.lang.Object"})," and how universal reference polymorphism powers frameworks."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"ObjectCosmicRootDemo.java",highlightLines:[11,20,24,28,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Cosmic Root FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 002_010 Topic 0: java.lang.Object Root",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic0_object_root_note.txt"})}),e.jsx(r,{note:"Every class in Java is born with 11 built-in methods because java.lang.Object is the universal ancestor of all objects on the Heap! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 1: Survey of 11 Object Class Methods\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
public class ElevenObjectMethodsSurveyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: SURVEY OF THE 11 METHODS IN java.lang.Object - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> The Complete 11 Universal Methods in java.lang.Object:");\r
        System.out.println("  1. public final Class<?> getClass()       -> Returns runtime class reflection metadata.");\r
        System.out.println("  2. public int hashCode()                  -> Returns memory hash integer for hash collections.");\r
        System.out.println("  3. public boolean equals(Object obj)      -> Tests logical equality (defaults to reference '==').");\r
        System.out.println("  4. protected Object clone()               -> Creates field-by-field copy (requires Cloneable).");\r
        System.out.println("  5. public String toString()               -> Returns human-readable string representation.");\r
        System.out.println("  6. public final void notify()             -> Wakes one waiting thread on object monitor.");\r
        System.out.println("  7. public final void notifyAll()          -> Wakes all waiting threads on object monitor.");\r
        System.out.println("  8. public final void wait()               -> Releases monitor & waits indefinitely.");\r
        System.out.println("  9. public final void wait(long timeout)   -> Releases monitor & waits up to millis.");\r
        System.out.println(" 10. public final void wait(long t, int n)  -> Releases monitor & waits up to nanos.");\r
        System.out.println(" 11. protected void finalize()              -> Deprecated legacy GC cleanup hook.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 1: 11 Object Methods Survey\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 11 OBJECT METHODS:\r
   - Overridable     : toString(), equals(), hashCode(), clone(), finalize().\r
   - Final (Locked)  : getClass(), notify(), notifyAll(), wait() (3 overloads).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"How many total methods are declared in 'java.lang.Object' and what are their primary categories?",shortAnswer:"Exactly 11 methods: 1. Identity & State: toString(), equals(), hashCode(), getClass(), clone(). 2. Thread Concurrency: wait() (3 overloads), notify(), notifyAll(). 3. Garbage Collection: finalize() (deprecated).",explanation:"Notice that wait, notify, notifyAll, and getClass are 'final' and cannot be overridden.",hint:"11 methods split into identity/comparison, thread concurrency, and GC finalization.",level:"Intermediate",codeExample:"// 5 Overridable methods: toString, equals, hashCode, clone, finalize"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Complete API Catalog"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Survey of the 11 Methods in ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.lang.Object"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the complete catalog of all 11 universal Object methods: categorization into state identity, thread synchronization monitors, and lifecycle cleanups."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ElevenObjectMethodsSurveyDemo.java",highlightLines:[13,14,15,16,17,18,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"11 Object Methods FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 002_010 Topic 1: 11 Object Methods Survey",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic1_survey_11_methods_note.txt"})}),e.jsx(r,{note:"Notice that 6 of these methods are final (getClass, wait, notify) so no subclass can break JVM internals, while 5 are customizable (toString, equals, hashCode, clone, finalize). — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 2: The 'toString()' Method: Default Memory Address vs Custom Formatted Representation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
public class ToStringOverridingMasteryDemo {\r
\r
    // 1. Without overriding toString() (Uses Object default)\r
    public static class RawTrainee {\r
        private String name = "Swadeep Paul";\r
        private int roll = 101;\r
    }\r
\r
    // 2. With clean @Override toString()\r
    public static class FormattedTrainee {\r
        private String name;\r
        private int roll;\r
        private String hubLocation;\r
\r
        public FormattedTrainee(String name, int roll, String hub) {\r
            this.name = name;\r
            this.roll = roll;\r
            this.hubLocation = hub;\r
        }\r
\r
        @Override\r
        public String toString() {\r
            return String.format("Trainee[Roll=%d, Name='%s', Hub='%s']", roll, name, hubLocation);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: THE toString() METHOD MASTERY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        RawTrainee raw = new RawTrainee();\r
        FormattedTrainee formatted = new FormattedTrainee("Swadeep Paul", 101, "Barrackpore Central Hub");\r
\r
        System.out.println(">>> 1. Default Object.toString() output (ClassName@HexHashCode):");\r
        System.out.println("  " + raw); // Automatically invokes raw.toString()!\r
\r
        System.out.println("\\n>>> 2. Overridden Formatted toString() output:");\r
        System.out.println("  " + formatted); // Automatically invokes formatted.toString()!\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 2: The toString() Method\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. toString() ESSENTIALS:\r
   - Default output: 'ClassName@HexHashCode' (Unhelpful for humans).\r
   - System.out.println(obj) automatically invokes 'obj.toString()'.\r
   - String concatenation ('"Hello " + obj') automatically invokes 'obj.toString()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What is the default implementation format of 'Object.toString()' in Java?",shortAnswer:"'getClass().getName() + '@' + Integer.toHexString(hashCode())' (e.g. 'com.app.Student@7a81197d').",explanation:"Overriding toString() provides meaningful debug logs and clean console prints.",hint:"Outputs ClassName@HexHashCode by default.",level:"Beginner",codeExample:'@Override public String toString() { return \\"User[id=\\" + id + \\"]\\"; }'}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Readable Representations"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"toString()"})," Method: Default vs Formatted Output"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"toString()"})," enables rich logging and debugging: replacing cryptic ",e.jsx("code",{className:"text-amber-400 font-mono",children:"ClassName@HashCode"})," addresses with formatted field representations."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"ToStringOverridingMasteryDemo.java",highlightLines:[11,24,25,38,41]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"toString() FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:x,title:"Module 002_010 Topic 2: toString() Method",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic2_tostring_note.txt"})}),e.jsx(r,{note:"Whenever you print an object in System.out.println, Java secretly calls toString() for you. Always override it so your logs show actual student names and numbers instead of @7a81197d! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 3: The 'equals(Object obj)' Method: Reference Identity (==) vs Semantic Equality\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
public class EqualsVsReferenceComparisonDemo {\r
\r
    public static class StudentRecord {\r
        private int studentId;\r
        private String name;\r
\r
        public StudentRecord(int id, String name) {\r
            this.studentId = id;\r
            this.name = name;\r
        }\r
\r
        // SEMANTIC EQUALITY: Overriding equals() to compare field values!\r
        @Override\r
        public boolean equals(Object obj) {\r
            if (this == obj) return true; // Reference check\r
            if (obj == null || getClass() != obj.getClass()) return false;\r
            StudentRecord other = (StudentRecord) obj;\r
            return this.studentId == other.studentId &&\r
                   (this.name != null && this.name.equals(other.name));\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: '==' VS 'equals()' IN JAVA - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StudentRecord s1 = new StudentRecord(101, "Swadeep Paul");\r
        StudentRecord s2 = new StudentRecord(101, "Swadeep Paul"); // Separate Heap instance!\r
\r
        System.out.println(">>> 1. Comparing with '==' operator (Reference Identity / Memory Address):");\r
        System.out.println("  s1 == s2                  : " + (s1 == s2) + " (Different memory addresses!)");\r
\r
        System.out.println("\\n>>> 2. Comparing with overridden 'equals()' (Semantic Value Equality):");\r
        System.out.println("  s1.equals(s2)             : " + s1.equals(s2) + " (Identical studentId & name!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 3: '==' vs equals() Comparison\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. '==' VS equals():\r
   - '=='       : Primitive value equality OR Object reference identity.\r
   - 'equals()' : Logical semantic equality of object contents.\r
   - Default Object.equals() delegates directly to 'this == obj'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"What is the fundamental difference between the '==' operator and the 'equals()' method in Java?",shortAnswer:"'==' tests for reference identity (checks if both variables point to the exact same memory address on the Heap). 'equals()' tests for logical/semantic equality (compares internal field values when overridden).",explanation:"By default, Object.equals() uses '==' until overridden by a class like String or custom entities.",hint:"'==' compares memory addresses; 'equals()' compares field contents.",level:"Beginner",codeExample:`s1 == s2; // false (different objects)
s1.equals(s2); // true (same fields)`}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Core Contract"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-amber-400 font-mono",children:"equals(Object obj)"})," Method: Reference Identity (",e.jsx("code",{className:"text-rose-400 font-mono",children:"=="}),") vs Semantic Equality"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the foundational comparison distinction in Java: memory reference addresses vs logical content equality."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"EqualsVsReferenceComparisonDemo.java",highlightLines:[17,18,19,20,34,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"equals() vs == FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 002_010 Topic 3: equals() vs ==",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic3_equals_vs_identity_note.txt"})}),e.jsx(r,{note:"'==' asks: 'Are these two variables pointing to the exact same spot in RAM?' while equals() asks: 'Do these two students have the same name and ID?'. Never use == for business object comparisons! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 002_010: The Object Class: equals(), hashCode(), toString() & clone()\r
 * Topic 4: The Mathematical Contract of equals(): 5 Invariant Properties\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.objectclass;\r
\r
public class EqualsMathematicalContractDemo {\r
\r
    public static class CourseToken {\r
        private String tokenCode;\r
        public CourseToken(String code) { this.tokenCode = code; }\r
\r
        @Override\r
        public boolean equals(Object obj) {\r
            if (this == obj) return true;\r
            if (obj == null || getClass() != obj.getClass()) return false;\r
            CourseToken other = (CourseToken) obj;\r
            return this.tokenCode != null && this.tokenCode.equals(other.tokenCode);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: THE 5 LAWS OF THE equals() CONTRACT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        CourseToken x = new CourseToken("JAVA-BKP-2026");\r
        CourseToken y = new CourseToken("JAVA-BKP-2026");\r
        CourseToken z = new CourseToken("JAVA-BKP-2026");\r
\r
        // 1. REFLEXIVE: x.equals(x) MUST be true\r
        System.out.println("  1. Reflexive  : x.equals(x) -> " + x.equals(x));\r
\r
        // 2. SYMMETRIC: x.equals(y) == y.equals(x)\r
        System.out.println("  2. Symmetric  : (x.equals(y) && y.equals(x)) -> " + (x.equals(y) && y.equals(x)));\r
\r
        // 3. TRANSITIVE: If x.equals(y) && y.equals(z) -> x.equals(z) MUST be true\r
        System.out.println("  3. Transitive : (x.equals(y) && y.equals(z) => x.equals(z)) -> " + (x.equals(y) && y.equals(z) && x.equals(z)));\r
\r
        // 4. CONSISTENT: Multiple invocations return the same result if state hasn't changed\r
        System.out.println("  4. Consistent : x.equals(y) == x.equals(y) -> " + (x.equals(y) == x.equals(y)));\r
\r
        // 5. NON-NULLITY: x.equals(null) MUST return false (NEVER throw NullPointerException!)\r
        System.out.println("  5. Non-Nullity: x.equals(null) -> " + x.equals(null));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_010: The Object Class & Core Contracts\r
Topic 4: Mathematical Contract of equals()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 5 EQUALS LAWS (Oracle Specification):\r
   - Reflexive  : For any non-null x: 'x.equals(x)' is true.\r
   - Symmetric  : 'x.equals(y)' is true if and only if 'y.equals(x)' is true.\r
   - Transitive : If 'x.equals(y)' and 'y.equals(z)', then 'x.equals(z)'.\r
   - Consistent : Repeated calls return same boolean value.\r
   - Non-Nullity: For any non-null x: 'x.equals(null)' MUST return false.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,C=[{question:"What are the 5 mathematical properties required by the 'equals()' contract in Java?",shortAnswer:"1. Reflexive (x.equals(x) == true), 2. Symmetric (x.equals(y) == y.equals(x)), 3. Transitive (x.equals(y) && y.equals(z) implies x.equals(z)), 4. Consistent (remains invariant unless fields change), 5. Non-nullity (x.equals(null) == false).",explanation:"Violating any of these 5 rules breaks HashSets, HashMaps, and sorting algorithms.",hint:"Reflexive, Symmetric, Transitive, Consistent, and Non-nullity.",level:"Intermediate",codeExample:"// Non-nullity: if (obj == null) return false;"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_010 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Mathematical Contracts"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Mathematical Contract of ",e.jsx("code",{className:"text-purple-400 font-mono",children:"equals()"}),": 5 Invariant Properties"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the five mandatory equivalence relation laws demanded by the Java Language Specification: Reflexive, Symmetric, Transitive, Consistent, and Non-nullity."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"EqualsMathematicalContractDemo.java",highlightLines:[13,14,27,30,33,36,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"equals() Contract FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:v,title:"Module 002_010 Topic 4: equals() Contract",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_010_topic4_equals_contract_note.txt"})}),e.jsx(r,{note:"If you violate even one of these 5 laws—especially non-nullity or symmetry—your objects will behave erratically in ArrayLists and HashSets. Always follow the 5 rules! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{N as T,k as a,R as b,A as c,E as d};
