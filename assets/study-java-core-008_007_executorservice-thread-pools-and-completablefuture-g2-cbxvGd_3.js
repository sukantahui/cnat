import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 10: Managing Future<T>: Blocking get(), get(timeout), isDone() & cancel()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.Callable;\r
import java.util.concurrent.ExecutionException;\r
import java.util.concurrent.ExecutorService;\r
import java.util.concurrent.Executors;\r
import java.util.concurrent.Future;\r
import java.util.concurrent.TimeUnit;\r
import java.util.concurrent.TimeoutException;\r
\r
public class ManagingFutureLifecycleDemo {\r
\r
    public static void main(String[] args) throws InterruptedException, ExecutionException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: MANAGING Future<T> ASYNCHRONOUS HANDLES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ExecutorService executor = Executors.newFixedThreadPool(2);\r
\r
        Callable<Double> taxCalculator = () -> {\r
            Thread.sleep(400); // Simulate calculation\r
            return 45000.0 * 0.18; // 18% GST\r
        };\r
\r
        System.out.println(">>> 1. Submitting Callable task to get a Future<Double> handle:");\r
        Future<Double> futureResult = executor.submit(taxCalculator);\r
\r
        System.out.println("  Initial check: futureResult.isDone()? " + futureResult.isDone());\r
\r
        // 2. Bounded get(timeout) to prevent indefinite hanging:\r
        try {\r
            Double gstAmount = futureResult.get(1, TimeUnit.SECONDS); // Waits up to 1 second\r
            System.out.printf("\\n>>> 2. Future get(timeout) SUCCESS: ₹%,.2f%n", gstAmount);\r
        } catch (TimeoutException te) {\r
            System.err.println("  SLA Timed out! Cancelling task...");\r
            futureResult.cancel(true); // Cancels task with interrupt\r
        }\r
\r
        System.out.println("  After completion check: futureResult.isDone()? " + futureResult.isDone());\r
\r
        executor.shutdown();\r
\r
        System.out.println("\\n>>> THE 5 CORE METHODS OF java.util.concurrent.Future<V>:");\r
        System.out.println("  - V get()                    : Blocks indefinitely until task completes (returns result or throws ExecutionException).");\r
        System.out.println("  - V get(timeout, unit)       : Blocks up to timeout; throws TimeoutException if SLA exceeded.");\r
        System.out.println("  - boolean isDone()           : Returns true if task finished normally, threw exception, or was cancelled.");\r
        System.out.println("  - boolean cancel(mayInterrupt): Attempts cancellation; sends interrupt if mayInterrupt=true.");\r
        System.out.println("  - boolean isCancelled()      : Returns true if task was cancelled before normal completion.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 10: Managing Future<T> Handles\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FUTURE<V> INTERFACE:\r
   - Asynchronous handle representing the pending result of a task.\r
   - 'get()': Blocks indefinitely (throws ExecutionException if task failed).\r
   - 'get(timeout, unit)': Enforces SLA timeout (throws TimeoutException).\r
   - 'cancel(true)': Cancels task and sends thread interrupt.\r
   - 'isDone()': Checks if finished, failed, or cancelled.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,l=[{question:"What are the 5 core methods of 'java.util.concurrent.Future<V>' and what exceptions can 'future.get()' throw?",shortAnswer:"1. 'Core Methods': 'get()' (unbounded block), 'get(timeout, unit)' (bounded block), 'isDone()' (completion status), 'cancel(boolean mayInterruptIfRunning)' (cancellation request), and 'isCancelled()'. 2. 'Exceptions thrown by get()': (A) 'InterruptedException' (calling thread interrupted while waiting), (B) 'ExecutionException' (wraps any checked/unchecked exception thrown inside the task's 'call()' method), (C) 'CancellationException' (task was cancelled), and (D) 'TimeoutException' (bounded timeout expired).",explanation:"Complete specification of Future<V> interface.",hint:"get(), get(timeout), isDone(), cancel(), isCancelled(); throws InterruptedException, ExecutionException, TimeoutException.",level:"Intermediate",codeExample:"Double result = future.get(500, TimeUnit.MILLISECONDS);"}];function i(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Future<T> Management"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Managing ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Future<T>"}),": Bounded ",e.jsx("code",{className:"text-sky-400 font-mono",children:"get()"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"isDone()"})," & ",e.jsx("code",{className:"text-rose-400 font-mono",children:"cancel()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Harvest concurrent results: managing asynchronous ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Future<T>"})," handles, unwrapping ",e.jsx("code",{className:"text-sky-300 font-mono",children:"ExecutionException"})," payloads, and enforcing bounded SLA timeouts."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"ManagingFutureLifecycleDemo.java",highlightLines:[7,10,19,20,26,27,30,31,38,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Future<T> FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 008_007 Topic 10: Future<T> Management",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic10_managing_future_lifecycle_note.txt"})}),e.jsx(o,{note:"Think of a Future as a claim ticket at a dry cleaner: You hand over your clothes, get a ticket (Future), go shopping, and come back later with 'ticket.get()' to pick up your clean clothes! Always use 'get(timeout)' so you don't stand at the counter forever! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 11: CompletableFuture Overview: Non-Blocking Reactive Asynchronous Pipelines\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.CompletableFuture;\r
\r
public class CompletableFutureReactiveOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: CompletableFuture OVERVIEW (NON-BLOCKING) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE LIMITATION OF LEGACY Future<T>:");\r
        System.out.println("  1. Blocking .get()          : Calling 'future.get()' forces the calling thread to SLEEP until the result is ready.");\r
        System.out.println("  2. No Callback Chaining     : You cannot attach a callback like: 'When this finishes, automatically run step 2'.");\r
        System.out.println("  3. No Composition           : You cannot easily combine 2 independent futures without blocking.");\r
        System.out.println();\r
        System.out.println(">>> THE REVOLUTION OF CompletableFuture (Java 8+ / JSR-166):");\r
        System.out.println("  - Implements 'Future<T>' AND 'CompletionStage<T>'.");\r
        System.out.println("  - 100% NON-BLOCKING: Attach functional callbacks ('thenApply', 'thenAccept') that trigger reactively upon completion!");\r
        System.out.println("  - Declarative Pipelines: 'supplyAsync(queryDb).thenApply(calculateGst).thenAccept(sendEmail);'");\r
\r
        // Quick demonstration:\r
        CompletableFuture.supplyAsync(() -> "GST-REPORT-2026")\r
                .thenApply(report -> report + " [VERIFIED BY SUKANTA HUI]")\r
                .thenAccept(finalReport -> System.out.println(">>> [Async Pipeline Result] " + finalReport))\r
                .join(); // Blocks only main demo thread to observe console output\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 11: CompletableFuture Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMPLETABLEFUTURE OVERVIEW:\r
   - Implements 'Future<T>' + 'CompletionStage<T>' (Java 8+).\r
   - 100% Non-Blocking: Zero thread waiting with reactive callbacks.\r
   - Declarative async chaining: 'supplyAsync() → thenApply() → thenAccept()'.\r
   - By default executes on 'ForkJoinPool.commonPool()'.\r
   - Can accept custom 'ExecutorService' thread pools.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"Why was 'CompletableFuture' introduced in Java 8 and how does it solve the limitations of legacy 'Future<T>'?",shortAnswer:"Legacy 'Future<T>' provided only blocking methods ('future.get()'), had no mechanism to attach non-blocking completion callbacks, could not be manually completed, and lacked functional composition operators. 'CompletableFuture' (implementing 'CompletionStage<T>') introduced declarative, non-blocking reactive pipelines: developers can chain dependent stages ('thenApply', 'thenCompose'), combine multiple independent futures ('thenCombine', 'allOf'), and handle asynchronous exceptions ('exceptionally') without blocking calling threads.",explanation:"Evolution of asynchronous programming from Java 5 to Java 8.",hint:"Replaces blocking get() calls with non-blocking callback chains (thenApply, thenAccept) and functional composition.",level:"Beginner",codeExample:"CompletableFuture.supplyAsync(() → fetch()).thenApply(x → process(x)).thenAccept(res → print(res));"}];function d(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"CompletableFuture Overview"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Asynchronous Non-Blocking Pipelines: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"CompletableFuture"})," in Java 8+"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Evolve beyond blocking calls: understanding how ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"CompletableFuture"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"CompletionStage"})," replace blocking ",e.jsx("code",{className:"text-rose-300 font-mono",children:"future.get()"})," with non-blocking functional chains."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"CompletableFutureReactiveOverviewDemo.java",highlightLines:[7,10,13,14,19,20,25,26,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"CompletableFuture Overview FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:c,title:"Module 008_007 Topic 11: CompletableFuture Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic11_completablefuture_overview_note.txt"})}),e.jsx(o,{note:"CompletableFuture is JavaScript Promises on steroids for Java! Instead of freezing your thread waiting for a database query with future.get(), you just say: 'When data arrives, thenApply(format) and thenAccept(display)!' Zero blocking, 100% reactive! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 12: Creating Asynchronous Stages: supplyAsync vs runAsync & Custom Thread Pools\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.CompletableFuture;\r
import java.util.concurrent.ExecutorService;\r
import java.util.concurrent.Executors;\r
\r
public class SupplyAsyncRunAsyncCreationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: supplyAsync vs runAsync CREATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ExecutorService customIoPool = Executors.newFixedThreadPool(4);\r
\r
        // 1. runAsync(Runnable): Fire-and-forget task with NO return value (CompletableFuture<Void>):\r
        CompletableFuture<Void> runStage = CompletableFuture.runAsync(() -> {\r
            System.out.printf("  [runAsync] Emitting background telemetry on: %s%n",\r
                    Thread.currentThread().getName());\r
        }, customIoPool);\r
\r
        // 2. supplyAsync(Supplier<U>): Asynchronous task returning a value (CompletableFuture<U>):\r
        CompletableFuture<String> supplyStage = CompletableFuture.supplyAsync(() -> {\r
            System.out.printf("  [supplyAsync] Querying Barrackpore GST Database on: %s%n",\r
                    Thread.currentThread().getName());\r
            return "GST-INVOICE-#98421";\r
        }, customIoPool);\r
\r
        // Wait for both to complete:\r
        runStage.join();\r
        String invoice = supplyStage.join();\r
\r
        System.out.println(">>> Retrieved Invoice Result: " + invoice);\r
\r
        customIoPool.shutdown();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 12: supplyAsync & runAsync Creation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SUPPLYASYNC vs RUNASYNC:\r
   - 'runAsync(Runnable)': Returns 'CompletableFuture<Void>' (no result).\r
   - 'supplyAsync(Supplier<T>)': Returns 'CompletableFuture<T>' (with result).\r
   - Default Pool: 'ForkJoinPool.commonPool()'.\r
   - Best Practice: Always pass a custom 'ExecutorService' for blocking I/O tasks!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What is the difference between 'CompletableFuture.supplyAsync()' and 'CompletableFuture.runAsync()' and why should a custom Executor be provided?",shortAnswer:"1. 'supplyAsync(Supplier<U>)' accepts a 'Supplier' and returns a 'CompletableFuture<U>' holding the computed return value. 2. 'runAsync(Runnable)' accepts a 'Runnable' and returns a 'CompletableFuture<Void>' for tasks with no return value. 3. 'Custom Executor': By default, both methods use the shared 'ForkJoinPool.commonPool()'. If I/O-bound blocking tasks (e.g. database/HTTP calls) execute on the common pool, they exhaust common pool worker threads and starve parallel streams across the entire JVM. Passing a dedicated 'ExecutorService' isolates I/O workloads safely.",explanation:"Core async task initiation and thread pool isolation rules.",hint:"supplyAsync returns a value (Supplier); runAsync returns void (Runnable); custom executor prevents commonPool thread starvation.",level:"Intermediate",codeExample:"CompletableFuture.supplyAsync(() → queryDb(), customThreadPool);"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"supplyAsync & runAsync"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creating Asynchronous Stages: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"supplyAsync"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"runAsync"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Initiate asynchronous execution: comparing value-returning ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"supplyAsync"})," with fire-and-forget ",e.jsx("code",{className:"text-sky-300 font-mono",children:"runAsync"})," and isolating custom I/O thread pools."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"SupplyAsyncRunAsyncCreationDemo.java",highlightLines:[7,10,15,16,18,19,25,26,32,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Async Creation FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 008_007 Topic 12: supplyAsync & runAsync Creation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic12_supply_async_run_async_note.txt"})}),e.jsx(o,{note:"If your asynchronous task returns a value (like fetching data from a database), use 'supplyAsync()'. If it just sends a log or email without returning anything, use 'runAsync()'! Always supply your own ThreadPool for database and HTTP calls! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 13: Transforming Results: thenApply (map), thenAccept (consume) & thenRun (action)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.CompletableFuture;\r
\r
public class TransformingAsyncResultsPipelineDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: thenApply vs thenAccept vs thenRun - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 CALLBACK TRANSFORMERS OF CompletableFuture:");\r
        System.out.println("+----+-------------------------------+-------------------------------+-----------------------------------+");\r
        System.out.println("| #  | Method Signature              | Functional Parameter Type     | Returns (CompletableFuture Type)  |");\r
        System.out.println("+----+-------------------------------+-------------------------------+-----------------------------------+");\r
        System.out.println("| 1. | thenApply(Function<T, R>)     | T -> R (Transforms Value)     | CompletableFuture<R>              |");\r
        System.out.println("| 2. | thenAccept(Consumer<T>)       | T -> void (Consumes Value)    | CompletableFuture<Void>           |");\r
        System.out.println("| 3. | thenRun(Runnable)             | () -> void (Action only)      | CompletableFuture<Void>           |");\r
        System.out.println("+----+-------------------------------+-------------------------------+-----------------------------------+");\r
        System.out.println();\r
\r
        // Reactive pipeline demonstration:\r
        CompletableFuture.supplyAsync(() -> 50000.0) // Step 1: Base Amount ₹50,000\r
                .thenApply(base -> base * 0.18)      // Step 2: thenApply -> Calculate 18% GST (Returns 9000.0)\r
                .thenApply(gst -> "Total Tax: ₹" + gst) // Step 3: thenApply -> Format String\r
                .thenAccept(System.out::println)     // Step 4: thenAccept -> Print to Console (Consumer)\r
                .thenRun(() -> System.out.println(">>> Pipeline finished successfully!")) // Step 5: thenRun -> Final action\r
                .join();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 13: Transforming Async Results\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CALLBACK OPERATORS:\r
   - 'thenApply(Function)': Transforms input → output (map equivalent).\r
   - 'thenAccept(Consumer)': Consumes value; returns Void.\r
   - 'thenRun(Runnable)': Ignores value; runs side-effect action.\r
   - Async variants: 'thenApplyAsync()' dispatches callback to a separate thread pool.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"Compare 'thenApply()', 'thenAccept()', and 'thenRun()' in CompletableFuture.",shortAnswer:"1. 'thenApply(Function<T, R>)': Accepts a computed value T, applies a transforming function, and returns a new 'CompletableFuture<R>' (analogous to 'Stream.map()'). 2. 'thenAccept(Consumer<T>)': Accepts a computed value T, consumes it with side-effects (e.g. printing or saving), and returns 'CompletableFuture<Void>' (analogous to 'Stream.forEach()'). 3. 'thenRun(Runnable)': Executes a Runnable action upon completion without receiving the previous stage's result and returns 'CompletableFuture<Void>'.",explanation:"Core functional transformation pipeline operators on CompletionStage.",hint:"thenApply maps T → R; thenAccept consumes T → void; thenRun executes () → void upon completion.",level:"Intermediate",codeExample:"future.thenApply(val → val * 2).thenAccept(res → print(res)).thenRun(() → done());"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Pipeline Transformations"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Transforming Results: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"thenApply"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"thenAccept"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"thenRun"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct reactive processing pipelines: mapping intermediate values with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"thenApply"}),", consuming payloads via ",e.jsx("code",{className:"text-sky-300 font-mono",children:"thenAccept"}),", and triggering completion actions with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"thenRun"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"TransformingAsyncResultsPipelineDemo.java",highlightLines:[7,10,13,14,15,20,21,22,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Pipeline Transformations FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 008_007 Topic 13: Transforming Async Results",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic13_transforming_async_results_note.txt"})}),e.jsx(o,{note:"Think of it as a factory conveyor belt: 'thenApply' modifies the product, 'thenAccept' packs it into a shipping box, and 'thenRun' turns off the factory lights when done! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})),A=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 14: Composing Dependent Futures: thenCompose() (The Async flatMap Operator)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.CompletableFuture;\r
\r
public class ThenComposeFlatMapDependentFuturesDemo {\r
\r
    // Async Step 1: Fetch student ID by name:\r
    public static CompletableFuture<Integer> fetchStudentId(String studentName) {\r
        return CompletableFuture.supplyAsync(() -> {\r
            System.out.printf("  [Step 1] Looked up studentId for '%s' -> 101%n", studentName);\r
            return 101;\r
        });\r
    }\r
\r
    // Async Step 2: Fetch account balance by student ID (Depends on Step 1 output!):\r
    public static CompletableFuture<Double> fetchStudentBalance(int studentId) {\r
        return CompletableFuture.supplyAsync(() -> {\r
            System.out.printf("  [Step 2] Looked up tuition balance for Acct #%d -> ₹45,000%n", studentId);\r
            return 45000.0;\r
        });\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: thenCompose() (ASYNC FLATMAP) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHY thenCompose() IS ESSENTIAL FOR DEPENDENT ASYNC CALLS:");\r
        System.out.println("  - If you use 'thenApply(id -> fetchStudentBalance(id))', it returns a NESTED FUTURE:");\r
        System.out.println("    'CompletableFuture<CompletableFuture<Double>>' (Ugly double future nesting!)");\r
        System.out.println("  - 'thenCompose()' FLATTENS the nested future into a clean 'CompletableFuture<Double>' (flatMap)!");\r
\r
        // Dependent Composition via thenCompose:\r
        CompletableFuture<Double> resultFuture = fetchStudentId("Swadeep Paul")\r
                .thenCompose(id -> fetchStudentBalance(id)); // FLATTENED!\r
\r
        Double balance = resultFuture.join();\r
        System.out.printf("\\n>>> Final Retrieved Account Balance: ₹%,.2f%n", balance);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 14: thenCompose FlatMap Composition\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THENCOMPOSE (ASYNC FLATMAP):\r
   - Used when Stage 2 returns another CompletableFuture.\r
   - 'thenApply()' yields: 'CompletableFuture<CompletableFuture<T>>' (Nested).\r
   - 'thenCompose()' yields: 'CompletableFuture<T>' (Flattened).\r
   - Perfect for dependent asynchronous sequential workflows (e.g. Auth → Fetch Profile).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"What is 'thenCompose()' in CompletableFuture and how does it prevent nested 'CompletableFuture<CompletableFuture<T>>' types?",shortAnswer:"'thenCompose()' is the asynchronous equivalent of 'flatMap' (Monadic Bind). When an asynchronous operation returns another 'CompletableFuture<T>', using 'thenApply()' would result in an awkward, two-level nested structure ('CompletableFuture<CompletableFuture<T>>'). 'thenCompose()' takes a function that returns a new CompletableFuture, executes it sequentially when the first stage completes, and automatically unwraps/flattens the result into a single direct 'CompletableFuture<T>'.",explanation:"Monadic asynchronous composition in CompletionStage.",hint:"thenCompose is the async flatMap that flattens nested CompletableFuture<CompletableFuture<T>> into CompletableFuture<T>.",level:"Intermediate",codeExample:"CompletableFuture<User> future = fetchUserId().thenCompose(id → fetchUserProfile(id));"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"thenCompose (flatMap)"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Composing Dependent Futures: ",e.jsx("code",{className:"text-purple-400 font-mono",children:"thenCompose()"})," (Async flatMap)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master monadic chaining: eliminating nested ",e.jsx("code",{className:"text-amber-300 font-mono",children:"CompletableFuture<CompletableFuture<T>>"})," types by flattening dependent asynchronous stages with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"thenCompose()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:A,title:"ThenComposeFlatMapDependentFuturesDemo.java",highlightLines:[7,10,11,19,20,31,32,35,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"thenCompose FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:S,title:"Module 008_007 Topic 14: thenCompose FlatMap Composition",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic14_then_compose_note.txt"})}),e.jsx(o,{note:"Whenever you have two async calls where the second call needs the answer from the first call, use 'thenCompose()'! It flattens the result so you don't get stuck with a double Future! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{E as T,N as a,w as b,R as c,I as d};
