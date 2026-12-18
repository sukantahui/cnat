import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 10: Thread Creation Method 4: Callable<V>, Return Values & Checked Exceptions\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.Callable;\r
import java.util.concurrent.FutureTask;\r
\r
// 1. IMPLEMENTING java.util.concurrent.Callable<V>:\r
class TaxComputationCallable implements Callable<Double> {\r
\r
    private final double annualRevenue;\r
\r
    public TaxComputationCallable(double annualRevenue) {\r
        this.annualRevenue = annualRevenue;\r
    }\r
\r
    // Callable method returns generic type <V> AND declares 'throws Exception':\r
    @Override\r
    public Double call() throws Exception {\r
        System.out.printf("[%s] Calculating GST for annual revenue ₹%,.2f...%n",\r
                Thread.currentThread().getName(), annualRevenue);\r
\r
        if (annualRevenue < 0) {\r
            throw new IllegalArgumentException("Revenue cannot be negative!");\r
        }\r
\r
        Thread.sleep(400); // Simulate intense computation\r
        return annualRevenue * 0.18; // 18% GST calculation returned!\r
    }\r
}\r
\r
public class CallableAndFutureTaskDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: CREATION METHOD 4: Callable<V> & FutureTask - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Create Callable Task:\r
        Callable<Double> taxTask = new TaxComputationCallable(2500000.0);\r
\r
        // 2. Wrap Callable in FutureTask (implements both Runnable and Future):\r
        FutureTask<Double> futureTask = new FutureTask<>(taxTask);\r
\r
        // 3. Pass FutureTask to Thread:\r
        Thread thread = new Thread(futureTask, "Tax-Engine-Thread");\r
        thread.start();\r
\r
        System.out.println(">>> Main thread is free to do other work while Tax Engine computes...");\r
\r
        // 4. Block and retrieve result via futureTask.get():\r
        Double gstAmount = futureTask.get(); // Waits for thread to finish and returns calculated value!\r
\r
        System.out.printf("\\n>>> Tax Computation Result: ₹%,.2f%n", gstAmount);\r
\r
        System.out.println("\\n>>> Runnable vs Callable<V> COMPARISON:");\r
        System.out.println("+-------------------+---------------------------+---------------------------+");\r
        System.out.println("| Feature           | java.lang.Runnable        | java.util.concurrent.Callable<V>");\r
        System.out.println("+-------------------+---------------------------+---------------------------+");\r
        System.out.println("| Method Name       | void run()                | V call() throws Exception |");\r
        System.out.println("| Return Value      | NO (void return)          | YES (Returns generic V)   |");\r
        System.out.println("| Checked Exception | NO (Cannot throw checked) | YES (Can throw Exception) |");\r
        System.out.println("| Added in Java     | Java 1.0 (Core)           | Java 5.0 (JSR-166)        |");\r
        System.out.println("+-------------------+---------------------------+---------------------------+");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 10: Callable<V> & FutureTask\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CREATION METHOD 4 (Callable & FutureTask):\r
   - 'Callable<V>' defines 'V call() throws Exception'.\r
   - Returns a typed value upon task completion.\r
   - Can throw checked exceptions.\r
   - Wrap in 'FutureTask<V>' to run via 'new Thread(futureTask).start()'.\r
   - Call 'futureTask.get()' to block and retrieve calculated result.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What are the two major advantages of 'java.util.concurrent.Callable<V>' over 'java.lang.Runnable'?",shortAnswer:"1. 'Return Value': 'Callable<V>' defines 'V call()' which returns a generic result value upon task completion, whereas 'Runnable.run()' returns 'void'. 2. 'Checked Exceptions': 'Callable.call()' declares 'throws Exception', allowing tasks to propagate checked exceptions directly to the caller (which are wrapped in 'ExecutionException' upon calling 'future.get()'), whereas 'Runnable.run()' cannot throw checked exceptions.",explanation:"Core enhancement introduced in Java 5 JSR-166.",hint:"Callable returns a generic value (V) and can throw checked exceptions.",level:"Intermediate",codeExample:"Callable<Integer> c = () → 42; FutureTask<Integer> ft = new FutureTask<>(c); new Thread(ft).start();"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Callable & FutureTask"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creation Method 4: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Callable<V>"}),", Return Values & Checked Exceptions"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Overcome ",e.jsx("code",{className:"text-rose-300 font-mono",children:"Runnable"})," limitations: returning typed values and propagating checked exceptions across asynchronous threads using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Callable<V>"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"FutureTask"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"CallableAndFutureTaskDemo.java",highlightLines:[7,10,18,19,36,37,40,41,46,47]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Callable & FutureTask FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 008_001 Topic 10: Callable & FutureTask",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic10_callable_and_futuretask_note.txt"})}),e.jsx(a,{note:"If your background thread needs to return an answer (like calculating total taxes or loading data from a database), use Callable instead of Runnable! Callable returns a value and can throw checked exceptions! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 11: Starting a Thread: Why Calling start() is Mandatory (start() vs run())\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class StartVsRunDirectInvocationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: thread.start() vs calling thread.run() DIRECTLY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Runnable demoTask = () -> {\r
            System.out.printf("  [Task Executing] Running on Thread: '%s' (ID: %d)%n",\r
                    Thread.currentThread().getName(), Thread.currentThread().getId());\r
        };\r
\r
        Thread customThread = new Thread(demoTask, "Worker-Async-1");\r
\r
        // 1. MISTAKE: Calling run() directly (Synchronous execution on MAIN thread!):\r
        System.out.println(">>> 1. INCORRECT: Calling customThread.run() directly:");\r
        customThread.run(); // No new thread is spawned! Runs synchronously on main!\r
\r
        // 2. CORRECT: Calling start() (Spawns a new OS Thread & Stack!):\r
        System.out.println("\\n>>> 2. CORRECT: Calling customThread.start():");\r
        customThread.start(); // JVM calls native method to allocate OS thread & calls run() on new stack!\r
\r
        System.out.println("\\n>>> WHAT HAPPENS UNDER THE HOOD WHEN YOU CALL start():");\r
        System.out.println("  1. 'start()' calls JVM private native method: 'private native void start0()'.");\r
        System.out.println("  2. The JVM interacts with the OS kernel to allocate a new native thread and private 1 MB Call Stack.");\r
        System.out.println("  3. The OS thread scheduler registers the thread (RUNNABLE) and executes 'run()' ON THE NEW STACK.");\r
        System.out.println("  4. If you call 'run()' directly, it is just a normal Java method call executing on the CURRENT CALLING STACK with ZERO concurrency!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 11: thread.start() vs thread.run()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. START vs RUN:\r
   - 'thread.run()': plain synchronous method call on CURRENT stack (zero concurrency).\r
   - 'thread.start()': invokes native 'start0()', creates new OS thread & Call Stack.\r
   - Calling 'start()' twice throws 'IllegalThreadStateException'.\r
   - Always call 'start()' to achieve true multithreading!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What happens if a developer calls 'thread.run()' directly instead of 'thread.start()'?",shortAnswer:"Calling 'thread.run()' directly executes the 'run()' method synchronously on the CURRENT calling thread (e.g. the 'main' thread) as a standard Java method call. No new native OS thread or private Call Stack is created, and zero concurrency or parallel execution occurs. In contrast, calling 'thread.start()' invokes native JVM code ('start0()') to allocate a new OS thread and private Call Stack, executing 'run()' asynchronously in parallel.",explanation:"Number one most common multithreading interview and exam question.",hint:"run() executes synchronously on the current thread; start() creates a new native OS thread and Call Stack.",level:"Beginner",codeExample:"t.run(); // Synchronous on main! | t.start(); // Asynchronous on new thread!"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"start() vs run()"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Starting a Thread: Why We MUST Call ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"thread.start()"})," instead of ",e.jsx("code",{className:"text-rose-400 font-mono",children:"run()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Avoid the #1 junior multithreading mistake: understanding native ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"start0()"})," stack allocation versus synchronous in-thread method invocation."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:d,title:"StartVsRunDirectInvocationDemo.java",highlightLines:[7,10,18,19,23,24,27,28,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"start() vs run() FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:c,title:"Module 008_001 Topic 11: thread.start() vs thread.run()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic11_start_vs_run_note.txt"})}),e.jsx(a,{note:"Never call 'thread.run()' directly! If you call run(), it runs on the main thread like a plain old method call! Only 'thread.start()' creates a brand new thread in the operating system! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 12: Thread Identification: Thread.currentThread(), getName(), setName(), and getId()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ThreadNamingAndIdentificationDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: THREAD NAMING & IDENTIFICATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Inspecting the Main Application Thread:\r
        Thread mainThread = Thread.currentThread();\r
        System.out.println(">>> 1. Main Thread Metadata:");\r
        System.out.println("  Name       : " + mainThread.getName());\r
        System.out.println("  ID         : " + mainThread.getId() + " (Deprecated in Java 19+ in favor of threadId())");\r
        System.out.println("  Priority   : " + mainThread.getPriority());\r
        System.out.println("  Thread Group: " + mainThread.getThreadGroup().getName());\r
\r
        // 2. Creating Threads with Meaningful Names for Production Diagnostics:\r
        Thread auditThread = new Thread(() -> {\r
            // Self-identifying inside thread execution:\r
            Thread current = Thread.currentThread();\r
            System.out.printf("  [Audit Worker] Hello! I am running on Thread '%s' (ID: %d)%n",\r
                    current.getName(), current.getId());\r
        });\r
\r
        // Setting a descriptive name BEFORE starting:\r
        auditThread.setName("Invoice-Audit-Worker-Barrackpore");\r
\r
        System.out.println("\\n>>> 2. Worker Thread Details Before Start:");\r
        System.out.println("  Assigned Name: " + auditThread.getName());\r
\r
        auditThread.start();\r
        auditThread.join();\r
\r
        System.out.println("\\n>>> WHY DESCRIPTIVE THREAD NAMES ARE CRITICAL IN PRODUCTION:");\r
        System.out.println("  - When taking a production Thread Dump (via 'jstack' or VisualVM) during a CPU spike or deadlock, threads named 'Thread-0' or 'Thread-1' give ZERO clue about which subsystem is failing.");\r
        System.out.println("  - Threads named 'Order-Payment-Processor-1' or 'GST-Invoice-Batch-2' allow instant troubleshooting!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 12: Thread Naming & Identification\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THREAD IDENTIFICATION:\r
   - 'Thread.currentThread()': returns reference to currently executing thread.\r
   - 'getName()' / 'setName("Descriptive-Name")': assigns human-readable name.\r
   - 'getId()' / 'threadId()': unique long integer identifier.\r
   - Always name threads explicitly to aid production thread dump analysis!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"Why is giving descriptive names to threads via 'thread.setName()' or Thread constructors essential in production enterprise systems?",shortAnswer:"In production, when servers experience deadlocks, memory leaks, or 100% CPU spikes, engineers take thread dumps using diagnostic tools like 'jstack', VisualVM, or JConsole. Default generated names like 'Thread-0' or 'pool-1-thread-1' make it nearly impossible to identify which component is malfunctioning. Descriptive names (e.g. 'Order-Payment-Worker-1', 'GST-Batch-Processor') allow immediate root-cause isolation.",explanation:"Enterprise observability and JVM troubleshooting best practice.",hint:"Enables instant root-cause analysis during production jstack thread dumps and deadlock diagnosis.",level:"Beginner",codeExample:'Thread t = new Thread(task, "Payment-Processor-Worker-1"); // Best practice'}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Thread Identification"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Thread Identification: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Thread.currentThread()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"getName()"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"setName()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Enhance production observability: inspecting active thread metadata and naming background worker threads descriptively for fast ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"jstack"})," thread-dump diagnostics."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"ThreadNamingAndIdentificationDemo.java",highlightLines:[7,10,13,14,15,20,21,26,27,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Thread Identification FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:p,title:"Module 008_001 Topic 12: Thread Identification",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic12_thread_identification_note.txt"})}),e.jsx(a,{note:"Always give your threads meaningful names like 'Payment-Processor-1' instead of letting Java call them 'Thread-0'! When a production server crashes at 2 AM and you look at the thread dump, descriptive names will save your life! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 13: Thread Priorities (1 to 10) & OS Kernel Scheduling Realities\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ThreadPrioritiesAndOsSchedulingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: THREAD PRIORITIES & OS SCHEDULER REALITIES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 STANDARD THREAD PRIORITY CONSTANTS:");\r
        System.out.println("  Thread.MIN_PRIORITY  : " + Thread.MIN_PRIORITY + " (Lowest priority)");\r
        System.out.println("  Thread.NORM_PRIORITY : " + Thread.NORM_PRIORITY + " (Default priority)");\r
        System.out.println("  Thread.MAX_PRIORITY  : " + Thread.MAX_PRIORITY + " (Highest priority)");\r
\r
        Thread lowPriorityThread = new Thread(() -> {\r
            System.out.println("  [Low-Priority Worker] Executing background cleanup...");\r
        }, "Low-Priority-Worker");\r
\r
        Thread highPriorityThread = new Thread(() -> {\r
            System.out.println("  [High-Priority Worker] Executing real-time audit...");\r
        }, "High-Priority-Worker");\r
\r
        // Setting priorities:\r
        lowPriorityThread.setPriority(Thread.MIN_PRIORITY);   // Priority = 1\r
        highPriorityThread.setPriority(Thread.MAX_PRIORITY);  // Priority = 10\r
\r
        System.out.println("\\n>>> CONFIGURED THREAD PRIORITIES:");\r
        System.out.println("  Low Worker Priority  : " + lowPriorityThread.getPriority());\r
        System.out.println("  High Worker Priority : " + highPriorityThread.getPriority());\r
\r
        System.out.println("\\n>>> THE HARD TRUTH ABOUT THREAD PRIORITIES IN MODERN OS KERNELS:");\r
        System.out.println("  1. Platform Dependency  : Thread priorities are merely HINTS to the OS kernel scheduler. Windows, Linux, and macOS map Java's 1-10 scale differently (e.g. Linux CFS completely ignores Java priorities for non-root users!).");\r
        System.out.println("  2. Starvation Risk      : Relying on priorities for program correctness is a severe bug. Low-priority threads may starve indefinitely if high-priority threads keep running.");\r
        System.out.println("  3. Best Practice        : NEVER rely on thread priorities for business logic synchronization!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 13: Thread Priorities & OS Scheduling\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THREAD PRIORITIES:\r
   - Range: 1 (MIN_PRIORITY) to 10 (MAX_PRIORITY); default is 5 (NORM_PRIORITY).\r
   - Merely hints to the underlying OS thread scheduler.\r
   - OS-dependent: Linux CFS often ignores Java thread priorities.\r
   - Never use priorities to enforce execution order!\r
   - Use CountDownLatch, Semaphore, or Locks instead.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"Why is relying on 'Thread.setPriority()' considered a serious anti-pattern in cross-platform Java applications?",shortAnswer:"Thread priorities in Java (ranging from 1 to 10) are merely 'hints' to the underlying Operating System kernel scheduler. Modern OS schedulers (such as Linux Completely Fair Scheduler - CFS, Windows, and macOS) have different priority scales and policies, often ignoring Java priority levels completely for non-privileged processes. Furthermore, relying on priorities can lead to unpredictable CPU starvation bugs. Application logic should use explicit concurrency synchronizers instead of priorities.",explanation:"Standard cross-platform portability and JVM scheduling reality.",hint:"Priorities are only hints; modern OS kernels map them differently and may ignore them completely.",level:"Intermediate",codeExample:"t.setPriority(Thread.MAX_PRIORITY); // Only a hint to the OS scheduler!"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Thread Priorities"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Thread Priorities (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"1 to 10"}),") & OS Kernel Scheduling Realities"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Examine CPU scheduling mechanics: understanding priority hint constants (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"MIN/NORM/MAX"}),") and analyzing why OS kernels treat priorities as non-binding hints."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"ThreadPrioritiesAndOsSchedulingDemo.java",highlightLines:[7,10,13,14,15,23,24,30,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Thread Priorities FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 008_001 Topic 13: Thread Priorities",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic13_thread_priorities_note.txt"})}),e.jsx(a,{note:"Never depend on thread priorities to make your program work! Setting a priority of 10 is only a polite suggestion to Windows or Linux; the OS scheduler can completely ignore your priority whenever it wants! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 14: Comprehensive Thread State Inspector: Observing All 6 States Live\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ThreadLifecycleStateInspectorLiveDemo {\r
\r
    private static final Object MONITOR = new Object();\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: LIVE THREAD LIFECYCLE STATE TRANSITIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Thread observedThread = new Thread(() -> {\r
            try {\r
                // 1. TIMED_WAITING:\r
                Thread.sleep(400);\r
\r
                // 2. WAITING on Monitor:\r
                synchronized (MONITOR) {\r
                    MONITOR.wait();\r
                }\r
\r
                // 3. Busy compute:\r
                for (int i = 0; i < 500_000; i++) {}\r
\r
            } catch (InterruptedException ignored) {}\r
        }, "Observed-Worker");\r
\r
        // Step 1: NEW\r
        System.out.println("  Step 1 (After instantiation) : State = " + observedThread.getState());\r
\r
        // Step 2: RUNNABLE (After start)\r
        observedThread.start();\r
        System.out.println("  Step 2 (After start())       : State = " + observedThread.getState());\r
\r
        // Step 3: TIMED_WAITING (During sleep)\r
        Thread.sleep(100);\r
        System.out.println("  Step 3 (During sleep(400))   : State = " + observedThread.getState());\r
\r
        // Step 4: WAITING (During wait())\r
        Thread.sleep(400);\r
        System.out.println("  Step 4 (During MONITOR.wait()): State = " + observedThread.getState());\r
\r
        // Step 5: Notify and wake up\r
        synchronized (MONITOR) {\r
            MONITOR.notify();\r
        }\r
\r
        // Step 6: TERMINATED (After join)\r
        observedThread.join();\r
        System.out.println("  Step 6 (After completion)    : State = " + observedThread.getState());\r
\r
        System.out.println("\\n>>> COMPLETE STATE TRANSITION GRAPH VERIFIED IN ACTION!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,I=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 14: Live Lifecycle Inspector\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LIVE STATE TRANSITIONS:\r
   - NEW → start() → RUNNABLE.\r
   - RUNNABLE → sleep(t) → TIMED_WAITING.\r
   - TIMED_WAITING → wait() → WAITING.\r
   - WAITING → notify() → BLOCKED / RUNNABLE.\r
   - RUNNABLE → exit run() → TERMINATED.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"Trace the state transitions of 'observedThread' from creation to termination in the live demo.",shortAnswer:"1. 'NEW': when created via 'new Thread()'. 2. 'RUNNABLE': immediately after calling 'start()'. 3. 'TIMED_WAITING': when entering 'Thread.sleep(400)'. 4. 'WAITING': when entering 'MONITOR.wait()'. 5. 'BLOCKED / RUNNABLE': when notified and competing to re-acquire monitor lock. 6. 'TERMINATED': after exiting 'run()' and completing execution.",explanation:"Complete empirical verification of JVM thread lifecycle state machine.",hint:"NEW → RUNNABLE → TIMED_WAITING → WAITING → RUNNABLE → TERMINATED.",level:"Intermediate",codeExample:"System.out.println(thread.getState()); // Prints state transitions"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Live State Inspector"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Thread Lifecycle State Inspection: Observing All 6 States Live"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Witness live state transitions: orchestrating a multi-stage worker thread through ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"NEW"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"RUNNABLE"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"TIMED_WAITING"}),", ",e.jsx("code",{className:"text-purple-300 font-mono",children:"WAITING"}),", and ",e.jsx("code",{className:"text-slate-300 font-mono",children:"TERMINATED"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"ThreadLifecycleStateInspectorLiveDemo.java",highlightLines:[7,10,16,17,20,21,29,33,37,41,48]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Live State Inspector FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:I,title:"Module 008_001 Topic 14: Live State Inspector",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic14_live_state_inspector_note.txt"})}),e.jsx(a,{note:"Watching thread states in real-time makes everything crystal clear! Notice how calling sleep() turns it to TIMED_WAITING, wait() turns it to WAITING, and after join() it enters TERMINATED! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{A as T,C as a,O as b,w as c,j as d};
