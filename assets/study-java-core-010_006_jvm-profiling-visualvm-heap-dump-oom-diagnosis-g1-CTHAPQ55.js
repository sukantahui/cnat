import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 5: Non-Static Inner Classes - Hidden Outer Instance Pointers (this$0)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
public class NonStaticInnerClassLeaksDemo {\r
\r
    // Massive outer enclosing class:\r
    public static class MassiveAcademyReport {\r
        private final byte[] hugePayload = new byte[1024 * 1024 * 50]; // 50 MB data!\r
        private final String reportTitle = "Barrackpore Annual Financial Ledger";\r
\r
        // 1. LEAK HAZARD: Non-Static Inner Class (Holds implicit 'this$0' reference!)\r
        public Runnable createLeakingTask() {\r
            return new Runnable() { // Anonymous non-static inner class!\r
                @Override\r
                public void run() {\r
                    // Implicitly holds reference to entire MassiveAcademyReport (50MB)!\r
                    System.out.println("Processing report: " + reportTitle);\r
                }\r
            };\r
        }\r
\r
        // 2. PRODUCTION FIX: Static Nested Class (Zero outer instance pointer!)\r
        public static class SafeWorkerTask implements Runnable {\r
            private final String title;\r
            public SafeWorkerTask(String title) { this.title = title; } // Only copies what is needed!\r
\r
            @Override\r
            public void run() {\r
                System.out.println("Safe processing: " + title);\r
            }\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: NON-STATIC INNER CLASSES & this$0 LEAKS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        MassiveAcademyReport report = new MassiveAcademyReport();\r
\r
        // Safe task only references the String title, allowing 50MB report to be GC'd:\r
        Runnable safeTask = new MassiveAcademyReport.SafeWorkerTask("Barrackpore 2026");\r
        report = null; // 50MB MassiveAcademyReport is now safely eligible for GC!\r
\r
        safeTask.run();\r
        System.out.println("\\n>>> VERDICT: 50MB outer instance reclaimed successfully without leaks! ✅");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 5: Non-Static Inner Class Leaks\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 'this$0' COMPILER SYNTHESIS:\r
   - When compiling a non-static inner class (or anonymous inner class), 'javac' synthesizes\r
     a hidden final field named 'this$0' pointing to the enclosing outer instance.\r
   - If the inner instance is retained (e.g. stored in a thread or listener), the entire outer\r
     instance (and its full memory payload) cannot be garbage collected!\r
\r
2. REMEDY:\r
   - Always declare nested classes with the 'static' keyword ('static class SafeTask').\r
   - Use lambdas or static methods that do not capture outer instance state.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"What hidden field does the Java compiler inject into non-static inner classes that can cause memory leaks?",shortAnswer:"A synthetic reference field named 'this$0' pointing to the enclosing outer class instance, keeping the entire outer object tree reachable as long as the inner class instance lives.",explanation:"Static nested classes do not have this synthetic reference.",hint:"The synthetic this$0 reference to the enclosing outer instance.",level:"Intermediate",codeExample:"innerInstance.this$0 → Points to outer class instance"},{question:"How do you break the connection between an inner class and its outer enclosing instance?",shortAnswer:"By adding the 'static' keyword to the inner class declaration (making it a Static Nested Class), which removes the implicit outer reference.",explanation:"Static nested classes act like top-level classes packaged inside a namespace.",hint:"Declare the inner class as 'static'.",level:"Beginner",codeExample:"public static class SafeNestedClass { ... }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Non-Static Inner Classes: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Hidden Outer Instance Pointers"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The implicit this$0 pointer: why non-static inner classes and anonymous Runnable instances silently keep massive outer enclosing instances alive."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"NonStaticInnerClassLeaksDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 010_006 Topic 5: Non-Static Inner Class Leaks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic5_non_static_inner_class_leaks_note.txt"})}),e.jsx(r,{note:"Every non-static inner class has a hidden field called this$0 pointing to the outer class! If you pass an inner class or anonymous Runnable to a background thread, the entire 500MB outer object cannot be garbage collected! Use static inner classes! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 010_005: Garbage Collection Algorithms, Collectors & GC Tuning\r
 * Topic 6: ThreadLocal Leaks in Thread Pools - ThreadLocal.remove() Hygiene\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
import java.util.concurrent.ExecutorService;\r
import java.util.concurrent.Executors;\r
\r
public class ThreadLocalThreadPoolsLeaksDemo {\r
\r
    // ThreadLocal storing per-request user context:\r
    private static final ThreadLocal<String> USER_SESSION_CONTEXT = new ThreadLocal<>();\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: THREADLOCAL IN THREAD POOLS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        ExecutorService threadPool = Executors.newFixedThreadPool(2);\r
\r
        // Submitting web request task with proper ThreadLocal hygiene:\r
        threadPool.submit(() -> {\r
            try {\r
                // 1. Set ThreadLocal for current incoming web request:\r
                USER_SESSION_CONTEXT.set("USER_SESSION_SWADEEP_PAUL_7749");\r
                System.out.println("1. [REQUEST START]: Context set for: " + USER_SESSION_CONTEXT.get());\r
\r
                // Perform business logic...\r
                System.out.println("2. [PROCESSING]   : Executing Barrackpore fee payment...");\r
\r
            } finally {\r
                // 3. MANDATORY PRODUCTION FIX: ALWAYS call remove() in finally block!\r
                USER_SESSION_CONTEXT.remove();\r
                System.out.println("3. [REQUEST END]  : ThreadLocal.remove() executed cleanly! (Zero Leak) ✅");\r
            }\r
        });\r
\r
        threadPool.shutdown();\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 6: ThreadLocal Leaks in Thread Pools\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY THREADLOCAL LEAKS IN APPLICATION SERVERS:\r
   - Worker threads in a thread pool (Tomcat, Netty, ExecutorService) live for the entire life of the JVM.\r
   - Each Thread instance holds a 'ThreadLocalMap'.\r
   - If a request sets a 'ThreadLocal' and finishes without calling 'remove()', the object remains\r
     referenced by the thread's 'ThreadLocalMap' indefinitely!\r
\r
2. MANDATORY PATTERN:\r
   - Always wrap in 'try ... finally':\r
     'try { tl.set(val); ... } finally { tl.remove(); }'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"Why does failing to call ThreadLocal.remove() cause severe memory leaks in web servers like Tomcat?",shortAnswer:"Because Tomcat reuses worker threads from a long-lived thread pool. If ThreadLocal.remove() is omitted, the Thread's internal ThreadLocalMap retains the request object (and its ClassLoader) across thousands of subsequent requests for the entire JVM lifetime.",explanation:"Causes both Heap memory exhaustion and ClassLoader Metaspace leaks.",hint:"Pooled worker threads never terminate, keeping ThreadLocalMap entries alive.",level:"Intermediate",codeExample:"try { tl.set(ctx); } finally { tl.remove(); }"},{question:"What modern Java 21 feature provides a safer, automatic alternative to ThreadLocal for request-scoped variables?",shortAnswer:"Scoped Values (JEP 446 / JEP 481), which are immutable, automatically bound to a lexical code scope, and automatically cleared when the scope exits.",explanation:"Designed specifically to replace ThreadLocal in Virtual Thread architectures.",hint:"Scoped Values (ScopedValue.where(...).run(...)).",level:"Advanced",codeExample:"ScopedValue.where(USER_CTX, user).run(() → { ... });"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["ThreadLocal Leaks in Thread Pools: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ThreadLocal.remove() Hygiene"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The server memory killer: why pooled worker threads in Tomcat/Netty hold ThreadLocal values forever unless cleared with ThreadLocal.remove()."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ThreadLocalThreadPoolsLeaksDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 010_006 Topic 6: ThreadLocal in Thread Pools",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic6_threadlocal_thread_pools_leaks_note.txt"})}),e.jsx(r,{note:"In Tomcat or Spring Boot, worker threads NEVER DIE — they return to the thread pool! If you put a user context into ThreadLocal and forget ThreadLocal.remove() in a finally block, that user data stays in memory FOREVER! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 7: Unclosed Native Resources - Off-Heap & File Descriptor Leaks\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
import java.nio.ByteBuffer;\r
\r
public class UnclosedNativeResourcesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: UNCLOSED NATIVE RESOURCES - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. ALLOCATING DIRECT (OFF-HEAP) MEMORY:");\r
        // Allocates 10MB of native C memory outside the Java Heap via malloc():\r
        ByteBuffer offHeapBuffer = ByteBuffer.allocateDirect(1024 * 1024 * 10);\r
        System.out.println("  - Allocated 10 MB in Native Off-Heap OS Memory: " + offHeapBuffer.isDirect());\r
\r
        System.out.println("\\n>>> DANGERS OF OFF-HEAP & RESOURCE LEAKS:");\r
        System.out.println("  1. INVISIBLE TO HEAP GC: Native memory usage does NOT show up in Java Heap graphs.");\r
        System.out.println("  2. FILE DESCRIPTOR EXHAUSTION: Unclosed sockets/files trigger 'java.io.IOException: Too many open files'.");\r
        System.out.println("  3. OS OOM KILLER: Linux cgroups kill the container when process RSS exceeds RAM limit!\\n");\r
\r
        System.out.println(">>> BEST PRACTICE:");\r
        System.out.println("  - Always use Try-With-Resources for all AutoCloseable resources (streams, connections, channels).");\r
        System.out.println("  - Size direct memory via '-XX:MaxDirectMemorySize=512m'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 7: Unclosed Native Resources\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT ARE NATIVE LEAKS:\r
   - Allocations performed outside the standard Java Heap in native OS memory:\r
     * 'ByteBuffer.allocateDirect()' (Off-heap Netty / Kafka buffers).\r
     * File Descriptors (unclosed FileInputStream, FileChannel).\r
     * Network Sockets (unclosed SocketChannel, HTTP client connections).\r
     * JNI Native C/C++ malloc pointers.\r
\r
2. TUNING & CONTROL:\r
   - '-XX:MaxDirectMemorySize=<size>' : Caps maximum off-heap direct buffer allocation.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"What exception occurs when an application leaks file input streams and network sockets without closing them?",shortAnswer:"java.io.IOException: Too many open files, caused by exhausting the operating system process file descriptor limit (ulimit -n).",explanation:"Every open file, socket, and pipe consumes an OS file descriptor.",hint:"java.io.IOException: Too many open files",level:"Beginner",codeExample:"throws IOException('Too many open files')"},{question:"What JVM flag sets an upper limit on Direct Off-Heap ByteBuffer allocations?",shortAnswer:"-XX:MaxDirectMemorySize=<size> (e.g. -XX:MaxDirectMemorySize=512m).",explanation:"Defaults to the maximum heap size (-Xmx) if omitted.",hint:"-XX:MaxDirectMemorySize",level:"Intermediate",codeExample:"java -XX:MaxDirectMemorySize=512m -jar kafka-app.jar"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Unclosed Native Resources: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Off-Heap & File Descriptor Leaks"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Outside the Java Heap: how DirectByteBuffer (malloc), unclosed streams, and OS file descriptors leak native memory without triggering Heap GC."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"UnclosedNativeResourcesDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 010_006 Topic 7: Unclosed Native Resources",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic7_unclosed_native_resources_note.txt"})}),e.jsx(r,{note:"DirectByteBuffer allocates memory directly in the C++ operating system heap using malloc()! If you leak native memory, the Java Heap will look completely empty while the Linux kernel kills your process! Always close resources! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 8: JVM CLI Diagnostics - The JDK Troubleshooting Toolkit\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
import java.lang.management.ManagementFactory;\r
\r
public class JvmCliDiagnosticsOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: JVM CLI DIAGNOSTICS OVERVIEW - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        String jvmPid = ManagementFactory.getRuntimeMXBean().getName().split("@")[0];\r
        System.out.println(">>> 1. CURRENT JAVA PROCESS ID (PID): " + jvmPid + "\\n");\r
\r
        System.out.println(">>> 2. THE ESSENTIAL JDK CLI DIAGNOSTICS SUITE ($JAVA_HOME/bin):");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  TOOL       COMMAND EXAMPLE                 PURPOSE");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
        System.out.println("  jps        jps -lv                         Lists all running Java PIDs and launch arguments.");\r
        System.out.println("  jcmd       jcmd " + jvmPid + " Thread.print         Universal diagnostic Swiss-army knife (replaces jstack/jmap).");\r
        System.out.println("  jstat      jstat -gcutil " + jvmPid + " 1000 10    Watches real-time GC percentages every 1 second.");\r
        System.out.println("  jstack     jstack -l " + jvmPid + "                Captures thread dump to detect deadlocks & stuck threads.");\r
        System.out.println("  jmap       jmap -histo " + jvmPid + "              Quick live object histogram in terminal.");\r
        System.out.println("  -----------------------------------------------------------------------------------------");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 8: JVM CLI Diagnostics Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE JDK CLI TOOLKIT:\r
   - Built into standard JDK '$JAVA_HOME/bin'.\r
   - Communicates with running JVM instances via local OS domain sockets / Attach API.\r
\r
2. MODERN RECOMMENDATION:\r
   - 'jcmd' is the official modern replacement consolidating 'jstack', 'jinfo', and 'jmap'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"Which modern JDK command-line tool consolidates the functionality of jstack, jmap, and jinfo?",shortAnswer:"jcmd, the official all-in-one JVM diagnostic tool that sends control commands directly to the running HotSpot JVM process.",explanation:"Recommended by Oracle for all modern JDK troubleshooting.",hint:"jcmd",level:"Beginner",codeExample:"jcmd <pid> Thread.print / GC.heap_dump / VM.flags"},{question:"How do JDK diagnostic tools connect to a running JVM process on the same machine?",shortAnswer:"Via the JVM Dynamic Attach API, which uses local OS domain sockets or named pipes located in the system temporary directory (/tmp or %TEMP%).",explanation:"Enables zero-overhead dynamic diagnostics without pre-attaching agents.",hint:"Uses the JVM Attach API over local OS sockets.",level:"Advanced",codeExample:"Communicates via local domain socket in /tmp/hsperfdata_<user>/"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["JVM CLI Diagnostics: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"The JDK Troubleshooting Toolkit"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Terminal observability: master overview of jps, jcmd, jstat, jstack, and jmap for live production server inspection without installing agents."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"JvmCliDiagnosticsOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 010_006 Topic 8: JVM CLI Diagnostics Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic8_jvm_cli_diagnostics_overview_note.txt"})}),e.jsx(r,{note:"When a production server in AWS or Docker is freezing, you have no GUI! You must know your JDK CLI tools: jps to find the PID, jstat to watch GC in real-time, and jcmd to trigger a heap dump! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
 * Topic 9: The jps Utility - Java Process Status Tool\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.profiling;\r
\r
public class JpsUtilityDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: THE JPS UTILITY (JAVA PROCESS STATUS) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> JPS COMMAND LINE VARIATIONS & OUTPUTS:");\r
        System.out.println("  1. 'jps'        : Displays PID and short class name (e.g. '7742 JpsUtilityDemo').");\r
        System.out.println("  2. 'jps -l'     : Displays PID and FULL package name (e.g. '7742 com.coderaccotax...JpsUtilityDemo').");\r
        System.out.println("  3. 'jps -v'     : Displays PID and all active JVM FLAGS (e.g. '-Xmx4g -XX:+UseG1GC').");\r
        System.out.println("  4. 'jps -m'     : Displays PID and arguments passed to the main() method.");\r
        System.out.println("  5. 'jps -lvm'   : [PRO TIP] Displays FULL package, flags, and arguments together!\\n");\r
\r
        System.out.println(">>> HOW JPS LOCATES JAVA PROCESSES:");\r
        System.out.println("  - Reads performance data files from: '/tmp/hsperfdata_<username>/<pid>' on Linux");\r
        System.out.println("  - Reads performance data files from: '%TEMP%/hsperfdata_<username>/<pid>' on Windows.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 010_006: JVM Profiling, Heap Dumps & Memory Leak Diagnosis\r
Topic 9: The jps Utility\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS JPS:\r
   - Java Process Status tool.\r
   - Lists instrumented HotSpot JVM processes running under the current user account on the target machine.\r
\r
2. ESSENTIAL FLAGS:\r
   - '-l' : Prints full package name of the main class or JAR file path.\r
   - '-v' : Prints JVM options/arguments ('-Xms', '-Xmx', '-XX' options).\r
   - '-m' : Prints application arguments passed to 'main()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,j=[{question:"What does the -l flag do when executing jps in a terminal?",shortAnswer:"It displays the full package name of the application's main class or the full path to the executed JAR file instead of just the simple class name.",explanation:"Essential for distinguishing between multiple running services.",hint:"Prints the full package name or JAR file path.",level:"Beginner",codeExample:"jps -l → 14920 com.company.payment.PaymentApplication"},{question:"Why might jps fail to list a running Java process on a Linux server?",shortAnswer:"If jps is executed by a different Linux user than the user running the target Java process, or if the process was started with the -XX:+PerfDisableSharedMem flag which prevents writing to /tmp/hsperfdata.",explanation:"Ensure matching user permissions or run with sudo -u <appuser>.",hint:"User permission mismatch or -XX:+PerfDisableSharedMem enabled.",level:"Intermediate",codeExample:"sudo -u appuser jps -lv"}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 010_006 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JVM Profiling & OOM"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The jps Utility: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Listing Running JVM Processes"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Process discovery: finding Java process IDs, main class names, and active JVM system arguments using jps -l -v -m."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"JpsUtilityDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Memory Profiling & OOM FAQs",questions:j})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:v,title:"Module 010_006 Topic 9: The jps Utility",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"010_006_topic9_jps_utility_note.txt"})}),e.jsx(r,{note:"The first command you always run in an SSH terminal is jps -lv! It lists every running Java application, its Process ID (PID), and all JVM startup flags! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"}));export{O as T,N as a,I as b,D as c,P as d};
