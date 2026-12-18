import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
 * Topic 5: Method Inlining - The Holy Grail of JIT Optimization\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jit;\r
\r
public class MethodInliningDemo {\r
\r
    public static class TuitionCalculator {\r
        // Small, hot helper method (Prime candidate for JIT Inlining!):\r
        public static double calculateMonthlyFee(double baseFee, double gstPercentage) {\r
            return baseFee + (baseFee * gstPercentage / 100.0);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: METHOD INLINING - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> HOW METHOD INLINING WORKS:");\r
        System.out.println("  1. BEFORE INLINING (Bytecode level):");\r
        System.out.println("     - 'invokestatic calculateMonthlyFee' -> Pushes stack frame, copies args, jumps, returns, pops frame.\\n");\r
        System.out.println("  2. AFTER JIT INLINING (Native Machine Code level):");\r
        System.out.println("     - JIT eliminates the method call completely!");\r
        System.out.println("     - Emits direct machine code: 'result = baseFee + (baseFee * gst / 100.0);' directly in main()!\\n");\r
\r
        System.out.println(">>> WHY INLINING ENABLES OTHER OPTIMIZATIONS:");\r
        System.out.println("  - Eliminates function call branch prediction penalty.");\r
        System.out.println("  - Exposes variables to Escape Analysis, Constant Folding, and Dead Code Elimination!");\r
\r
        double fee = TuitionCalculator.calculateMonthlyFee(4000.0, 18.0);\r
        System.out.println("\\n>>> Calculated Monthly Fee: ₹" + fee);\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,r=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
Topic 5: Method Inlining\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS METHOD INLINING:\r
   - The compiler replaces a method invocation call site with the actual body of the target method.\r
   - Eliminates method call overhead: stack frame creation, argument passing, return jumps.\r
\r
2. INLINING HEURISTICS & THRESHOLDS:\r
   - Trivial / Small Methods: Bytecode size &le; 35 bytes ('-XX:MaxInlineSize=35') are inlined aggressively.\r
   - Hot Methods: Bytecode size &le; 325 bytes ('-XX:FreqInlineSize=325') are inlined if called frequently.\r
   - Monomorphic / Bimorphic call sites are devirtualized and speculatively inlined!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,s=[{question:"Why is Method Inlining considered the most important optimization performed by the JIT compiler?",shortAnswer:"Because in addition to eliminating the CPU overhead of method call instructions and stack frame management, inlining brings the caller and callee code into the same optimization scope, enabling downstream optimizations like Escape Analysis, Constant Folding, Loop Unrolling, and Dead Code Elimination.",explanation:"Unlocks the full power of global compiler optimizations.",hint:"Eliminates call overhead and enables all other downstream optimizations.",level:"Intermediate",codeExample:"Inlining merges caller and callee scopes together."},{question:"What is the default bytecode size limit for frequently executed 'hot' methods to be inlined by HotSpot?",shortAnswer:"325 bytes of bytecode, configured via -XX:FreqInlineSize=325 (while non-frequent small methods are capped at 35 bytes via -XX:MaxInlineSize=35).",explanation:"Keeping small helper methods below 35 bytes guarantees aggressive inlining.",hint:"325 bytes for hot methods (-XX:FreqInlineSize).",level:"Advanced",codeExample:"-XX:FreqInlineSize=325 -XX:MaxInlineSize=35"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_007 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JIT Compiler & GraalVM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Method Inlining: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"The Holy Grail of JIT Optimization"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Eliminating call overhead: how the JIT replaces method invocations with raw method bodies, removing stack frames and enabling downstream optimizations."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"MethodInliningDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JIT Compiler & GraalVM FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:r,title:"Module 010_007 Topic 5: Method Inlining",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_007_topic5_method_inlining_note.txt"})}),e.jsx(o,{note:"Method Inlining is called the Queen of all JIT optimizations! When you call a getter: student.getScore(), JIT replaces the call with student.score directly in machine code! It eliminates stack pushes, vtable lookups, and registers! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
 * Topic 6: Escape Analysis - Determining Object Confinement (JEP 106)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jit;\r
\r
public class EscapeAnalysisJep106Demo {\r
\r
    public record LocalCoordinate(int x, int y) {}\r
\r
    // 1. NO ESCAPE: Object is created and discarded entirely within this method\r
    public static int calculateDistanceNoEscape(int a, int b) {\r
        LocalCoordinate point = new LocalCoordinate(a, b); // NEVER escapes this method!\r
        return point.x() + point.y();\r
    }\r
\r
    // 2. ARGUMENT ESCAPE (ArgEscape): Passed as parameter to another method\r
    public static void processEscape(LocalCoordinate point) {\r
        System.out.println("Point received: " + point);\r
    }\r
\r
    // 3. GLOBAL ESCAPE: Assigned to static field or returned to caller\r
    public static LocalCoordinate GLOBAL_POINT;\r
    public static void makeGlobalEscape(int a, int b) {\r
        GLOBAL_POINT = new LocalCoordinate(a, b); // Escapes globally to Metaspace GC Root!\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: ESCAPE ANALYSIS (JEP 106) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 ESCAPE STATES OF AN OBJECT:");\r
        System.out.println("  1. NoEscape     : Confined strictly within current method. Candidate for SCALAR REPLACEMENT!");\r
        System.out.println("  2. ArgEscape    : Escapes into another method as argument, but does not outlive thread.");\r
        System.out.println("  3. GlobalEscape : Escapes method/thread (returned, stored in field/collection, or published).\\n");\r
\r
        int dist = calculateDistanceNoEscape(10, 20);\r
        System.out.println(">>> NoEscape Calculation Output: " + dist);\r
\r
        System.out.println("\\n>>> ESCAPE ANALYSIS JVM FLAGS:");\r
        System.out.println("  - Enabled by Default : -XX:+DoEscapeAnalysis");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
Topic 6: Escape Analysis (JEP 106)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS ESCAPE ANALYSIS:\r
   - A static global analysis technique by which the C2/Graal compiler analyzes the scope\r
     of a new object's reference throughout the execution graph.\r
\r
2. THE 3 CLASSIFICATIONS:\r
   - 'NoEscape'     : Object cannot be observed outside the allocating method.\r
   - 'ArgEscape'    : Object is passed to other methods, but does not escape the current thread.\r
   - 'GlobalEscape' : Object is accessible by other threads or stored in heap/static fields.\r
\r
3. OPTIMIZATIONS ENABLED BY 'NoEscape':\r
   - 1. Scalar Replacement (Stack/Register allocation).\r
   - 2. Lock Elision (removes synchronized monitors).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,p=[{question:"What are the three escape states identified by Java's Escape Analysis?",shortAnswer:"1. NoEscape (confined strictly to the allocating method), 2. ArgEscape (passed as parameter but does not escape thread), and 3. GlobalEscape (accessible to other threads or returned to caller).",explanation:"Determines eligibility for scalar replacement and lock elision.",hint:"NoEscape, ArgEscape, and GlobalEscape.",level:"Intermediate",codeExample:"NoEscape → Candidate for zero-heap stack allocation."},{question:"What major optimizations does the JIT compiler apply when an object is determined to be NoEscape?",shortAnswer:"Scalar Replacement (deconstructing the object into primitive local variables on stack/registers) and Lock Elision (eliminating synchronized synchronization blocks).",explanation:"Eliminates GC pressure and synchronization overhead entirely.",hint:"Scalar Replacement and Lock Elision.",level:"Intermediate",codeExample:"NoEscape → Scalar Replacement + Lock Elision"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_007 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JIT Compiler & GraalVM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Escape Analysis: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Determining Object Confinement (JEP 106)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Tracking reference lifecycles: GlobalEscape, ArgEscape, and NoEscape states that allow the JVM to avoid heap allocation entirely."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"EscapeAnalysisJep106Demo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JIT Compiler & GraalVM FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 010_007 Topic 6: Escape Analysis (JEP 106)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_007_topic6_escape_analysis_jep106_note.txt"})}),e.jsx(o,{note:"Escape Analysis checks: Does this object escape outside the current method? If you create new Point(x, y) and only use it inside the method, it NEVER ESCAPES! That means it does not need to go to the Java Heap! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
 * Topic 7: Scalar Replacement - Zero-GC Stack & Register Allocation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jit;\r
\r
public class ScalarReplacementZeroGcDemo {\r
\r
    public static class FeeSummary {\r
        public int tuitionFee;\r
        public int labFee;\r
        public FeeSummary(int t, int l) { this.tuitionFee = t; this.labFee = l; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: SCALAR REPLACEMENT (ZERO-GC OBJECTS) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. SOURCE CODE WRITTEN BY DEVELOPER:");\r
        System.out.println("  FeeSummary summary = new FeeSummary(4000, 500);");\r
        System.out.println("  int total = summary.tuitionFee + summary.labFee;\\n");\r
\r
        System.out.println(">>> 2. WHAT JIT EMITS IN NATIVE ASSEMBLY (After Scalar Replacement):");\r
        System.out.println("  - JIT decomposes ('explodes') the FeeSummary object into its constituent scalars.");\r
        System.out.println("  - In native code: 'int tuitionFee = 4000; int labFee = 500; int total = tuitionFee + labFee;'");\r
        System.out.println("  - Stored directly in CPU registers (e.g. RAX and RBX registers)!\\n");\r
\r
        System.out.println(">>> 3. BENEFITS:");\r
        System.out.println("  - ZERO Heap Allocation (No Mark Word, Klass Word, or 16-byte object overhead).");\r
        System.out.println("  - ZERO Garbage Collection cost (No minor GC scanning or memory copying).");\r
        System.out.println("  - Blistering CPU cache performance!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
Topic 7: Scalar Replacement\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS SCALAR REPLACEMENT:\r
   - An optimization where an Aggregate Object is decomposed into its individual primitive fields (scalars).\r
   - The scalars are stored directly in CPU Registers or on the Thread Stack Frame instead of on the Heap.\r
\r
2. PREREQUISITES:\r
   - The object must be proven 'NoEscape' via Escape Analysis.\r
   - Enabled by default: '-XX:+EliminateAllocations'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"How does Scalar Replacement eliminate Garbage Collection overhead for temporary objects?",shortAnswer:"By deconstructing non-escaping objects into their primitive fields and storing them directly in CPU registers or stack slots, avoiding allocating an object instance on the Java Heap entirely. When the method returns, registers and stack slots are naturally reused with zero GC cost.",explanation:"Eliminates heap allocation and GC pause overhead completely.",hint:"Decomposes objects into primitive fields stored in CPU registers/stack slots.",level:"Intermediate",codeExample:"new Point(x,y) → Transformed into int x, int y in CPU registers."},{question:"What JVM flag controls the Scalar Replacement optimization in HotSpot?",shortAnswer:"-XX:+EliminateAllocations (enabled by default when -XX:+DoEscapeAnalysis is active).",explanation:"Can be disabled with -XX:-EliminateAllocations for benchmarking.",hint:"-XX:+EliminateAllocations",level:"Intermediate",codeExample:"java -XX:+DoEscapeAnalysis -XX:+EliminateAllocations -jar app.jar"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_007 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JIT Compiler & GraalVM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Scalar Replacement: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Zero-GC Stack & Register Allocation"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Exploding objects: how the JIT breaks non-escaping objects into primitive scalars, mapping them directly to CPU registers and eliminating Garbage Collection."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"ScalarReplacementZeroGcDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JIT Compiler & GraalVM FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 010_007 Topic 7: Scalar Replacement (Zero-GC)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_007_topic7_scalar_replacement_zero_gc_note.txt"})}),e.jsx(o,{note:"Scalar Replacement is mind-blowing! When JIT sees a non-escaping object, it literally EXPLODES the object into basic primitive variables! No object header is created, no heap memory is touched, and Garbage Collection has ZERO work to do! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
 * Topic 8: Lock Elision & Lock Coarsening - JIT Concurrency Optimizations\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jit;\r
\r
public class LockElisionCoarseningDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: LOCK ELISION & LOCK COARSENING - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. LOCK ELISION (Removing Redundant Synchronization):");\r
        System.out.println("  - Example: Calling 'StringBuffer.append()' inside a local method.");\r
        System.out.println("  - In Java source : 'public synchronized StringBuffer append(String s) { ... }'");\r
        System.out.println("  - Escape Analysis: Proves the StringBuffer NEVER escapes the method.");\r
        System.out.println("  - JIT Compilation: JIT completely REMOVES the lock in native assembly! Zero locking overhead!\\n");\r
\r
        System.out.println(">>> 2. LOCK COARSENING (Merging Consecutive Locks):");\r
        System.out.println("  - Code written by developer:");\r
        System.out.println("    synchronized(lock) { doTask1(); }");\r
        System.out.println("    synchronized(lock) { doTask2(); }");\r
        System.out.println("    synchronized(lock) { doTask3(); }\\n");\r
        System.out.println("  - JIT Native Code: Merges all 3 into ONE single synchronized block around all three calls!");\r
        System.out.println("  - Eliminates 2 redundant lock acquire and release cycles!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
Topic 8: Lock Elision & Lock Coarsening\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOCK ELISION:\r
   - If an object on which synchronization is performed is determined to be 'NoEscape',\r
     the JIT compiler omits all monitor enter/exit instructions in the generated native machine code.\r
\r
2. LOCK COARSENING:\r
   - When a sequence of adjacent operations repeatedly acquires and releases the same lock\r
     (e.g. inside a loop), JIT expands the lock boundary to encompass the entire sequence.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,E=[{question:"How does Lock Elision improve the performance of synchronized classes like StringBuffer or Vector?",shortAnswer:"When Escape Analysis proves that a StringBuffer or Vector instance is confined to a local method and not shared between threads, the JIT compiler eliminates all internal monitor acquisition and release instructions in the native assembly.",explanation:"Allows legacy synchronized code to run at full unsynchronized speed.",hint:"Erases synchronization locks when objects are proven thread-confined.",level:"Intermediate",codeExample:"Local StringBuffer sb = new StringBuffer(); // Locks are elided by JIT"},{question:"What is Lock Coarsening?",shortAnswer:"An optimization where the JIT compiler merges multiple consecutive lock acquisitions on the same monitor into a single larger synchronized block, reducing lock acquire and release CPU cycles.",explanation:"Prevents lock ping-pong within tight loops.",hint:"Merges adjacent synchronization blocks on the same monitor.",level:"Intermediate",codeExample:"3 separate locks → Merged into 1 coarsened lock block."}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_007 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JIT Compiler & GraalVM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Lock Elision & Lock Coarsening: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"JIT Concurrency Optimizations"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Removing synchronization bottlenecks: how the JIT eliminates redundant locks on non-escaping objects and merges consecutive locks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"LockElisionCoarseningDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JIT Compiler & GraalVM FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 010_007 Topic 8: Lock Elision & Coarsening",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_007_topic8_lock_elision_coarsening_note.txt"})}),e.jsx(o,{note:"If you use StringBuffer inside a method, its append() method is synchronized! But since the StringBuffer cannot escape the method, JIT uses Lock Elision to ERASE the synchronization lock completely! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),I=`/**\r
 * Java Core Tutorial - Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
 * Topic 9: Loop Optimizations - Unrolling, Peeling & Bounds-Check Elimination (BCE)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jit;\r
\r
public class LoopOptimizationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: LOOP OPTIMIZATIONS IN HOTSPOT JIT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 MAJOR JIT LOOP OPTIMIZATIONS:");\r
        System.out.println("  1. LOOP UNROLLING:");\r
        System.out.println("     - Replicates the loop body 4x, 8x, or 16x.");\r
        System.out.println("     - Reduces loop counter increments and branch jumps by 75-90%!");\r
        System.out.println("     - Fills modern CPU superscalar instruction pipelines.\\n");\r
\r
        System.out.println("  2. BOUNDS-CHECK ELIMINATION (BCE):");\r
        System.out.println("     - In bytecode, 'arr[i]' performs a range check (i >= 0 && i < arr.length).");\r
        System.out.println("     - If loop condition is 'i < arr.length', JIT proves bounds are mathematically safe.");\r
        System.out.println("     - JIT eliminates the bounds check assembly instruction inside the loop body!\\n");\r
\r
        System.out.println("  3. LOOP PEELING & INVARIANT CODE MOTION:");\r
        System.out.println("     - Peels first/last iterations to simplify loop invariants.");\r
        System.out.println("     - Hoists constant calculations OUTSIDE the loop body so they execute only once!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
Topic 9: Loop Optimizations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BOUNDS-CHECK ELIMINATION (BCE):\r
   - Java guarantees memory safety by checking array indices against bounds at runtime.\r
   - HotSpot JIT analyzes loop induction variables ('for (int i=0; i<arr.length; i++)').\r
   - Replaces N individual runtime bounds checks with a single upfront check before the loop!\r
\r
2. LOOP UNROLLING:\r
   - Expands loop bodies to reduce branch instructions and enable CPU instruction-level parallelism.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"How does Bounds-Check Elimination (BCE) preserve Java's memory safety while achieving C-like array iteration speed?",shortAnswer:"The JIT compiler analyzes the loop bounds upfront. It replaces per-iteration bounds checks inside the loop body with a single verification before loop entry, allowing the inner loop to access array memory directly without branch overhead.",explanation:"Eliminates performance penalties of Java's runtime safety checks.",hint:"Replaces per-iteration checks with a single upfront verification before loop entry.",level:"Intermediate",codeExample:"for (int i=0; i<arr.length; i++) // Zero bounds checks inside native loop"},{question:"What is Loop Unrolling in JIT compilation?",shortAnswer:"An optimization that duplicates the loop body multiple times per iteration (e.g. processing 4 or 8 elements per cycle), decreasing loop branch instruction overhead and improving CPU pipeline efficiency.",explanation:"Crucial for high-throughput arithmetic arrays.",hint:"Duplicates loop body to reduce branch jumps and counter increments.",level:"Intermediate",codeExample:"Loop unrolled to: arr[i] + arr[i+1] + arr[i+2] + arr[i+3]"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_007 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JIT Compiler & GraalVM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Loop Optimizations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Unrolling, Peeling & Bounds-Check Elimination"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Squeezing CPU cycles: how the JIT unrolls loop bodies to maximize CPU instruction pipelines and proves array bounds are safe to remove checks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:I,title:"LoopOptimizationsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JIT Compiler & GraalVM FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:T,title:"Module 010_007 Topic 9: Loop Optimizations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_007_topic9_loop_optimizations_note.txt"})}),e.jsx(o,{note:"In array loops: for(int i=0; i < arr.length; i++), Java checks array bounds on every single element in bytecode! But JIT uses Bounds-Check Elimination to prove the loop is safe and REMOVES all bounds checks from machine code! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{j as T,O as a,v as b,M as c,w as d};
