import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 5: Native Method Stack - Supporting JNI C/C++ Execution\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
public class NativeMethodStackDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: NATIVE METHOD STACK (JNI) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. EXECUTING FAMOUS NATIVE METHODS IN CORE JAVA:");\r
\r
        // Native method: public static native long currentTimeMillis();\r
        long now = System.currentTimeMillis();\r
        System.out.println("  - System.currentTimeMillis() [Native C] : " + now);\r
\r
        // Native method: public static native int identityHashCode(Object x);\r
        Object obj = new Object();\r
        int rawHash = System.identityHashCode(obj);\r
        System.out.println("  - System.identityHashCode()   [Native C] : " + rawHash);\r
\r
        System.out.println("\\n>>> HOW THE NATIVE METHOD STACK OPERATES:");\r
        System.out.println("  1. When a thread calls a 'native' method, JVM leaves the Java Stack Frame.");\r
        System.out.println("  2. JVM pushes a Native Stack Frame onto the Native Method Stack (C calling convention).");\r
        System.out.println("  3. Native code executes directly on the OS CPU (using OS C compiler conventions).");\r
        System.out.println("  4. Once C function finishes, result is passed back to Java Stack and execution resumes.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 5: Native Method Stack\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS THE NATIVE METHOD STACK:\r
   - Dedicated thread-private memory stack supporting execution of native methods\r
     (methods declared with the 'native' keyword and implemented in C/C++).\r
\r
2. ERROR CONDITIONS:\r
   - 'StackOverflowError' : If native method recursion exceeds native stack bounds.\r
   - 'OutOfMemoryError'   : If native memory cannot be allocated for new native threads.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"What keyword is used in Java to declare a method whose implementation is written in C/C++ on the Native Method Stack?",shortAnswer:"The 'native' keyword (e.g. public static native long currentTimeMillis();), which has no body in Java source code and is resolved via the Java Native Interface (JNI).",explanation:"Indicates implementation is provided by a native dynamic library (.dll / .so).",hint:"The 'native' keyword.",level:"Beginner",codeExample:"public native void nativeMethod();"},{question:"Is the Native Method Stack memory allocated on the Java Heap or native OS memory?",shortAnswer:"It is allocated in native OS process memory outside the Java Heap.",explanation:"Allocated according to the operating system C calling conventions.",hint:"Allocated in native OS process memory.",level:"Intermediate",codeExample:"Native Stack uses OS thread memory."}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Native Method Stack: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Supporting JNI C/C++ Execution"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Connecting to the operating system: how the Native Stack manages C/C++ execution frames when Java invokes native methods via JNI."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"NativeMethodStackDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Memory Areas FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 010_004 Topic 5: Native Method Stack",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic5_native_method_stack_note.txt"})}),e.jsx(r,{note:"When you call System.currentTimeMillis() or Thread.sleep(), Java invokes native C code via JNI! The execution switches from the Java Stack to the Native Method Stack in C! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 6: The Evolution of Metaspace in Java 8 - Goodbye PermGen\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
public class EvolutionOfMetaspaceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: THE EVOLUTION OF METASPACE (JAVA 8) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> PERMGEN (JAVA 7 & EARLIER) VS METASPACE (JAVA 8+):");\r
        System.out.println("  -----------------------------------------------------------------------------");\r
        System.out.println("  CHARACTERISTIC       PERMGEN (Java 7 and older)    METASPACE (Java 8+)");\r
        System.out.println("  -----------------------------------------------------------------------------");\r
        System.out.println("  Memory Location      Inside JVM Heap Boundary       Native OS Process Memory");\r
        System.out.println("  Default Size         Fixed Default (~64MB-82MB)     Unbounded (grows with RAM)");\r
        System.out.println("  Resizing             Rigid, frequent OOM crashes    Dynamic expansion");\r
        System.out.println("  String Constant Pool Stored in PermGen (until Java 7) Moved to Java HEAP");\r
        System.out.println("  Static Variables     Stored in PermGen              Moved to Java HEAP (Class)");\r
        System.out.println("  JVM Flags            -XX:MaxPermSize=128m           -XX:MaxMetaspaceSize=256m");\r
        System.out.println("  -----------------------------------------------------------------------------\\n");\r
\r
        System.out.println(">>> WHY METASPACE WAS A HUGE BREAKTHROUGH:");\r
        System.out.println("  - Prevented OutOfMemoryError crashes caused by dynamic proxy generation (CGLIB, Spring, Hibernate).");\r
        System.out.println("  - Simplified JVM tuning for enterprise microservices and cloud containers.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 6: Evolution of Metaspace in Java 8\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT CHANGED IN JAVA 8:\r
   - PermGen (Permanent Generation) was completely removed from HotSpot JVM.\r
   - Replaced by Metaspace, which lives in native (off-heap) memory.\r
   - String Constant Pool and Static variables were moved to the regular Java Heap.\r
\r
2. WHY PERMGEN WAS REMOVED:\r
   - PermGen had a contiguous, fixed size that was notoriously difficult to size properly.\r
   - Web application redeployments frequently exhausted PermGen with classloader leaks.\r
   - Metaspace allocates natively, expanding automatically unless capped.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"Where were the String Constant Pool and static class variables relocated when PermGen was removed?",shortAnswer:"They were relocated directly into the main Java Heap Area, allowing unreferenced strings and static objects to be garbage collected normally by standard Young/Old GC cycles.",explanation:"String pool moved in Java 7; static variables moved in Java 8.",hint:"Moved to the main Java Heap Area.",level:"Intermediate",codeExample:"String Pool & Statics → Java Heap; Class Bytecode → Metaspace"},{question:"What happens if a Java application running on Java 8+ does not specify -XX:MaxMetaspaceSize?",shortAnswer:"Metaspace has no upper limit by default and can dynamically expand until all available physical RAM and virtual swap memory on the host operating system are exhausted.",explanation:"Setting -XX:MaxMetaspaceSize is recommended in containerized environments (Docker/K8s).",hint:"It can expand indefinitely up to available host OS RAM.",level:"Intermediate",codeExample:"-XX:MaxMetaspaceSize=512m prevents host memory starvation."}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Evolution of Metaspace: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Eliminating PermGen in Java 8"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"From fixed PermGen to dynamic Metaspace: why Java 8 removed Permanent Generation, moving class metadata and interned strings to native memory and heap."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"EvolutionOfMetaspaceDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Memory Areas FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 010_004 Topic 6: Evolution of Metaspace in Java 8",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic6_evolution_of_metaspace_note.txt"})}),e.jsx(r,{note:"In Java 7, java.lang.OutOfMemoryError: PermGen space was every developer's nightmare! Java 8 completely removed PermGen and introduced Metaspace, allowing class metadata to grow dynamically with OS RAM! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 7: Metaspace Memory Management - Sizing & Container Tuning\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
import java.lang.management.ManagementFactory;\r
import java.lang.management.MemoryPoolMXBean;\r
\r
public class MetaspaceMemoryManagementDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: METASPACE MEMORY MANAGEMENT - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. CRITICAL METASPACE TUNING FLAGS (DOCKER / KUBERNETES):");\r
        System.out.println("  1. -XX:MetaspaceSize=<size>     : Initial High-Watermark threshold that triggers initial Metaspace GC (e.g. 128m).");\r
        System.out.println("  2. -XX:MaxMetaspaceSize=<size>  : Maximum ceiling for Metaspace allocation (e.g. 256m).");\r
        System.out.println("  3. -XX:MinMetaspaceFreeRatio    : Minimum percentage of free Metaspace capacity after GC.");\r
        System.out.println("  4. -XX:MaxMetaspaceFreeRatio    : Maximum percentage of free Metaspace capacity after GC.\\n");\r
\r
        System.out.println(">>> 2. DIAGNOSING 'java.lang.OutOfMemoryError: Metaspace':");\r
        System.out.println("  - Common Root Cause #1: Classloader Leaks (e.g. repeated Tomcat/Spring context reloading).");\r
        System.out.println("  - Common Root Cause #2: Excessive runtime dynamic bytecode generation (CGLIB / Javassist without caching).");\r
        System.out.println("  - Solution: Profile classloader counts with 'jcmd <pid> VM.classloader_stats'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 7: Metaspace Memory Management\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METASPACE ALLOCATION ARCHITECTURE:\r
   - Chunk-based allocation: Allocates memory in chunks (Small, Medium, Specialized chunks)\r
     per ClassLoader to reduce fragmentation.\r
   - High Watermark: When Metaspace usage hits '-XX:MetaspaceSize', a Full GC is triggered\r
     to collect dead classloaders. If little memory is reclaimed, the watermark is raised.\r
\r
2. CONTAINER BEST PRACTICE (Docker / K8s):\r
   - Set '-XX:MaxMetaspaceSize=256m' or '512m' to prevent container cgroup OOM kills.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"What does the -XX:MetaspaceSize flag control in the JVM?",shortAnswer:"It sets the initial High Watermark threshold. When Metaspace committed memory crosses this threshold, a Full GC is triggered to unload dead classes and reclaim native memory.",explanation:"Increasing MetaspaceSize prevents premature Full GCs during application startup.",hint:"Sets the initial GC high-watermark threshold for Metaspace.",level:"Intermediate",codeExample:"-XX:MetaspaceSize=128m -XX:MaxMetaspaceSize=256m"},{question:"What is the primary cause of 'java.lang.OutOfMemoryError: Metaspace' in enterprise applications?",shortAnswer:"ClassLoader leaks, where hot-reloaded web applications or dynamic proxy libraries (CGLIB, ByteBuddy) create thousands of unique class definitions whose ClassLoaders cannot be garbage collected due to lingering static references.",explanation:"Unreferenced classes cannot unload if their ClassLoader is still referenced.",hint:"ClassLoader memory leaks and uncontrolled dynamic bytecode generation.",level:"Advanced",codeExample:"ClassLoader leak → Class metadata accumulates → Metaspace OOM"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Metaspace Memory Management: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Dynamic Expansion & MaxMetaspaceSize"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Container memory management: sizing Metaspace in Docker/K8s, High Watermark triggers, and diagnosing Metaspace OutOfMemoryError."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"MetaspaceMemoryManagementDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Memory Areas FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:h,title:"Module 010_004 Topic 7: Metaspace Memory Management",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic7_metaspace_memory_management_note.txt"})}),e.jsx(r,{note:"In Docker containers, always configure -XX:MaxMetaspaceSize! If Metaspace expands unchecked, the Linux kernel OOM Killer will terminate your entire container! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 8: JVM Heap Architecture - The Generational Memory Model\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
import java.lang.management.ManagementFactory;\r
import java.lang.management.MemoryPoolMXBean;\r
\r
public class JvmHeapArchitectureOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: JVM HEAP GENERATIONAL MODEL - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. INSPECTING HEAP GENERATION MEMORY POOLS:");\r
        for (MemoryPoolMXBean pool : ManagementFactory.getMemoryPoolMXBeans()) {\r
            if (pool.getName().toLowerCase().contains("eden") ||\r
                pool.getName().toLowerCase().contains("survivor") ||\r
                pool.getName().toLowerCase().contains("old") ||\r
                pool.getName().toLowerCase().contains("tenured")) {\r
                System.out.println("  - Pool: " + pool.getName() + " | Used: " + (pool.getUsage().getUsed() / (1024 * 1024)) + " MB");\r
            }\r
        }\r
\r
        System.out.println("\\n>>> THE WEAK GENERATIONAL HYPOTHESIS:");\r
        System.out.println("  1. Most allocated objects (iterators, DTOs, buffers) die shortly after creation (95%+ mortality rate).");\r
        System.out.println("  2. Very few references exist from older generation objects to younger generation objects.\\n");\r
\r
        System.out.println(">>> HEAP DIVISION STRUCTURE:");\r
        System.out.println("  [ HEAP MEMORY ]");\r
        System.out.println("    ├── YOUNG GENERATION (Eden + Survivor 0 + Survivor 1) -> Cleaned via Minor GC (Fast & Frequent)");\r
        System.out.println("    └── OLD / TENURED GENERATION (Long-lived objects)     -> Cleaned via Major / Full GC (Thorough)");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,M=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 8: JVM Heap Architecture (Generational Model)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE WEAK GENERATIONAL HYPOTHESIS:\r
   - Empirical observation in software engineering:\r
     * Over 90-95% of all object instances become garbage very quickly (short lifespans).\r
     * Objects that survive multiple GC cycles tend to live for a very long time (caches, singletons).\r
\r
2. HEAP GENERATION ADVANTAGE:\r
   - Segregating young from old objects allows Minor GC to scan only the small Young Generation,\r
     reclaiming huge amounts of memory in a few milliseconds without scanning the massive Old Gen!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"What is the Weak Generational Hypothesis upon which JVM heap architecture is designed?",shortAnswer:"The empirical rule that most allocated objects die shortly after creation (high infant mortality), and references from older generation objects to younger generation objects are rare.",explanation:"Enables fast, efficient Minor GCs on small memory regions.",hint:"Most objects die young shortly after creation.",level:"Beginner",codeExample:"Minor GC scans only Young Gen → Fast sub-millisecond pauses."},{question:"What are the two primary divisions of the standard HotSpot JVM Heap?",shortAnswer:"1. Young Generation (comprising Eden Space, Survivor 0, and Survivor 1), and 2. Old / Tenured Generation.",explanation:"Standard generational layout in HotSpot JVM.",hint:"Young Generation and Old (Tenured) Generation.",level:"Beginner",codeExample:"Heap = Young Gen (Eden + S0 + S1) + Old Gen"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["JVM Heap Architecture: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"The Generational Memory Model"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The Weak Generational Hypothesis: why JVM Heap divides into Young Generation (Eden + Survivors) and Old Generation (Tenured) for peak GC throughput."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"JvmHeapArchitectureOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Memory Areas FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:M,title:"Module 010_004 Topic 8: JVM Heap Architecture Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic8_jvm_heap_architecture_overview_note.txt"})}),e.jsx(r,{note:"The Generational Hypothesis states: Most objects die young! In fact, over 95% of objects die in the Young Generation within milliseconds! That's why the Heap is split into Young and Old generations! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
 * Topic 9: Young Generation - Eden & Survivor Spaces (8:1:1 Ratio)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.memory;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class YoungGenEdenSurvivorsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: YOUNG GENERATION (EDEN & SURVIVORS) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. YOUNG GENERATION MEMORY BREAKDOWN (Default 8:1:1 Ratio):");\r
        System.out.println("  - EDEN SPACE (80%)        : Where all new objects (via 'new') are initially allocated.");\r
        System.out.println("  - SURVIVOR 0 (From - 10%) : Holds objects that survived 1+ Minor GCs.");\r
        System.out.println("  - SURVIVOR 1 (To - 10%)   : Target destination for survivors in the next Minor GC.\\n");\r
\r
        System.out.println(">>> 2. HOW MINOR GC COPYING WORKS:");\r
        System.out.println("  Step 1: Eden fills up -> Triggers Minor GC (Stop-The-World pause, ~1-5ms).");\r
        System.out.println("  Step 2: Live objects in Eden and Survivor-From are copied to Survivor-To.");\r
        System.out.println("  Step 3: Object ages are incremented by 1 (Tenuring Age counter).");\r
        System.out.println("  Step 4: Eden and Survivor-From are wiped 100% clean.");\r
        System.out.println("  Step 5: Survivor spaces swap roles (From becomes To, To becomes From)!\\n");\r
\r
        // Simulating rapid short-lived allocations in Eden:\r
        List<byte[]> shortLivedObjects = new ArrayList<>();\r
        for (int i = 0; i < 50; i++) {\r
            shortLivedObjects.add(new byte[1024 * 64]); // 64 KB chunks in Eden\r
        }\r
        System.out.println("3. Allocated 50 short-lived objects in Eden space successfully.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,E=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_004: JVM Memory Model: Heap, Stack, Metaspace & Runtime Areas\r
Topic 9: Young Gen (Eden & Survivors)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. YOUNG GENERATION STRUCTURE:\r
   - Eden Space       : Primary allocation area.\r
   - Survivor 0 (S0)  : 'FromSpace'\r
   - Survivor 1 (S1)  : 'ToSpace'\r
   - Default Ratio    : '-XX:SurvivorRatio=8' (Eden is 8x the size of S0/S1).\r
\r
2. COPYING GC ALGORITHM:\r
   - At any given time, one Survivor space is completely empty ('ToSpace').\r
   - Live objects from Eden and 'FromSpace' are copied contiguously into 'ToSpace'.\r
   - Eliminates memory fragmentation without expensive compaction!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"Why is one of the two Survivor spaces always completely empty after a Minor GC completes?",shortAnswer:"Because the Minor GC copying algorithm copies all surviving objects from Eden and the active 'From' survivor space into the empty 'To' survivor space, completely erasing the old spaces and then swapping their roles.",explanation:"Ensures zero memory fragmentation in the Young Generation.",hint:"Because all live objects are copied into the target Survivor space.",level:"Intermediate",codeExample:"Eden + S0 (From) → Copied to S1 (To) → S0 becomes empty"},{question:"What JVM flag configures the size ratio between Eden and Survivor spaces?",shortAnswer:"-XX:SurvivorRatio=<ratio>, where default is 8 (Eden = 8/10, S0 = 1/10, S1 = 1/10 of Young Gen).",explanation:"Allows tuning the capacity of Eden vs Survivor spaces.",hint:"-XX:SurvivorRatio",level:"Intermediate",codeExample:"java -XX:SurvivorRatio=8 -jar app.jar"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_004 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Memory Model"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Young Generation: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Eden & Survivor Spaces (8:1:1 Ratio)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Infant object lifecycle: Eden space allocations, Minor GC copying algorithm, and swapping between From (S0) and To (S1) survivor spaces."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"YoungGenEdenSurvivorsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"JVM Memory Areas FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:E,title:"Module 010_004 Topic 9: Young Gen: Eden & Survivors",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_004_topic9_young_gen_eden_survivors_note.txt"})}),e.jsx(r,{note:"Newly created objects are ALWAYS born in Eden! During a Minor GC, surviving objects are copied to the empty Survivor space, and Eden is wiped clean in one ultra-fast swipe! — Sukanta Hui"})]})}const H=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{C as T,O as a,w as b,k as c,H as d};
