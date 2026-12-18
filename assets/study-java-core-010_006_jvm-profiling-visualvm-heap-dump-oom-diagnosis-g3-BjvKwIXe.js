import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 15: The MAT Leak Suspects Report - Automated Memory Hog Diagnosis\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
public class MatLeakSuspectsReportDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: THE MAT LEAK SUSPECTS REPORT - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> SAMPLE MAT LEAK SUSPECTS REPORT OUTPUT:");\r
        System.out.println("  ┌─────────────────────────────────────────────────────────────────────────────┐");\r
        System.out.println("  │ Problem Suspect 1:                                                          │");\r
        System.out.println("  │ The instance 'com.coderaccotax...StudentRegistryService' loaded by          │");\r
        System.out.println("  │ 'jdk.internal.loader.ClassLoaders$AppClassLoader' occupies 3,450,120,400    │");\r
        System.out.println("  │ bytes (82.45% of the total heap).                                           │");\r
        System.out.println("  │                                                                             │");\r
        System.out.println("  │ Keywords:                                                                   │");\r
        System.out.println("  │   - com.coderaccotax.javatutorial.profiling.StudentRegistryService          │");\r
        System.out.println("  │   - java.util.concurrent.ConcurrentHashMap$Node[]                          │");\r
        System.out.println("  └─────────────────────────────────────────────────────────────────────────────┘\\n");\r
\r
        System.out.println(">>> ACTIONABLE NEXT STEPS FROM THE REPORT:");\r
        System.out.println("  1. Click 'Details' on Problem Suspect 1.");\r
        System.out.println("  2. View the Shortest Path to GC Roots to find the field holding the map.");\r
        System.out.println("  3. Inspect Map key/value contents to verify what data leaked.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 15: The MAT Leak Suspects Report\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT THE REPORT REVEALS:\r
   - Uses heuristic algorithms to identify single objects or collections that dominate &gt;10% of the heap.\r
   - Shows the exact class name, ClassLoader, and retained byte size.\r
   - Lists relevant keywords and stack traces active during allocation.\r
\r
2. SPEED OF TRIAGE:\r
   - Solves the vast majority of production OOM incidents in under 5 minutes of analysis!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"What threshold does Eclipse MAT typically use to flag an object as a 'Problem Suspect' in the Leak Suspects Report?",shortAnswer:"MAT flags any single object, collection, or retained object subtree that dominates more than roughly 10% to 15% of the total heap memory.",explanation:"Heuristic based on anomalous memory accumulation.",hint:"Objects dominating more than ~10-15% of total heap memory.",level:"Intermediate",codeExample:"Problem Suspect: 1 instance occupies 82% of heap."},{question:"What section of the Problem Suspect Details view shows the exact thread and call stack that allocated the leaking object?",shortAnswer:"The 'Thread Details' / 'Accumulated Objects by Class' section, which links the object to the active Thread Stack frame at the time the dump was captured.",explanation:"Pins the leak down to the specific line of code.",hint:"Thread Details / Stack Trace section.",level:"Intermediate",codeExample:"Thread Details → Displays call stack and local variable anchors."}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The MAT Leak Suspects Report: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Automated Memory Hog Diagnosis"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Automated triage: interpreting the Leak Suspects pie chart, Problem Suspect descriptions, and accumulated object graph clusters."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"MatLeakSuspectsReportDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 010_006 Topic 15: The Leak Suspects Report",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic15_mat_leak_suspects_report_note.txt"})}),e.jsx(r,{note:"When you open a heap dump in MAT, the Leak Suspects Report gives you a pie chart showing: 'Problem Suspect 1: 1 instance of java.util.HashMap occupies 85% of total heap!' It points right at the crime scene! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 16: The MAT Dominator Tree - Retained Memory Accumulation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
public class MatDominatorTreeDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: THE MAT DOMINATOR TREE - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHAT IS A DOMINATOR IN GRAPH THEORY:");\r
        System.out.println("  - Node A 'dominates' Node B if EVERY path from the GC Roots to B must pass through A.");\r
        System.out.println("  - Consequence: If Node A is garbage collected, Node B is GUARANTEED to become unreachable and collected too!\\n");\r
\r
        System.out.println(">>> DOMINATOR TREE HIERARCHY EXAMPLE:");\r
        System.out.println("  [GC ROOT] -> StudentRegistry (Dominator) [Retained Heap: 500 MB]");\r
        System.out.println("                 ├── HashMap$Node[]        [Retained Heap: 499 MB]");\r
        System.out.println("                 │     ├── StudentRecord 1  [Retained Heap: 250 MB]");\r
        System.out.println("                 │     └── StudentRecord 2  [Retained Heap: 249 MB]");\r
        System.out.println("                 └── RegistryConfig        [Retained Heap: 1 MB]\\n");\r
\r
        System.out.println(">>> WHY IT IS INVALUABLE:");\r
        System.out.println("  - It instantly identifies the 'Head of the Snake' — the single parent object responsible for hoarding memory!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 16: The Dominator Tree\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DOMINATOR TREE DEFINITION:\r
   - Transforms the complex, cyclical object reference graph into a strict, tree-shaped\r
     dominator hierarchy.\r
   - The top nodes in the Dominator Tree are the single largest memory retainers in the JVM.\r
\r
2. IMMEDIATE DOMINATOR (idom):\r
   - The unique closest node that dominates a target node.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,p=[{question:"What does it mean if Object X dominates Object Y in the Eclipse MAT Dominator Tree?",shortAnswer:"It means that every reference path from the GC Roots to Object Y passes through Object X. If Object X is dereferenced and garbage collected, Object Y is guaranteed to be collected as well.",explanation:"Object X is the exclusive gateway keeping Object Y alive.",hint:"Every path from GC Roots to Y goes through X.",level:"Advanced",codeExample:"GC Root → X → Y (X dominates Y; removing X frees Y)"},{question:"How do you use the Dominator Tree in MAT to find the root cause of a memory leak?",shortAnswer:"Sort the Dominator Tree descending by 'Retained Heap'. The topmost root node in the tree is the primary accumulator object retaining the vast majority of leaked memory.",explanation:"Drilling down into the top dominator exposes the leaking collection.",hint:"Sort descending by Retained Heap to find the top hoarding object.",level:"Intermediate",codeExample:"Sort Dominator Tree by Retained Heap → Expand top row."}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The MAT Dominator Tree: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Retained Memory Accumulation"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Graph theory in memory forensics: understanding object domination, immediate dominators, and retained heap subtree cascading."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"MatDominatorTreeDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 010_006 Topic 16: The Dominator Tree",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic16_mat_dominator_tree_note.txt"})}),e.jsx(r,{note:"In the Dominator Tree, if Object A dominates Object B, that means the ONLY way to reach B is through A! If you delete A, all memory for B and its children is immediately freed! That is Retained Heap! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 17: Histogram View - Shallow Heap vs Retained Heap\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
public class HistogramShallowVsRetainedHeapDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 17: SHALLOW HEAP VS RETAINED HEAP - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> SHALLOW HEAP VS RETAINED HEAP DEFINITIONS:");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
        System.out.println("  METRIC             DEFINITION                                            TYPICAL EXAMPLE");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
        System.out.println("  Shallow Heap Size  Memory consumed by the object's OWN fields/header.    HashMap instance = 48 bytes");\r
        System.out.println("  Retained Heap Size Total memory that would be FREED if this object is GC'd. Map + 50,000 entries = 250 MB!");\r
        System.out.println("  --------------------------------------------------------------------------------------------------\\n");\r
\r
        System.out.println(">>> WHY THIS MATTERS IN PRODUCTION TRIAGE:");\r
        System.out.println("  - Sorting a Histogram by Shallow Heap shows 'byte[]' and 'java.lang.String' at the top (symptom, not cause!).");\r
        System.out.println("  - Sorting by Retained Heap reveals the real culprit (the Cache or Service object holding those bytes!).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 17: Shallow vs Retained Heap\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SHALLOW HEAP:\r
   - The memory allocated to hold the object's own direct state (Object Header + primitive fields + reference pointers).\r
   - Does NOT include memory of referenced objects!\r
\r
2. RETAINED HEAP:\r
   - The sum of Shallow Heap sizes of all objects that are reachable EXCLUSIVELY through this object.\r
   - The exact amount of RAM returned to the JVM if this object is collected.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"Why do 'byte[]' and 'java.lang.String' almost always have the highest Shallow Heap in a memory dump histogram, even when they are not the root cause of a leak?",shortAnswer:"Because Strings and byte arrays are the primary data payload containers used by business objects, JSON payloads, and network buffers. The root cause is the collection or service object retaining references to those strings/arrays (which shows high Retained Heap).",explanation:"byte[] is the victim payload; the holding collection is the criminal.",hint:"They are payload containers; the container object has high Retained Heap.",level:"Intermediate",codeExample:"Shallow: byte[] = 80%; Retained: StudentCache = 80%"},{question:"What is the difference between Retained Heap and Deep Heap?",shortAnswer:"Deep Heap is the sum of sizes of all objects reachable from an object (regardless of whether others reference them), whereas Retained Heap includes ONLY objects that are exclusively reachable from this object and will be freed if it is garbage collected.",explanation:"Retained Heap accurately reflects reclaimable memory.",hint:"Retained Heap counts only exclusively reachable objects that will be freed upon collection.",level:"Advanced",codeExample:"Retained Heap = Exclusively dominated objects."}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 17"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Histogram View: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Shallow Heap vs Retained Heap"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The essential distinction: Shallow Heap (object instance size itself) vs Retained Heap (total memory freed when object is garbage collected)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"HistogramShallowVsRetainedHeapDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 010_006 Topic 17: Histogram: Shallow vs Retained Heap",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic17_histogram_shallow_vs_retained_heap_note.txt"})}),e.jsx(r,{note:"A HashMap object has a Shallow Heap of only 48 bytes! But if it holds 100,000 students, its Retained Heap is 500 MEGABYTES! Never be fooled by Shallow Heap size! — Sukanta Hui"})]})}const H=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 18: Shortest Path to GC Roots - Finding the Offending Pointer\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
public class ShortestPathGcRootsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 18: SHORTEST PATH TO GC ROOTS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> STEP-BY-STEP WORKFLOW IN ECLIPSE MAT:");\r
        System.out.println("  1. Right-click the leaked instance in Histogram or Dominator Tree.");\r
        System.out.println("  2. Select: 'Path to GC Roots' -> 'exclude all phantom/weak/soft references'.");\r
        System.out.println("  3. Examine the resulting tree of strong pointers:\\n");\r
\r
        System.out.println(">>> SAMPLE PATH TO GC ROOT TRACE:");\r
        System.out.println("  [GC ROOT] Java Thread 'http-nio-8080-exec-1' (Local variable: requestContext)");\r
        System.out.println("    └── com.coderaccotax...UserSessionContext (field: 'pendingOrders')");\r
        System.out.println("          └── java.util.ArrayList (field: 'elementData')");\r
        System.out.println("                └── Object[14] -> com.coderaccotax...StudentRecord (LEAKED OBJECT!)\\n");\r
\r
        System.out.println(">>> RESOLUTION:");\r
        System.out.println("  - Offending field identified: UserSessionContext.pendingOrders.");\r
        System.out.println("  - Fix: Clear 'pendingOrders' when request finishes!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 18: Shortest Path to GC Roots\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY EXCLUDE WEAK/SOFT REFERENCES:\r
   - Weak and Soft references do not prevent Garbage Collection when memory is tight.\r
   - Excluding them isolates the STRONG references that are actively keeping the object pinned in memory.\r
\r
2. FORENSIC VALUE:\r
   - Tells you the EXACT field name, object instance, and class holding the reference.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"Why is it critical to select 'exclude all phantom/weak/soft references' when finding the Path to GC Roots in MAT?",shortAnswer:"Because Weak, Soft, and Phantom references do not prevent objects from being garbage collected when memory is needed. Filtering them out isolates the strong reference chains that are actually causing the memory leak.",explanation:"Eliminates false leads from cache mechanisms.",hint:"Isolates strong references that actually prevent GC from freeing memory.",level:"Intermediate",codeExample:"MAT → Path to GC Roots → Exclude all phantom/weak/soft references"},{question:"What information does the Path to GC Roots tree reveal about a leaked object?",shortAnswer:"It displays the exact chain of holding references, including the GC Root type (Thread Stack, Static field, JNI), the enclosing classes, the exact field names, and array index positions linking the root to the target object.",explanation:"Provides the exact code path requiring refactoring or nullification.",hint:"Shows GC Root type, class names, field names, and reference chain.",level:"Beginner",codeExample:"GC Root (Thread) → Class A (field b) → Class B (field c) → Leaked Object"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 18"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Shortest Path to GC Roots: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Finding the Offending Pointer"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Pinpointing the crime scene: excluding Weak/Soft references to discover the exact field, class, or thread stack keeping a leaked object alive."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"ShortestPathGcRootsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:S,title:"Module 010_006 Topic 18: Shortest Path to GC Roots",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic18_shortest_path_gc_roots_note.txt"})}),e.jsx(r,{note:"Right-click any leaked object in MAT and select 'Path to GC Roots → Exclude all phantom/weak/soft references'! MAT will show you the exact chain of strong pointers from the GC Root down to the leaked object! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 19: Hands-On Forensic Lab - Diagnosing & Fixing a Real Multi-GB Leak (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
import java.util.concurrent.ConcurrentHashMap;\r
import java.util.Map;\r
\r
public class MemoryLeakForensicCapstoneDemo {\r
\r
    // Simulating Real-World Leak Fix:\r
    public static class ProductionStudentRegistryService {\r
\r
        // BUGGY VERSION: Unbounded map holding every transaction forever\r
        // private static final Map<String, Object> AUDIT_LOGS = new ConcurrentHashMap<>();\r
\r
        // FIXED VERSION: Bounded cache with explicit cleanup\r
        private final Map<String, Object> activeStudentSessions = new ConcurrentHashMap<>();\r
\r
        public void registerSession(String studentId, Object sessionData) {\r
            activeStudentSessions.put(studentId, sessionData);\r
            System.out.println("   [REGISTERED]: Session for student " + studentId);\r
        }\r
\r
        public void endSession(String studentId) {\r
            activeStudentSessions.remove(studentId); // Crucial fix: Remove on session logout!\r
            System.out.println("   [REMOVED]   : Session for student " + studentId + " cleared! ✅");\r
        }\r
\r
        public int getActiveCount() {\r
            return activeStudentSessions.size();\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 19: HANDS-ON MEMORY FORENSIC CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ProductionStudentRegistryService service = new ProductionStudentRegistryService();\r
\r
        System.out.println(">>> 1. EXECUTING REGISTRATION LIFECYCLE:");\r
        service.registerSession("STU-101-SWADEEP", new byte[1024 * 100]);\r
        service.registerSession("STU-102-TUHINA", new byte[1024 * 100]);\r
        System.out.println("Active sessions count: " + service.getActiveCount());\r
\r
        System.out.println("\\n>>> 2. SESSION LOGOUT & MEMORY PURGE:");\r
        service.endSession("STU-101-SWADEEP");\r
        service.endSession("STU-102-TUHINA");\r
        System.out.println("Active sessions count after cleanup: " + service.getActiveCount());\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 010_006 COMPLETE: JVM PROFILING & OOM DIAGNOSIS MASTERED!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,E=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 19: Memory Leak Forensic Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE COMPLETE 5-STEP PRODUCTION OOM TRIAGE RUNBOOK:\r
   - Step 1: Detect Alert & Capture Dump ('-XX:+HeapDumpOnOutOfMemoryError' or 'jcmd <pid> GC.heap_dump').\r
   - Step 2: Open Dump in Eclipse MAT & review 'Leak Suspects Report'.\r
   - Step 3: Check 'Dominator Tree' (sort by Retained Heap) to locate hoarding object.\r
   - Step 4: Trace 'Shortest Path to GC Roots' (excluding weak refs) to identify the leaking field.\r
   - Step 5: Implement code fix (bounded collection, explicit 'remove()', weak references, try-with-resources).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,j=[{question:"What are the 5 standard steps in the production JVM memory leak triage runbook?",shortAnswer:"1. Capture HPROF heap dump, 2. Open in Eclipse MAT and run Leak Suspects Report, 3. Inspect Dominator Tree sorted by Retained Heap, 4. Trace Shortest Path to GC Roots excluding weak references, 5. Apply the code fix (bounded cache/cleanup).",explanation:"Industry-standard root cause analysis workflow.",hint:"1. Capture dump, 2. Leak suspects, 3. Dominator tree, 4. Path to GC roots, 5. Fix code.",level:"Beginner",codeExample:"Dump → MAT → Dominator Tree → Path to GC Roots → Code Fix"},{question:"Why should session or transaction data always be cleared in a finally block or interceptor completion callback?",shortAnswer:"To guarantee cleanup even when unhandled runtime exceptions occur during request processing, ensuring that failed requests do not silently leak memory into long-lived maps or ThreadLocals.",explanation:"Essential for server-side resilience.",hint:"Guarantees cleanup even if runtime exceptions are thrown during processing.",level:"Intermediate",codeExample:"try { service.process(); } finally { service.cleanup(); }"}];function O(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 19"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Hands-On Forensic Lab: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Diagnosing & Fixing a Real Multi-GB Leak"})," (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"End-to-end memory engineering: reproducing an OutOfMemoryError, capturing HPROF dump, diagnosing root cause in MAT, and applying the permanent code fix."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"MemoryLeakForensicCapstoneDemo.java",highlightLines:[18,25,34,43,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:j})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:E,title:"Module 010_006 Topic 19: Memory Leak Forensic Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic19_memory_leak_forensic_capstone_note.txt"})}),e.jsx(r,{note:"Congratulations on mastering Module 6 of Segment 10! You have mastered the entire JVM profiling and memory forensics toolkit — jcmd, jstat, VisualVM, and Eclipse MAT! Next up: The JIT Compiler, HotSpot Optimizations & GraalVM! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"}));export{k as T,v as a,H as b,C as c,N as d};
