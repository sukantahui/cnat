import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
 * Topic 0: How Java Executes Code - Interpreter vs JIT Compiler\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jit;\r
\r
public class InterpreterVsJitCompilerDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: INTERPRETER VS JIT COMPILER - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. BENCHMARKING WARMUP & JIT COMPILATION IN REAL TIME:");\r
\r
        // Iteration 1: Interpreted execution (Warmup phase)\r
        long start1 = System.nanoTime();\r
        long sum1 = computeSum(10_000);\r
        long time1 = System.nanoTime() - start1;\r
        System.out.println("  - Run 1 (Interpreted / Warmup) : " + time1 + " ns (Sum: " + sum1 + ")");\r
\r
        // Warming up the method so JIT compiles it to native machine code:\r
        for (int i = 0; i < 50_000; i++) {\r
            computeSum(1_000);\r
        }\r
\r
        // Iteration 2: JIT-compiled native execution\r
        long start2 = System.nanoTime();\r
        long sum2 = computeSum(10_000);\r
        long time2 = System.nanoTime() - start2;\r
        System.out.println("  - Run 2 (JIT Compiled Native) : " + time2 + " ns (Sum: " + sum2 + ")");\r
        System.out.println("  - Speedup Factor              : " + ((double) time1 / time2) + "x faster! 🚀\\n");\r
\r
        System.out.println(">>> THE HYBRID ARCHITECTURE:");\r
        System.out.println("  - Interpreter : Zero compilation delay -> Instant application startup.");\r
        System.out.println("  - JIT Compiler: Detects 'hot spots' -> Compiles to native CPU instructions.");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    static long computeSum(int limit) {\r
        long total = 0;\r
        for (int i = 0; i < limit; i++) {\r
            total += i;\r
        }\r
        return total;\r
    }\r
}\r
`,a=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
Topic 0: Interpreter vs JIT Compiler\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE JVM HYBRID EXECUTION ENGINE:\r
   - Interpreter : Translates bytecode instructions line-by-line into machine code on-the-fly.\r
   - JIT Compiler: Compiles frequently executed ('hot') bytecode directly into native machine code\r
     and stores it in the CodeCache in memory.\r
\r
2. WHY NOT AOT ONLY:\r
   - Dynamic JIT has access to RUNTIME PROFILING DATA (real types, actual branch probabilities,\r
     hardware CPU instruction sets) allowing profile-guided optimizations impossible in static AOT compilers!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,s=[{question:"Why does the JVM use both an Interpreter and a JIT Compiler instead of only a JIT Compiler?",shortAnswer:"The Interpreter allows the Java application to start executing immediately without waiting for upfront compilation. The JIT Compiler compiles only frequently executed 'hot' code into native machine instructions in the background, combining fast startup with peak runtime performance.",explanation:"Pioneered by the Sun HotSpot research team.",hint:"Combines zero startup delay (Interpreter) with peak peak performance (JIT).",level:"Beginner",codeExample:"Startup → Interpreter; Hot Spots → JIT Native Compilation"},{question:"Where does the JVM store JIT-compiled native machine code in memory?",shortAnswer:"In the CodeCache, a dedicated native memory area allocated by the HotSpot JVM outside the Java Heap.",explanation:"Sized via -XX:ReservedCodeCacheSize.",hint:"The CodeCache (native memory).",level:"Intermediate",codeExample:"-XX:ReservedCodeCacheSize=256m"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_007 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JIT Compiler & GraalVM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["How Java Executes Code: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Interpreter vs JIT Compiler"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The best of both worlds: combining fast instant startup via the Interpreter with peak C/C++ bare-metal performance via Just-In-Time compilation."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"InterpreterVsJitCompilerDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JIT Compiler & GraalVM FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:a,title:"Module 010_007 Topic 0: Interpreter vs JIT Compiler",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_007_topic0_interpreter_vs_jit_compiler_note.txt"})}),e.jsx(o,{note:"Why is Java fast? Because it starts instantly by interpreting bytecode, and as methods get 'hot', the JIT compiler compiles them into pure native assembly machine code running directly on the CPU! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
 * Topic 1: Tiered Compilation in HotSpot - The 5 Execution Levels (0 to 4)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jit;\r
\r
public class TieredCompilationOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: TIERED COMPILATION (LEVELS 0 TO 4) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 5 TIERS OF HOTSPOT COMPILATION:");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  TIER / LEVEL    ENGINE             PROFILING         PURPOSE");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  Level 0         Interpreter        Invocation count  Instant startup, counts hot methods.");\r
        System.out.println("  Level 1         C1 (Client)        None              Fast compilation, zero profiling.");\r
        System.out.println("  Level 2         C1 (Client)        Basic             Lightweight profiling (call counts).");\r
        System.out.println("  Level 3         C1 (Client)        Full MDO          Full profiling (branches, type feedback).");\r
        System.out.println("  Level 4         C2 (Server) / Graal None (Uses L3)   Aggressive, heavy optimization (peak speed).");\r
        System.out.println("  -----------------------------------------------------------------------------------------\\n");\r
\r
        System.out.println(">>> TIERED COMPILATION FLAGS:");\r
        System.out.println("  - Enabled by Default : -XX:+TieredCompilation");\r
        System.out.println("  - View Compilation   : -XX:+PrintCompilation (prints tier levels 1, 2, 3, 4)");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
Topic 1: Tiered Compilation Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS TIERED COMPILATION:\r
   - Default since Java 8 ('-XX:+TieredCompilation').\r
   - Bridges the gap between C1 (fast compilation, moderate optimization) and C2 (slow compilation, peak optimization).\r
\r
2. STANDARD PROMOTION PATH:\r
   - 'Level 0 (Interpreted) → Level 3 (C1 Full Profiling) → Level 4 (C2 Server JIT)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,p=[{question:"What is the primary benefit of Tiered Compilation enabled by default in Java?",shortAnswer:"It provides both ultra-fast application startup (via C1 client compilation) and maximum long-term peak throughput (via C2 server compilation) without requiring developers to choose between -client and -server JVM modes.",explanation:"Combines the advantages of both historical JIT compilers.",hint:"Combines fast startup (C1) with peak long-term optimization (C2).",level:"Intermediate",codeExample:"Tiered promotion: 0 → 3 → 4"},{question:"What does the number in the output column of -XX:+PrintCompilation represent (e.g. '1254   4   com.foo.Bar::calculate')?",shortAnswer:"It represents the Tier Compilation Level (from 1 to 4) at which the method was just compiled by the JIT.",explanation:"Level 4 indicates maximum C2 optimization.",hint:"The Tiered Compilation level (1, 2, 3, or 4).",level:"Beginner",codeExample:"1254  4  ... → Level 4 C2 Server compilation."}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_007 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JIT Compiler & GraalVM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Tiered Compilation in HotSpot: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"The 5 Execution Levels (0 to 4)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Adaptive multi-tier compilation: how HotSpot seamlessly transitions code from Level 0 (Interpreter) to Level 1–3 (C1 Client) and Level 4 (C2 Server)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"TieredCompilationOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JIT Compiler & GraalVM FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 010_007 Topic 1: Tiered Compilation Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_007_topic1_tiered_compilation_overview_note.txt"})}),e.jsx(o,{note:"Tiered Compilation is the secret behind Java's blistering speed! Level 0 interprets, Level 1-3 uses the fast C1 compiler to gather telemetry, and Level 4 unleashes the heavy C2 optimizing compiler! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
 * Topic 2: Tiered Level 0 - Interpreted Bytecode & Invocation Counters\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jit;\r
\r
public class TieredLevel0InterpreterDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: TIERED LEVEL 0 (INTERPRETED BYTECODE) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> HOW LEVEL 0 OPERATES (Template Interpreter):");\r
        System.out.println("  1. When JVM boots, it maps each bytecode opcode to a tiny snippet of native assembly code.");\r
        System.out.println("  2. Level 0 executes instructions directly without compiling the entire method.");\r
        System.out.println("  3. HotSpot maintains TWO internal counters per method:");\r
        System.out.println("     - Invocation Counter : Incremented every time the method is called.");\r
        System.out.println("     - Backedge Counter   : Incremented every time a loop executes a backward jump.\\n");\r
\r
        System.out.println(">>> TRIGGERING COMPILATION:");\r
        System.out.println("  - When (Invocation Counter + Backedge Counter) > CompileThreshold:");\r
        System.out.println("  - The JVM queues a compilation request to the C1 JIT Compiler thread (Level 3)!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
Topic 2: Tiered Level 0 (Interpreter)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT HAPPENS AT LEVEL 0:\r
   - Bytecode execution with zero JIT compilation overhead.\r
   - Collects initial invocation counters to identify 'hot' candidate methods.\r
\r
2. ON-STACK REPLACEMENT (OSR):\r
   - If a method contains a long-running loop that runs millions of iterations before the method returns,\r
     the Backedge Counter triggers OSR (compiles and swaps native code onto the active stack mid-loop!).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"What are the two counters tracked by the JVM at Level 0 to detect hot code?",shortAnswer:"1. The Invocation Counter (counts method entries), and 2. The Backedge Counter (counts loop iterations).",explanation:"When their sum exceeds the compilation threshold, JIT compilation is queued.",hint:"Invocation Counter and Backedge Counter.",level:"Intermediate",codeExample:"Invocation Count + Backedge Count > Threshold → Triggers JIT"},{question:"What is On-Stack Replacement (OSR) in the JVM execution engine?",shortAnswer:"A JIT optimization technique where a long-running loop is compiled into native code while it is still actively executing, and the JVM replaces the interpreted stack frame with the native compiled frame mid-execution without waiting for the method to return.",explanation:"Crucial for long-running batch loops.",hint:"Swaps interpreted loop frames with native machine code mid-execution.",level:"Advanced",codeExample:"for (int i=0; i<10_000_000; i++) { ... } // Replaced on stack via OSR!"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_007 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JIT Compiler & GraalVM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Tiered Level 0: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Interpreted Bytecode & Invocation Counters"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"From the first instruction: how the template interpreter executes opcodes, increments invocation counters, and triggers JIT compilation requests."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"TieredLevel0InterpreterDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JIT Compiler & GraalVM FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 010_007 Topic 2: Tiered Level 0: Interpreter",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_007_topic2_tiered_level0_interpreter_note.txt"})}),e.jsx(o,{note:"When your main method runs, it begins at Level 0! The HotSpot Template Interpreter executes bytecodes and tracks two counters: Invocation Counter (how many times called) and Backedge Counter (how many loop iterations)! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Java Core Tutorial - Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
 * Topic 3: Tiered Levels 1-3 - C1 (Client) Compiler & Profiling Tiers\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jit;\r
\r
public class TieredLevels1To3C1Demo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: TIERED LEVELS 1 TO 3 (C1 COMPILER) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 SUB-TIERS OF THE C1 COMPILER:");\r
        System.out.println("  - Level 1 (Simple C1)   : Compiles directly to native code with NO profiling (used for trivial methods).");\r
        System.out.println("  - Level 2 (Limited C1)  : Compiles with invocation and backedge profiling counters.");\r
        System.out.println("  - Level 3 (Full C1 MDO) : Injects full MethodDataObjects (MDO) profiling probes into the native code!\\n");\r
\r
        System.out.println(">>> WHAT MDO (METHOD DATA OBJECTS) MEASURES AT LEVEL 3:");\r
        System.out.println("  1. Branch Probabilities : Is 'if (condition)' taken 99.9% of the time?");\r
        System.out.println("  2. Type Feedback        : Is the method parameter always 'StudentImpl' (Monomorphic call site)?");\r
        System.out.println("  3. Null Check Frequency : Is the reference ever null?");\r
        System.out.println("  4. Loop Iteration Counts: How many iterations do loops typically execute?");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
Topic 3: Tiered Levels 1-3 (C1 Compiler)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS THE C1 COMPILER:\r
   - High-speed native code compiler designed for fast startup.\r
   - Performs basic local optimizations (constant folding, copy propagation).\r
\r
2. LEVEL 3 FULL PROFILING ROLE:\r
   - Functions as an intelligent telemetry collector.\r
   - Embeds profiling instructions that gather real-world runtime execution statistics (MDO).\r
   - Once sufficient profiling samples are gathered, the JVM promotes the method to Level 4 (C2)!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,g=[{question:"What is the primary role of Level 3 compilation in HotSpot's Tiered Compilation model?",shortAnswer:"To provide fast native execution while injecting full profiling probes (MethodDataObjects - MDO) to collect runtime telemetry (branch probabilities, type feedback, nullness) required for Level 4 C2 optimization.",explanation:"Acts as the profiling bridge between interpreted code and C2.",hint:"Compiles natively while collecting MDO profiling telemetry for C2.",level:"Intermediate",codeExample:"Level 3: Full C1 compilation with MDO profiling."},{question:"What is 'Type Feedback' gathered during Level 3 execution?",shortAnswer:"Information recorded by profiling probes about the actual runtime classes of objects passed to polymorphic call sites (e.g. discovering that 99.9% of calls to 'payment.pay()' are Monomorphic and invoke 'CreditCardPayment').",explanation:"Enables speculative devirtualization and method inlining in C2.",hint:"Records concrete runtime classes passed to polymorphic call sites.",level:"Advanced",codeExample:"Discovers monomorphic call sites for speculative inlining."}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_007 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JIT Compiler & GraalVM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Tiered Levels 1–3: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"C1 (Client) Compiler & Profiling Tiers"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Fast compilation with profiling: how C1 generates native code in milliseconds while embedding MDO (MethodDataObjects) to feed C2."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:C,title:"TieredLevels1To3C1Demo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JIT Compiler & GraalVM FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 010_007 Topic 3: Tiered Levels 1-3: C1 Compiler",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_007_topic3_tiered_levels_1_to_3_c1_note.txt"})}),e.jsx(o,{note:"C1 is the Client Compiler! It compiles code in milliseconds and inserts profiling sensors (MDO) to record which branches are taken and which object types are passed! That data feeds the C2 super-optimizer! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
 * Topic 4: Tiered Level 4 - C2 Server Compiler & Graal JIT Engine\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jit;\r
\r
public class TieredLevel4C2GraalDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: TIERED LEVEL 4 (C2 & GRAAL JIT) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE C2 (SERVER) COMPILER ARCHITECTURE:");\r
        System.out.println("  1. Sea-of-Nodes IR         : Graph-based intermediate representation combining data flow and control flow.");\r
        System.out.println("  2. Speculative Optimization: Assumes past profile patterns will continue (e.g. branch taken, monomorphic class).");\r
        System.out.println("  3. SIMD / Vectorization    : Automatically converts scalar loops into vector assembly (AVX-512, NEON instructions!).");\r
        System.out.println("  4. Peak Native Throughput  : Produces machine code that rivals or beats hand-optimized C/C++.\\n");\r
\r
        System.out.println(">>> C2 VS GRAAL JIT:");\r
        System.out.println("  - C2 Compiler : Written in ~300,000 lines of complex C++ (built in the 1990s).");\r
        System.out.println("  - Graal JIT   : Modern replacement written 100% in Java, supporting advanced polyglot execution and GraalVM native image!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,I=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
Topic 4: Tiered Level 4 (C2 & Graal JIT)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS LEVEL 4 COMPILATION:\r
   - The highest optimization tier in the HotSpot Virtual Machine.\r
   - Takes time to compile (heavier CPU during compilation), but produces the fastest machine code.\r
\r
2. C2 OPTIMIZATION ARSENAL:\r
   - Deep aggressive method inlining across call graphs.\r
   - Escape Analysis and Scalar Replacement.\r
   - Loop unrolling and auto-vectorization (SIMD).\r
   - Global Value Numbering (GVN) and common subexpression elimination.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"What intermediate representation (IR) does the C2 compiler use to represent and optimize Java bytecode?",shortAnswer:"The 'Sea-of-Nodes' graph representation, which merges control flow graphs and data dependency graphs into a unified dependency network, allowing radical global code transformations and reordering.",explanation:"Pioneered by Cliff Click in the HotSpot Server Compiler.",hint:"Sea-of-Nodes graph representation.",level:"Advanced",codeExample:"Sea-of-Nodes IR merges data and control dependencies."},{question:"What is Auto-Vectorization (SIMD) in the C2 and Graal JIT compilers?",shortAnswer:"An optimization where the JIT transforms a loop that processes array elements one-by-one into hardware SIMD instructions (e.g. AVX2/AVX-512) that process 4, 8, or 16 numbers simultaneously in a single CPU clock cycle.",explanation:"Dramatically accelerates numerical and financial computations.",hint:"Transforms scalar loops into parallel hardware vector instructions (SIMD/AVX).",level:"Intermediate",codeExample:"for (int i=0; i<N; i++) a[i] += b[i]; // Converted to SIMD AVX instructions"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_007 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JIT Compiler & GraalVM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Tiered Level 4: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"C2 Server Compiler & Graal JIT"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The heavy optimizer: Sea-of-Nodes graph representation, global value numbering, escape analysis, and emitting optimized AVX/ARM machine instructions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"TieredLevel4C2GraalDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JIT Compiler & GraalVM FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:I,title:"Module 010_007 Topic 4: Tiered Level 4: C2 & Graal JIT",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_007_topic4_tiered_level4_c2_graal_note.txt"})}),e.jsx(o,{note:"Level 4 C2 Compiler is an engineering marvel! It converts your Java code into a mathematical 'Sea-of-Nodes' graph, reorganizes instructions, eliminates dead branches, and outputs assembly that often runs faster than hand-written C++! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));export{j as T,A as a,w as b,M as c,L as d};
