import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const l=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 15: Combining Independent Futures: thenCombine() Parallel Fan-In Aggregation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.CompletableFuture;\r
\r
public class ThenCombineIndependentFuturesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: thenCombine() PARALLEL FAN-IN AGGREGATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. INITIATING 2 INDEPENDENT ASYNC SERVICES IN PARALLEL:");\r
\r
        // Independent Service A: Fetches GST Ledger Balance (Takes 300 ms)\r
        CompletableFuture<Double> gstBalanceFuture = CompletableFuture.supplyAsync(() -> {\r
            System.out.println("  [Service A] Fetching GST Balance from Central Portal...");\r
            try { Thread.sleep(300); } catch (InterruptedException ignored) {}\r
            return 25000.0;\r
        });\r
\r
        // Independent Service B: Fetches Income Tax TDS Balance (Takes 250 ms)\r
        CompletableFuture<Double> tdsBalanceFuture = CompletableFuture.supplyAsync(() -> {\r
            System.out.println("  [Service B] Fetching TDS Ledger from Income Tax Portal...");\r
            try { Thread.sleep(250); } catch (InterruptedException ignored) {}\r
            return 12500.0;\r
        });\r
\r
        // 2. thenCombine(future2, BiFunction): Executes both in parallel and combines results when BOTH finish!\r
        CompletableFuture<String> consolidatedAuditFuture = gstBalanceFuture.thenCombine(\r
                tdsBalanceFuture,\r
                (gstVal, tdsVal) -> {\r
                    double totalPayable = gstVal + tdsVal;\r
                    return String.format("Audit Summary: GST (₹%,.2f) + TDS (₹%,.2f) = Total Tax Due: ₹%,.2f",\r
                            gstVal, tdsVal, totalPayable);\r
                }\r
        );\r
\r
        String finalAuditReport = consolidatedAuditFuture.join();\r
        System.out.println("\\n>>> 2. COMBINED PARALLEL RESULT:");\r
        System.out.println("  " + finalAuditReport);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 15: thenCombine Parallel Aggregation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THENCOMBINE (PARALLEL FAN-IN):\r
   - Combines 2 independent futures executing in parallel.\r
   - Accepts a BiFunction '(resA, resB) → combinedResult'.\r
   - Total latency = 'max(DurationA, DurationB)' (not sum!).\r
   - If either future throws an exception, the combined stage fails immediately.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"How does 'thenCombine()' enable parallel execution and aggregation of independent asynchronous tasks?",shortAnswer:"'thenCombine(CompletionStage<U> other, BiFunction<T, U, V> fn)' accepts a second independent CompletableFuture and a 'BiFunction' combiner. The JVM executes both futures concurrently on background worker threads in parallel. When and only when BOTH futures complete successfully, the combiner BiFunction is invoked with both results, producing a new 'CompletableFuture<V>'. This cuts total elapsed time from (TimeA + TimeB) down to max(TimeA, TimeB).",explanation:"Classic fork-join parallel fan-in pattern in CompletableFuture.",hint:"Executes both futures concurrently in parallel and combines their results with a BiFunction when both finish.",level:"Intermediate",codeExample:"futureA.thenCombine(futureB, (resA, resB) → combine(resA, resB));"}];function i(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"thenCombine Fan-In"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Combining Independent Futures: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"thenCombine()"})," Parallel Fan-In"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Aggregate parallel services: dispatching concurrent asynchronous requests and merging disparate payloads with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"thenCombine()"})," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"BiFunction"})," combiners."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"ThenCombineIndependentFuturesDemo.java",highlightLines:[7,10,16,17,23,24,30,31,32,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"thenCombine FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 008_007 Topic 15: thenCombine Parallel Aggregation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic15_then_combine_note.txt"})}),e.jsx(a,{note:"If you need data from both GST and Income Tax servers, don't query them one after another! Fire them off at the exact same millisecond and use 'thenCombine()' to merge their responses together! Pure parallel speed! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 16: Multi-Future Coordination: CompletableFuture.allOf() vs anyOf() (Scatter-Gather)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.Arrays;\r
import java.util.List;\r
import java.util.concurrent.CompletableFuture;\r
import java.util.stream.Collectors;\r
\r
public class CompletableFutureAllOfAnyOfDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: CompletableFuture.allOf() & anyOf() SCATTER-GATHER - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. SCATTER: Launching 3 parallel audit verification workers:\r
        CompletableFuture<String> f1 = CompletableFuture.supplyAsync(() -> {\r
            try { Thread.sleep(150); } catch (InterruptedException ignored) {}\r
            return "Barrackpore Hub: OK";\r
        });\r
\r
        CompletableFuture<String> f2 = CompletableFuture.supplyAsync(() -> {\r
            try { Thread.sleep(250); } catch (InterruptedException ignored) {}\r
            return "Naihati Branch: OK";\r
        });\r
\r
        CompletableFuture<String> f3 = CompletableFuture.supplyAsync(() -> {\r
            try { Thread.sleep(100); } catch (InterruptedException ignored) {}\r
            return "Shyamnagar Center: OK";\r
        });\r
\r
        // 2. allOf(): Returns a CompletableFuture<Void> that completes when ALL futures complete:\r
        System.out.println(">>> 1. Executing allOf() Scatter-Gather barrier...");\r
        CompletableFuture<Void> allBarrier = CompletableFuture.allOf(f1, f2, f3);\r
\r
        // Extract results cleanly after allOf completes:\r
        List<String> results = allBarrier.thenApply(v ->\r
                Arrays.asList(f1.join(), f2.join(), f3.join())\r
        ).join();\r
\r
        System.out.println("  All Branches Verified: " + results);\r
\r
        // 3. anyOf(): Completes as soon as the FIRST (fastest) future completes:\r
        System.out.println("\\n>>> 2. Executing anyOf() (Fastest responder wins)...");\r
        CompletableFuture<Object> fastestBranch = CompletableFuture.anyOf(f1, f2, f3);\r
        System.out.println("  Fastest Responder Result: " + fastestBranch.join());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 16: allOf & anyOf Coordination\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ALLOF vs ANYOF:\r
   - 'CompletableFuture.allOf(f1, f2, f3)':\r
     * Scatter-Gather pattern.\r
     * Completes when ALL futures finish.\r
     * Returns 'CompletableFuture<Void>'.\r
   - 'CompletableFuture.anyOf(f1, f2, f3)':\r
     * First-responder / Fastest service pattern.\r
     * Completes when the FIRST future finishes.\r
     * Returns 'CompletableFuture<Object>'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"How do 'CompletableFuture.allOf()' and 'CompletableFuture.anyOf()' coordinate multiple concurrent futures?",shortAnswer:"1. 'CompletableFuture.allOf(Future... futures)': Creates a composite 'CompletableFuture<Void>' that completes when ALL supplied futures complete (or completes exceptionally if any fails). It implements the 'Scatter-Gather' pattern. 2. 'CompletableFuture.anyOf(Future... futures)': Creates a composite 'CompletableFuture<Object>' that completes as soon as ANY ONE (the fastest) of the supplied futures completes, returning that earliest result. It implements the 'First-Responder / Fastest Service' pattern.",explanation:"Multi-stage asynchronous coordination primitives.",hint:"allOf waits for all futures to complete (scatter-gather); anyOf returns the result of the fastest future.",level:"Intermediate",codeExample:'CompletableFuture.allOf(f1, f2, f3).thenRun(() → System.out.println("All finished!"));'}];function d(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"allOf & anyOf"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Waiting for Multiple Futures: ",e.jsx("code",{className:"text-purple-400 font-mono",children:"allOf()"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"anyOf()"})," Scatter-Gather"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Coordinate multi-stage async batches: implementing Scatter-Gather barriers with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"CompletableFuture.allOf()"})," and racing parallel replicas with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"anyOf()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"CompletableFutureAllOfAnyOfDemo.java",highlightLines:[7,10,16,17,21,22,26,27,32,33,42,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"allOf & anyOf FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:u,title:"Module 008_007 Topic 16: allOf & anyOf Coordination",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic16_allof_anyof_note.txt"})}),e.jsx(a,{note:"If you need to wait for 10 microservices to finish before rendering a dashboard, use 'allOf()'! If you send a request to 3 mirror servers and only care about the fastest one that replies first, use 'anyOf()' — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 17: Asynchronous Exception Resilience: exceptionally(), handle() & whenComplete() (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.CompletableFuture;\r
\r
public class AsyncExceptionResiliencePipelineCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 17: ASYNC EXCEPTION HANDLING & RESILIENCE (CAPSTONE) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. ASYNC STAGE WITH AN INTENTIONAL NETWORK ERROR:\r
        CompletableFuture<String> failingApiFuture = CompletableFuture.supplyAsync(() -> {\r
            System.out.println("  [Step 1] Contacting Primary Gateway...");\r
            if (true) throw new RuntimeException("503 Gateway Unavailable: Barrackpore Central Server");\r
            return "Primary Payload";\r
        });\r
\r
        // 2. exceptionally(fn): Catches exceptions and returns a safe fallback default:\r
        CompletableFuture<String> resilientFallback = failingApiFuture.exceptionally(ex -> {\r
            System.err.println("  [exceptionally Handler] Caught error: " + ex.getMessage());\r
            return "FALLBACK-BACKUP-PAYLOAD-₹0.00"; // Safe graceful fallback!\r
        });\r
\r
        System.out.println(">>> 1. Result after exceptionally() fallback: " + resilientFallback.join());\r
\r
        // 3. handle(BiFunction<Result, Throwable, R>): Inspects BOTH success and error in ONE step:\r
        CompletableFuture<String> universalHandler = CompletableFuture.supplyAsync(() -> 100 / 2)\r
                .handle((result, error) -> {\r
                    if (error != null) {\r
                        return "Calculation Failed: " + error.getMessage();\r
                    } else {\r
                        return "Calculation Succeeded: Result = ₹" + result;\r
                    }\r
                });\r
\r
        System.out.println(">>> 2. Result from universal handle(): " + universalHandler.join());\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" 🎉 MODULE 008_007 EXECUTORS & COMPLETABLEFUTURE 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 17: Async Exception Resilience Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 008_007 GRAND SUMMARY:\r
   - 'new Thread()' anti-pattern: Stack memory allocation, 0 reuse, OOM crashes.\r
   - Executor Framework: Decouples Task (Runnable/Callable) from Execution (Pool).\r
   - Executors traps: Unbounded queues & thread explosions (OOM).\r
   - Custom ThreadPoolExecutor: 7 parameters + CallerRunsPolicy backpressure.\r
   - Graceful 2-Phase Shutdown: shutdown() → await() → shutdownNow().\r
   - Future<T>: Bounded 'get(timeout)' to enforce SLAs.\r
   - CompletableFuture: Non-blocking reactive async pipelines.\r
   - Operators: supplyAsync, runAsync, thenApply, thenAccept, thenRun.\r
   - Composition: thenCompose (flatMap) & thenCombine (parallel zip).\r
   - Multi-Future: allOf() (Scatter-Gather) & anyOf() (Fastest responder).\r
   - Resilience: exceptionally() fallbacks & handle() bi-directional recovery.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Compare 'exceptionally()', 'handle()', and 'whenComplete()' for asynchronous exception handling in CompletableFuture.",shortAnswer:"1. 'exceptionally(Function<Throwable, T> fallback)': Triggered ONLY if an exception occurs in the upstream pipeline, allowing you to return a fallback value or recover gracefully. 2. 'handle(BiFunction<T, Throwable, R> fn)': ALWAYS invoked regardless of success or failure. Receives both the result (if successful) and the throwable (if failed), allowing transformation or recovery into a new type R. 3. 'whenComplete(BiConsumer<T, Throwable> action)': ALWAYS invoked for side-effects (e.g. logging or cleaning resources) without modifying the result or exception passed downstream.",explanation:"Grand architectural capstone of Module 008_007.",hint:"exceptionally provides fallback on error; handle transforms/recovers from both result and error; whenComplete executes side-effects without altering values.",level:"Advanced",codeExample:"future.exceptionally(ex → fallbackValue).handle((res, err) → format(res, err));"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 17"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Async Resilience Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Asynchronous Exception Resilience: ",e.jsx("code",{className:"text-rose-400 font-mono",children:"exceptionally()"}),", ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"handle()"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"whenComplete()"})," (Capstone)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Synthesize resilient reactive systems: intercepting asynchronous pipeline exceptions, providing fallback recovery payloads with ",e.jsx("code",{className:"text-rose-300 font-mono",children:"exceptionally()"}),", and managing bi-directional execution flows with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"handle()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"AsyncExceptionResiliencePipelineCapstoneDemo.java",highlightLines:[7,10,14,15,21,22,23,29,30,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Async Exception Resilience FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 008_007 Topic 17: Async Resilience Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic17_async_resilience_capstone_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 008_007! You have mastered enterprise thread pool engineering, custom ThreadPoolExecutor tuning, 2-phase shutdowns, Future SLA timeouts, CompletableFuture async chains, and resilient error recovery pipelines! — Sukanta Hui"})]})}const T=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));export{C as T,A as a,T as b};
