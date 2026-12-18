import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as r,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 008_002: Thread Control & Daemon Threads\r
 * Topic 10: Setting Daemon Status: thread.setDaemon(true) & The Start-Order Rule\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class SetDaemonBeforeStartRuleDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: thread.setDaemon(true) BEFORE start() RULE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. CORRECT USAGE: Calling setDaemon(true) BEFORE start():\r
        Thread validDaemon = new Thread(() -> {\r
            System.out.println("  [Valid Daemon] Running background memory monitor...");\r
        }, "Valid-Daemon");\r
\r
        validDaemon.setDaemon(true); // MUST be called before start()!\r
        validDaemon.start();\r
\r
        System.out.println(">>> 1. Valid Daemon configured successfully! Is Daemon? " + validDaemon.isDaemon());\r
\r
        // 2. INCORRECT USAGE: Attempting to call setDaemon(true) AFTER start():\r
        Thread invalidDaemon = new Thread(() -> {\r
            try { Thread.sleep(500); } catch (InterruptedException ignored) {}\r
        }, "Invalid-Daemon");\r
\r
        invalidDaemon.start(); // Started as a User thread!\r
\r
        System.out.println("\\n>>> 2. Attempting to call setDaemon(true) AFTER start():");\r
        try {\r
            invalidDaemon.setDaemon(true); // THROWS IllegalThreadStateException!\r
        } catch (IllegalThreadStateException e) {\r
            System.out.println("  [CAUGHT EXPECTED EXCEPTION] " + e.getClass().getSimpleName() + "!");\r
            System.out.println("  Reason: A thread's daemon status CANNOT be altered once the thread is alive!");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_002: Thread Control & Daemon Threads\r
Topic 10: setDaemon() Rules\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SETDAEMON() RULES:\r
   - Must be called while thread is in 'NEW' state (before 'start()').\r
   - Calling after 'start()' → throws 'IllegalThreadStateException'.\r
   - A thread created by a daemon thread automatically inherits daemon status.\r
   - A thread created by a user thread defaults to user thread.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What happens if 'thread.setDaemon(true)' is invoked AFTER 'thread.start()' has already been called?",shortAnswer:"Invoking 'thread.setDaemon(true)' on an already running/started thread immediately throws a runtime 'IllegalThreadStateException'. A thread's daemon status must be configured strictly BEFORE 'start()' is called while the thread is still in the 'NEW' state.",explanation:"Explicit constraint defined in java.lang.Thread.setDaemon().",hint:"Throws IllegalThreadStateException; setDaemon() must be called before start() while in NEW state.",level:"Beginner",codeExample:"t.setDaemon(true); t.start(); // Correct! | t.start(); t.setDaemon(true); // Throws exception!"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_002 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"setDaemon() Rule"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Setting Daemon Status: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"thread.setDaemon(true)"})," & The Start-Order Rule"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master daemon initialization invariants: configuring daemon flags in the ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"NEW"})," state and avoiding ",e.jsx("code",{className:"text-rose-300 font-mono",children:"IllegalThreadStateException"})," from post-start mutations."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"SetDaemonBeforeStartRuleDemo.java",highlightLines:[7,10,18,19,27,28,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"setDaemon() Rule FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 008_002 Topic 10: setDaemon() Rules",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_002_topic10_setdaemon_rules_note.txt"})}),e.jsx(n,{note:"Always call 'thread.setDaemon(true)' BEFORE 'thread.start()'! If you start the thread first and then try to make it a daemon, Java will immediately crash with an IllegalThreadStateException! — Sukanta Hui"})]})}const g=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 008_002: Thread Control & Daemon Threads\r
 * Topic 11: Enterprise Use Cases for Daemon Threads: Health Monitors & GC (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class DaemonUseCasesAndHealthMonitorCapstoneDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: DAEMON THREAD USE CASES & HEALTH MONITOR (CAPSTONE)");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. DAEMON USE CASE 1: Background JVM Memory & CPU Health Checker:\r
        Thread jvmHealthMonitor = new Thread(() -> {\r
            while (true) {\r
                long freeMemMb = Runtime.getRuntime().freeMemory() / (1024 * 1024);\r
                long totalMemMb = Runtime.getRuntime().totalMemory() / (1024 * 1024);\r
                System.out.printf("  [Health Daemon] Free Heap: %d MB / Total: %d MB%n", freeMemMb, totalMemMb);\r
                try {\r
                    Thread.sleep(300);\r
                } catch (InterruptedException ignored) {\r
                    break;\r
                }\r
            }\r
        }, "JVM-Health-Monitor-Daemon");\r
\r
        jvmHealthMonitor.setDaemon(true); // Marks as background daemon!\r
        jvmHealthMonitor.start();\r
\r
        // 2. USER THREAD: Core Business Transaction (Processing student certificates):\r
        System.out.println(">>> 2. Main User Thread performing business tasks for 1 second...");\r
        for (int i = 1; i <= 3; i++) {\r
            System.out.printf("  [Business Worker] Generating Barrackpore Certificate #%d...%n", i);\r
            Thread.sleep(350);\r
        }\r
\r
        System.out.println("\\n>>> 3. All User business tasks complete! Main thread terminates now.");\r
        System.out.println("  The JVM will automatically kill the Health Daemon and exit cleanly!");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" 🎉 MODULE 008_002 THREAD CONTROL & DAEMON THREADS 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_002: Thread Control & Daemon Threads\r
Topic 11: Daemon Use Cases Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 008_002 GRAND SUMMARY:\r
   - 'Thread.sleep(millis)': Pauses thread (TIMED_WAITING); NEVER releases locks.\r
   - 'InterruptedException': JVM clears flag; restore via 'currentThread().interrupt()'.\r
   - 'thread.join()': Coordinates threads by waiting for target completion.\r
   - 'thread.join(millis)': Bounded timeout to prevent infinite production hangs.\r
   - 'Thread.yield()': Voluntary hint to OS scheduler (stays in RUNNABLE).\r
   - Deprecated: 'stop()', 'suspend()', 'resume()' (use cooperative interrupt).\r
   - Interrupt API: 'interrupt()', 'isInterrupted()', static 'interrupted()' (clears flag).\r
   - User vs Daemon: JVM stays alive for User threads; kills Daemons on User exit.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"List 3 real-world production use cases where a background thread SHOULD be configured as a Daemon thread.",shortAnswer:"1. 'JVM Infrastructure Services': Garbage Collection (GC) threads, JIT compilation background threads, and object finalizers. 2. 'Health & Metrics Monitoring': background telemetry daemons polling CPU/Heap memory stats or reporting metrics to Prometheus/Datadog. 3. 'Cache Eviction & Idle Resource Cleanup': timers that periodically purge expired cache entries or close idle database connection pools without blocking application shutdown.",explanation:"Real-world architecture and production use cases for daemon threads.",hint:"JVM garbage collector, background memory/health monitors, and cache eviction timers.",level:"Intermediate",codeExample:"Thread monitor = new Thread(telemetryTask); monitor.setDaemon(true); monitor.start();"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_002 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Daemon Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Enterprise Use Cases for ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Daemon Threads"}),": Health Monitors & GC (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize thread control mechanisms: architecting background JVM telemetry health checkers as non-blocking daemon services alongside foreground business transactions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:d,title:"DaemonUseCasesAndHealthMonitorCapstoneDemo.java",highlightLines:[7,10,16,17,26,27,30,31,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Daemon Capstone FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:c,title:"Module 008_002 Topic 11: Daemon Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_002_topic11_daemon_capstone_note.txt"})}),e.jsx(n,{note:"Congratulations on completing Module 008_002! You now understand the full suite of thread control tools—from sleep() lock retention and bounded join() timeouts, to cooperative interrupt cancellation and background daemon services! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"}));export{g as T,T as a};
