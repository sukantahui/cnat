import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as i}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
 * Topic 10: De-optimization & Uncommon Traps - Bailing Out Safely\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jit;\r
\r
public class DeoptimizationUncommonTrapsDemo {\r
\r
    public interface FeeDiscount {\r
        double applyDiscount(double fee);\r
    }\r
\r
    public static class StandardDiscount implements FeeDiscount {\r
        @Override public double applyDiscount(double fee) { return fee * 0.90; }\r
    }\r
\r
    // New class introduced later at runtime:\r
    public static class SpecialScholarshipDiscount implements FeeDiscount {\r
        @Override public double applyDiscount(double fee) { return fee * 0.50; }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: DE-OPTIMIZATION & UNCOMMON TRAPS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        FeeDiscount standard = new StandardDiscount();\r
\r
        System.out.println(">>> 1. WARMING UP MONOMORPHIC CALL SITE (100% StandardDiscount):");\r
        for (int i = 0; i < 50_000; i++) {\r
            calculateFinalFee(standard, 1000.0);\r
        }\r
        System.out.println("  - JIT compiled calculateFinalFee() at Level 4 with speculative devirtualization!\\n");\r
\r
        System.out.println(">>> 2. BREAKING SPECULATIVE ASSUMPTION WITH NEW CLASS:");\r
        FeeDiscount special = new SpecialScholarshipDiscount();\r
        double fee = calculateFinalFee(special, 1000.0);\r
        System.out.println("  - Passed 'SpecialScholarshipDiscount' -> Uncommon Trap triggered!");\r
        System.out.println("  - HotSpot safely DE-OPTIMIZED back to Interpreter / C1!");\r
        System.out.println("  - Calculated Fee: ₹" + fee);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    static double calculateFinalFee(FeeDiscount discount, double baseFee) {\r
        return discount.applyDiscount(baseFee); // Speculatively inlined by C2\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
Topic 10: De-optimization & Uncommon Traps\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS AN UNCOMMON TRAP:\r
   - A piece of code emitted by the JIT at points where speculative assumptions might fail\r
     (e.g. assumption that a polymorphic call site is always Monomorphic).\r
\r
2. DE-OPTIMIZATION WORKFLOW:\r
   - Step 1: Speculative assumption is violated at runtime.\r
   - Step 2: CPU hits Uncommon Trap.\r
   - Step 3: JVM reconstructs the interpreted Stack Frame from the compiled frame state.\r
   - Step 4: Execution continues in Interpreter with zero crashes or data loss.\r
   - Step 5: JIT re-profiles and recompiles with more accurate heuristics.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,s=[{question:"What is De-optimization in the HotSpot Virtual Machine?",shortAnswer:"The mechanism by which the JVM safely rolls back JIT-compiled native machine code and resumes execution in the Interpreter when a speculative runtime assumption (such as class hierarchy or branch frequency) is invalidated.",explanation:"Allows the JIT to make aggressive speculative optimizations with total safety.",hint:"Safely reverts compiled machine code back to the Interpreter when assumptions fail.",level:"Intermediate",codeExample:"Assumption broken → Uncommon Trap → De-optimize to Interpreter."},{question:"What triggers an 'Uncommon Trap' in JIT-compiled code?",shortAnswer:"Events that violate speculative assumptions, such as loading a new subclass that turns a monomorphic call site into a polymorphic one, encountering a null pointer where none was ever seen during profiling, or taking an untaken branch.",explanation:"Ensures seamless execution continuity.",hint:"Loading new classes, unexpected nulls, or taking previously untaken branches.",level:"Advanced",codeExample:"New subclass loaded → Invalidation of speculatively inlined call."}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_007 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JIT Compiler & GraalVM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["De-optimization & Uncommon Traps: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Bailing Out Safely"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"When speculation fails: how HotSpot safely reverts native machine code back to the Interpreter when speculative assumptions are broken."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:r,title:"DeoptimizationUncommonTrapsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JIT Compiler & GraalVM FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 010_007 Topic 10: De-optimization & Uncommon Traps",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_007_topic10_deoptimization_uncommon_traps_note.txt"})}),e.jsx(i,{note:"JIT makes aggressive bets: 'This variable is NEVER null!' If someone finally passes null, the speculative bet fails! HotSpot triggers an Uncommon Trap and de-optimizes back to the Interpreter safely! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
 * Topic 11: JIT Diagnostics Flags - -XX:+PrintCompilation & -XX:+PrintInlining\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jit;\r
\r
public class JitDiagnosticsFlagsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: JIT DIAGNOSTICS FLAGS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 ESSENTIAL JIT DIAGNOSTIC FLAGS:");\r
        System.out.println("  1. -XX:+PrintCompilation                 : Logs every JIT compilation event to stdout.");\r
        System.out.println("  2. -XX:+UnlockDiagnosticVMOptions        : Unlocks advanced JIT diagnostic flags.");\r
        System.out.println("  3. -XX:+PrintInlining                    : Displays complete tree of which methods were inlined.");\r
        System.out.println("  4. -XX:+PrintAssembly                    : Disassembles native machine code (requires hsdis plugin).\\n");\r
\r
        System.out.println(">>> DECODING A -XX:+PrintCompilation LOG LINE:");\r
        System.out.println("  152   4       com.coderaccotax.Student::getFee (5 bytes)");\r
        System.out.println("  │     │       │                                │");\r
        System.out.println("  │     │       │                                └── Bytecode length");\r
        System.out.println("  │     │       └─────────────────────────────────── Method signature");\r
        System.out.println("  │     └─────────────────────────────────────────── Tiered Level (4 = C2 Server JIT)");\r
        System.out.println("  └───────────────────────────────────────────────── Timestamp (ms since JVM boot)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
Topic 11: JIT Diagnostics Flags\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOG FLAGS CHEATSHEET:\r
   - '-XX:+PrintCompilation'               : Real-time notification of method compilation and tier.\r
   - '-XX:+UnlockDiagnosticVMOptions -XX:+PrintInlining' : Explains why methods were or were not inlined.\r
\r
2. PRINTCOMPILATION ATTRIBUTE FLAGS:\r
   - '%' : On-Stack Replacement (OSR) compilation.\r
   - 's' : Synchronized method.\r
   - '!' : Method has exception handlers.\r
   - 'b' : Blocking compilation.\r
   - 'make_not_entrant' : Method de-optimized and marked stale.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"What does the '%' symbol indicate in a -XX:+PrintCompilation output line?",shortAnswer:"It indicates an On-Stack Replacement (OSR) compilation, where a long-running loop was compiled and swapped onto the stack while the method was already executing.",explanation:"Indicates loop-level OSR compilation.",hint:"On-Stack Replacement (OSR).",level:"Intermediate",codeExample:"145  %  4  com.foo.LoopDemo::runLoop @ 12 (85 bytes)"},{question:"What does 'make_not_entrant' mean in JIT compilation logs?",shortAnswer:"It indicates that a previously compiled native method has been invalidated or de-optimized (due to speculative invalidation or class loading changes) and that future invocations will not enter this code.",explanation:"Triggers recompilation or return to interpreter.",hint:"Compiled code is invalidated and marked not to be entered.",level:"Advanced",codeExample:"made not entrant → Code invalidated and de-optimized."}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_007 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JIT Compiler & GraalVM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["JIT Diagnostics Flags: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"-XX:+PrintCompilation & -XX:+PrintInlining"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Peeking inside the compiler: decoding compilation logs, tiered levels, de-optimization tags, and inlining decision trees in real time."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"JitDiagnosticsFlagsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JIT Compiler & GraalVM FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 010_007 Topic 11: JIT Diagnostics Flags",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_007_topic11_jit_diagnostics_flags_note.txt"})}),e.jsx(i,{note:"Want to see what the JIT is compiling right now? Run with -XX:+PrintCompilation! You will see real-time logs showing exact compilation tiers, timestamps, and de-optimizations! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
 * Topic 12: Ahead-Of-Time (AOT) Compilation - GraalVM Native Image Architecture\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jit;\r
\r
public class AotGraalvmNativeImageDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: GRAALVM NATIVE IMAGE (AOT COMPILATION) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> TRADITIONAL JIT JVM VS GRAALVM NATIVE IMAGE (AOT):");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  CHARACTERISTIC       TRADITIONAL JIT JVM           GRAALVM NATIVE IMAGE (AOT)");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  Executable Format    Bytecode .class / .jar files  Standalone Native Binary (.exe / ELF)");\r
        System.out.println("  JVM Requirement      Requires installed JDK/JRE    Zero JVM needed (Embeds SubstrateVM)");\r
        System.out.println("  Startup Time         1 - 5 seconds                 0.005 seconds (< 10 ms!)");\r
        System.out.println("  Memory Footprint     200MB - 500MB baseline        15MB - 30MB baseline");\r
        System.out.println("  Compilation Timing   Just-In-Time during execution Ahead-Of-Time at build time");\r
        System.out.println("  Peak Throughput      Maximum (Profile-Guided)      Near Peak (with PGO)");\r
        System.out.println("  -----------------------------------------------------------------------------------------\\n");\r
\r
        System.out.println(">>> BUILDING A NATIVE IMAGE:");\r
        System.out.println("  Command: native-image -jar application.jar -o payment-service");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
Topic 12: AOT & GraalVM Native Image\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS GRAALVM NATIVE IMAGE:\r
   - Technology that compiles Java bytecode ahead-of-time (AOT) into a standalone native executable.\r
   - Embeds SubstrateVM: a stripped-down runtime providing memory management, thread scheduling,\r
     and garbage collection inside the compiled binary.\r
\r
2. WHY REVOLUTIONARY FOR CLOUD:\r
   - Instant startup eliminates cold starts in serverless functions (AWS Lambda).\r
   - Low RAM usage allows 10x higher container density on Kubernetes worker nodes.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"What is SubstrateVM in the context of GraalVM Native Image?",shortAnswer:"SubstrateVM is a lightweight, embeddable virtual machine runtime written in Java that is compiled directly into the native binary, providing essential runtime facilities like garbage collection, thread management, and stack unwinding without requiring an external JVM.",explanation:"Powers standalone native execution without an external JDK.",hint:"The embedded lightweight runtime providing GC and thread management inside the binary.",level:"Intermediate",codeExample:"Native Binary = Application Code + SubstrateVM Runtime."},{question:"How does AOT compilation differ fundamentally from JIT compilation?",shortAnswer:"AOT compilation converts bytecode into native machine code statically ahead-of-time during the build process before the application ever runs, whereas JIT compilation converts bytecode dynamically at runtime while the program executes.",explanation:"Trades build time for instant runtime startup.",hint:"AOT compiles during build time; JIT compiles dynamically at runtime.",level:"Beginner",codeExample:"AOT: Build-time native compilation; JIT: Runtime adaptive compilation."}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_007 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JIT Compiler & GraalVM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Ahead-Of-Time (AOT) Compilation: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"GraalVM Native Image Architecture"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The cloud native paradigm: transforming standard Java bytecode into standalone OS machine binaries ahead of time with SubstrateVM."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"AotGraalvmNativeImageDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JIT Compiler & GraalVM FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 010_007 Topic 12: AOT & GraalVM Native Image",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_007_topic12_aot_graalvm_native_image_note.txt"})}),e.jsx(i,{note:"GraalVM Native Image takes your entire Java application and compiles it directly into an .exe or Linux ELF binary ahead of time! No JVM installation is needed on the target server! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
 * Topic 13: Compiling Java to Standalone Binaries - The native-image Build Pipeline\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jit;\r
\r
public class NativeImageBuildPipelineDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: THE NATIVE-IMAGE BUILD PIPELINE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 5 PHASES OF THE NATIVE-IMAGE BUILD PROCESS:");\r
        System.out.println("  Phase 1: Points-To Analysis (Static Reachability Graph):");\r
        System.out.println("           - Explores all reachable classes, methods, and fields starting from main().");\r
        System.out.println("  Phase 2: Build-Time Initialization (Class Initialization at Build Time):");\r
        System.out.println("           - Executes <clinit> static initializers at build time and snapshots heap state!");\r
        System.out.println("  Phase 3: Aggressive Dead-Code Stripping (Tree Shaking):");\r
        System.out.println("           - Erases all unused standard library and third-party classes from the binary.");\r
        System.out.println("  Phase 4: Graal AOT Native Code Generation:");\r
        System.out.println("           - Compiles reachable bytecodes into machine code (x86_64 / AArch64).");\r
        System.out.println("  Phase 5: Binary Linkage & Packaging:");\r
        System.out.println("           - Emits final standalone executable ELF (Linux), Mach-O (macOS), or PE (.exe on Windows).\\n");\r
\r
        System.out.println(">>> RESULT: A single self-contained ~30MB binary executable!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
Topic 13: The native-image Build Pipeline\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS STATIC POINTS-TO ANALYSIS:\r
   - An iterative reachability analysis algorithm that determines all methods and classes\r
     that can possibly be invoked at runtime.\r
   - Unreachable code is completely purged from the final executable.\r
\r
2. BUILD-TIME HEAP SNAPSHOTTING:\r
   - Classes configured for build-time initialization execute their static blocks during the build.\r
   - The resulting initialized objects are snapshotted directly into the binary's initial heap image!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"How does GraalVM Native Image reduce the memory footprint and binary size of Java applications?",shortAnswer:"Through static Points-To Analysis (Tree Shaking). It discovers and retains only the classes, methods, and standard library components that are strictly reachable from main(), discarding all unused bytecode.",explanation:"Dramatically reduces binary size and attack surface.",hint:"Performs static Points-To Analysis and removes all unreachable code.",level:"Intermediate",codeExample:"Tree shaking purges unused bytecode from the final native binary."},{question:"What is Build-Time Class Initialization in GraalVM Native Image?",shortAnswer:"An optimization where static class initializers (<clinit>) are executed during compilation, and the resulting initialized class state and static objects are embedded directly into the native binary's startup heap image for instant availability.",explanation:"Shifts initialization work from runtime to build time.",hint:"Executes static initializers at build time and embeds the resulting heap snapshot.",level:"Advanced",codeExample:"--initialize-at-build-time=com.company.util"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_007 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JIT Compiler & GraalVM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Compiling Java to Standalone Binaries: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"The native-image Build Pipeline"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"From JAR to ELF: static points-to analysis, dead code elimination, and embedding SubstrateVM into standalone native executables."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"NativeImageBuildPipelineDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JIT Compiler & GraalVM FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:b,title:"Module 010_007 Topic 13: The native-image Build Pipeline",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_007_topic13_native_image_build_pipeline_note.txt"})}),e.jsx(i,{note:"During native-image compilation, GraalVM performs Static Analysis: it walks your entire application graph, finds every class that can possibly be called, strips out 80% of unused code, and builds an ultra-lean binary! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),I=`/**\r
 * Java Core Tutorial - Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
 * Topic 14: Instant Startup & Serverless - Sub-10ms Cold Starts\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.jit;\r
\r
public class InstantStartupServerlessDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: INSTANT STARTUP & SERVERLESS ECONOMICS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> CLOUD METRICS COMPARISON (SPRING BOOT 3 / QUARKUS MICROSERVICE):");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  METRIC                     TRADITIONAL JVM (HOTSPOT)       GRAALVM NATIVE IMAGE");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  Cold Start Startup Time    2,800 ms (2.8 seconds)          0.008 ms (8 milliseconds!) ⚡");\r
        System.out.println("  Base RAM (RSS) at idle     240 MB                          22 MB (10x reduction!) 📉");\r
        System.out.println("  Container Pod Density      4 pods per 1GB Node             40 pods per 1GB Node! 🚀");\r
        System.out.println("  AWS Lambda Billing Cost    High (Billed for 3s cold start) Ultra-Low (Billed for 10ms)");\r
        System.out.println("  -----------------------------------------------------------------------------------------\\n");\r
\r
        System.out.println(">>> MODERN FRAMEWORK SUPPORT:");\r
        System.out.println("  - Spring Boot 3.x (Spring Native / AOT engine built-in).");\r
        System.out.println("  - Quarkus ('Supersonic Subatomic Java').");\r
        System.out.println("  - Micronaut Framework.");\r
        System.out.println("  - Helidon Native.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_007: JIT Compiler, HotSpot Optimizations & GraalVM\r
Topic 14: Instant Startup & Serverless\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY NATIVE IMAGES EXCEL IN SERVERLESS:\r
   - Zero JIT warmup delay.\r
   - Zero ClassLoader loading pauses.\r
   - Pre-initialized heap image allows instant handling of HTTP requests on tick 1.\r
\r
2. CLOUD INFRASTRUCTURE SAVINGS:\r
   - Massive reduction in cloud hosting bills (RAM is the most expensive cloud metric).\r
   - Scale-to-zero capabilities with zero cold start user penalty.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,A=[{question:"Why does GraalVM Native Image achieve sub-10ms startup times compared to several seconds on standard JVM?",shortAnswer:"Because the machine code is already compiled, classes are pre-loaded, and the initial heap is pre-populated at build time, completely eliminating JVM bootstrap, ClassLoader bytecode verification, and JIT interpreter warmup delays.",explanation:"Allows instantaneous request serving from the first millisecond.",hint:"Eliminates JVM bootstrap, class loading, and JIT warmup delays.",level:"Beginner",codeExample:"Native Image boot time: ~5-10ms."},{question:"Which major modern Java frameworks provide native GraalVM AOT compilation support out of the box?",shortAnswer:"Spring Boot 3.x, Quarkus, Micronaut, and Oracle Helidon.",explanation:"All provide build plugins that generate GraalVM native images automatically.",hint:"Spring Boot 3, Quarkus, Micronaut, Helidon.",level:"Beginner",codeExample:"./mvnw native:compile -Pnative"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_007 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JIT Compiler & GraalVM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Instant Startup & Serverless: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Sub-10ms Cold Starts for Microservices"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Cloud-native economics: comparing Quarkus, Micronaut, and Spring Boot 3 on GraalVM Native Image vs JVM in Kubernetes and AWS Lambda."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:I,title:"InstantStartupServerlessDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"JIT Compiler & GraalVM FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:v,title:"Module 010_007 Topic 14: Instant Startup & Serverless",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_007_topic14_instant_startup_serverless_note.txt"})}),e.jsx(i,{note:"In AWS Lambda, standard Java has a 3-second cold start! But with GraalVM Native Image and Quarkus or Spring Boot 3, startup is UNDER 10 MILLISECONDS! Java now beats Node.js and Go in serverless! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));export{E as T,C as a,j as b,w as c,k as d};
