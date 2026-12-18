import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as i}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 002_002: Constructors, Chaining & Object Lifecycle\r
 * Topic 15: Can Constructors Be static, final, synchronized, or abstract?\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.constructors;\r
\r
public class ProhibitedConstructorModifiersDemo {\r
\r
    public static class ModifierRulesCaseStudy {\r
        private String traineeName;\r
\r
        // Valid Constructor: Access Modifiers ONLY\r
        public ModifierRulesCaseStudy(String traineeName) {\r
            this.traineeName = traineeName;\r
        }\r
\r
        // ====================================================================\r
        // WHY PROHIBITED MODIFIERS CAUSE COMPILE-TIME ERRORS:\r
        // ====================================================================\r
        // 1. static: ILLEGAL!\r
        //    Constructors require an instance ('this') to populate fields.\r
        //    static members execute without any instance context.\r
        //    // public static ModifierRulesCaseStudy() {} -> COMPILE ERROR\r
\r
        // 2. final: ILLEGAL!\r
        //    final prevents method overriding in subclasses.\r
        //    Constructors are NEVER inherited or overridden in the first place!\r
        //    // public final ModifierRulesCaseStudy() {} -> COMPILE ERROR\r
\r
        // 3. abstract: ILLEGAL!\r
        //    abstract methods have no body and require subclass overrides.\r
        //    Constructors MUST initialize the instance's state.\r
        //    // public abstract ModifierRulesCaseStudy(); -> COMPILE ERROR\r
\r
        // 4. synchronized: ILLEGAL!\r
        //    Locking 'this' during construction is forbidden because the object\r
        //    is still being created on the private thread stack (no other thread can see it).\r
        //    // public synchronized ModifierRulesCaseStudy() {} -> COMPILE ERROR\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: PROHIBITED CONSTRUCTOR MODIFIERS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. The 4 Forbidden Constructor Modifiers in Java:");\r
        System.out.println("  [X] static       -> modifier static not allowed here (needs 'this')");\r
        System.out.println("  [X] final        -> modifier final not allowed here (never overridden)");\r
        System.out.println("  [X] abstract     -> modifier abstract not allowed here (must initialize)");\r
        System.out.println("  [X] synchronized -> modifier synchronized not allowed here (thread-confined at birth)");\r
\r
        System.out.println("\\n>>> 2. Valid Modifiers Permitted on Constructors:");\r
        System.out.println("  [✔] public, protected, package-private, private");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_002: Constructors, Constructor Chaining & Object Lifecycle\r
Topic 15: Prohibited Constructor Modifiers: static, final, synchronized, abstract\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 4 PROHIBITED MODIFIERS:\r
   -----------------------------------------------------------------------------\r
   MODIFIER         WHY FORBIDDEN BY JLS COMPILER SPECIFICATION\r
   -----------------------------------------------------------------------------\r
   static           Requires 'this' instance; static has no instance context.\r
   final            Constructors cannot be inherited or overridden.\r
   abstract         Constructors must have an executable body to initialize fields.\r
   synchronized     Object is private to creating thread until publication.\r
   -----------------------------------------------------------------------------\r
\r
2. PERMITTED MODIFIERS:\r
   - Access modifiers ONLY: public, protected, default, private.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why can a constructor NOT be declared 'static' in Java?",shortAnswer:"Because constructors fundamentally operate on the newly allocated Heap object referenced by 'this', whereas static members have no 'this' instance context.",explanation:"Static members belong to the class in Metaspace. Constructors exist solely to initialize an individual object instance.",hint:"Constructors operate on 'this'; static has no 'this'.",level:"Beginner",codeExample:"// Compile Error: public static Student() {}"},{question:"Why can a constructor NOT be declared 'final' in Java?",shortAnswer:"Because constructors are not inherited and cannot be overridden by subclasses, making the 'final' keyword completely redundant and illegal.",explanation:"Since overriding is impossible for constructors, 'final' serves no semantic purpose.",hint:"Constructors cannot be overridden, so final is meaningless.",level:"Beginner",codeExample:"// Compile Error: public final Student() {}"},{question:"Why can a constructor NOT be declared 'abstract' in Java?",shortAnswer:"Because abstract declarations lack implementation bodies, but constructors must execute to initialize instance memory.",explanation:"An abstract constructor would mean an object could not initialize its own memory fields, breaking object encapsulation.",hint:"Constructors must contain executable initialization bodies.",level:"Intermediate",codeExample:"// Compile Error: public abstract Student();"},{question:"Why can a constructor NOT be declared 'synchronized' in Java?",shortAnswer:"Because during construction, the object reference is thread-confined to the creating thread and cannot be accessed by any other thread.",explanation:"Synchronization is designed to coordinate multiple threads accessing a shared object. At birth, the object has not yet been published to any other thread.",hint:"Object is thread-confined until constructor completes.",level:"Advanced",codeExample:"// Compile Error: public synchronized Student() {}"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_002 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Compiler Prohibitions"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Can Constructors Be static, final, synchronized, or abstract?"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Deep-dive into the architectural reasons why Java prohibits ",e.jsx("code",{className:"text-rose-400 font-mono",children:"static"}),", ",e.jsx("code",{className:"text-rose-400 font-mono",children:"final"}),", ",e.jsx("code",{className:"text-rose-400 font-mono",children:"abstract"}),", and ",e.jsx("code",{className:"text-rose-400 font-mono",children:"synchronized"})," on constructor declarations."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"🚫"})," The 4 Illegal Constructor Keywords"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm",children:[e.jsxs("div",{className:"p-4 bg-rose-950/30 rounded-xl border border-rose-800/40 space-y-2",children:[e.jsx("h3",{className:"text-rose-300 font-bold",children:"1. Why NOT static?"}),e.jsxs("p",{className:"text-slate-300",children:["Constructors initialize the living ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this"})," instance. Static members have no instance pointer."]})]}),e.jsxs("div",{className:"p-4 bg-rose-950/30 rounded-xl border border-rose-800/40 space-y-2",children:[e.jsx("h3",{className:"text-rose-300 font-bold",children:"2. Why NOT final?"}),e.jsxs("p",{className:"text-slate-300",children:["Constructors are not inherited and cannot be overridden, making ",e.jsx("code",{className:"text-amber-300 font-mono",children:"final"})," redundant."]})]}),e.jsxs("div",{className:"p-4 bg-rose-950/30 rounded-xl border border-rose-800/40 space-y-2",children:[e.jsx("h3",{className:"text-rose-300 font-bold",children:"3. Why NOT abstract?"}),e.jsx("p",{className:"text-slate-300",children:"An abstract constructor has no body, leaving fields uninitialized."})]}),e.jsxs("div",{className:"p-4 bg-rose-950/30 rounded-xl border border-rose-800/40 space-y-2",children:[e.jsx("h3",{className:"text-rose-300 font-bold",children:"4. Why NOT synchronized?"}),e.jsx("p",{className:"text-slate-300",children:"The object is thread-confined during construction. No other thread can see it until it returns."})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"ProhibitedConstructorModifiersDemo.java",highlightLines:[12,17,22,27,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Prohibited Constructor Modifiers FAQs (Technical Q&As)",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 002_002 Topic 15: Prohibited Constructor Modifiers",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_002_topic15_prohibited_modifiers_note.txt"})}),e.jsx(i,{note:"Remember: Only access modifiers (public, protected, package, private) are permitted on constructors. Never put static, final, abstract, or synchronized on your constructor! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 002_002: Constructors, Chaining & Object Lifecycle\r
 * Topic 16: Recursive Constructor Invocation Compilation Error\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.constructors;\r
\r
public class RecursiveConstructorErrorDemo {\r
\r
    // Valid Non-Circular Chaining Example\r
    public static class CleanChainingModel {\r
        private int id;\r
        private String name;\r
\r
        public CleanChainingModel() {\r
            this(101); // 0-arg calls 1-arg\r
        }\r
\r
        public CleanChainingModel(int id) {\r
            this(id, "Standard Trainee"); // 1-arg calls 2-arg\r
        }\r
\r
        public CleanChainingModel(int id, String name) {\r
            // Master constructor: TERMINATES CHAIN! (No this() call)\r
            this.id = id;\r
            this.name = name;\r
            System.out.printf("  [CLEAN CHAIN TERMINATED] ID: %d, Name: %s\\n", this.id, this.name);\r
        }\r
    }\r
\r
    // ========================================================================\r
    // THE RECURSIVE CONSTRUCTOR ERROR TRAP:\r
    // ========================================================================\r
    // If you write circular this() calls:\r
    // class CircularModel {\r
    //     CircularModel() { this(10); } // Constructor A calls B\r
    //     CircularModel(int x) { this(); } // Constructor B calls A!\r
    // }\r
    //\r
    // The Java compiler detects the cycle and refuses to compile:\r
    // "ERROR: recursive constructor invocation"\r
    // ========================================================================\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: RECURSIVE CONSTRUCTOR INVOCATION ANALYSIS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Creating Clean Terminating Constructor Chain:");\r
        CleanChainingModel model = new CleanChainingModel();\r
\r
        System.out.println("\\n>>> 2. Architectural Analysis of Recursive Constructor Error:");\r
        System.out.println("  - Why does javac check for cycles? Because unlike methods with base cases,");\r
        System.out.println("    constructor chaining via this() on line 1 is UNCONDITIONALLY recursive.");\r
        System.out.println("  - Allowing circular this() would freeze the JVM or trigger StackOverflowError.");\r
        System.out.println("  - Therefore, Java catches and rejects circular this() at COMPILE TIME!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_002: Constructors, Constructor Chaining & Object Lifecycle\r
Topic 16: Recursive Constructor Invocation Compilation Error\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RECURSIVE CONSTRUCTOR LAW:\r
   -----------------------------------------------------------------------------\r
   - Constructor chaining MUST be a Directed Acyclic Graph (DAG).\r
   - Every chain of 'this()' calls MUST terminate at a Master Constructor that\r
     does NOT call 'this()'.\r
   - Any cycle (A → B → A) triggers:\r
     "compile-time error: recursive constructor invocation"\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What is the 'recursive constructor invocation' error in Java?",shortAnswer:"A compile-time error triggered when overloaded constructors form a circular delegation loop using 'this()' (e.g. A calls B, and B calls A).",explanation:"Because 'this()' must be on line 1, constructor chaining is unconditional. The compiler builds a dependency graph and rejects circular dependencies.",hint:"Compile error caused by circular this() calls.",level:"Beginner",codeExample:`// Compile Error: recursive constructor invocation
Demo() { this(1); }
Demo(int x) { this(); }`},{question:"Why does Java catch constructor recursion at compile time, whereas method recursion is detected at runtime?",shortAnswer:"Method recursion can have dynamic runtime base cases ('if (n > 0) rec()'). Constructor 'this()' calls on line 1 are unconditional and can never terminate.",explanation:"Since constructor chaining has no base case exit, it is guaranteed to be an infinite loop, allowing javac to reject it at compile time.",hint:"Constructor this() is unconditional; method recursion has runtime base cases.",level:"Intermediate",codeExample:`// Method recursion has 'if (n <= 1) return;'
// Constructor this() has no conditionals allowed`}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_002 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Compiler Trap & Detection"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Recursive Constructor Invocation Compilation Error"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand why the Java compiler strictly prohibits circular ",e.jsx("code",{className:"text-rose-400 font-mono",children:"this()"})," chains, how javac detects dependency cycles, and how to guarantee that every constructor chain terminates cleanly."]})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"🔄"})," The Circular Delegation Trap"]}),e.jsx("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:e.jsxs("p",{children:["When writing overloaded constructors, calling ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this()"})," creates a delegation chain. If Constructor A calls Constructor B, and Constructor B calls Constructor A, an infinite loop is forged. Java detects this at compile time with the error ",e.jsx("strong",{className:"text-rose-400 font-mono",children:"recursive constructor invocation"}),"."]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"RecursiveConstructorErrorDemo.java",highlightLines:[12,16,20,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Recursive Constructor FAQs (Technical Q&As)",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 002_002 Topic 16: Recursive Constructor Error",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_002_topic16_recursive_constructor_note.txt"})}),e.jsx(i,{note:"Every chain of this(...) calls must terminate at a Master constructor that assigns the fields. Never allow constructor A to call B if B calls A! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 002_002: Constructors, Chaining & Object Lifecycle\r
 * Topic 17: Constructors in Immutable Classes: Safe Final Field Assignment\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.constructors;\r
\r
import java.util.ArrayList;\r
import java.util.Collections;\r
import java.util.List;\r
import java.util.Objects;\r
\r
public class ImmutableClassConstructorSafetyDemo {\r
\r
    // Immutable Domain Entity\r
    public static final class ImmutableStudentCertification {\r
        // All fields are private and final\r
        private final int certificateId;\r
        private final String studentName;\r
        private final String certifiedSkill;\r
        private final List<String> verifiedTopics;\r
\r
        // Constructor establishing complete immutability & defensive copying\r
        public ImmutableStudentCertification(int id, String name, String skill, List<String> topics) {\r
            if (id <= 0) throw new IllegalArgumentException("ID must be positive.");\r
            this.certificateId = id;\r
            this.studentName = Objects.requireNonNull(name, "Name required");\r
            this.certifiedSkill = Objects.requireNonNull(skill, "Skill required");\r
\r
            // CRITICAL IMMUTABILITY RULE: Defensive Copy of mutable list\r
            this.verifiedTopics = Collections.unmodifiableList(new ArrayList<>(topics));\r
\r
            // NEVER leak 'this' reference to another thread during construction!\r
            System.out.printf("  [IMMUTABLE CERTIFICATE] Created for: %s | ID: %d\\n", this.studentName, this.certificateId);\r
        }\r
\r
        // Getters ONLY, zero setters\r
        public int getCertificateId() { return certificateId; }\r
        public String getStudentName() { return studentName; }\r
        public String getCertifiedSkill() { return certifiedSkill; }\r
        public List<String> getVerifiedTopics() { return verifiedTopics; }\r
\r
        public void printBadge() {\r
            System.out.printf("  -> CERT-%04d: %s [%s] Topics: %s\\n",\r
                    certificateId, studentName, certifiedSkill, verifiedTopics);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 17: IMMUTABLE CLASS CONSTRUCTOR SAFETY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> rawTopics = new ArrayList<>();\r
        rawTopics.add("OOP Foundations");\r
        rawTopics.add("Constructor Lifecycle");\r
\r
        System.out.println(">>> 1. Creating Immutable Certificate for Swadeep Paul:");\r
        ImmutableStudentCertification cert = new ImmutableStudentCertification(101, "Swadeep Paul", "Java Specialist", rawTopics);\r
        cert.printBadge();\r
\r
        System.out.println("\\n>>> 2. Attempting to mutate original list after construction:");\r
        rawTopics.add("Hacked Topic After Construction");\r
        System.out.println("  Certificate topics remain safe (Defensive Copy): " + cert.getVerifiedTopics());\r
\r
        System.out.println("\\n>>> 3. Attempting to mutate returned list via getter:");\r
        try {\r
            cert.getVerifiedTopics().add("Direct Hacker Topic");\r
        } catch (UnsupportedOperationException ex) {\r
            System.out.println("  [PROTECTED] Attempting to mutate returned list threw: " + ex.getClass().getSimpleName());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_002: Constructors, Constructor Chaining & Object Lifecycle\r
Topic 17: Constructors in Immutable Classes: Safe Final Field Assignment\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RULES OF IMMUTABLE CLASS CONSTRUCTORS:\r
   -----------------------------------------------------------------------------\r
   - Class is marked 'final' (prevents subclass mutation).\r
   - All fields are 'private final'.\r
   - Constructor performs DEFENSIVE COPYING on all mutable arguments (List, Date).\r
   - Getters return unmodifiable views or defensive copies.\r
   - NEVER let 'this' reference escape during construction!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What role does the constructor play in forging an Immutable Class in Java?",shortAnswer:"The constructor performs atomic validation, initializes all 'final' fields, and performs defensive copying of mutable arguments before publishing the object.",explanation:"Because immutable classes have no setters, the constructor is the sole opportunity to configure object state.",hint:"Atomic initialization of all final fields and defensive copying.",level:"Intermediate",codeExample:"public final class Point { private final int x; public Point(int x) { this.x = x; } }"},{question:"What is the 'this reference escape' trap in constructors, and why is it dangerous for immutability?",shortAnswer:"Passing 'this' to an outside thread, listener, or static collection inside the constructor before the constructor finishes executing.",explanation:"Other threads may see partially initialized final fields, destroying thread-safety guarantees of the Java Memory Model.",hint:"Never publish 'this' to other threads inside the constructor.",level:"Advanced",codeExample:"// Anti-pattern: EventManager.register(this); // Inside constructor"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_002 · Topic 17"}),e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full",children:"Thread-Safety & Immutability"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Constructors in Immutable Classes: Safe Final Field Assignment"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how to design rock-solid immutable entities in Java. Master defensive copying of mutable collections, safe ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"final"}),' field assignments, and avoiding the dangerous "this reference escape" trap.']})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," Building Thread-Safe Invariant Shields"]}),e.jsx("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:e.jsxs("p",{children:["An ",e.jsx("strong",{children:"Immutable Object"})," cannot be altered once created. Its constructor serves as the sole gateway for state setup, requiring defensive copying of incoming collections and absolute freeze semantics."]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"ImmutableClassConstructorSafetyDemo.java",highlightLines:[19,26,44,50]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Immutable Class Constructors FAQs (Technical Q&As)",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:h,title:"Module 002_002 Topic 17: Immutable Class Constructors",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_002_topic17_immutable_constructors_note.txt"})}),e.jsx(i,{note:"In concurrent enterprise Java, immutability is king. Always defensively copy mutable collections in your constructor, assign final fields, and never let 'this' escape before the constructor finishes! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 002_002: Constructors, Chaining & Object Lifecycle\r
 * Topic 18: Real-World Modeling: User Profile Initialization with Multiple Optional Parameters\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.constructors;\r
\r
import java.util.Objects;\r
\r
public class UserProfileInitializationTelescopingDemo {\r
\r
    // Capstone Entity: TraineeEnrollmentProfile\r
    public static class TraineeEnrollmentProfile {\r
        // Mandatory fields\r
        private final int rollId;\r
        private final String studentName;\r
        private final String primaryPhone;\r
\r
        // Optional fields with defaults\r
        private final String emailAddress;\r
        private final String campusHub;\r
        private final boolean isHostelRequired;\r
        private final double scholarshipPercentage;\r
\r
        // Overloaded Telescoping Constructor 1: Mandatory Fields Only\r
        public TraineeEnrollmentProfile(int rollId, String studentName, String primaryPhone) {\r
            this(rollId, studentName, primaryPhone, "not_provided@coderaccotax.com", "Barrackpore Hub", false, 0.0);\r
        }\r
\r
        // Overloaded Telescoping Constructor 2: Mandatory + Email & Hub\r
        public TraineeEnrollmentProfile(int rollId, String studentName, String primaryPhone, String email, String hub) {\r
            this(rollId, studentName, primaryPhone, email, hub, false, 0.0);\r
        }\r
\r
        // Master Canonical Constructor: All Fields\r
        public TraineeEnrollmentProfile(int rollId, String studentName, String primaryPhone,\r
                                       String emailAddress, String campusHub,\r
                                       boolean isHostelRequired, double scholarshipPercentage) {\r
            if (rollId <= 0) throw new IllegalArgumentException("Invalid roll ID.");\r
            this.rollId = rollId;\r
            this.studentName = Objects.requireNonNull(studentName, "Name required");\r
            this.primaryPhone = Objects.requireNonNull(primaryPhone, "Phone required");\r
            this.emailAddress = emailAddress;\r
            this.campusHub = campusHub;\r
            this.isHostelRequired = isHostelRequired;\r
            this.scholarshipPercentage = scholarshipPercentage;\r
\r
            System.out.printf("  [ENROLLMENT ENGINE] Profile active for %s (Roll: %d) at %s\\n",\r
                    this.studentName, this.rollId, this.campusHub);\r
        }\r
\r
        public void printSummary() {\r
            System.out.println("  +-------------------------------------------------------------------+");\r
            System.out.printf("  | ENROLLED TRAINEE : %-46s |\r
", studentName + " (Roll " + rollId + ")");\r
            System.out.printf("  | Contact Phone    : %-46s |\r
", primaryPhone);\r
            System.out.printf("  | Email Address    : %-46s |\r
", emailAddress);\r
            System.out.printf("  | Academic Hub     : %-46s |\r
", campusHub);\r
            System.out.printf("  | Hostel Facility  : %-46s |\r
", (isHostelRequired ? "YES (AC Hostel)" : "NO (Day Scholar)"));\r
            System.out.printf("  | Scholarship Rate : %-45.1f%% |\r
", scholarshipPercentage);\r
            System.out.println("  +-------------------------------------------------------------------+");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 18: USER PROFILE INITIALIZATION ENGINE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Enrolling Swadeep Paul with Basic Mandatory Information:");\r
        TraineeEnrollmentProfile s1 = new TraineeEnrollmentProfile(101, "Swadeep Paul", "+91 98765 43210");\r
        s1.printSummary();\r
\r
        System.out.println("\\n>>> 2. Enrolling Tuhina Das with Email & Naihati Hub:");\r
        TraineeEnrollmentProfile s2 = new TraineeEnrollmentProfile(102, "Tuhina Das", "+91 98765 11111", "tuhina@naihati.edu", "Naihati Hub");\r
        s2.printSummary();\r
\r
        System.out.println("\\n>>> 3. Enrolling Debangshu Mukherjee with Full Scholarship & Hostel:");\r
        TraineeEnrollmentProfile s3 = new TraineeEnrollmentProfile(103, "Debangshu Mukherjee", "+91 98765 22222",\r
                "debangshu@barrackpore.com", "Barrackpore Hub", true, 90.0);\r
        s3.printSummary();\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 002_002 CONSTRUCTORS & LIFECYCLE 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 002_002: Constructors, Constructor Chaining & Object Lifecycle\r
Topic 18: Real-World Modeling: User Profile Initialization & Telescoping Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ARCHITECTURAL PATTERN SUMMARY:\r
   -----------------------------------------------------------------------------\r
   - Mandatory parameters are required by all constructors.\r
   - Optional parameters receive sensible domain defaults.\r
   - All constructors chain into 1 Master Constructor via 'this(...)'.\r
   - Immutable fields guarantee domain invariant safety.\r
\r
2. MODULE 002_002 SUMMARY:\r
   - Object Genesis: new (memory allocation) + Constructor (state initialization).\r
   - Constructor Laws: Name matches class, NO return type (not even void).\r
   - Chaining: this(...) on Line 1 funnels to Master Constructor.\r
   - IIB Execution: Executes after super() and before constructor body.\r
   - Security: Private constructors for Singletons & Utility toolkits.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"What is the Telescoping Constructor Pattern in enterprise domain modeling?",shortAnswer:"A pattern where a class provides multiple overloaded constructors starting from mandatory parameters, chaining each into a master constructor with default values for optional fields.",explanation:"It provides clean, flexible instantiation while ensuring mandatory invariants are never omitted.",hint:"Overloaded constructors cascading into a single master constructor.",level:"Intermediate",codeExample:"User(id, name) → User(id, name, email) → Master(id, name, email, role, phone)"},{question:"When should the Telescoping Constructor Pattern be refactored into the Builder Pattern?",shortAnswer:"When a class has more than 4 or 5 optional parameters of the same data type (e.g. multiple booleans or Strings), which can lead to parameter ordering confusion.",explanation:"Builders provide named fluent methods, preventing accidental swapping of adjacent boolean/String arguments.",hint:"Use Builder when optional parameters exceed 4-5 or have identical types.",level:"Advanced",codeExample:'User.builder().name("Swadeep").hostel(true).build();'}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 002_002 · Topic 18"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone Domain Modeling"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Real-World Modeling: User Profile Initialization & Telescoping Patterns"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize all constructor lifecycle mechanics into an enterprise-grade Student Enrollment Engine. Handle mandatory vs optional attributes, master constructor cascading, and prepare for the Builder pattern."})]}),e.jsxs("section",{className:"space-y-5 bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-lg",children:[e.jsxs("h2",{className:"text-2xl font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," The Capstone Student Enrollment Engine"]}),e.jsx("div",{className:"space-y-4 text-slate-300 leading-relaxed text-sm md:text-base",children:e.jsxs("p",{children:["In real-world applications, entities like student profiles have mandatory fields (Roll, Name, Phone) alongside multiple optional fields (Email, Hub, Hostel, Scholarship). By combining ",e.jsx("strong",{children:"Constructor Overloading"}),", ",e.jsx("strong",{children:"this() Chaining"}),", and ",e.jsx("strong",{children:"Immutable Invariants"}),", we forge an enterprise-grade enrollment engine."]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"UserProfileInitializationTelescopingDemo.java",highlightLines:[21,26,32,57,61,65]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"User Profile Modeling FAQs (Technical Q&As)",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 002_002 Topic 18: Real-World Profile Initialization",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"002_002_topic18_user_profile_modeling_note.txt"})}),e.jsx(i,{note:"Congratulations on completing Module 002_002! You have mastered object genesis, constructor rules, chaining with this(), IIB execution order, copy constructors, and immutability. You now possess rock-solid Java OOP initialization mastery! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{T,j as a,E as b,I as c};
