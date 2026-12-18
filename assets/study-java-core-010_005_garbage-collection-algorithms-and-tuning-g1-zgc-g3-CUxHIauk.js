import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 15: Metaspace Sizing Flags - -XX:MetaspaceSize & -XX:MaxMetaspaceSize\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class MetaspaceSizingFlagsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: METASPACE SIZING FLAGS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE TWO CRITICAL METASPACE FLAGS:");\r
        System.out.println("  1. -XX:MetaspaceSize=<size> (Default: ~21MB):");\r
        System.out.println("     - Sets the INITIAL high-watermark threshold.");\r
        System.out.println("     - When loaded classes cross this threshold, JVM triggers a FULL GC.");\r
        System.out.println("     - Tuning: Set to 128m or 256m for Spring Boot apps to eliminate startup Full GCs!\\n");\r
\r
        System.out.println("  2. -XX:MaxMetaspaceSize=<size> (Default: Unbounded):");\r
        System.out.println("     - Sets the ABSOLUTE UPPER CEILING for Metaspace.");\r
        System.out.println("     - Tuning: Set to 256m or 512m in Docker/Kubernetes to prevent container cgroup crashes.\\n");\r
\r
        System.out.println(">>> PRODUCTION COMMAND LINE:");\r
        System.out.println("  - java -XX:MetaspaceSize=128m -XX:MaxMetaspaceSize=256m -jar spring-app.jar");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 15: Metaspace Sizing Flags\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METASPACESIZE VS MAXMETASPACESIZE:\r
   -----------------------------------------------------------------------------\r
   FLAG                   PURPOSE                               RECOMMENDED PROD VALUE\r
   -----------------------------------------------------------------------------\r
   -XX:MetaspaceSize      Initial GC High-Watermark Trigger     128m - 256m\r
   -XX:MaxMetaspaceSize   Hard Upper Limit on Native Memory     256m - 512m\r
   -----------------------------------------------------------------------------\r
\r
2. WHY STARTUP TUNING IS VITAL:\r
   - Spring Boot loads 8,000+ classes during bootstrap, easily exceeding the default 21MB watermark\r
     and causing multiple unnecessary Stop-The-World Full GCs before accepting the first HTTP request!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"Why do enterprise Spring Boot applications often trigger multiple Full GCs during startup if -XX:MetaspaceSize is not tuned?",shortAnswer:"Because the default -XX:MetaspaceSize is very small (~21MB). As Spring loads thousands of classes and generated proxies during startup, it repeatedly crosses this initial watermark threshold, forcing the JVM to perform Full GCs before raising the watermark.",explanation:"Setting -XX:MetaspaceSize=128m eliminates startup GC thrashing.",hint:"Default MetaspaceSize is ~21MB, which is quickly exceeded during startup.",level:"Intermediate",codeExample:"-XX:MetaspaceSize=128m -XX:MaxMetaspaceSize=256m"},{question:"What happens if Metaspace allocations exceed -XX:MaxMetaspaceSize?",shortAnswer:"The JVM throws java.lang.OutOfMemoryError: Metaspace and fails further class loading.",explanation:"Protects the host OS from runaway memory consumption.",hint:"Throws java.lang.OutOfMemoryError: Metaspace.",level:"Beginner",codeExample:"throws java.lang.OutOfMemoryError: Metaspace"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Metaspace Sizing Flags: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"-XX:MetaspaceSize & -XX:MaxMetaspaceSize"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Managing native class memory: preventing high watermark Full GC thrashing and setting hard limits against container out-of-memory kills."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:r,title:"MetaspaceSizingFlagsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Garbage Collection FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 010_005 Topic 15: Metaspace Sizing Flags",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic15_metaspace_sizing_flags_note.txt"})}),e.jsx(o,{note:"By default, -XX:MetaspaceSize is only ~21MB! In large Spring Boot apps, this triggers 3 to 5 premature Full GCs during startup! Always set -XX:MetaspaceSize=128m or 256m in production! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 16: Unified GC Logging in Java 9+ (-Xlog Framework)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class UnifiedGcLoggingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: UNIFIED GC LOGGING (JAVA 9+) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> UNIFIED JVM LOGGING SYNTAX (JEP 158 / JEP 271):");\r
        System.out.println("  Syntax Pattern: -Xlog:[selectors]:[output]:[decorators]:[output-options]\\n");\r
\r
        System.out.println(">>> PRODUCTION-GRADE GC LOGGING COMMAND:");\r
        System.out.println("  -Xlog:gc*,gc+phases=debug:file=/var/log/app/gc.log:time,uptime,pid:filecount=5,filesize=100m\\n");\r
\r
        System.out.println(">>> BREAKDOWN OF THE LOGGING COMMAND:");\r
        System.out.println("  1. Selectors      : 'gc*' (all GC events) + 'gc+phases=debug' (detailed phase timing).");\r
        System.out.println("  2. Output Target  : 'file=/var/log/app/gc.log' (writes to file instead of stdout).");\r
        System.out.println("  3. Decorators     : 'time,uptime,pid' (ISO-8601 timestamp, uptime seconds, process ID).");\r
        System.out.println("  4. Log Rotation   : 'filecount=5,filesize=100m' (retains max 5 files of 100MB each = 500MB max!).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 16: Unified GC Logging (-Xlog)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS UNIFIED JVM LOGGING (Java 9+):\r
   - Standardized command line syntax for all JVM logging subsystems ('-Xlog').\r
   - Replaced fragmented legacy flags ('-XX:+PrintGC', '-XX:+PrintGCDetails', '-XX:+PrintGCTimeStamps').\r
\r
2. LOG ROTATION FEATURES:\r
   - 'filecount=N' : Keeps N historical rotated log files.\r
   - 'filesize=M'  : Rotates file when size hits M megabytes.\r
   - Decorators    : 'time' (wall clock), 'uptime' (JVM uptime), 'pid' (Process ID), 'level' (Info/Debug).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,p=[{question:"What replaced legacy flags like -XX:+PrintGCDetails and -XX:+PrintGCTimeStamps in Java 9+?",shortAnswer:"The Unified JVM Logging framework using the -Xlog command-line option (e.g. -Xlog:gc*:file=gc.log:time,uptime:filecount=5,filesize=100m).",explanation:"Standardized logging across all JVM subsystems (gc, class, safepoint, os).",hint:"Unified JVM Logging option -Xlog.",level:"Beginner",codeExample:"-Xlog:gc*:file=gc.log:time,uptime:filecount=5,filesize=100m"},{question:"How do you configure automatic log file rotation in the -Xlog framework?",shortAnswer:"By specifying the filecount and filesize output options, such as 'filecount=5,filesize=100m', which limits individual log files to 100MB and retains a rolling window of 5 files.",explanation:"Prevents GC logs from filling up server disk space.",hint:"Using filecount=N and filesize=M options.",level:"Intermediate",codeExample:"-Xlog:gc:file=gc.log::filecount=5,filesize=50m"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Unified GC Logging in Java 9+: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"-Xlog:gc* Framework"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The modern logging standard: replacing legacy -XX:+PrintGCDetails with the powerful -Xlog:gc* syntax, log rotation, and phase tags."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"UnifiedGcLoggingDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Garbage Collection FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 010_005 Topic 16: Unified GC Logging (-Xlog)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic16_unified_gc_logging_note.txt"})}),e.jsx(o,{note:"In Java 9+, legacy flags like -XX:+PrintGCDetails are obsolete! Use the Unified JVM Logging framework with -Xlog:gc*:file=gc.log:time,uptime,pid:filecount=5,filesize=100m! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 17: Reading & Analyzing GC Logs - Forensic Diagnostic Capstone\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class ReadingAnalyzingGcLogsCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 17: READING & ANALYZING GC LOGS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. ANATOMY OF A MODERN G1 GC LOG ENTRY:");\r
        System.out.println("  [2026-08-27T10:15:30.123+0530][0.456s][info][gc,start    ] GC(12) Pause Young (Normal) (G1 Evacuation Pause)");\r
        System.out.println("  [2026-08-27T10:15:30.125+0530][0.458s][info][gc,heap     ] GC(12) Eden regions: 25->0(28)");\r
        System.out.println("  [2026-08-27T10:15:30.125+0530][0.458s][info][gc,heap     ] GC(12) Survivor regions: 3->4(4)");\r
        System.out.println("  [2026-08-27T10:15:30.125+0530][0.458s][info][gc,heap     ] GC(12) Old regions: 15->16");\r
        System.out.println("  [2026-08-27T10:15:30.126+0530][0.459s][info][gc          ] GC(12) Pause Young (Normal) (G1 Evacuation Pause) 124M->48M(512M) 2.845ms\\n");\r
\r
        System.out.println(">>> 2. HOW TO DECODE THE CRITICAL METRICS:");\r
        System.out.println("  - GC Id          : GC(12) -> 12th garbage collection event since JVM boot.");\r
        System.out.println("  - GC Cause       : G1 Evacuation Pause (Normal Young GC).");\r
        System.out.println("  - Eden Change    : 25->0 -> 25 Eden regions completely reclaimed!");\r
        System.out.println("  - Heap Reclaimed : 124M->48M(512M) -> Heap dropped from 124MB to 48MB (76MB garbage reclaimed!).");\r
        System.out.println("  - Pause Duration : 2.845ms -> Total Stop-The-World pause time was only 2.845 milliseconds!\\n");\r
\r
        System.out.println(">>> 3. FORENSIC HEALTH INDICATORS:");\r
        System.out.println("  - HEALTHY   : Regular short pauses (<10ms), Eden drops to 0, Old Gen stays stable.");\r
        System.out.println("  - LEAK ALERT: Heap occupancy after GC steadily climbs higher over time (sawtooth pattern fails to drop!).");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 010_005 COMPLETE: GARBAGE COLLECTION & TUNING FULLY MASTERED!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 17: Reading & Analyzing GC Logs Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CRITICAL GC LOG ANALYSIS FORMULAS:\r
   - Throughput %        : (Total App Time - Total GC Pause Time) / Total App Time * 100\r
   - Allocation Rate     : MB allocated in Eden between GC events / Time delta\r
   - Promotion Rate      : MB moved to Old Generation per second\r
\r
2. VISUALIZATION & ANALYSIS TOOLS:\r
   - GCEasy.io (Universal online GC log analyzer).\r
   - GCViewer (Open-source desktop offline log analyzer).\r
   - JDK Mission Control (JMC) & Java Flight Recorder (JFR).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"In the GC log line 'GC(12) 124M->48M(512M) 2.845ms', what does each metric represent?",shortAnswer:"124M was the heap occupancy before GC, 48M was the heap occupancy after GC, 512M was the total committed heap size, and 2.845ms was the total Stop-The-World pause duration.",explanation:"Standard format of JVM GC completion summaries.",hint:"Pre-GC size → Post-GC size (Committed size) Pause duration.",level:"Intermediate",codeExample:"124M (before) → 48M (after) (512M committed) 2.845ms pause"},{question:"How do you detect a slow memory leak from a series of GC log entries?",shortAnswer:"By observing the heap occupancy immediately after each Full or Major GC. If the baseline minimum heap memory after collection steadily climbs upward over time in a stair-step pattern rather than returning to a steady floor, a memory leak exists.",explanation:"Indicates objects are accumulating and cannot be collected.",hint:"The baseline memory floor after GC steadily increases over time.",level:"Advanced",codeExample:"Post-GC floor: 100M → 200M → 400M → 800M → OOM"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 17"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Reading & Analyzing GC Logs: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Pauses, Allocation Rates & Promotions"})," (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Production forensic analysis: interpreting GC log lines, calculating throughput percentages, diagnosing memory leaks, and GCViewer/GCEasy integration."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"ReadingAnalyzingGcLogsCapstoneDemo.java",highlightLines:[18,25,34,43,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Garbage Collection FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:u,title:"Module 010_005 Topic 17: Reading & Analyzing GC Logs Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic17_reading_analyzing_gc_logs_capstone_note.txt"})}),e.jsx(o,{note:"Congratulations on mastering Module 5 of Segment 10! You now know how to read raw GC logs, calculate pause durations, detect promotion bottlenecks, and tune JVM collectors! Next up: JVM Profiling, Heap Dumps & OOM Diagnosis! — Sukanta Hui"})]})}const G=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"}));export{C as T,M as a,G as b};
