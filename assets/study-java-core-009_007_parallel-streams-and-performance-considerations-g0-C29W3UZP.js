import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as r}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 009_007: Parallel Streams & Performance Considerations\r
 * Topic 0: What are Parallel Streams? Multi-Core ForkJoin Processing\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.parallel;\r
\r
import java.util.List;\r
\r
public class WhatAreParallelStreamsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT ARE PARALLEL STREAMS? - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentRoster = List.of(\r
            "Swadeep Paul", "Tuhina Das", "Abhronila Das", "Debangshu Mukherjee",\r
            "Priya Sharma", "Anish Dey", "Rahul Roy", "Sneha Sen"\r
        );\r
\r
        // 1. Sequential Stream: Executed by the main thread exclusively\r
        System.out.println(">>> 1. Sequential Stream Execution (Single Thread):");\r
        studentRoster.stream()\r
            .forEach(name -> System.out.println("   [Thread: " + Thread.currentThread().getName() + "] Processing: " + name));\r
\r
        // 2. Parallel Stream: Automatically distributed across CPU cores\r
        System.out.println("\\n>>> 2. Parallel Stream Execution (Multi-Threaded ForkJoinPool):");\r
        studentRoster.parallelStream()\r
            .forEach(name -> System.out.println("   [Thread: " + Thread.currentThread().getName() + "] Processing: " + name));\r
\r
        System.out.println("\\n>>> HOW PARALLEL STREAMS WORK UNDER THE HOOD:");\r
        System.out.println("  1. Splitting: Source Spliterator recursively divides dataset into halves.");\r
        System.out.println("  2. Forking: Each chunk is submitted as a task to ForkJoinPool.commonPool().");\r
        System.out.println("  3. Joining: Partial results are combined recursively using combiner functions.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,l=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_007: Parallel Streams & Performance Considerations\r
Topic 0: What are Parallel Streams\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A PARALLEL STREAM:\r
   - A stream that executes pipeline operations concurrently across multiple CPU threads.\r
   - Divides the stream into multiple substreams using 'java.util.Spliterator'.\r
   - Executes substreams on worker threads managed by 'ForkJoinPool.commonPool()'.\r
\r
2. RECURSIVE DIVIDE-AND-CONQUER:\r
   - Step 1: Split (Spliterator.trySplit()).\r
   - Step 2: Compute in parallel (Worker threads in CommonPool).\r
   - Step 3: Combine / Join (Collector.combiner() or reduce combiner).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,s=[{question:"What underlying thread pool executes parallel stream operations in Java?",shortAnswer:"The global, JVM-wide java.util.concurrent.ForkJoinPool.commonPool(), which is shared across all parallel streams and CompletableFutures in the application.",explanation:"By default, the common pool size equals the number of available CPU cores minus one.",hint:"ForkJoinPool.commonPool()",level:"Beginner",codeExample:"ForkJoinPool pool = ForkJoinPool.commonPool();"},{question:"How does a parallel stream divide its data source across worker threads?",shortAnswer:"It uses the source's Spliterator.trySplit() method to recursively partition the data into two halves until the chunks reach a threshold suitable for individual worker threads.",explanation:"Array-backed collections split with O(1) efficiency, while linked structures split poorly with O(N) cost.",hint:"Recursively partitions data using Spliterator.trySplit().",level:"Intermediate",codeExample:"Spliterator<T> split = spliterator.trySplit();"}];function i(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_007 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Parallel Streams & Performance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What are ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Parallel Streams"}),"? Multi-Core Data Splitting"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Harnessing all CPU cores with one method call: automatic divide-and-conquer recursive splitting via Spliterator across ForkJoinPool worker threads."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:o,title:"WhatAreParallelStreamsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Parallel Streams FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:l,title:"Module 009_007 Topic 0: What are Parallel Streams",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_007_topic0_what_are_parallel_streams_note.txt"})}),e.jsx(n,{note:"Turning a sequential stream into a multi-core powerhouse is as easy as typing .parallel()! But remember: with great power comes great responsibility — parallelism is NOT free! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_007: Parallel Streams & Performance Considerations\r
 * Topic 1: Creating Parallel Streams & Dynamic Switching (.parallel vs .sequential)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.parallel;\r
\r
import java.util.List;\r
import java.util.stream.IntStream;\r
\r
public class CreatingParallelStreamsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: CREATING PARALLEL STREAMS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> branches = List.of("Barrackpore", "Naihati", "Shyamnagar", "Ichapur");\r
\r
        // 1. Direct from Collection: collection.parallelStream()\r
        System.out.println("1. From collection.parallelStream():");\r
        branches.parallelStream().forEach(b -> System.out.println("   - " + b + " [" + Thread.currentThread().getName() + "]"));\r
\r
        // 2. Converting existing stream: stream.parallel()\r
        System.out.println("\\n2. From IntStream.range().parallel():");\r
        int sum = IntStream.rangeClosed(1, 1000)\r
            .parallel() // Converts to parallel mode\r
            .sum();\r
        System.out.println("   Sum of 1..1000: " + sum);\r
\r
        // 3. Checking Stream Mode via isParallel()\r
        var stream = branches.stream().parallel();\r
        System.out.println("\\n3. Is stream parallel? " + stream.isParallel());\r
\r
        // 4. THE LAST CALL WINS RULE:\r
        // You CANNOT run half a pipeline in parallel and the other half sequentially!\r
        System.out.println("\\n4. Testing 'Last Call Wins':");\r
        branches.stream()\r
            .parallel()\r
            .filter(s -> true)\r
            .sequential() // Overrides previous parallel() call!\r
            .forEach(b -> System.out.println("   - " + b + " [" + Thread.currentThread().getName() + "]"));\r
\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_007: Parallel Streams & Performance Considerations\r
Topic 1: Creating Parallel Streams\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WAYS TO CREATE PARALLEL STREAMS:\r
   - 'Collection.parallelStream()': Creates a parallel stream directly from any Collection.\r
   - 'BaseStream.parallel()': Converts any existing sequential stream into parallel mode.\r
   - 'BaseStream.sequential()': Converts any parallel stream back into sequential mode.\r
   - 'BaseStream.isParallel()': Returns boolean indicating whether stream is in parallel mode.\r
\r
2. CRITICAL RULE - LAST CALL WINS:\r
   - A stream pipeline does not execute stages in mixed modes.\r
   - The last call to '.parallel()' or '.sequential()' before the terminal operation sets\r
     the execution mode for the ENTIRE pipeline.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,d=[{question:"Can a stream execute intermediate filter() operations in parallel and subsequent map() operations sequentially?",shortAnswer:"No. A stream pipeline is unified and executes in exactly one mode (either 100% sequential or 100% parallel). The last call to .parallel() or .sequential() controls the entire pipeline.",explanation:"The JVM does not support mixed-mode pipeline stages.",hint:"The last call to parallel() or sequential() sets the mode for the whole stream.",level:"Intermediate",codeExample:"stream.parallel().filter(...).sequential().map(...); // Entire pipeline runs sequentially!"},{question:"How do you check at runtime whether a Stream instance is currently configured for parallel execution?",shortAnswer:"By calling the isParallel() boolean method on the Stream instance.",explanation:"Returns true if the terminal operation would execute in parallel.",hint:"stream.isParallel()",level:"Beginner",codeExample:"if (stream.isParallel()) { System.out.println('Parallel mode active'); }"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_007 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Parallel Streams & Performance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creating Parallel Streams: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"parallelStream()"})," vs ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"stream().parallel()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Switching execution modes dynamically: collection.parallelStream(), stream.parallel(), stream.sequential(), and why the last mode call wins."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:c,title:"CreatingParallelStreamsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Parallel Streams FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:m,title:"Module 009_007 Topic 1: Creating Parallel Streams",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_007_topic1_creating_parallel_streams_note.txt"})}),e.jsx(n,{note:"A stream is either completely sequential OR completely parallel! If you write stream.parallel().filter(...).sequential(), the ENTIRE pipeline executes sequentially because the last call wins! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 009_007: Parallel Streams & Performance Considerations\r
 * Topic 2: ForkJoinPool.commonPool() Architecture & Thread Count\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.parallel;\r
\r
import java.util.concurrent.ForkJoinPool;\r
import java.util.stream.IntStream;\r
\r
public class ForkJoinPoolCommonEngineDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: FORKJOINPOOL.COMMONPOOL() - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Inspecting the JVM Hardware & Common Pool Characteristics\r
        int availableProcessors = Runtime.getRuntime().availableProcessors();\r
        ForkJoinPool commonPool = ForkJoinPool.commonPool();\r
\r
        System.out.println(">>> JVM HARDWARE & FORKJOINPOOL SPECS:");\r
        System.out.println("  - Available Hardware CPU Cores : " + availableProcessors);\r
        System.out.println("  - CommonPool Parallelism Level : " + commonPool.getParallelism());\r
        System.out.println("  - CommonPool Pool Size         : " + commonPool.getPoolSize());\r
        System.out.println("  - Formula                      : Parallelism = (Hardware Cores - 1)");\r
        System.out.println("  - Note: The submitting thread (main) also participates in work!\\n");\r
\r
        // 2. Parallel Stream in Action across CommonPool Worker Threads\r
        System.out.println(">>> 2. Worker Threads participating in IntStream processing:");\r
        IntStream.rangeClosed(1, 10).parallel().forEach(n -> {\r
            System.out.println("   [Task " + n + "] Handled by: " + Thread.currentThread().getName());\r
        });\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_007: Parallel Streams & Performance Considerations\r
Topic 2: ForkJoinPool.commonPool() Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMMON POOL SIZING FORMULA:\r
   - Default Parallelism = 'Runtime.getRuntime().availableProcessors() - 1'.\r
   - Why minus 1? Because the calling/submitting thread (e.g. main) also participates\r
     in task execution, bringing the total active threads equal to available cores.\r
\r
2. GLOBAL SHARED RESOURCE CHARACTERISTIC:\r
   - 'ForkJoinPool.commonPool()' is a single shared JVM-wide singleton.\r
   - Used simultaneously by:\r
     * All 'collection.parallelStream()' calls.\r
     * All 'CompletableFuture.supplyAsync()' calls without custom executor.\r
   - Golden Rule: Do NOT block threads in the common pool with database calls or HTTP requests.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"Why is the default parallelism level of ForkJoinPool.commonPool() equal to (availableProcessors - 1)?",shortAnswer:"Because the thread that initiates the parallel stream operation (the caller thread, e.g. main) also actively executes work tasks alongside the worker threads, utilizing all CPU cores fully without oversubscribing.",explanation:"1 caller thread + (N - 1) worker threads = N threads for N cores.",hint:"The calling thread participates in executing stream tasks.",level:"Intermediate",codeExample:"ForkJoinPool.commonPool().getParallelism() === Runtime.getRuntime().availableProcessors() - 1"},{question:"What is the primary danger of running blocking network I/O inside a parallel stream?",shortAnswer:"Blocking I/O will cause all worker threads in the shared ForkJoinPool.commonPool() to freeze waiting for responses, starving all other parallel streams and async tasks across the entire JVM application.",explanation:"Use dedicated ThreadPoolExecutors or Java 21 Virtual Threads for blocking I/O.",hint:"Starves the shared JVM-wide common pool.",level:"Advanced",codeExample:"// BAD: Blocks common pool threads!\\nlist.parallelStream().map(url → httpGet(url));"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_007 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Parallel Streams & Performance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Underlying Engine: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ForkJoinPool.commonPool()"})," Architecture"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understanding the execution runtime: worker threads, core sizing formula (CPU cores - 1), and the shared global resource model."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:p,title:"ForkJoinPoolCommonEngineDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Parallel Streams FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 009_007 Topic 2: ForkJoinPool.commonPool() Engine",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_007_topic2_forkjoinpool_commonpool_engine_note.txt"})}),e.jsx(n,{note:"Because ForkJoinPool.commonPool() is shared across your ENTIRE JVM application, never run blocking I/O or sleep calls inside a parallel stream; doing so starves other parts of your server! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 009_007: Parallel Streams & Performance Considerations\r
 * Topic 3: The Work-Stealing Algorithm in ForkJoinPool\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.parallel;\r
\r
import java.util.concurrent.ForkJoinPool;\r
import java.util.concurrent.RecursiveTask;\r
\r
public class WorkStealingAlgorithmDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: WORK-STEALING ALGORITHM - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> HOW WORK-STEALING PREVENTS IDLE CPU CORES:");\r
        System.out.println("  1. Each worker thread maintains its own private Double-Ended Queue (Deque).");\r
        System.out.println("  2. The owning thread pushes and pops sub-tasks from the HEAD (LIFO order - cache friendly).");\r
        System.out.println("  3. When an idle thread runs out of work, it becomes a 'Thief'.");\r
        System.out.println("  4. The Thief STEALS tasks from the TAIL of another busy thread's Deque (FIFO order).");\r
        System.out.println("  5. Result: Minimal lock contention and automatic dynamic load balancing!\\n");\r
\r
        int[] array = new int[10_000];\r
        for (int i = 0; i < array.length; i++) array[i] = 1;\r
\r
        ForkJoinPool pool = ForkJoinPool.commonPool();\r
        SumTask rootTask = new SumTask(array, 0, array.length);\r
        int totalSum = pool.invoke(rootTask);\r
\r
        System.out.println(">>> ForkJoin Recursive Sum computed: " + totalSum);\r
        System.out.println("==========================================================================");\r
    }\r
\r
    static class SumTask extends RecursiveTask<Integer> {\r
        private static final int THRESHOLD = 1000;\r
        private final int[] arr;\r
        private final int start, end;\r
\r
        public SumTask(int[] arr, int start, int end) {\r
            this.arr = arr;\r
            this.start = start;\r
            this.end = end;\r
        }\r
\r
        @Override\r
        protected Integer compute() {\r
            if (end - start <= THRESHOLD) {\r
                int sum = 0;\r
                for (int i = start; i < end; i++) sum += arr[i];\r
                return sum;\r
            } else {\r
                int mid = start + (end - start) / 2;\r
                SumTask left = new SumTask(arr, start, mid);\r
                SumTask right = new SumTask(arr, mid, end);\r
                left.fork(); // Async submit\r
                return right.compute() + left.join(); // Compute right synchronously & join left\r
            }\r
        }\r
    }\r
}\r
`,P=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_007: Parallel Streams & Performance Considerations\r
Topic 3: The Work-Stealing Algorithm\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WORK-STEALING DEQUE ARCHITECTURE:\r
   - Each worker thread owns a double-ended queue (Deque).\r
   - Head access (Owner): Pushes new subtasks and pops tasks in LIFO order (Last-In, First-Out).\r
     LIFO maximizes CPU cache warmth on recent subproblems.\r
   - Tail access (Thief): Idle worker threads steal from the TAIL in FIFO order (First-In, First-Out).\r
     FIFO steals the largest available chunks of work.\r
\r
2. CONTENTION REDUCTION:\r
   - Because the owner works at the Head and thieves steal from the Tail, lock synchronization\r
     and thread contention are minimized.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"Why do worker threads steal tasks from the TAIL of another thread's deque rather than the HEAD?",shortAnswer:"1. It minimizes thread contention with the owner thread (which operates at the Head). 2. Tasks near the Tail represent larger, coarser-grained subtrees created earlier in the recursion, so stealing them provides more substantial work chunks.",explanation:"Stealing large chunks reduces the total number of steals needed.",hint:"Reduces lock contention with owner and steals larger chunks of work.",level:"Advanced",codeExample:"Owner operates at Head (LIFO); Stealers take from Tail (FIFO)."},{question:"What is the primary benefit of the work-stealing algorithm over fixed task distribution?",shortAnswer:"It provides dynamic load balancing, ensuring that no CPU cores sit idle when different tasks take unequal amounts of time to complete.",explanation:"Fixed partitioning fails when tasks have variable execution times.",hint:"Dynamic load balancing prevents idle CPU cores.",level:"Intermediate",codeExample:"ForkJoinPool worker automatically steals tasks when its local queue is empty."}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_007 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Parallel Streams & Performance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Understanding the ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Work-Stealing Algorithm"})," in ForkJoinPool"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Deconstructing dynamic load balancing: double-ended work queues (Deques), LIFO thread execution, and FIFO work stealing."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:S,title:"WorkStealingAlgorithmDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Parallel Streams FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:P,title:"Module 009_007 Topic 3: Work-Stealing Algorithm",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_007_topic3_work_stealing_algorithm_note.txt"})}),e.jsx(n,{note:"Work stealing prevents CPU cores from sitting idle: if Thread A finishes its assigned tasks early while Thread B is overloaded, Thread A reaches into the tail of Thread B's queue and steals work to keep all cores at 100% efficiency! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),k=`/**\r
 * Java Core Tutorial - Module 009_007: Parallel Streams & Performance Considerations\r
 * Topic 4: Configuring Common Pool Parallelism & Custom ForkJoinPool Execution\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.parallel;\r
\r
import java.util.List;\r
import java.util.concurrent.ExecutionException;\r
import java.util.concurrent.ForkJoinPool;\r
import java.util.stream.IntStream;\r
\r
public class ConfiguringPoolParallelismDemo {\r
\r
    public static void main(String[] args) throws ExecutionException, InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: PARALLELISM CONFIGURATION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. System Property for JVM-wide CommonPool Parallelism:\r
        // System.setProperty("java.util.concurrent.ForkJoinPool.common.parallelism", "8");\r
        // Must be set BEFORE ForkJoinPool.commonPool() is initialized.\r
        System.out.println("1. Current CommonPool Parallelism: " + ForkJoinPool.commonPool().getParallelism());\r
\r
        // 2. Running a Parallel Stream inside an Isolated Custom ForkJoinPool\r
        // This isolates the parallel stream so it does NOT interfere with the global commonPool!\r
        int customThreads = 3;\r
        ForkJoinPool customPool = new ForkJoinPool(customThreads);\r
\r
        System.out.println("\\n2. Submitting Parallel Stream to Isolated Custom ForkJoinPool (" + customThreads + " threads):");\r
        List<String> studentList = List.of("Swadeep", "Tuhina", "Abhronila", "Debangshu", "Priya", "Anish");\r
\r
        customPool.submit(() -> {\r
            studentList.parallelStream().forEach(name -> {\r
                System.out.println("   [Thread: " + Thread.currentThread().getName() + "] Processing: " + name);\r
            });\r
        }).get(); // Block until complete\r
\r
        customPool.shutdown();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_007: Parallel Streams & Performance Considerations\r
Topic 4: Configuring Pool Parallelism\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JVM SYSTEM PROPERTY CONFIGURATION:\r
   - Command-line flag: '-Djava.util.concurrent.ForkJoinPool.common.parallelism=8'.\r
   - Changes the parallelism level across all components sharing the common pool.\r
   - Must be configured at JVM startup.\r
\r
2. RUNNING IN A CUSTOM FORKJOINPOOL:\r
   - Pattern:\r
     'ForkJoinPool customPool = new ForkJoinPool(4);'\r
     'customPool.submit(() → list.parallelStream().forEach(...)).get();'\r
   - Isolates CPU-heavy or sensitive batch pipelines from starving global application threads.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,T=[{question:"How can you run a parallel stream in an isolated custom ForkJoinPool instead of the shared commonPool?",shortAnswer:"By wrapping the stream execution inside a Callable or Runnable submitted to the custom ForkJoinPool: customPool.submit(() → list.parallelStream().collect(...)).get().",explanation:"When a parallel stream is initiated from a thread belonging to a ForkJoinPool, it uses that pool rather than the common pool.",hint:"Submit the stream inside customPool.submit(() → stream...).get().",level:"Advanced",codeExample:"new ForkJoinPool(4).submit(() → list.parallelStream().forEach(x → ...)).get();"},{question:"Can you change the parallelism level of ForkJoinPool.commonPool() at runtime after it has started?",shortAnswer:"No. The common pool's size is determined and locked during static initialization of the ForkJoinPool class. Setting System.setProperty after initialization has no effect.",explanation:"Must be passed as a JVM startup parameter -Djava.util.concurrent.ForkJoinPool.common.parallelism=N.",hint:"No, must be set via JVM startup argument before static initialization.",level:"Intermediate",codeExample:"-Djava.util.concurrent.ForkJoinPool.common.parallelism=4"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_007 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Parallel Streams & Performance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Configuring ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Common Pool Parallelism"})," & Custom ForkJoinPool Execution"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Managing global parallelism settings: JVM system properties and executing parallel streams inside isolated custom ForkJoinPools."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:k,title:"ConfiguringPoolParallelismDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Parallel Streams FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 009_007 Topic 4: Configuring Pool Parallelism",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_007_topic4_configuring_pool_parallelism_note.txt"})}),e.jsx(n,{note:"To prevent parallel streams from hogging the global common pool, you can submit your parallel stream inside a custom ForkJoinPool(4).submit(() → stream.parallel()...).get()! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{E as T,j as a,N as b,O as c,I as d};
