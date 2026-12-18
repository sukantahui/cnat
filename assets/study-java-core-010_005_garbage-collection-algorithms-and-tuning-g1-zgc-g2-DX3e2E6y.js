import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 10: G1 Garbage Collector - Region-Based Heap & Pause-Time Target (Java 9+ Default)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class G1GarbageCollectorDefaultDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: G1 GARBAGE COLLECTOR (JAVA 9+ DEFAULT) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> HOW G1 GC REVOLUTIONIZED HEAP LAYOUT:");\r
        System.out.println("  1. No Contiguous Generations : Heap is split into ~2,048 equal-sized 'Regions' (1MB to 32MB each).");\r
        System.out.println("  2. Dynamic Region Roles      : A region can dynamically be Eden (E), Survivor (S), Old (O), or Humongous (H).");\r
        System.out.println("  3. 'Garbage-First' Heuristic : G1 tracks the amount of reclaimable garbage in each region.");\r
        System.out.println("  4. Mixed Collection          : Collects all Young regions + selected Old regions with the highest garbage payoff!\\n");\r
\r
        System.out.println(">>> G1 GC TUNING FLAGS:");\r
        System.out.println("  - Enabled by Default (Java 9+) : -XX:+UseG1GC");\r
        System.out.println("  - Target Max Pause Time        : -XX:MaxGCPauseMillis=200 (Default: 200ms soft goal)");\r
        System.out.println("  - Initiating Heap Occupancy    : -XX:InitiatingHeapOccupancyPercent=45 (Starts concurrent cycle at 45% heap)");\r
        System.out.println("  - Region Size                  : -XX:G1HeapRegionSize=16m");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 10: G1 Garbage Collector (Java 9+ Default)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS G1 GC (Garbage-First):\r
   - Default collector starting with Java 9 LTS through modern Java 21+.\r
   - Designed for multi-gigabyte heaps (4GB to 64GB+).\r
   - Divides heap into ~2,048 equal regions.\r
\r
2. KEY ADVANTAGES:\r
   - Predictable pause times: G1 adjusts Young Gen size dynamically to meet '-XX:MaxGCPauseMillis'.\r
   - Eliminates Full GCs through incremental concurrent mixed collections.\r
   - Handles Humongous Objects (objects &gt; 50% region size) in dedicated H-regions.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"How does G1 GC decide which Old Generation regions to collect during a Mixed Collection?",shortAnswer:"G1 uses a 'Garbage-First' heuristic. It calculates the efficiency payoff (most reclaimable garbage with the least time required) and collects the dirtiest regions first to stay within the user-configured MaxGCPauseMillis goal.",explanation:"Maximizes memory reclamation while respecting pause budgets.",hint:"Selects regions containing the highest proportion of garbage first.",level:"Intermediate",codeExample:"-XX:MaxGCPauseMillis=200 (Soft pause-time goal)"},{question:"What is a 'Humongous Region' in G1 GC terminology?",shortAnswer:"A contiguous sequence of one or more G1 regions used to store a single object whose size exceeds 50% of the standard G1 heap region size (e.g. huge byte arrays).",explanation:"Allocated directly into Old generation memory space.",hint:"Stores single objects larger than 50% of a G1 region.",level:"Advanced",codeExample:"Object size > 50% region → Allocated in Humongous Region."}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The G1 Garbage Collector: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Region-Based Heap & MaxGCPauseMillis"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The modern default since Java 9: non-contiguous 1–32MB regions, incremental mixed collections, Humongous regions, and pause-time goal tuning."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:o,title:"G1GarbageCollectorDefaultDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Garbage Collection FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 010_005 Topic 10: G1 Garbage Collector (Default)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic10_g1_garbage_collector_default_note.txt"})}),e.jsx(r,{note:"G1 GC divides the entire heap into 2,048 equal regions (1MB to 32MB each)! Instead of cleaning everything, G1 picks the regions with the MOST garbage first ('Garbage-First') to meet your pause target! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 11: ZGC - Ultra-Low Latency Sub-Millisecond Garbage Collector (Java 15+ Production)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class ZgcSubmillisecondPausesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: ZGC (ULTRA-LOW LATENCY GC) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 TECHNOLOGICAL PILLARS OF ZGC:");\r
        System.out.println("  1. COLORED POINTERS : Uses reference address metadata bits (Marked0, Marked1, Remapped) directly in 64-bit pointers.");\r
        System.out.println("  2. LOAD BARRIERS    : When application dereferences a pointer, Load Barrier detects if object was relocated and self-heals the pointer!");\r
        System.out.println("  3. CONCURRENT WORK  : Marking, Relocation, and Compaction ALL happen concurrently while user threads run!\\n");\r
\r
        System.out.println(">>> ZGC PERFORMANCE SPECS (Java 21 Generational ZGC):");\r
        System.out.println("  - Typical STW Pause Time : Under 1 millisecond (< 1ms) regardless of heap size!");\r
        System.out.println("  - Supported Heap Range   : 16 MB up to 16 TERABYTES (16 TB).");\r
        System.out.println("  - Generational ZGC       : Standard in Java 21+ (-XX:+UseZGC -XX:+ZGenerational).\\n");\r
\r
        System.out.println(">>> ENABLING ZGC:");\r
        System.out.println("  - java -XX:+UseZGC -Xms16g -Xmx16g -jar trading-engine.jar");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 11: ZGC (Ultra-Low Latency Collector)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS ZGC (JEP 377 / JEP 439):\r
   - Production-ready since Java 15; Generational ZGC added in Java 21 (JEP 439).\r
   - Scalable low-latency collector targeting Stop-The-World pauses &lt; 1ms.\r
   - Heap capacity scales from 16MB to 16TB without increasing pause times!\r
\r
2. HOW CONCURRENT COMPACTION WORKS:\r
   - Uses Colored Pointers (metadata in reference bits 42-45) and JIT-compiled Load Barriers.\r
   - If an application thread accesses an object currently being moved, the Load Barrier\r
     intercepts the access, updates the pointer to the new address ('self-healing'),\r
     and returns the object without pausing the thread!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"How does ZGC manage to compact and relocate heap objects concurrently without stopping application threads?",shortAnswer:"Through Colored Pointers and JIT Load Barriers. When an application thread dereferences an object pointer, the Load Barrier checks the pointer color bits. If the object was relocated, the load barrier reads the forwarding table, repairs the pointer in place (self-healing), and continues execution with zero STW pause.",explanation:"Revolutionary concurrent relocation architecture.",hint:"Uses colored pointer metadata bits and JIT self-healing load barriers.",level:"Advanced",codeExample:"Load Barrier: if (bad_color(ptr)) ptr = heal_and_remap(ptr);"},{question:"What major enhancement was added to ZGC in Java 21 LTS (JEP 439)?",shortAnswer:"Generational ZGC (-XX:+ZGenerational), which introduced young and old generation separation to ZGC, delivering up to 4x higher throughput and lower CPU overhead while preserving sub-millisecond pauses.",explanation:"Combines generational hypothesis efficiency with ZGC low latency.",hint:"Generational ZGC (JEP 439).",level:"Intermediate",codeExample:"java -XX:+UseZGC -XX:+ZGenerational -jar app.jar"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Z Garbage Collector: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ZGC Sub-Millisecond Pauses (Java 15+ Production)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Ultra-low latency at terabyte scale: how ZGC achieves sub-millisecond STW pauses using Colored Pointers, Load Barriers, and concurrent compaction."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"ZgcSubmillisecondPausesDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Garbage Collection FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 010_005 Topic 11: The Z Garbage Collector (ZGC)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic11_zgc_submillisecond_pauses_note.txt"})}),e.jsx(r,{note:"ZGC is one of the greatest engineering feats in JVM history! Whether your heap is 16MB or 16 TERABYTES, ZGC pause times are less than 1 MILLISECOND! It marks and moves objects concurrently while your code is running! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 12: Shenandoah Garbage Collector - Concurrent Compaction\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class ShenandoahGcDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: SHENANDOAH GC (-XX:+UseShenandoahGC) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> KEY ATTRIBUTES OF SHENANDOAH GC:");\r
        System.out.println("  1. Ultra-Low Latency        : Keeps STW pauses under a few milliseconds regardless of heap size.");\r
        System.out.println("  2. Concurrent Evacuation    : Moves live objects concurrently while application threads write/read.");\r
        System.out.println("  3. Load-Reference Barriers  : Intercepts object references to ensure mutators always see the new copy.\\n");\r
\r
        System.out.println(">>> SHENANDOAH VS ZGC:");\r
        System.out.println("  - Shenandoah was developed by Red Hat and integrated into OpenJDK.");\r
        System.out.println("  - ZGC was developed by Oracle (now supporting Generational ZGC in Java 21).");\r
        System.out.println("  - Both deliver ultra-low latency; Shenandoah does not require colored pointer hardware bit manipulation.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 12: Shenandoah GC (-XX:+UseShenandoahGC)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS SHENANDOAH GC:\r
   - An ultra-low latency concurrent garbage collector developed by Red Hat (JEP 189).\r
   - Performs concurrent marking, concurrent evacuation, and concurrent update references.\r
\r
2. HOW IT REDUCES PAUSES:\r
   - Traditional G1 GC evacuates regions during Stop-The-World pauses.\r
   - Shenandoah evacuates regions CONCURRENTLY with running Java threads using Load-Reference Barriers.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,h=[{question:"What is the primary operational difference between G1 GC and Shenandoah GC during memory compaction (evacuation)?",shortAnswer:"G1 GC performs region evacuation during Stop-The-World pauses, whereas Shenandoah GC evacuates regions concurrently while application threads continue executing.",explanation:"Enables consistent low-latency pauses regardless of heap size.",hint:"Shenandoah performs region evacuation concurrently rather than during STW pauses.",level:"Intermediate",codeExample:"G1: STW Evacuation; Shenandoah: Concurrent Evacuation."},{question:"What JVM flag enables the Shenandoah Garbage Collector?",shortAnswer:"-XX:+UseShenandoahGC",explanation:"Available in standard OpenJDK builds.",hint:"-XX:+UseShenandoahGC",level:"Beginner",codeExample:"java -XX:+UseShenandoahGC -Xmx8g -jar payment-service.jar"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Shenandoah Garbage Collector: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"-XX:+UseShenandoahGC"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Red Hat's ultra-low latency innovation: concurrent evacuation, Brooks Pointers / Load-Reference Barriers, and pause-time independence from heap size."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:p,title:"ShenandoahGcDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Garbage Collection FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 010_005 Topic 12: Shenandoah GC",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic12_shenandoah_gc_note.txt"})}),e.jsx(r,{note:"Shenandoah GC performs concurrent evacuation alongside application threads! It was pioneered by Red Hat and is an ultra-low latency alternative to ZGC with sub-millisecond pauses! — Sukanta Hui"})]})}const X=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 13: Essential JVM Tuning Flags - Production Playbook\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class EssentialJvmTuningFlagsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: ESSENTIAL JVM TUNING FLAGS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> PRODUCTION RECOMMENDED JVM TUNING FLAGS CHEATSHEET:");\r
        System.out.println("  1. HEAP SIZING:");\r
        System.out.println("     -Xms4g -Xmx4g                           : Lock initial and max heap to 4GB (avoids resizing).");\r
        System.out.println("     -XX:+AlwaysPreTouch                     : Pre-zeros memory pages at startup (eliminates runtime page faults).\\n");\r
\r
        System.out.println("  2. METASPACE SIZING (DOCKER / KUBERNETES):");\r
        System.out.println("     -XX:MetaspaceSize=128m                  : Initial high-watermark before GC.");\r
        System.out.println("     -XX:MaxMetaspaceSize=256m               : Prevents container OS memory starvation.\\n");\r
\r
        System.out.println("  3. CRASH & DUMP DIAGNOSTICS:");\r
        System.out.println("     -XX:+HeapDumpOnOutOfMemoryError         : Auto-captures heap snapshot on OOM.");\r
        System.out.println("     -XX:HeapDumpPath=/var/logs/app.hprof    : Destination path for heap dump.");\r
        System.out.println("     -XX:+ExitOnOutOfMemoryError             : Fast-fails unhealthy container for K8s pod restart.\\n");\r
\r
        System.out.println("  4. MEMORY OPTIMIZATION:");\r
        System.out.println("     -XX:+UseStringDeduplication             : Automatically merges duplicate String byte arrays in G1/ZGC!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 13: Essential JVM Tuning Flags\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE PRODUCTION FLAG MATRIX:\r
   - '-Xms == -Xmx'                     : Prevents dynamic heap resizing overhead.\r
   - '-XX:+AlwaysPreTouch'              : Allocates all physical OS RAM at JVM boot, avoiding page-fault latency spikes during production requests.\r
   - '-XX:+HeapDumpOnOutOfMemoryError'  : Saves heap dump on OOM for root cause diagnosis.\r
   - '-XX:+ExitOnOutOfMemoryError'      : Crashes immediately on OOM so container orchestrators (Kubernetes) can restart the pod cleanly.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"What is the benefit of enabling -XX:+AlwaysPreTouch in latency-sensitive Java applications?",shortAnswer:"It forces the operating system to pre-allocate and touch all physical RAM pages for the entire heap during JVM startup, eliminating OS page-fault latency spikes when memory is first accessed during live production user traffic.",explanation:"Trades slightly slower startup time for consistent runtime latency.",hint:"Eliminates OS page-fault latency during production traffic by pre-allocating RAM at boot.",level:"Advanced",codeExample:"-Xms8g -Xmx8g -XX:+AlwaysPreTouch"},{question:"Why should containerized Java applications in Kubernetes use -XX:+ExitOnOutOfMemoryError?",shortAnswer:"Because an application that encounters an OutOfMemoryError is in an indeterminate, corrupted state. Exiting immediately allows Kubernetes liveness probes to detect pod death and automatically restart a fresh, healthy replica.",explanation:"Implements the 'crash-only software' resilience philosophy.",hint:"Allows Kubernetes to immediately restart a fresh replica when an OOM occurs.",level:"Intermediate",codeExample:"-XX:+ExitOnOutOfMemoryError"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Essential JVM Tuning Flags: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Heap, Thread Stack & Ergonomics"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Production tuning playbook: mastering -Xms, -Xmx, -Xmn, -Xss, -XX:+UseStringDeduplication, and JVM Ergonomics defaults."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:y,title:"EssentialJvmTuningFlagsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Garbage Collection FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:b,title:"Module 010_005 Topic 13: Essential JVM Tuning Flags",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic13_essential_jvm_tuning_flags_note.txt"})}),e.jsx(r,{note:"Never run production microservices with default JVM flags! Set -Xms == -Xmx to avoid heap resizing pauses, tune -Xss to 1m, and enable String Deduplication on G1 to reclaim 15% RAM! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 14: Heap Sizing Flags - -Xms, -Xmx & -Xmn Sizing\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.gc;\r
\r
public class HeapSizingFlagsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: HEAP SIZING FLAGS (-Xms, -Xmx, -Xmn) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Runtime rt = Runtime.getRuntime();\r
        long totalMB = rt.totalMemory() / (1024 * 1024);\r
        long maxMB = rt.maxMemory() / (1024 * 1024);\r
        long freeMB = rt.freeMemory() / (1024 * 1024);\r
\r
        System.out.println(">>> 1. CURRENT JVM HEAP METRICS:");\r
        System.out.println("  - Total Heap Allocated (-Xms) : " + totalMB + " MB");\r
        System.out.println("  - Maximum Heap Ceiling (-Xmx) : " + maxMB + " MB");\r
        System.out.println("  - Free Memory in Heap         : " + freeMB + " MB\\n");\r
\r
        System.out.println(">>> 2. HEAP SIZING COMMAND LINE CHEATSHEET:");\r
        System.out.println("  - Fixed 4GB Heap       : java -Xms4g -Xmx4g -jar app.jar");\r
        System.out.println("  - Fixed 2GB Young Gen  : java -Xms4g -Xmx4g -Xmn2g -jar app.jar");\r
        System.out.println("  - Container Sizing (8GB RAM host): Allocate 75% to JVM Heap (-Xms6g -Xmx6g) leaving 25% for Metaspace/OS.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,G=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
Topic 14: Heap Sizing Flags\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 3 CORE HEAP SIZING FLAGS:\r
   - '-Xms<size>' : Initial heap size at JVM startup.\r
   - '-Xmx<size>' : Maximum allowable heap size.\r
   - '-Xmn<size>' : Sets the size of the Young Generation directly (Eden + Survivors).\r
\r
2. CONTAINER SIZING RULE OF THUMB:\r
   - In Docker/Kubernetes, set Max Heap to 70-80% of the container memory limit.\r
   - Example for 4GB Pod Limit: '-XX:MaxRAMPercentage=75.0' or '-Xmx3g'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,T=[{question:"What does the -Xmn JVM flag configure?",shortAnswer:"It sets the initial and maximum size of the Young Generation directly (Eden + S0 + S1). Setting -Xmn overrides the default NewRatio calculation.",explanation:"Useful for tuning high-allocation throughput microservices.",hint:"Sets the size of the Young Generation directly.",level:"Intermediate",codeExample:"java -Xms4g -Xmx4g -Xmn2g -jar app.jar"},{question:"What modern JVM flag automatically sizes heap limits based on Docker container cgroup memory limits?",shortAnswer:"-XX:MaxRAMPercentage=<percent> (e.g. -XX:MaxRAMPercentage=75.0), introduced in Java 10+ to make JVMs container-aware automatically.",explanation:"Eliminates hardcoded -Xmx values across different container sizes.",hint:"-XX:MaxRAMPercentage",level:"Intermediate",codeExample:"java -XX:MaxRAMPercentage=75.0 -jar app.jar"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_005 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Garbage Collection & Tuning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Heap Sizing Flags: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"-Xms, -Xmx & -Xmn"})," Optimization"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Capacity planning: sizing initial and maximum heap bounds, fixing Young Generation with -Xmn, and calculating container limits."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:f,title:"HeapSizingFlagsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Garbage Collection FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:G,title:"Module 010_005 Topic 14: Heap Sizing Flags (-Xms, -Xmx)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_005_topic14_heap_sizing_flags_note.txt"})}),e.jsx(r,{note:"When configuring memory for a 4GB Docker container, never set -Xmx4g! Leave 1GB for the OS, Metaspace, and Thread Stacks: set -Xms3g -Xmx3g! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{v as T,O as a,X as b,N as c,w as d};
