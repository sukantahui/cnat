import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 10: The jcmd Utility - Dynamic Diagnostics & Control Commands\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
public class JcmdUtilityDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: THE JCMD UTILITY - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> TOP 6 PRODUCTION JCMD COMMANDS:");\r
        System.out.println("  1. List Available Commands  : jcmd <pid> help");\r
        System.out.println("  2. Capture Live Thread Dump : jcmd <pid> Thread.print > threads.txt");\r
        System.out.println("  3. Capture Live Heap Dump   : jcmd <pid> GC.heap_dump /var/dumps/heap.hprof");\r
        System.out.println("  4. Inspect Active JVM Flags : jcmd <pid> VM.flags -all");\r
        System.out.println("  5. Inspect Metaspace Details: jcmd <pid> VM.metaspace");\r
        System.out.println("  6. ClassLoader Statistics   : jcmd <pid> VM.classloader_stats\\n");\r
\r
        System.out.println(">>> ADVANTAGE OVER JMAP / JSTACK:");\r
        System.out.println("  - 'jcmd' has virtually ZERO performance overhead when querying flags.");\r
        System.out.println("  - Executed directly inside the running JVM via control thread.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 10: The jcmd Utility\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS JCMD:\r
   - Recommended command-line utility for sending diagnostic command requests to the JVM.\r
   - Introduced in Java 7 to unify all diagnostic interfaces into a single tool.\r
\r
2. COMMAND SYNTAX:\r
   - 'jcmd <pid | main_class> <command> [arguments]'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"What is the jcmd command to capture a live heap dump without restarting the JVM?",shortAnswer:"jcmd <pid> GC.heap_dump <filepath.hprof> (for example: jcmd 8420 GC.heap_dump /tmp/dump.hprof).",explanation:"Generates an instant HPROF snapshot for analysis in MAT or VisualVM.",hint:"jcmd <pid> GC.heap_dump <filename.hprof>",level:"Beginner",codeExample:"jcmd 8420 GC.heap_dump /tmp/heap.hprof"},{question:"How can you view the full list of diagnostic commands supported by a specific running JVM using jcmd?",shortAnswer:"By running 'jcmd <pid> help'.",explanation:"Displays all built-in and plugin diagnostic commands available on that process.",hint:"jcmd <pid> help",level:"Beginner",codeExample:"jcmd 1234 help"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The jcmd Utility: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Dynamic Diagnostics & Control Commands"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The diagnostic powerhouse: executing live heap dumps, thread dumps, Metaspace analysis, and VM flag inspection via jcmd <pid>."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"JcmdUtilityDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 010_006 Topic 10: The jcmd Utility",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic10_jcmd_utility_note.txt"})}),e.jsx(r,{note:"jcmd is the single most powerful diagnostic tool in the JDK! Run jcmd <pid> help to see all commands! You can capture thread dumps, trigger heap dumps, and inspect Metaspace instantly! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 11: The jstat Utility - Real-Time Live GC Statistics Monitoring\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
public class JstatUtilityGcStatsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: THE JSTAT UTILITY (-gcutil) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. RUNNING JSTAT MONITORING IN TERMINAL:");\r
        System.out.println("  Command: jstat -gcutil <pid> 1000 5 (Polls every 1000ms for 5 iterations)\\n");\r
\r
        System.out.println(">>> 2. DECODING THE JSTAT OUTPUT COLUMNS:");\r
        System.out.println("  S0     S1     E      O      M     CCS    YGC     YGCT    FGC    FGCT     GCT");\r
        System.out.println("  0.00  95.42  45.10  28.30  94.20  88.10    14    0.045     0    0.000   0.045\\n");\r
\r
        System.out.println(">>> COLUMN DEFINITIONS:");\r
        System.out.println("  - S0 / S1 : Survivor 0 / Survivor 1 space utilization percentage.");\r
        System.out.println("  - E       : Eden space utilization percentage (sawtooth cycle: 0 -> 100%).");\r
        System.out.println("  - O       : Old / Tenured generation utilization percentage.");\r
        System.out.println("  - M       : Metaspace utilization percentage.");\r
        System.out.println("  - YGC     : Young Generation GC event count (14 Minor GCs).");\r
        System.out.println("  - YGCT    : Young Generation GC total time (0.045 seconds total).");\r
        System.out.println("  - FGC     : Full GC event count (0 Full GCs = Healthy!).");\r
        System.out.println("  - GCT     : Total Garbage Collection time.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 11: The jstat Utility (GC Stats)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS JSTAT:\r
   - Java Virtual Machine Statistics Monitoring Tool.\r
   - Attaches with virtually zero performance overhead, making it safe for production monitoring.\r
\r
2. HEALTH CHECK DIAGNOSIS VIA JSTAT:\r
   - Healthy App    : Eden (E) cycles 0% → 100% → 0%, Old (O) stays low, FGC is near zero.\r
   - Memory Leak    : Old (O) climbs steadily to 99%–100% and stays stuck despite increasing FGC counts!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"What does an Old Generation occupancy (O) hovering near 99% with rapidly climbing Full GC counts (FGC) in jstat indicate?",shortAnswer:"It is the definitive symptom of a severe Memory Leak or critically undersized Heap. The JVM is thrashing in continuous Full GC cycles attempting to free memory, consuming 100% CPU and heading toward an OutOfMemoryError.",explanation:"Classic GC thrashing pattern.",hint:"Indicates a severe memory leak and imminent OutOfMemoryError.",level:"Intermediate",codeExample:"jstat: O=99.8%, FGC=45, FGCT=120.5s → Memory Leak Alert!"},{question:"What does the command 'jstat -gcutil 4820 1000 10' do?",shortAnswer:"It samples and displays garbage collection memory pool percentages for PID 4820 every 1000 milliseconds (1 second) for a total of 10 samples before exiting.",explanation:"Standard jstat interval and count syntax.",hint:"Polls PID 4820 every 1000ms for 10 iterations.",level:"Beginner",codeExample:"jstat -gcutil <pid> <interval_ms> <count>"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The jstat Utility: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Real-Time Live GC Statistics Monitoring"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Watching memory in real time: decoding jstat -gcutil percentage columns (S0, S1, E, O, M, CCS, YGC, FGC) to detect memory leaks and GC thrashing."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"JstatUtilityGcStatsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 010_006 Topic 11: The jstat Utility (GC Stats)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic11_jstat_utility_gc_stats_note.txt"})}),e.jsx(r,{note:"Run jstat -gcutil <pid> 1000 in your terminal! Every second, you will see the exact percentage of Eden (E), Old Gen (O), and Metaspace (M) in real-time! If O stays at 99%, you have a memory leak! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 12: Visual Profiling with VisualVM & JConsole\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
public class VisualProfilingVisualvmJconsoleDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: VISUAL PROFILING (VISUALVM & JCONSOLE) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> KEY VISUALVM TABS & CAPABILITIES:");\r
        System.out.println("  1. OVERVIEW TAB : JVM Arguments, System Properties, Java Version, Main Class.");\r
        System.out.println("  2. MONITOR TAB  : Live 4-quadrant charts (CPU %, Heap & Metaspace MB, Loaded Classes, Live Threads).");\r
        System.out.println("  3. THREADS TAB  : Real-time thread state timeline (Running, Sleeping, Waiting, Monitor Blocked).");\r
        System.out.println("  4. SAMPLER TAB  : Low-overhead CPU & Memory sampling (Top methods & Top instantiated classes).");\r
        System.out.println("  5. PROFILER TAB : Exact byte-level method execution timing and allocation profiling.\\n");\r
\r
        System.out.println(">>> CONNECTING TO REMOTE PRODUCTION SERVERS (JMX Flags):");\r
        System.out.println("  -Dcom.sun.management.jmxremote");\r
        System.out.println("  -Dcom.sun.management.jmxremote.port=9010");\r
        System.out.println("  -Dcom.sun.management.jmxremote.authenticate=false");\r
        System.out.println("  -Dcom.sun.management.jmxremote.ssl=false");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 12: Visual Profiling (VisualVM & JConsole)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS VISUALVM:\r
   - Visual all-in-one profiling tool for Java applications.\r
   - Included historically with JDK (now standalone at 'visualvm.github.io').\r
   - Integrates JConsole MBeans, JFR snapshots, and HPROF heap dump viewing.\r
\r
2. SAMPLING VS PROFILING:\r
   - Sampling (Recommended for Prod/Staging) : Periodically polls thread stacks (low overhead ~2-5%).\r
   - Instrumentation Profiling (Dev only)    : Modifies bytecode to measure exact execution times (high overhead).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,g=[{question:"What is the difference between CPU Sampling and CPU Profiling in VisualVM?",shortAnswer:"CPU Sampling takes periodic thread stack snapshots with minimal performance overhead (~2-5%), making it safe for production diagnosis. CPU Profiling instruments bytecode at every method entry and exit, providing exact nanosecond timings but incurring severe performance slowdown (up to 10x).",explanation:"Never run full instrumentation profiling on live production servers.",hint:"Sampling is low-overhead periodic polling; Profiling instruments bytecode with high overhead.",level:"Intermediate",codeExample:"Sampling: Safe for staging/prod; Instrumentation: Dev only."},{question:"What protocol allows VisualVM and JConsole to monitor remote JVM instances running on cloud servers?",shortAnswer:"Java Management Extensions (JMX) protocol, configured via system properties such as -Dcom.sun.management.jmxremote.port.",explanation:"Standard remote management and telemetry protocol in Java.",hint:"Java Management Extensions (JMX).",level:"Beginner",codeExample:"-Dcom.sun.management.jmxremote.port=9010"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Visual Profiling: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"VisualVM & JConsole Deep Dive"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"GUI telemetry: live monitoring of Heap spaces, Metaspace usage, active thread states, CPU telemetry, and MBean inspection."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"VisualProfilingVisualvmJconsoleDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 010_006 Topic 12: Visual Profiling (VisualVM & JConsole)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic12_visual_profiling_visualvm_jconsole_note.txt"})}),e.jsx(r,{note:"VisualVM is a lifesaver for Java developers! You can connect to any local or remote JVM to see live heap graphs, take heap dumps with one click, and inspect thread locks! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 13: Configuring Automatic Heap Dump on Crash (-XX:+HeapDumpOnOutOfMemoryError)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
public class HeapDumpOnOomDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: AUTOMATIC HEAP DUMP ON CRASH - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE MANDATORY PRODUCTION POST-MORTEM FLAGS:");\r
        System.out.println("  1. Enable Heap Dump on OOM : -XX:+HeapDumpOnOutOfMemoryError");\r
        System.out.println("  2. Specify Target File Path: -XX:HeapDumpPath=/var/log/dumps/app_oom.hprof");\r
        System.out.println("  3. Exit Container on OOM   : -XX:+ExitOnOutOfMemoryError (triggers Kubernetes pod restart)\\n");\r
\r
        System.out.println(">>> WHAT AN HPROF FILE CONTAINS:");\r
        System.out.println("  - Exact binary snapshot of EVERY object instance on the heap at the moment of failure.");\r
        System.out.println("  - Complete reference graph connecting GC Roots to leaked objects.");\r
        System.out.println("  - Field values, string contents, and array payloads.");\r
        System.out.println("  - Thread stack traces active when OOM occurred.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 13: Heap Dump on OutOfMemoryError\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS AN HPROF HEAP DUMP:\r
   - A binary snapshot format storing all objects, classes, and references in the JVM heap.\r
   - Standard format supported by Eclipse MAT, VisualVM, YourKit, and JProfiler.\r
\r
2. PRODUCTION BEST PRACTICE:\r
   - Always mount a persistent disk volume to '/var/log/dumps/' in Docker/Kubernetes\r
     so the '.hprof' file survives container pod recreation!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,M=[{question:"What is the primary benefit of the -XX:+HeapDumpOnOutOfMemoryError JVM flag?",shortAnswer:"It automatically saves a full binary snapshot (.hprof) of the entire Java heap at the exact instant an OutOfMemoryError occurs, enabling developers to perform post-mortem root cause analysis without needing to reproduce the crash.",explanation:"Standard enterprise production best practice.",hint:"Captures a full heap snapshot at the moment of OOM crash.",level:"Beginner",codeExample:"-XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/dumps/oom.hprof"},{question:"What precaution must be taken when configuring -XX:HeapDumpPath in containerized Docker/Kubernetes environments?",shortAnswer:"Ensure that the destination path is mapped to an external persistent volume or mounted host directory with sufficient disk space equal to or greater than the maximum heap size (-Xmx).",explanation:"Otherwise the dump will be lost when the container is terminated.",hint:"Map the path to a persistent volume with sufficient free disk space.",level:"Intermediate",codeExample:"Ensure disk space >= -Xmx size."}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Automatic Heap Dump on Crash: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"-XX:+HeapDumpOnOutOfMemoryError"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Post-mortem disaster insurance: configuring automatic HPROF snapshots upon OutOfMemoryError for offline forensic root cause analysis."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"HeapDumpOnOomDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:M})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 010_006 Topic 13: Heap Dump on OutOfMemoryError",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic13_heap_dump_on_oom_note.txt"})}),e.jsx(r,{note:"If a production JVM crashes at 3 AM with an OutOfMemoryError, you cannot debug a dead process! But with -XX:+HeapDumpOnOutOfMemoryError, the JVM leaves a full .hprof snapshot on disk! You can open it in MAT and find the exact bug in 5 minutes! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 14: Eclipse Memory Analyzer (MAT) - Heap Dump Analysis Architecture\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
public class EclipseMatOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: ECLIPSE MEMORY ANALYZER (MAT) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 CORE DIAGNOSTIC VIEWS IN ECLIPSE MAT:");\r
        System.out.println("  1. LEAK SUSPECTS REPORT : Automated AI-like diagnosis pointing to the single largest object trees.");\r
        System.out.println("  2. DOMINATOR TREE      : Hierarchical tree showing which object dominates/retains the most memory.");\r
        System.out.println("  3. HISTOGRAM VIEW       : Class-by-class instance counts and Retained vs Shallow heap sizes.");\r
        System.out.println("  4. PATH TO GC ROOTS     : The exact chain of references keeping an object alive (excluding weak/soft refs).\\n");\r
\r
        System.out.println(">>> HOW MAT PROCESSES DUMPS:");\r
        System.out.println("  - Generates fast index files (.index, .inbound, .outbound, .domTree) on initial open.");\r
        System.out.println("  - Allows instantaneous navigation of 64GB+ heap dumps on standard developer laptops!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,O=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 14: Eclipse MAT Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS ECLIPSE MAT:\r
   - Industry-standard open-source memory analyzer for Java heap dumps.\r
   - Capable of analyzing massive production heap dumps (multi-gigabyte to terabyte).\r
\r
2. KEY WORKFLOW:\r
   - Step 1: Open '.hprof' file in MAT.\r
   - Step 2: Review automated 'Leak Suspects' pie chart report.\r
   - Step 3: Drill down into 'Dominator Tree' or 'Histogram'.\r
   - Step 4: Inspect 'Path to GC Roots' to locate the offending reference.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"Why does Eclipse MAT generate multiple index files (.index, .domTree, etc.) when opening a .hprof file for the first time?",shortAnswer:"To build optimized graph data structures and dominator trees on disk, allowing fast querying, filtering, and path-to-root traversals across multi-gigabyte heaps with minimal RAM usage.",explanation:"Enables analyzing 32GB dumps on an 8GB developer laptop.",hint:"Builds disk-based graph indexes for fast querying of large heaps.",level:"Intermediate",codeExample:"Indexes: .index, .domTree, .inbound, .outbound"},{question:"What is the first report Eclipse MAT prompts you to generate upon opening a heap dump?",shortAnswer:"The 'Leak Suspects Report', which automatically scans the object graph and generates a pie chart identifying object groups that consume an unusually large percentage of the total heap.",explanation:"Fast-tracks finding the root cause of 90% of memory leaks.",hint:"The Leak Suspects Report.",level:"Beginner",codeExample:"MAT → Run 'Leak Suspects Report'"}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Eclipse Memory Analyzer (MAT): ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Heap Dump Analysis Architecture"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Industrial-strength memory forensics: indexing multi-gigabyte HPROF dumps, Object ID graphs, and navigating the MAT diagnostic interface."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"EclipseMatOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:O,title:"Module 010_006 Topic 14: Eclipse MAT Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic14_eclipse_mat_overview_note.txt"})}),e.jsx(r,{note:"Eclipse MAT (Memory Analyzer Tool) is the gold standard for analyzing multi-gigabyte heap dumps! It indexes the entire heap graph and automatically highlights the biggest memory culprits in minutes! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{E as T,D as a,N as b,k as c,P as d};
