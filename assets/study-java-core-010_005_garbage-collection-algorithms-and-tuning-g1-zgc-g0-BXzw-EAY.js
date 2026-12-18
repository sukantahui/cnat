import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 0: The Principle of Garbage Collection - Automatic Memory Reclamation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class PrincipleOfGarbageCollectionDemo {\r
\r
    public static class StudentSession {\r
        private final String studentName;\r
        public StudentSession(String name) { this.studentName = name; }\r
        @Override public String toString() { return "StudentSession[" + studentName + "]"; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: PRINCIPLE OF GARBAGE COLLECTION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Live referenced object:\r
        StudentSession activeSession = new StudentSession("Swadeep Paul (Barrackpore)");\r
        System.out.println("1. Active Live Object: " + activeSession);\r
\r
        // 2. Making an object eligible for Garbage Collection (Dereferencing):\r
        StudentSession temporarySession = new StudentSession("Tuhina Das (Temporary)");\r
        System.out.println("2. Created Temporary Session: " + temporarySession);\r
\r
        // Nullifying reference makes the heap object unreachable (Garbage!):\r
        temporarySession = null;\r
        System.out.println("   --> 'temporarySession' set to null: Object is now ELIGIBLE for GC!\\n");\r
\r
        System.out.println(">>> 3. HOW THE GARBAGE COLLECTOR OPERATES:");\r
        System.out.println("  1. Identifies unreferenced / unreachable objects in Heap memory.");\r
        System.out.println("  2. Reclaims memory occupied by those dead objects.");\r
        System.out.println("  3. Compacts fragmented memory blocks (in compacting collectors).");\r
        System.out.println("  4. Executes fully autonomously without explicit free() / delete calls.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 0: Principle of Garbage Collection\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS GARBAGE COLLECTION:\r
   - Automated dynamic memory management built into the Java Virtual Machine.\r
   - Eliminates manual pointer management ('malloc', 'free', 'delete' from C/C++).\r
   - Eliminates common memory bugs: dangling pointers, double-free, and most memory leaks.\r
\r
2. WHEN AN OBJECT BECOMES ELIGIBLE FOR GC:\r
   - When it cannot be reached by any chain of live references starting from a GC Root.\r
   - Explicitly nullifying references ('obj = null') or exiting a variable's scope makes objects unreachable.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,s=[{question:"Does calling System.gc() guarantee that the JVM will immediately run garbage collection?",shortAnswer:"No! System.gc() (and Runtime.getRuntime().gc()) is merely a non-binding hint or suggestion to the JVM. The JVM is free to delay, ignore, or perform GC at its own discretion.",explanation:"In production, calling System.gc() is an anti-pattern and often disabled via -XX:+DisableExplicitGC.",hint:"No, it is only a non-binding suggestion to the JVM.",level:"Beginner",codeExample:"System.gc(); // Hint only, no guarantee!"},{question:"What are the two major hazards of manual memory management in C/C++ that Java Garbage Collection eliminates?",shortAnswer:"1. Dangling Pointers (accessing memory that has already been deallocated), and 2. Double-Free errors (corrupting memory allocator tables by freeing the same pointer twice).",explanation:"Provides fundamental memory safety for the JVM ecosystem.",hint:"Dangling pointers and double-free memory corruption.",level:"Beginner",codeExample:"Java eliminates dangling pointers and double-free bugs."}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Principle of ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Garbage Collection"}),": Automatic Memory Reclamation"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Freeing developers from manual memory management: how the JVM background daemon tracks unreachable objects and reclaims heap memory."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:o,title:"PrincipleOfGarbageCollectionDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Garbage Collection FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 010_005 Topic 0: Principle of Garbage Collection",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic0_principle_of_garbage_collection_note.txt"})}),e.jsx(a,{note:"In C++, one forgotten free() causes memory leaks, and a double free() crashes the OS! In Java, the Garbage Collector runs automatically as a background daemon, scanning for unreachable objects and returning memory to the heap! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 1: Determining Object Liveness - Reference Counting vs GC Roots Reachability\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class LivenessRefcountingVsGcrootsDemo {\r
\r
    public static class CircularNode {\r
        public String label;\r
        public CircularNode next;\r
\r
        public CircularNode(String label) { this.label = label; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: LIVENESS - REF COUNTING VS GC ROOTS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Creating an isolated circular reference (Island of Isolation):\r
        CircularNode nodeA = new CircularNode("Barrackpore Node A");\r
        CircularNode nodeB = new CircularNode("Barrackpore Node B");\r
\r
        nodeA.next = nodeB; // A points to B\r
        nodeB.next = nodeA; // B points to A (Circular reference!)\r
\r
        System.out.println(">>> 1. CREATING CIRCULAR REFERENCE ISLAND:");\r
        System.out.println("  - nodeA.next points to: " + nodeA.next.label);\r
        System.out.println("  - nodeB.next points to: " + nodeB.next.label);\r
\r
        // 2. Severing references from the Stack (GC Root):\r
        nodeA = null;\r
        nodeB = null;\r
\r
        System.out.println("\\n>>> 2. SEVERING GC ROOT REFERENCES (nodeA = null, nodeB = null):");\r
        System.out.println("  - UNDER REFERENCE COUNTING: Both objects have count = 1 (each referenced by the other).");\r
        System.out.println("    --> Fatal Bug: Reference Counting CANNOT collect this memory (Memory Leak)!\\n");\r
        System.out.println("  - UNDER JAVA GC ROOTS REACHABILITY (Tracing):");\r
        System.out.println("    --> GC starts at GC Roots (active stack frames). Neither Node A nor Node B is reachable.");\r
        System.out.println("    --> Java correctly collects both objects as Garbage! (Island of Isolation reclaimed!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 1: Determining Liveness (Reference Counting vs GC Roots)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY REFERENCE COUNTING WAS REJECTED BY JAVA:\r
   - In Reference Counting, each object holds an integer count of inbound pointers.\r
   - Flaw: Circular References ('A → B → A') maintain a count &ge; 1 even when totally disconnected\r
     from the running application ('Island of Isolation').\r
\r
2. JAVA'S SOLUTION: GC ROOTS REACHABILITY ANALYSIS (Tracing):\r
   - A graph traversal algorithm starting from a set of known live pointers ('GC Roots').\r
   - Traverses all object references.\r
   - Any object in the heap that is not reachable via any path from a GC Root is marked dead.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"Why does Java use GC Roots Reachability Analysis instead of Reference Counting?",shortAnswer:"Reference counting fails to reclaim circular references (where two unreferenced objects point to each other, creating an Island of Isolation). Reachability analysis traverses object graphs from live GC Roots, ensuring circular dead structures are collected.",explanation:"Guarantees 100% reclamation of isolated cyclic graphs.",hint:"Reference counting cannot collect circular references (Islands of Isolation).",level:"Beginner",codeExample:"nodeA.next = nodeB; nodeB.next = nodeA; nodeA = null; nodeB = null;"},{question:"What is an 'Island of Isolation' in Java memory management?",shortAnswer:"A group of two or more objects that reference each other in a cycle, but where no object in the entire group is reachable from any active GC Root. The JVM Garbage Collector reclaims the entire group together.",explanation:"Reachable among themselves, but unreachable from any live thread.",hint:"A cycle of objects referencing each other with no connection to any GC Root.",level:"Intermediate",codeExample:"A <-> B with no external live pointers → Both collected by GC."}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Determining Object Liveness: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Reference Counting vs GC Roots Reachability"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Why Java rejected Reference Counting: the fatal circular reference bug (A references B, B references A) and how Tracing Reachability solves it."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"LivenessRefcountingVsGcrootsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Garbage Collection FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 010_005 Topic 1: Liveness: Reference Counting vs GC Roots",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic1_liveness_refcounting_vs_gcroots_note.txt"})}),e.jsx(a,{note:"Reference Counting fails completely on circular references (Node A points to Node B, and Node B points to Node A)! Java uses GC Roots Tracing Reachability Analysis instead: if you cannot walk to the object from a GC Root, it is garbage! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 2: What Constitutes a GC Root? - The 4 Primary Root Sources\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class WhatConstitutesGcRootDemo {\r
\r
    // GC ROOT CATEGORY 2: Static variable held in Metaspace/Class\r
    public static StudentRegistry globalAcademyRegistry = new StudentRegistry("Barrackpore Master Registry");\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: WHAT CONSTITUTES A GC ROOT - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // GC ROOT CATEGORY 1: Local variable in active Thread Stack frame\r
        StudentSession localSession = new StudentSession("Swadeep Paul");\r
\r
        // GC ROOT CATEGORY 4: Synchronized Monitor Lock\r
        Object monitorLock = new Object();\r
        synchronized (monitorLock) {\r
            System.out.println(">>> 1. ACTIVE GC ROOTS IN THIS JVM EXECUTION:");\r
            System.out.println("  - [GC ROOT 1]: Active Thread Stack Local Var -> 'localSession' (" + localSession.name + ")");\r
            System.out.println("  - [GC ROOT 2]: Static Class Variable in Metaspace -> 'globalAcademyRegistry' (" + globalAcademyRegistry.registryName + ")");\r
            System.out.println("  - [GC ROOT 3]: JNI Native References -> Global / Local C++ JNI handles");\r
            System.out.println("  - [GC ROOT 4]: Active Thread Synchronization Monitor -> 'monitorLock'");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    public static class StudentRegistry {\r
        public String registryName;\r
        public StudentRegistry(String name) { this.registryName = name; }\r
    }\r
\r
    public static class StudentSession {\r
        public String name;\r
        public StudentSession(String name) { this.name = name; }\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 2: What Constitutes a GC Root\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 4 PRIMARY CATEGORIES OF GC ROOTS:\r
   1. Active Thread Stack Frames : Local variables, parameters, and references on operand stacks of all running threads.\r
   2. Static Class Variables     : References held by static fields in loaded classes in Metaspace/Heap.\r
   3. JNI Native References      : Global / local C/C++ pointers created via Java Native Interface (JNI).\r
   4. Synchronization Monitors   : Objects currently locked by 'synchronized(obj)' blocks or used for thread signaling.\r
\r
2. REACHABILITY CONTRACT:\r
   - If an object is directly or indirectly referenced by ANY of the above roots, it is ALIVE.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"Why does an object referenced by a static field never get garbage collected during normal application execution?",shortAnswer:"Because static fields belong to the loaded Class object in Metaspace/Heap, which acts as a permanent GC Root. As long as the ClassLoader that loaded the class remains alive, the static reference keeps the target object alive.",explanation:"Common cause of memory leaks in static collection caches.",hint:"Static fields are GC Roots and remain reachable for the ClassLoader's lifetime.",level:"Beginner",codeExample:"public static final List<Item> CACHE = new ArrayList<>(); // GC Root!"},{question:"What are the four primary sources of GC Roots in the HotSpot JVM?",shortAnswer:"1. Thread Stack local variables/parameters, 2. Static class variables, 3. JNI native references, and 4. Active synchronization monitor locks.",explanation:"Foundation for all reachability analysis algorithms.",hint:"Stack variables, static fields, JNI references, and synchronization monitors.",level:"Intermediate",codeExample:"GC Roots = Stacks + Statics + JNI + Monitors"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What Constitutes a ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"GC Root"}),"? The 4 Primary Root Sources"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The anchors of reachability: Thread Stack local variables, Static fields in Metaspace, JNI native pointers, and Monitor lock references."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:p,title:"WhatConstitutesGcRootDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Garbage Collection FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 010_005 Topic 2: What Constitutes a GC Root",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic2_what_constitutes_gc_root_note.txt"})}),e.jsx(a,{note:"A GC Root is the starting point of the reachability graph! In Java, there are 4 main GC Roots: 1) Local variables on active thread stacks, 2) Static variables in classes, 3) JNI native pointers, and 4) Thread monitor locks! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 3: The Weak Generational Hypothesis - Infant Mortality & Young GC\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class WeakGenerationalHypothesisDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: WEAK GENERATIONAL HYPOTHESIS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. SIMULATING HIGH-THROUGHPUT TRANSIENT ALLOCATIONS (Infant Mortality):");\r
        long start = System.currentTimeMillis();\r
\r
        // 1 Million short-lived transient objects created in a loop:\r
        long totalCalculatedScore = 0;\r
        for (int i = 0; i < 1_000_000; i++) {\r
            // These transient ScoreRecord instances live for nanoseconds and die immediately in Eden:\r
            ScoreRecord temp = new ScoreRecord(i, (i % 100) + 0.5);\r
            totalCalculatedScore += (long) temp.score();\r
        }\r
\r
        long duration = System.currentTimeMillis() - start;\r
        System.out.println("  - Allocated and processed 1,000,000 transient objects in: " + duration + " ms");\r
        System.out.println("  - Final Calculated Score: " + totalCalculatedScore + "\\n");\r
\r
        System.out.println(">>> WHY GENERATIONAL GC IS SO POWERFUL:");\r
        System.out.println("  1. 99.9% of the 1,000,000 ScoreRecord objects died inside Eden space.");\r
        System.out.println("  2. Minor GC only visited the tiny fraction of LIVE objects to copy them.");\r
        System.out.println("  3. Dead objects have ZERO scanning overhead in a copying collector!");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    record ScoreRecord(int id, double score) {}\r
}\r
`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 3: Weak Generational Hypothesis\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE TENETS OF THE HYPOTHESIS:\r
   1. The vast majority of allocated objects die very shortly after allocation (high infant mortality).\r
   2. Objects that survive initial collections tend to live for a long time.\r
   3. References from Old Generation objects to Young Generation objects are rare.\r
\r
2. WHY IT REVOLUTIONIZED GC DESIGN:\r
   - In a Copying Collector (Eden → Survivor), the cost of GC is proportional ONLY to the number\r
     of LIVE objects, not the size of memory or number of dead objects!\r
   - Since 98% of objects are dead, Minor GC completes almost instantaneously!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,C=[{question:"Why is the performance cost of a Minor GC proportional to the number of live objects rather than the number of dead objects?",shortAnswer:"Because Minor GC uses a Copying algorithm. It only locates and copies surviving live objects to the target Survivor space; all remaining dead memory in Eden is wiped clean in a single pointer reset without iterating over dead objects.",explanation:"Makes collection of high-mortality young spaces extremely fast.",hint:"Cost depends only on copying live objects; dead memory is wiped in one operation.",level:"Intermediate",codeExample:"Live objects copied → Eden pointer reset to zero."},{question:"What proportion of objects in typical enterprise Java applications die in the Young Generation?",shortAnswer:"Empirical benchmarks show that between 95% and 99% of all instantiated objects die in the Young Generation before ever being promoted to the Old Generation.",explanation:"Validates the Weak Generational Hypothesis.",hint:"95% to 99% infant mortality rate.",level:"Beginner",codeExample:"98%+ objects die in Eden."}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Weak Generational Hypothesis: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Infant Mortality & Young GC Optimization"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The empirical foundation: analyzing object allocation lifespans, 98% infant mortality rates, and why generational collectors outperform monolithic heaps."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:y,title:"WeakGenerationalHypothesisDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Garbage Collection FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 010_005 Topic 3: Weak Generational Hypothesis",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic3_weak_generational_hypothesis_note.txt"})}),e.jsx(a,{note:"Think about a web request: DTOs, JSON tokens, and iterators are created, used, and discarded within 2 milliseconds! Generational collectors capitalize on this: by cleaning only the Young Gen, they reclaim 98% of dead memory in 2 milliseconds! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 4: Card Tables & Remembered Sets (RSet) - Cross-Generational Pointer Tracking\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class CardTablesRememberedSetsDemo {\r
\r
    public static class LongLivedCache {\r
        // Old Gen object holding a reference to a newly created Young Gen object:\r
        public Object youngStudentRef;\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: CARD TABLES & REMEMBERED SETS (RSET) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        LongLivedCache oldGenCache = new LongLivedCache(); // Assume promoted to Old Gen\r
\r
        // Cross-generational pointer created (Old Gen object references Young Gen object):\r
        oldGenCache.youngStudentRef = new Student("Swadeep Paul");\r
\r
        System.out.println(">>> THE CROSS-GENERATIONAL PROBLEM:");\r
        System.out.println("  - Problem: During Minor GC, how does the collector know 'Swadeep Paul' in Eden is referenced by an Old Gen object without scanning the entire Old Generation?");\r
        System.out.println("  - Solution: THE CARD TABLE & WRITE BARRIER!\\n");\r
\r
        System.out.println(">>> HOW THE CARD TABLE WORKS:");\r
        System.out.println("  1. The Old Gen memory is divided into 512-byte blocks called 'Cards'.");\r
        System.out.println("  2. A Card Table byte array maps 1 byte to every 512-byte card.");\r
        System.out.println("  3. JIT compiler injects a 'Write Barrier' assembly instruction on field writes (old.field = young).");\r
        System.out.println("  4. The Write Barrier marks that 512-byte card as 'DIRTY' (0x01).");\r
        System.out.println("  5. During Minor GC, the JVM only scans DIRTY cards instead of the whole Old Gen!");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    record Student(String name) {}\r
}\r
`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 4: Card Tables & Remembered Sets (RSet)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A CARD TABLE:\r
   - A byte array where each byte corresponds to a 512-byte region of the Old Generation heap.\r
   - Initialized to 0 (Clean).\r
\r
2. WRITE BARRIER MECHANISM:\r
   - Whenever an application thread mutates a reference ('oldObj.field = youngObj'), the JIT\r
     compiler automatically executes a microscopic write barrier:\r
     'CARD_TABLE[address >> 9] = 0;' (Marks the card dirty).\r
\r
3. MINOR GC SPEEDUP:\r
   - Minor GC scans only the dirty cards in the Card Table to discover cross-generational roots,\r
     avoiding a massive full Old Gen heap scan!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,R=[{question:"What is a Card Table in the HotSpot JVM and what size memory region does each card represent?",shortAnswer:"A Card Table is a byte array in memory where each byte corresponds to a 512-byte chunk (card) of Old Generation heap memory, tracking which cards contain references pointing into the Young Generation.",explanation:"Standard 512-byte card size in HotSpot.",hint:"A byte array where 1 byte represents 512 bytes of Old Gen heap.",level:"Advanced",codeExample:"Card size = 512 bytes (2^9 bytes, indexed via address >> 9)"},{question:"What is a Write Barrier in the context of JVM Garbage Collection?",shortAnswer:"A tiny snippet of JIT-compiled machine instructions executed automatically whenever an object reference field is updated, responsible for marking the corresponding card dirty in the Card Table.",explanation:"Maintains cross-generational pointer tracking in real time.",hint:"A JIT-injected instruction that marks cards dirty on reference mutations.",level:"Intermediate",codeExample:"oldObj.field = newYoungObj; // Triggers JIT write barrier"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Card Tables & Remembered Sets (RSet): ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Cross-Generational Pointers"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Avoiding full Old Gen scans: how the JVM uses a Card Table byte array and Write Barriers to track Old-to-Young references efficiently."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:S,title:"CardTablesRememberedSetsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Garbage Collection FAQs",questions:R})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:T,title:"Module 010_005 Topic 4: Card Tables & Remembered Sets",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic4_card_tables_remembered_sets_note.txt"})}),e.jsx(a,{note:"If an Old Gen object points to a Young Gen object, how does Minor GC know without scanning the entire 16GB Old Gen? It uses a Card Table! The JVM marks a 512-byte card as dirty in nanoseconds using a Write Barrier! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{v as T,N as a,O as b,I as c,k as d};
