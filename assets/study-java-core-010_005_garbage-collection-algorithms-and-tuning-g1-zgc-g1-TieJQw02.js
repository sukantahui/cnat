import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 5: Stop-The-World (STW) Pauses & JVM Safepoints\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class StwSafepointsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: STOP-THE-WORLD (STW) PAUSES & SAFEPOINTS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHAT IS A STOP-THE-WORLD (STW) PAUSE:");\r
        System.out.println("  1. The JVM brings ALL active application threads (mutators) to a complete halt.");\r
        System.out.println("  2. During the pause, no application code executes; only GC threads run.");\r
        System.out.println("  3. Why necessary: Prevents object references from shifting while GC is copying memory!\\n");\r
\r
        System.out.println(">>> WHAT IS A JVM SAFEPOINT:");\r
        System.out.println("  - A predetermined point in bytecode execution where thread state is completely stable.");\r
        System.out.println("  - Safepoint locations: Loop backwards branches, method invocations, JNI returns.");\r
        System.out.println("  - JIT compiler injects polling instructions (Safepoint Polls) so threads check if GC requested a pause.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,l=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 5: Stop-The-World (STW) & Safepoints\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A SAFEPOINT:\r
   - A point during program execution where all execution state is known and consistent.\r
   - JIT compiler places safepoint polls at method returns and loop back-edges.\r
\r
2. TIME TO SAFEPOINT (TTSP):\r
   - The time it takes for all threads to reach a safepoint after GC signals a pause.\r
   - Counted loops without safepoints can cause delayed TTSP and latency spikes!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,s=[{question:"Why must all application threads stop during a Stop-The-World GC phase?",shortAnswer:"To prevent mutator threads from creating new objects or modifying reference pointers while the garbage collector is actively inspecting, marking, or relocating memory objects, which would otherwise result in data corruption.",explanation:"Ensures heap consistency during critical GC phases.",hint:"Prevents memory corruption while objects are being inspected or moved.",level:"Beginner",codeExample:"STW pauses mutator threads → GC moves objects safely."},{question:"Where does the JIT compiler place Safepoint checks in compiled Java code?",shortAnswer:"At method invocations, method returns, loop back-edges (backward branches), and transitions between Java and JNI native code.",explanation:"Ensures threads frequently check for pending GC pause requests.",hint:"At method calls, returns, loop back-edges, and JNI transitions.",level:"Intermediate",codeExample:"Safepoints at loop branches and method return points."}];function i(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Stop-The-World (STW) Pauses: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"JVM Safepoints & Thread Coordination"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Why Java pauses: how Safepoints bring application threads to a complete standstill so the GC can inspect and relocate heap objects safely."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"StwSafepointsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Garbage Collection FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:l,title:"Module 010_005 Topic 5: Stop-The-World (STW) & Safepoints",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic5_stw_safepoints_note.txt"})}),e.jsx(r,{note:"When a Stop-The-World pause occurs, all application threads pause at designated Safepoints! If threads kept creating or moving pointers while GC was copying objects, memory corruption would occur! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 6: Minor GC vs Major GC vs Full GC - Scopes & Latency\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class MinorMajorFullGcDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: MINOR GC VS MAJOR GC VS FULL GC - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 LEVELS OF GARBAGE COLLECTION:");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
        System.out.println("  GC TYPE         TARGET SCOPE            TRIGGER                          TYPICAL LATENCY");\r
        System.out.println("  --------------------------------------------------------------------------------------------------");\r
        System.out.println("  Minor GC        Young Gen (Eden + S0/S1) Eden space is full              1ms - 10ms (Ultra-Fast)");\r
        System.out.println("  Major GC        Old Gen (Tenured)        Old Gen allocation threshold    100ms - 500ms");\r
        System.out.println("  Full GC         Entire Heap + Metaspace  Metaspace full / Promotion fail 500ms - 10,000ms+ (Painful!)");\r
        System.out.println("  --------------------------------------------------------------------------------------------------\\n");\r
\r
        System.out.println(">>> COMMON TRIGGERS OF UNEXPECTED FULL GC:");\r
        System.out.println("  1. Metaspace exhaustion (Classloader leaks).");\r
        System.out.println("  2. Concurrent Mode Failure in G1/CMS (Heap allocation rate faster than concurrent marking).");\r
        System.out.println("  3. Promotion Failure (Old Gen too fragmented to fit promoted objects).");\r
        System.out.println("  4. Explicit 'System.gc()' calls in third-party libraries.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 6: Minor GC vs Major GC vs Full GC\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SCOPES DEFINED:\r
   - Minor GC (Scavenge) : Collects ONLY the Young Generation.\r
   - Major GC            : Collects ONLY the Old Generation.\r
   - Full GC             : Collects the entire JVM (Young Gen + Old Gen + Metaspace + Native buffers).\r
\r
2. PERFORMANCE GOAL:\r
   - Maximize Minor GCs (cheap copying).\r
   - Minimize or eliminate Full GCs (expensive full compaction).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"What is the difference in scope between a Minor GC and a Full GC?",shortAnswer:"A Minor GC cleans only the Young Generation (Eden and Survivor spaces), while a Full GC cleans the entire JVM memory space, including Young Generation, Old Generation, and Metaspace.",explanation:"Minor GC is ultra-fast; Full GC requires sweeping the entire process memory.",hint:"Minor GC = Young Gen only; Full GC = Young + Old + Metaspace.",level:"Beginner",codeExample:"Minor GC: 2ms pause; Full GC: 2000ms pause."},{question:"What is a Promotion Failure in JVM Garbage Collection?",shortAnswer:"An event where a Minor GC attempts to promote surviving objects from Survivor space into Old Gen, but the Old Gen does not have sufficient contiguous free space, forcing the JVM to immediately trigger an emergency Full GC.",explanation:"Indicates Old Gen fragmentation or undersized Old Gen capacity.",hint:"Old Gen lacks sufficient contiguous space to receive promoted survivor objects.",level:"Advanced",codeExample:"Promotion Failure → Emergency Stop-The-World Full GC."}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Minor GC vs Major GC vs Full GC: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Scope & Latency Differences"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understanding GC scopes: Minor GC (Young Gen only), Major GC (Old Gen only), and Full GC (Young + Old + Metaspace full heap collection)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"MinorMajorFullGcDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Garbage Collection FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 010_005 Topic 6: Minor GC vs Major GC vs Full GC",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic6_minor_major_full_gc_note.txt"})}),e.jsx(r,{note:"Minor GC cleans only the Young Generation and takes 1 to 5 ms! Major GC cleans the Old Generation! Full GC stops the entire world and cleans Young, Old, and Metaspace, taking seconds! Avoid Full GCs at all costs! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 7: Survey of JVM Garbage Collectors - The 5 Major Collectors\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
import java.lang.management.GarbageCollectorMXBean;\r
import java.lang.management.ManagementFactory;\r
\r
public class SurveyJvmGarbageCollectorsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: SURVEY OF JVM GARBAGE COLLECTORS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. CURRENT ACTIVE GARBAGE COLLECTORS IN THIS JVM:");\r
        for (GarbageCollectorMXBean gc : ManagementFactory.getGarbageCollectorMXBeans()) {\r
            System.out.println("  - Active Collector : " + gc.getName());\r
            System.out.println("    Collection Count : " + gc.getCollectionCount());\r
            System.out.println("    Total GC Time    : " + gc.getCollectionTime() + " ms\\n");\r
        }\r
\r
        System.out.println(">>> 2. THE 5 MAJOR PRODUCTION COLLECTORS IN MODERN JAVA:");\r
        System.out.println("  1. Serial GC     (-XX:+UseSerialGC)    : Single-threaded; ideal for CLI tools & <512MB RAM.");\r
        System.out.println("  2. Parallel GC   (-XX:+UseParallelGC)  : Multi-threaded throughput champion; ideal for batch compute.");\r
        System.out.println("  3. G1 GC         (-XX:+UseG1GC)        : Region-based default since Java 9; balanced latency/throughput.");\r
        System.out.println("  4. ZGC           (-XX:+UseZGC)         : Ultra-low latency (<1ms STW); TB-scale heaps (Java 15+).");\r
        System.out.println("  5. Shenandoah GC (-XX:+UseShenandoahGC): Ultra-low latency concurrent compaction collector.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 7: Survey of JVM Garbage Collectors\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE GC TRIANGLE OF TRADEOFFS:\r
   - Throughput : Percentage of total time spent executing user code (Parallel GC excels).\r
   - Latency    : Length of Stop-The-World pauses (ZGC and Shenandoah excel).\r
   - Footprint  : Memory overhead of GC metadata (Serial GC excels).\r
\r
2. MODERN DEFAULT:\r
   - Java 8        : Parallel GC (Throughput).\r
   - Java 9 - 21+  : G1 GC (Garbage-First).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,g=[{question:"What is the default Garbage Collector in Java 8 versus Java 9 through Java 21 LTS?",shortAnswer:"In Java 8, the default collector is Parallel GC (throughput collector). In Java 9 and later (including Java 11, 17, 21), the default is G1 GC (Garbage-First Collector).",explanation:"Reflected the shift toward latency-sensitive cloud microservices.",hint:"Java 8: Parallel GC; Java 9+: G1 GC.",level:"Beginner",codeExample:"Java 8 = ParallelGC; Java 9+ = G1GC"},{question:"What three competing metrics form the 'GC Tradeoff Triangle'?",shortAnswer:"1. Throughput (maximizing application CPU time), 2. Latency (minimizing Stop-The-World pause durations), and 3. Footprint (minimizing GC memory overhead).",explanation:"Optimizing for one always involves compromises on the other two.",hint:"Throughput, Latency, and Memory Footprint.",level:"Intermediate",codeExample:"Tradeoffs: Throughput vs Latency vs Footprint."}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Survey of JVM Garbage Collectors: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"From Serial to ZGC"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Choosing the right collector: tradeoffs between Throughput, Latency, and Memory Footprint across the 5 major production collectors."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"SurveyJvmGarbageCollectorsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Garbage Collection FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 010_005 Topic 7: Survey of JVM Garbage Collectors",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic7_survey_jvm_garbage_collectors_note.txt"})}),e.jsx(r,{note:"There is no single best garbage collector for every situation! It is all about tradeoffs: Parallel GC maximizes Throughput, G1 GC balances Throughput and Latency, and ZGC delivers sub-millisecond Latency! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 8: Serial Garbage Collector - Single-Threaded Embedded Collector\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class SerialGcDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: SERIAL GARBAGE COLLECTOR (-XX:+UseSerialGC) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> CHARACTERISTICS OF SERIAL GC:");\r
        System.out.println("  1. Single-Threaded Execution : Uses exactly 1 GC thread; stops all application threads during GC.");\r
        System.out.println("  2. Algorithm on Young Gen    : Single-threaded Copying algorithm.");\r
        System.out.println("  3. Algorithm on Old Gen      : Single-threaded Mark-Sweep-Compact algorithm.");\r
        System.out.println("  4. Zero Coordination Lock   : No thread synchronization overhead among GC workers!\\n");\r
\r
        System.out.println(">>> IDEAL PRODUCTION USE CASES FOR SERIAL GC:");\r
        System.out.println("  - Small CLI Utilities & Scripting tools.");\r
        System.out.println("  - Single-Core Virtual Machines / Cloud containers (<1 CPU, <512MB RAM).");\r
        System.out.println("  - Serverless Functions (AWS Lambda / Google Cloud Run with 128MB RAM).");\r
        System.out.println("  - Embedded Java & IoT devices.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 8: Serial GC (-XX:+UseSerialGC)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS SERIAL GC:\r
   - Enabled via '-XX:+UseSerialGC'.\r
   - Performs all garbage collection work in a single thread.\r
   - Full STW pauses for both Young and Old generation collections.\r
\r
2. ADVANTAGES:\r
   - Lowest memory footprint and CPU overhead of any Java collector.\r
   - Zero multi-threaded synchronization or inter-thread communication penalty.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,G=[{question:"When is Serial GC (-XX:+UseSerialGC) the recommended collector choice in modern architectures?",shortAnswer:"In single-CPU cloud containers, small serverless functions (AWS Lambda with 128MB–256MB RAM), CLI utilities, and embedded IoT devices where multi-threaded GC overhead wastes memory and CPU.",explanation:"Eliminates multi-threaded coordination overhead on single-core environments.",hint:"Single-core containers, serverless functions, and small CLI tools.",level:"Beginner",codeExample:"java -XX:+UseSerialGC -Xmx128m -jar lambda-app.jar"},{question:"What algorithm does Serial GC use for Young Generation and Old Generation collections?",shortAnswer:"It uses a single-threaded Copying algorithm for Young Gen (Eden/Survivors) and a single-threaded Mark-Sweep-Compact algorithm for the Old Generation.",explanation:"Standard single-threaded generational collection.",hint:"Copying for Young Gen; Mark-Sweep-Compact for Old Gen.",level:"Intermediate",codeExample:"Young: Copying; Old: Mark-Sweep-Compact"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Serial Garbage Collector: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"-XX:+UseSerialGC"})," for Embedded & CLI"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Single-threaded simplicity: how Serial GC runs both Minor and Full GC on a single core with zero thread synchronization overhead."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:x,title:"SerialGcDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Garbage Collection FAQs",questions:G})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:S,title:"Module 010_005 Topic 8: Serial GC (-XX:+UseSerialGC)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic8_serial_gc_note.txt"})}),e.jsx(r,{note:"Serial GC uses only ONE CPU core for garbage collection! It is super lightweight with zero memory overhead, making it the perfect choice for small CLI tools, AWS Lambda micro-functions, and embedded IoT devices! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 9: Parallel Garbage Collector - High-Throughput Batch Processing\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class ParallelGcDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: PARALLEL GC (-XX:+UseParallelGC) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> CHARACTERISTICS OF PARALLEL GC (Throughput Collector):");\r
        System.out.println("  1. Multi-Threaded Collection : Spawns N worker threads (matching CPU cores) during STW pauses.");\r
        System.out.println("  2. Focus on Throughput       : Sacrifices pause latency to maximize the % of CPU time given to user code.");\r
        System.out.println("  3. Young Gen Algorithm       : Parallel Scavenge (Multi-threaded Copying).");\r
        System.out.println("  4. Old Gen Algorithm         : Parallel Old (Multi-threaded Mark-Compact).\\n");\r
\r
        System.out.println(">>> PARALLEL GC TUNING FLAGS:");\r
        System.out.println("  - Enable Collector           : -XX:+UseParallelGC");\r
        System.out.println("  - Set Worker Threads         : -XX:ParallelGCThreads=8");\r
        System.out.println("  - Target Max Pause Time      : -XX:MaxGCPauseMillis=200");\r
        System.out.println("  - Target Throughput Ratio    : -XX:GCTimeRatio=19 (95% app time / 5% GC time)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 9: Parallel GC (-XX:+UseParallelGC)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS PARALLEL GC:\r
   - Also known as the 'Throughput Collector'.\r
   - Uses multiple CPU cores simultaneously to execute Stop-The-World collections.\r
\r
2. PRODUCTION BEST FOR:\r
   - Non-interactive batch processing (ETL pipelines, machine learning, report generation).\r
   - Systems where total compute completion time matters more than individual request pause times.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"Why is Parallel GC known as the 'Throughput Collector'?",shortAnswer:"Because it focuses on maximizing the percentage of total CPU time dedicated to executing application code rather than minimizing individual pause times, using all available CPU threads in parallel during pauses.",explanation:"Ideal when overall batch completion speed is prioritized over latency.",hint:"Maximizes the percentage of CPU time devoted to application computation.",level:"Beginner",codeExample:"-XX:GCTimeRatio=19 (95% application compute time)"},{question:"What does the -XX:GCTimeRatio=19 tuning flag configure in Parallel GC?",shortAnswer:"It configures the target throughput ratio: GC time should not exceed 1 / (1 + 19) = 1/20 = 5% of total application execution time.",explanation:"Calculated as 1 / (1 + N).",hint:"Sets target GC time to 1/(1+N) of total running time.",level:"Intermediate",codeExample:"-XX:GCTimeRatio=19 → 5% GC time, 95% app time."}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Parallel Garbage Collector: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"-XX:+UseParallelGC"})," Throughput Champion"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Maximizing compute horsepower: multi-threaded parallel scavenge and parallel mark-compact designed for batch processing and heavy data pipelines."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"ParallelGcDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Garbage Collection FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:T,title:"Module 010_005 Topic 9: Parallel GC (-XX:+UseParallelGC)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic9_parallel_gc_note.txt"})}),e.jsx(r,{note:"Parallel GC is the Throughput King! It unleashes all CPU cores simultaneously during GC pauses to finish collection as fast as possible! It is ideal for batch jobs, machine learning, and data pipelines! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{E as T,O as a,N as b,w as c,P as d};
