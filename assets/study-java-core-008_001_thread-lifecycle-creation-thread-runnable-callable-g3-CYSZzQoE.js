import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as r,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 15: Thread Creation Approaches Comparison: Thread vs Runnable vs Callable\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ThreadCreationComparisonGrandMatrixDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: THREAD CREATION APPROACHES GRAND MATRIX - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 THREAD CREATION MECHANISMS COMPARED:");\r
        System.out.println("+-------------------+-------------------+-------------------+-------------------+-------------------+");\r
        System.out.println("| Creation Approach | Inheritance Slot? | Return Value?     | Checked Exception?| Thread Pool Reuse?|");\r
        System.out.println("+-------------------+-------------------+-------------------+-------------------+-------------------+");\r
        System.out.println("| 1. Extends Thread | BURNS SLOT (Bad)  | NO (void)         | NO                | NO (Tightly bound)|");\r
        System.out.println("| 2. Runnable Class | PRESERVED (Good)  | NO (void)         | NO                | YES (Direct reuse)|");\r
        System.out.println("| 3. Runnable Lambda| PRESERVED (Clean) | NO (void)         | NO                | YES (Inline tasks)|");\r
        System.out.println("| 4. Callable<V>    | PRESERVED (Best)  | YES (Returns <V>) | YES (throws Ex)   | YES (Via Future)  |");\r
        System.out.println("+-------------------+-------------------+-------------------+-------------------+-------------------+");\r
\r
        System.out.println("\\n>>> ARCHITECTURAL RECOMMENDATION FOR MODERN JAVA APPLICATIONS:");\r
        System.out.println("  - Use Runnable Lambda : For simple fire-and-forget background asynchronous jobs (e.g. sending logs/emails).");\r
        System.out.println("  - Use Callable<V>     : For tasks that compute values, query databases, or call external REST APIs.");\r
        System.out.println("  - AVOID Extends Thread: Never subclass Thread in production architectures.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 15: Thread Creation Grand Matrix\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CREATION APPROACH MATRIX:\r
   - Extends Thread: Burns inheritance, tightly coupled (avoid).\r
   - Runnable Class: Decoupled, preserves inheritance, void return.\r
   - Runnable Lambda: Zero boilerplate, inline fire-and-forget.\r
   - Callable<V>: Returns value, throws checked exceptions, ideal for ExecutorService.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"When should an enterprise Java engineer choose 'Callable<V>' over 'Runnable'?",shortAnswer:"An engineer should choose 'Callable<V>' whenever the background task needs to return a computed value (e.g. querying a database, calculating a financial report) or when the task can throw checked exceptions (e.g. 'IOException', 'SQLException') that must be handled by the caller. 'Runnable' should only be used for fire-and-forget tasks returning 'void' with no checked exceptions.",explanation:"Design decision guide for concurrent task modeling.",hint:"Choose Callable when returning a result or handling checked exceptions; use Runnable for fire-and-forget.",level:"Intermediate",codeExample:"Callable<Report> task = () → generatePdfReport(); // Returns Report and throws Exception"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Creation Matrix"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Thread Creation Approaches: The Complete Comparative Decision Matrix"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize threading patterns: evaluating inheritance tradeoffs, return types, checked exception handling, and thread pool compatibility across all 4 creation strategies."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"ThreadCreationComparisonGrandMatrixDemo.java",highlightLines:[7,10,13,14,15,16,17,18,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Creation Matrix FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 008_001 Topic 15: Thread Creation Matrix",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic15_thread_creation_matrix_note.txt"})}),e.jsx(n,{note:"If someone asks you in an interview: 'What is the best way to create a thread?', your answer is: 'Use Callable with ExecutorService if you need a return value, or Runnable lambda for fire-and-forget tasks! Never extend Thread!' — Sukanta Hui"})]})}const g=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 16: Multithreading Fundamentals & Lifecycle Capstone Architecture\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
import java.util.concurrent.Callable;\r
import java.util.concurrent.FutureTask;\r
\r
public class MultithreadingFundamentalsCapstoneDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: MULTITHREADING FUNDAMENTALS CAPSTONE - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        String[] branchOffices = {"Barrackpore", "Naihati", "Shyamnagar", "Ichapur"};\r
        List<FutureTask<String>> taskList = new ArrayList<>();\r
\r
        System.out.println(">>> 1. Spawning Concurrent Audit Workers across Hubs:");\r
        for (String branch : branchOffices) {\r
            Callable<String> auditWork = () -> {\r
                String threadName = Thread.currentThread().getName();\r
                Thread.sleep(300); // Simulate audit task\r
                return String.format("[Branch: %-12s | Thread: %-25s | Status: 100%% VERIFIED]", branch, threadName);\r
            };\r
\r
            FutureTask<String> futureTask = new FutureTask<>(auditWork);\r
            taskList.add(futureTask);\r
\r
            // Starting thread with descriptive name:\r
            Thread worker = new Thread(futureTask, "Auditor-" + branch + "-Worker");\r
            worker.start();\r
        }\r
\r
        System.out.println("\\n>>> 2. Aggregating Parallel Results via FutureTask.get():");\r
        for (FutureTask<String> task : taskList) {\r
            System.out.println("  " + task.get());\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" 🎉 MODULE 008_001 THREAD FUNDAMENTALS & LIFECYCLE 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 16: Multithreading Fundamentals Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 008_001 GRAND SUMMARY:\r
   - Concurrency (interleaved single core) vs Parallelism (multi-core simultaneous).\r
   - Process (isolated memory) vs Thread (shared Heap, private Stack & PC).\r
   - 6 States: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.\r
   - 4 Creation ways: Thread subclass (avoid), Runnable class, Runnable lambda, Callable<V>.\r
   - Mandatory: Call 'start()' to invoke native 'start0()'; never call 'run()' directly.\r
   - Name threads descriptively to assist production 'jstack' analysis.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"Synthesize the complete thread creation and execution pipeline in modern Java from task instantiation to result retrieval.",shortAnswer:"1. 'Task Definition': Implement 'Callable<V>' (or lambda) returning a generic result. 2. 'Bridge Adapter': Wrap the Callable in a 'FutureTask<V>' (which implements both Runnable and Future). 3. 'Thread Allocation': Pass the FutureTask to 'new Thread(futureTask, descriptiveName)'. 4. 'Execution': Call 'thread.start()' to spawn a native OS thread and Call Stack. 5. 'Result Gathering': Call 'futureTask.get()' to block asynchronously and retrieve the computed result.",explanation:"Grand architectural synthesis of Module 008_001.",hint:"Callable → FutureTask → new Thread(ft, name) → start() → futureTask.get().",level:"Advanced",codeExample:'FutureTask<String> ft = new FutureTask<>(() → "Result"); new Thread(ft).start(); String s = ft.get();'}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Threading Capstone"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Multithreading Fundamentals & Lifecycle Architecture (Capstone)"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Synthesize thread foundation mastery: orchestrating parallel ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Callable<V>"})," tasks across regional branch hubs, managing ",e.jsx("code",{className:"text-sky-300 font-mono",children:"FutureTask"})," pipelines, and harvesting concurrent results."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:d,title:"MultithreadingFundamentalsCapstoneDemo.java",highlightLines:[7,10,16,17,23,24,30,31,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Threading Capstone FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:c,title:"Module 008_001 Topic 16: Threading Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic16_threading_capstone_note.txt"})}),e.jsx(n,{note:"Congratulations on completing Module 008_001! You have mastered the foundational building blocks of Java Multithreading—from hardware concurrency versus parallelism, to the 6 lifecycle states and Callable/FutureTask execution pipelines! — Sukanta Hui"})]})}const b=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"}));export{g as T,b as a};
