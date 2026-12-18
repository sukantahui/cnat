import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as r}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 008_009: Virtual Threads (Java 21+ Project Loom)\r
 * Topic 5: Carrier Threads: How the JVM Mounts and Dispatches Virtual Threads\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.virtualthreads;\r
\r
public class CarrierThreadsMountingMechanicsDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: CARRIER THREADS & MOUNTING MECHANICS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Inspect carrier thread naming format in Java 21:\r
        Thread vThread = Thread.ofVirtual().name("Audit-VThread").start(() -> {\r
            // Thread.currentThread().toString() prints both the Virtual Thread name AND its Carrier Thread:\r
            System.out.println("  [Execution Trace] " + Thread.currentThread());\r
        });\r
\r
        vThread.join();\r
\r
        System.out.println("\\n>>> WHAT IS A CARRIER THREAD?");\r
        System.out.println("  - A 'Carrier Thread' is a standard OS Platform Thread managed by an internal ForkJoinPool.");\r
        System.out.println("  - Pool size = 'Runtime.getRuntime().availableProcessors()' (e.g. 8 or 16 carrier threads).");\r
        System.out.println();\r
        System.out.println(">>> THE MOUNT & UNMOUNT DANCE:");\r
        System.out.println("  1. Mount   : To execute CPU bytecode, the JVM scheduler 'mounts' a Virtual Thread onto an available Carrier Thread.");\r
        System.out.println("  2. Execute : The Carrier Thread runs the virtual thread's bytecode instructions.");\r
        System.out.println("  3. Unmount : When the virtual thread performs a blocking I/O call (DB/Socket/Sleep), the JVM UNMOUNTS it from the carrier thread!");\r
        System.out.println("  4. Freeing : The Carrier Thread is instantly freed to pick up and run ANOTHER virtual thread!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_009: Virtual Threads (Java 21+)\r
Topic 5: Carrier Threads & Mounting\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CARRIER THREADS:\r
   - Underlying OS platform worker threads in 'ForkJoinPool'.\r
   - Number of carrier threads &approx; CPU core count (e.g. 8 to 16).\r
   - Mounting: Attaches virtual thread to carrier to run CPU code.\r
   - Unmounting: Detaches virtual thread on blocking I/O, saving its stack to heap.\r
   - Frees carrier thread to serve other virtual threads instantly.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What is an OS 'Carrier Thread' in Project Loom and what does 'Mounting' and 'Unmounting' mean?",shortAnswer:"A 'Carrier Thread' is a physical OS platform thread belonging to an internal JVM 'ForkJoinPool' scheduler (sized to match available CPU cores). 'Mounting' is the action where the JVM assigns a Virtual Thread to a Carrier Thread to execute its bytecode on a physical CPU core. 'Unmounting' occurs when the Virtual Thread initiates a blocking I/O operation (e.g. socket read, JDBC query, or Thread.sleep): the JVM captures the virtual thread's stack frames into a heap Continuation object and detaches it, immediately freeing the Carrier Thread to execute other virtual threads.",explanation:"Core execution mechanics of Java 21 Virtual Threads.",hint:"Carrier thread is the underlying OS worker; mounting attaches a virtual thread to run CPU instructions; unmounting detaches it on blocking I/O.",level:"Intermediate",codeExample:"VirtualThread[#21,Audit-VThread]/runnable@ForkJoinPool-1-worker-1"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_009 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Carrier Threads"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Carrier Threads"}),": How the JVM Mounts & Dispatches Virtual Tasks"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Explore JVM internals: understanding underlying ",e.jsx("code",{className:"text-sky-300 font-mono",children:"ForkJoinPool"})," carrier pools, mounting CPU bytecode execution, and heap continuation unmounting lifecycles."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:o,title:"CarrierThreadsMountingMechanicsDemo.java",highlightLines:[7,10,14,15,16,21,22,26,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Carrier Threads FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 008_009 Topic 5: Carrier Threads",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_009_topic5_carrier_threads_note.txt"})}),e.jsx(n,{note:"Think of Carrier Threads as taxi drivers and Virtual Threads as passengers: A taxi driver picks up a passenger (mounts), drives them while they are active, and when the passenger stops to do shopping (blocking I/O), the taxi drops them off (unmounts) and picks up another passenger immediately! No wasted waiting! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 008_009: Virtual Threads (Java 21+ Project Loom)\r
 * Topic 6: Automatic Unmounting on Blocking I/O: Seamless OS Thread Preservation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.virtualthreads;\r
\r
public class AutomaticUnmountingBlockingIoDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: AUTOMATIC UNMOUNTING ON BLOCKING I/O - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> HOW THE JDK REWROTE ALL BLOCKING I/O APIS FOR PROJECT LOOM:");\r
        System.out.println("  1. 'java.net.Socket', 'ServerSocket', 'HttpClient' (All network I/O)");\r
        System.out.println("  2. 'java.io.InputStream', 'FileInputStream' (File I/O where supported)");\r
        System.out.println("  3. 'Thread.sleep()', 'BlockingQueue.take()', 'ReentrantLock.lock()' (Concurrency primitives)");\r
        System.out.println();\r
        System.out.println(">>> THE BEHIND-THE-SCENES MAGIC:");\r
        System.out.println("  - When you call 'socket.read()' inside a Virtual Thread:");\r
        System.out.println("    1. The JDK checks: 'Is this a virtual thread? YES'.");\r
        System.out.println("    2. Registers the socket with the OS non-blocking epoll/kqueue event demultiplexer.");\r
        System.out.println("    3. Calls 'Continuation.yield()' to UNMOUNT the virtual thread from its Carrier Thread.");\r
        System.out.println("    4. The OS Carrier Thread is 100% FREE to run other tasks while bytes travel over the wire!");\r
        System.out.println("    5. When the OS receives data packets, the epoll selector wakes up the JVM, and the Virtual Thread is MOUNTED onto an available Carrier Thread (could be a different carrier!) to resume exactly where it left off!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_009: Virtual Threads (Java 21+)\r
Topic 6: Automatic Unmounting on I/O\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. AUTOMATIC UNMOUNTING ON I/O:\r
   - JDK rewritten to integrate with OS epoll/kqueue/IOCP.\r
   - Calling 'socket.read()' or 'Thread.sleep()' triggers 'Continuation.yield()'.\r
   - Virtual Thread unmounts & carrier thread is instantly freed.\r
   - When I/O data arrives, Virtual Thread re-mounts on any available carrier.\r
   - Zero OS thread blocking!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"How does Java 21 achieve non-blocking scalability when a Virtual Thread executes a traditional blocking I/O call (like 'socket.read()' or 'Thread.sleep()')?",shortAnswer:"The entire standard JDK I/O library was rewritten under Project Loom. When a Virtual Thread calls a blocking method (like 'socket.read()'), the JDK intercepts the call, registers the underlying file descriptor with the OS kernel's non-blocking poller ('epoll' on Linux, 'kqueue' on macOS, 'IOCP' on Windows), and yields the virtual thread's Continuation. The Virtual Thread unmounts from its OS Carrier Thread immediately. When the OS signals that network data has arrived, the JVM re-mounts the virtual thread onto any available Carrier Thread to continue execution seamlessly.",explanation:"Core non-blocking I/O kernel demultiplexer integration in Project Loom.",hint:"JDK registers the socket with epoll/kqueue, unmounts the virtual thread, and re-mounts it on any available carrier thread when data arrives.",level:"Advanced",codeExample:"// Synchronous looking code: socket.read(); // Automatically unmounts under the hood!"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_009 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Automatic Unmounting"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Automatic Unmounting on ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Blocking I/O"}),": Seamless Thread Preservation"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dissect non-blocking kernel integrations: exploring how standard socket, file, and sleep operations yield continuations and free OS carrier threads via ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"epoll"}),"/",e.jsx("code",{className:"text-sky-300 font-mono",children:"kqueue"})," demultiplexers."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:d,title:"AutomaticUnmountingBlockingIoDemo.java",highlightLines:[7,10,13,14,15,19,20,21,22,23]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Automatic Unmounting FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:c,title:"Module 008_009 Topic 6: Automatic Unmounting",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_009_topic6_automatic_unmounting_note.txt"})}),e.jsx(n,{note:"You don't have to change a single line of your existing JDBC or HTTP code! When your code waits for a response from the network, Java automatically unmounts your virtual thread so the CPU can help someone else until the bytes arrive! — Sukanta Hui"})]})}const V=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 008_009: Virtual Threads (Java 21+ Project Loom)\r
 * Topic 7: Creating Virtual Threads: The 3 Primary Creation APIs Overview\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.virtualthreads;\r
\r
import java.util.concurrent.ExecutorService;\r
import java.util.concurrent.Executors;\r
\r
public class CreatingVirtualThreadsOverviewDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: CREATING VIRTUAL THREADS (THE 3 APIS) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 CANONICAL APIS TO CREATE VIRTUAL THREADS IN JAVA 21:");\r
        System.out.println();\r
        System.out.println("  API 1. Fluent Builder: 'Thread.ofVirtual().name("prefix-", 1).start(runnable)'");\r
        System.out.println("         - Custom naming, sequence numbers, and unstarted factory creation.");\r
        System.out.println();\r
        System.out.println("  API 2. Static Shorthand: 'Thread.startVirtualThread(runnable)'");\r
        System.out.println("         - Quick one-line anonymous virtual thread launch.");\r
        System.out.println();\r
        System.out.println("  API 3. Executor Service: 'Executors.newVirtualThreadPerTaskExecutor()'");\r
        System.out.println("         - Production gold standard: creates a brand-new virtual thread for EVERY submitted task!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_009: Virtual Threads (Java 21+)\r
Topic 7: Creating Virtual Threads Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CREATING VIRTUAL THREADS (3 APIS):\r
   - 1. 'Thread.ofVirtual().name(...).start(...)': Fluent builder.\r
   - 2. 'Thread.startVirtualThread(runnable)': Quick one-line starter.\r
   - 3. 'Executors.newVirtualThreadPerTaskExecutor()': Production executor.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What are the three primary APIs introduced in Java 21 to create and launch Virtual Threads?",shortAnswer:"1. 'Thread.ofVirtual()': A fluent builder interface that configures virtual thread properties (names, sequence numbers, unstarted instances). 2. 'Thread.startVirtualThread(Runnable)': A convenient static factory method to immediately create and start an anonymous virtual thread in one line. 3. 'Executors.newVirtualThreadPerTaskExecutor()': An 'ExecutorService' implementation that spawns a brand new, ephemeral virtual thread for every submitted task.",explanation:"Overview of the primary Virtual Thread creation mechanisms in Java 21.",hint:"Thread.ofVirtual() builder, Thread.startVirtualThread(), and Executors.newVirtualThreadPerTaskExecutor().",level:"Beginner",codeExample:"Thread.ofVirtual().start(task); Thread.startVirtualThread(task); Executors.newVirtualThreadPerTaskExecutor();"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_009 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Creation APIs"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creating ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Virtual Threads"}),": Overview of the 3 Core Java 21 APIs"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Survey modern thread factories: comparing the fluent ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Thread.ofVirtual()"})," builder, one-line ",e.jsx("code",{className:"text-sky-300 font-mono",children:"startVirtualThread()"})," launches, and the ",e.jsx("code",{className:"text-purple-300 font-mono",children:"newVirtualThreadPerTaskExecutor"})," engine."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:m,title:"CreatingVirtualThreadsOverviewDemo.java",highlightLines:[7,10,14,15,17,18,20,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Creation APIs FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:p,title:"Module 008_009 Topic 7: Creating Virtual Threads Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_009_topic7_creating_virtual_threads_overview_note.txt"})}),e.jsx(n,{note:"Java 21 gives you three great ways to spawn Virtual Threads: the fluent builder for custom names, startVirtualThread() for quick scripts, and newVirtualThreadPerTaskExecutor() for enterprise web backends! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 008_009: Virtual Threads (Java 21+ Project Loom)\r
 * Topic 8: The Thread.ofVirtual() Fluent Builder: Naming & ThreadFactory Generation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.virtualthreads;\r
\r
import java.util.concurrent.ThreadFactory;\r
\r
public class ThreadOfVirtualFluentBuilderDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: Thread.ofVirtual() FLUENT BUILDER API - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Fluent Builder starting immediately:\r
        Thread v1 = Thread.ofVirtual()\r
                .name("GstAuditWorker-", 1) // Auto-increments: GstAuditWorker-1, GstAuditWorker-2...\r
                .start(() -> {\r
                    System.out.println(">>> 1. Running named virtual thread: " + Thread.currentThread().getName());\r
                });\r
\r
        v1.join();\r
\r
        // 2. Creating a reusable ThreadFactory of Virtual Threads:\r
        ThreadFactory vFactory = Thread.ofVirtual()\r
                .name("StudentInvoiceWorker-", 100)\r
                .factory();\r
\r
        Thread t100 = vFactory.newThread(() -> {\r
            System.out.println(">>> 2. Spawned from Virtual ThreadFactory: " + Thread.currentThread().getName());\r
        });\r
        t100.start();\r
        t100.join();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_009: Virtual Threads (Java 21+)\r
Topic 8: Thread.ofVirtual() Builder\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THREAD.OFVIRTUAL() BUILDER:\r
   - '.name("prefix-", startNumber)': Auto-incrementing thread names.\r
   - '.start(runnable)': Creates and immediately starts.\r
   - '.unstarted(runnable)': Creates thread in NEW unstarted state.\r
   - '.factory()': Produces a reusable 'ThreadFactory' for virtual threads.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"How does the 'Thread.ofVirtual()' builder allow configuring thread names, sequence numbers, and reusable ThreadFactory instances?",shortAnswer:`'Thread.ofVirtual()' returns a 'Thread.Builder.OfVirtual' builder interface. Calling '.name("prefix-", startNumber)' configures an auto-incrementing naming pattern (e.g. 'prefix-1', 'prefix-2') for debugging telemetry. Calling '.start(runnable)' builds and starts the thread immediately; calling '.unstarted(runnable)' builds it in the NEW state; and calling '.factory()' produces a standard 'java.util.concurrent.ThreadFactory' configured to instantiate virtual threads.`,explanation:"Fluent builder API design in Java 21 (JEP 444).",hint:"Returns Thread.Builder.OfVirtual; supports .name(prefix, start), .start(runnable), .unstarted(runnable), and .factory().",level:"Intermediate",codeExample:'ThreadFactory factory = Thread.ofVirtual().name("worker-", 1).factory();'}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_009 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ofVirtual() Builder"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Thread.ofVirtual()"})," Fluent Builder & ThreadFactory Creation"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct customized virtual workers: configuring auto-incrementing naming sequences, unstarted thread instances, and generating reusable ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"ThreadFactory"})," components."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:g,title:"ThreadOfVirtualFluentBuilderDemo.java",highlightLines:[7,10,15,16,17,23,24,25,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"ofVirtual() Builder FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 008_009 Topic 8: ofVirtual() Builder",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_009_topic8_ofvirtual_builder_note.txt"})}),e.jsx(n,{note:"Always give your Virtual Threads descriptive names using '.name(\\'worker-\\', 1)'! When inspecting thread dumps or logging errors, seeing 'worker-1' instead of an empty anonymous thread makes production debugging effortless! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 008_009: Virtual Threads (Java 21+ Project Loom)\r
 * Topic 9: Thread.startVirtualThread(Runnable): The Instant One-Line Launcher\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.virtualthreads;\r
\r
public class StartVirtualThreadQuickStarterDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: Thread.startVirtualThread() QUICK LAUNCHER - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Instant one-line Virtual Thread launch:\r
        Thread worker = Thread.startVirtualThread(() -> {\r
            System.out.println(">>> [Quick Worker] Executing asynchronous task on Virtual Thread!");\r
            System.out.println("  Thread Name : " + Thread.currentThread().getName()); // Anonymous (empty name)\r
            System.out.println("  Is Virtual? : " + Thread.currentThread().isVirtual());\r
        });\r
\r
        worker.join();\r
\r
        System.out.println("\\n>>> CHARACTERISTICS OF Thread.startVirtualThread():");\r
        System.out.println("  - Starts immediately (no unstarted state).");\r
        System.out.println("  - Anonymous by default (no name assigned).");\r
        System.out.println("  - Ideal for quick scripts, fire-and-forget background operations, and educational demos.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,k=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_009: Virtual Threads (Java 21+)\r
Topic 9: Thread.startVirtualThread()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THREAD.STARTVIRTUALTHREAD(RUNNABLE):\r
   - One-line quick launcher for virtual threads.\r
   - Starts immediately; anonymous by default.\r
   - Replaces legacy 'new Thread(r).start()'.\r
   - Returns a 'Thread' handle you can 'join()' on.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"What is 'Thread.startVirtualThread(Runnable)' in Java 21 and when is it typically used?",shortAnswer:"'Thread.startVirtualThread(Runnable)' is a static convenience method that immediately creates and starts an anonymous Virtual Thread in a single line of code. It is the direct modern replacement for 'new Thread(runnable).start()'. It is ideal for quick scripts, background asynchronous task execution, and educational demos where custom naming or thread factory configuration is not required.",explanation:"Static helper method for instant virtual thread creation in Java 21.",hint:"Convenience method to immediately create and start an anonymous virtual thread in one line.",level:"Beginner",codeExample:'Thread.startVirtualThread(() → System.out.println("Running virtually!"));'}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_009 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"startVirtualThread()"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Thread.startVirtualThread()"})," Instant One-Line Launcher"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Deploy instant lightweight execution: utilizing the static ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Thread.startVirtualThread()"})," utility to spawn anonymous virtual workers with zero boilerplate."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:v,title:"StartVirtualThreadQuickStarterDemo.java",highlightLines:[7,10,14,15,16,17,20,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"startVirtualThread FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:k,title:"Module 008_009 Topic 9: startVirtualThread()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_009_topic9_start_virtual_thread_note.txt"})}),e.jsx(n,{note:"Whenever you just want to run a quick task in the background without creating thread pools or builders, just write 'Thread.startVirtualThread(() → doWork())'! It is the simplest and cleanest way to run asynchronous code in Java 21! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{w as T,V as a,O as b,I as c,E as d};
