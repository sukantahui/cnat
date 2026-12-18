import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as a,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 009_007: Parallel Streams & Performance Considerations\r
 * Topic 5: The NQ Model for Parallel Stream Viability (N * Q > 10,000)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.parallel;\r
\r
import java.util.stream.IntStream;\r
\r
public class NQPerformanceModelDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: THE NQ PERFORMANCE MODEL - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE NQ FORMULA EXPLAINED:");\r
        System.out.println("  - N = Number of elements in the stream.");\r
        System.out.println("  - Q = Computational cost (CPU cycles) per element.");\r
        System.out.println("  - Threshold: N * Q > 10,000 &rarr; Parallel stream is likely faster.");\r
        System.out.println("  - Threshold: N * Q < 10,000 &rarr; Sequential stream is faster (Thread overhead dominates!)\\n");\r
\r
        // Scenario 1: High N (N = 1,000,000), Low Q (Simple addition) -> N * Q ~ 1,000,000 (BENEFITS FROM PARALLEL)\r
        int N1 = 1_000_000;\r
        long start = System.currentTimeMillis();\r
        long sumSeq = IntStream.rangeClosed(1, N1).sum();\r
        long seqTime = System.currentTimeMillis() - start;\r
\r
        start = System.currentTimeMillis();\r
        long sumPar = IntStream.rangeClosed(1, N1).parallel().sum();\r
        long parTime = System.currentTimeMillis() - start;\r
\r
        System.out.println(">>> SCENARIO 1 (N = 1,000,000, Low Q):");\r
        System.out.println("  - Sequential Time : " + seqTime + " ms");\r
        System.out.println("  - Parallel Time   : " + parTime + " ms");\r
\r
        // Scenario 2: Low N (N = 10), High Q (Cryptographic/Mathematical hashing)\r
        System.out.println("\\n>>> SCENARIO 2 (Low N, High Q per element):");\r
        System.out.println("  - Heavy matrix operations or bcrypt hashing on 20 items yields massive parallel speedups!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,l=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_007: Parallel Streams & Performance Considerations\r
Topic 5: The NQ Performance Model\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE NQ RULE (By Brian Goetz, Java Language Architect):\r
   - 'N' = Total number of data elements in the stream.\r
   - 'Q' = Approximate number of CPU instructions required to process each element.\r
   - Total Computation Work = 'N * Q'.\r
\r
2. HEURISTIC THRESHOLD:\r
   - When 'N * Q > 10,000', parallel speedup generally outweighs ForkJoinPool splitting\r
     and merging overhead.\r
   - When 'N * Q < 10,000', sequential execution is almost always faster.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,i=[{question:"What does the NQ model measure in Java Stream performance?",shortAnswer:"It measures total computational volume by multiplying element count N with the CPU cost per element Q. If N*Q exceeds ~10,000, parallel execution is likely to yield performance gains over sequential execution.",explanation:"Helps developers decide objectively whether to call .parallel().",hint:"N = element count, Q = CPU work per element; N * Q > 10,000.",level:"Intermediate",codeExample:"N = 100_000, Q = simple filter → N*Q = 100,000 > 10,000 (Parallel is viable)"},{question:"Why can small datasets (e.g. N = 50) run slower with parallel streams?",shortAnswer:"Because the fixed overhead of thread scheduling, Spliterator task splitting, task queue insertion, context switching, and merging partial results exceeds the tiny sequential compute time.",explanation:"Parallelism has a non-zero startup and coordination cost.",hint:"Thread creation, scheduling, and result merging overhead exceeds sequential compute time.",level:"Beginner",codeExample:"List.of(1, 2, 3, 4, 5).parallelStream().map(x → x * 2).toList(); // Slower than sequential!"}];function o(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_007 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Parallel Streams & Performance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"NQ Model"})," for Parallel Stream Viability: N × Q Rule"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Brian Goetz's performance metric: multiplying element count N by computational cost Q to determine when parallelization is profitable."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"NQPerformanceModelDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Parallel Streams FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:l,title:"Module 009_007 Topic 5: The NQ Performance Model",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_007_topic5_nq_performance_model_note.txt"})}),e.jsx(n,{note:"The NQ Model is the golden rule of parallel streams: N is the number of elements, and Q is the CPU work per element. If N * Q > 10,000, parallel streams will speed up your code. If N * Q is small, parallel streams will actually SLOW YOU DOWN! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:o},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 009_007: Parallel Streams & Performance Considerations\r
 * Topic 6: When Parallel Streams Excel - Optimal Performance Criteria\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.parallel;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
import java.util.concurrent.ThreadLocalRandom;\r
\r
public class WhenParallelStreamsExcelDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: WHEN PARALLEL STREAMS EXCEL - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        int dataSize = 2_000_000;\r
        List<Double> transactionAmounts = new ArrayList<>(dataSize);\r
        for (int i = 0; i < dataSize; i++) {\r
            transactionAmounts.add(ThreadLocalRandom.current().nextDouble(100.0, 50_000.0));\r
        }\r
\r
        System.out.println(">>> BENCHMARKING 2,000,000 TAX CALCULATIONS (ArrayList source):");\r
\r
        // 1. Sequential Calculation\r
        long startSeq = System.currentTimeMillis();\r
        double seqTotalTax = transactionAmounts.stream()\r
            .mapToDouble(amt -> calculateGstTax(amt))\r
            .sum();\r
        long seqDuration = System.currentTimeMillis() - startSeq;\r
        System.out.println("  1. Sequential Duration: " + seqDuration + " ms (Total: ₹" + String.format("%.2f", seqTotalTax) + ")");\r
\r
        // 2. Parallel Calculation\r
        long startPar = System.currentTimeMillis();\r
        double parTotalTax = transactionAmounts.parallelStream()\r
            .mapToDouble(amt -> calculateGstTax(amt))\r
            .sum();\r
        long parDuration = System.currentTimeMillis() - startPar;\r
        System.out.println("  2. Parallel Duration  : " + parDuration + " ms (Total: ₹" + String.format("%.2f", parTotalTax) + ")");\r
\r
        double speedup = (double) seqDuration / Math.max(parDuration, 1);\r
        System.out.println("  --> Multi-Core Speedup Factor: " + String.format("%.2f", speedup) + "x faster!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    static double calculateGstTax(double amount) {\r
        // Simulating moderate CPU-bound financial calculations\r
        double tax = amount * 0.18;\r
        for (int i = 0; i < 50; i++) {\r
            tax = Math.sqrt(tax * tax + 1.0);\r
        }\r
        return tax;\r
    }\r
}\r
`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_007: Parallel Streams & Performance Considerations\r
Topic 6: When Parallel Streams Excel\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE THREE PILLARS OF PARALLEL STREAM EXCELLENCE:\r
   A. SOURCE SPLITABILITY:\r
      - Best: 'ArrayList', 'int[]', 'IntStream.rangeClosed()', 'HashSet'.\r
      - Spliterators can partition these in O(1) time with zero memory copy.\r
\r
   B. HIGH COMPUTATIONAL DENSITY (High Q):\r
      - Math, cryptography, image processing, complex filtering, regex parsing.\r
\r
   C. PURE FUNCTIONAL STATE (Zero Contention):\r
      - No 'synchronized' blocks, no Atomic variables, no shared mutable collections.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,d=[{question:"Why does ArrayList split much better in parallel streams than LinkedList?",shortAnswer:"ArrayList is backed by an indexed array where Spliterator.trySplit() computes mid = (start + end)/2 in O(1) time. LinkedList requires traversing N/2 node pointers sequentially just to find the split midpoint.",explanation:"O(1) index splitting vs O(N) pointer traversal.",hint:"ArrayList splits in O(1) by index; LinkedList requires O(N) pointer traversal.",level:"Intermediate",codeExample:"ArrayList: O(1) split; LinkedList: O(N) split."},{question:"What characteristics describe the ideal workload for parallel streams?",shortAnswer:"Large datasets (N > 10,000) stored in array-backed sources, performing CPU-intensive computations without blocking I/O, lock contention, or shared mutable state.",explanation:"Maximizes multi-core scaling efficiency.",hint:"Large N, array source, CPU-bound, stateless.",level:"Beginner",codeExample:"IntStream.rangeClosed(1, 1_000_000).parallel().map(this::cpuHeavyMath).sum();"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_007 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Parallel Streams & Performance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["When Parallel Streams ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Excel"}),": High N, High Q & Splittable Sources"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The golden formula for multi-core speedup: large datasets, CPU-bound computations, and O(1) random-access Spliterators (ArrayList, IntStream)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"WhenParallelStreamsExcelDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Parallel Streams FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:c,title:"Module 009_007 Topic 6: When Parallel Streams Excel",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_007_topic6_when_parallel_streams_excel_note.txt"})}),e.jsx(n,{note:"Parallel streams give near 100% linear speedup when three conditions are met: 1) Data is in an ArrayList or IntStream, 2) Data volume is large, and 3) The work is pure CPU math with NO locks or I/O! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 009_007: Parallel Streams & Performance Considerations\r
 * Topic 7: When Parallel Streams Fail & Hurt Performance - The 5 Anti-Patterns\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.parallel;\r
\r
import java.util.LinkedList;\r
import java.util.List;\r
import java.util.stream.Stream;\r
\r
public class ParallelStreamAntiPatternsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: PARALLEL STREAM ANTI-PATTERNS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 5 MAJOR PARALLEL STREAM PERFORMANCE KILLERS:");\r
        System.out.println("  1. Poor Data Splitting (e.g. LinkedList, Stream.iterate)");\r
        System.out.println("  2. Object Boxing & Unboxing Overhead (Stream<Integer> vs IntStream)");\r
        System.out.println("  3. Blocking I/O & Thread Starvation in commonPool");\r
        System.out.println("  4. Small Dataset Overhead (Splitting cost > compute cost)");\r
        System.out.println("  5. Shared Mutable State & Lock Contention (AtomicLong, synchronized)\\n");\r
\r
        // Demonstration: Stream.iterate without bound splits TERRIBLY in parallel!\r
        System.out.println(">>> Anti-Pattern Demo: Stream.iterate() in parallel:");\r
        long startSeq = System.currentTimeMillis();\r
        long seqSum = Stream.iterate(1L, n -> n + 1).limit(1_000_000).reduce(0L, Long::sum);\r
        long seqTime = System.currentTimeMillis() - startSeq;\r
\r
        long startPar = System.currentTimeMillis();\r
        long parSum = Stream.iterate(1L, n -> n + 1).parallel().limit(1_000_000).reduce(0L, Long::sum);\r
        long parTime = System.currentTimeMillis() - startPar;\r
\r
        System.out.println("  - Stream.iterate SEQUENTIAL : " + seqTime + " ms");\r
        System.out.println("  - Stream.iterate PARALLEL   : " + parTime + " ms (DRAMATICALLY SLOWER due to sequential dependency!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_007: Parallel Streams & Performance Considerations\r
Topic 7: Parallel Stream Anti-Patterns\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 5 PARALLEL PERFORMANCE ANTI-PATTERNS:\r
   1. POOR SPLITTERS:\r
      - 'LinkedList', 'Stream.iterate()', 'BufferedReader.lines()'.\r
      - Cannot be split into equal chunks without scanning nodes.\r
   2. BOXING OVERHEAD:\r
      - 'Stream<Integer>' forces millions of heap allocations, cache misses, and GC pressure.\r
   3. BLOCKING I/O:\r
      - Stalls ForkJoinPool worker threads, causing CPU underutilization.\r
   4. TRIVIAL N:\r
      - Small collections (N < 1,000) waste more time on thread orchestration than compute.\r
   5. LOCK CONTENTION / STATEFUL BARRIERS:\r
      - Using 'AtomicInteger', 'ConcurrentHashMap', or 'sorted()' / 'distinct()' in parallel.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,h=[{question:"Why does Stream.iterate(1, n → n + 1).parallel() perform so poorly?",shortAnswer:"Because Stream.iterate computes each element sequentially based on the previous element (f(prev)), making it impossible to know where to split the sequence in advance without computing earlier elements first.",explanation:"Use LongStream.rangeClosed(1, N).parallel() instead, which splits instantly in O(1).",hint:"Each element depends on the previous one, preventing O(1) splitting.",level:"Intermediate",codeExample:"// BAD:\\nStream.iterate(1, n → n + 1).parallel()\\n// GOOD:\\nIntStream.rangeClosed(1, 1_000_000).parallel()"},{question:"How does excessive boxing/unboxing impact parallel stream performance?",shortAnswer:"Boxing creates millions of heap objects that cause CPU cache thrashing, pointer chasing, and garbage collection pauses, which often completely negates multi-core parallel gains.",explanation:"Always use primitive streams (IntStream, LongStream, DoubleStream) for numeric workloads.",hint:"Causes CPU cache misses and high garbage collection overhead.",level:"Intermediate",codeExample:"Stream<Integer> vs IntStream"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_007 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Parallel Streams & Performance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["When Parallel Streams ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"FAIL & Hurt Performance"}),": The 5 Anti-Patterns"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Diagnosing parallel bottlenecks: identifying the 5 major anti-patterns that make parallel streams drastically slower than sequential loops."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"ParallelStreamAntiPatternsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Parallel Streams FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:x,title:"Module 009_007 Topic 7: Parallel Stream Anti-Patterns",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_007_topic7_parallel_stream_anti_patterns_note.txt"})}),e.jsx(n,{note:"Never assume parallel is always faster! Parallel streams with LinkedList, boxing, or shared locks are often 5x to 10x SLOWER than simple for-loops! Always benchmark before putting .parallel() in production! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 009_007: Parallel Streams & Performance Considerations\r
 * Topic 8: Poorly Splittable Data Sources - LinkedList vs ArrayList Benchmark\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.parallel;\r
\r
import java.util.ArrayList;\r
import java.util.LinkedList;\r
import java.util.List;\r
\r
public class PoorlySplittableSourcesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: SPLITABILITY BENCHMARK (ARRAYLIST VS LINKEDLIST) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        int size = 500_000;\r
        List<Integer> arrayList = new ArrayList<>(size);\r
        List<Integer> linkedList = new LinkedList<>();\r
\r
        for (int i = 0; i < size; i++) {\r
            arrayList.add(i);\r
            linkedList.add(i);\r
        }\r
\r
        // 1. Benchmarking Parallel ArrayList (O(1) Splitability)\r
        long start = System.currentTimeMillis();\r
        long arrayListSum = arrayList.parallelStream().mapToLong(x -> x * 2L).sum();\r
        long arrayListDuration = System.currentTimeMillis() - start;\r
        System.out.println("1. ArrayList Parallel Duration : " + arrayListDuration + " ms (Sum: " + arrayListSum + ")");\r
\r
        // 2. Benchmarking Parallel LinkedList (O(N) Poor Splitability)\r
        start = System.currentTimeMillis();\r
        long linkedListSum = linkedList.parallelStream().mapToLong(x -> x * 2L).sum();\r
        long linkedListDuration = System.currentTimeMillis() - start;\r
        System.out.println("2. LinkedList Parallel Duration: " + linkedListDuration + " ms (Sum: " + linkedListSum + ")");\r
\r
        System.out.println("\\n>>> ARCHITECTURAL VERDICT:");\r
        System.out.println("  - ArrayList: Spliterator splits instantly at array midpoints.");\r
        System.out.println("  - LinkedList: Spliterator must traverse N/2 pointers sequentially, creating a massive bottleneck.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_007: Parallel Streams & Performance Considerations\r
Topic 8: Poorly Splittable Data Sources\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DATA SOURCE SPLITABILITY SPECTRUM:\r
   - EXCELLENT (O(1) Splitting, Known Exact Size):\r
     * 'ArrayList', 'int[]', 'IntStream.rangeClosed()', 'ArrayDeque'.\r
   - GOOD (O(1) or O(log N) Splitting, Tree balanced):\r
     * 'HashSet', 'TreeSet', 'ConcurrentHashMap.keySet()'.\r
   - POOR (O(N) Sequential Traversal Required):\r
     * 'LinkedList', 'Stream.iterate()', 'BufferedReader.lines()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"Why does LinkedList fail to deliver multi-core speedups in parallel streams?",shortAnswer:"Because LinkedList does not support index-based random access. The Spliterator must iterate sequentially through half the nodes just to find the split boundary, introducing severe CPU overhead that destroys parallelism.",explanation:"Array-backed collections split in O(1) arithmetic time.",hint:"Requires O(N) pointer traversal to find split points.",level:"Intermediate",codeExample:"ArrayList: mid = (start + end) / 2; LinkedList: traverse node.next N/2 times"},{question:"Which data source splits most efficiently for numeric stream pipelines?",shortAnswer:"IntStream.range() or IntStream.rangeClosed(), because it has zero heap memory footprint and calculates exact midpoint integer ranges in O(1) arithmetic operations.",explanation:"Produces maximum throughput in ForkJoinPool.",hint:"IntStream.rangeClosed()",level:"Beginner",codeExample:"IntStream.rangeClosed(1, 1_000_000).parallel().sum();"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_007 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Parallel Streams & Performance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Poorly Splittable Sources: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"LinkedList vs ArrayList"})," in Parallel Streams"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Data structure splitability benchmark: why array index bisecting (O(1)) crushes linked list node traversals (O(N)) in parallel pipelines."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"PoorlySplittableSourcesDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Parallel Streams FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 009_007 Topic 8: Poorly Splittable Sources",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_007_topic8_poorly_splittable_sources_note.txt"})}),e.jsx(n,{note:"ArrayList splits in O(1) time by simply calculating the midpoint index. LinkedList has to traverse every node one by one just to split! That is why parallel LinkedList is often much slower than sequential! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),L=`/**\r
 * Java Core Tutorial - Module 009_007: Parallel Streams & Performance Considerations\r
 * Topic 9: The Boxing Penalty - Stream<Integer> vs IntStream in Multi-Core Processing\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.parallel;\r
\r
import java.util.List;\r
import java.util.stream.IntStream;\r
import java.util.stream.Stream;\r
\r
public class BoxingPenaltyParallelDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: THE BOXING PENALTY IN PARALLEL STREAMS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        int size = 5_000_000;\r
        System.out.println(">>> BENCHMARKING 5,000,000 NUMERIC SUMMATIONS (PARALLEL):");\r
\r
        // 1. Primitive IntStream (Zero boxing, dense contiguous memory)\r
        long start = System.currentTimeMillis();\r
        long primitiveSum = IntStream.rangeClosed(1, size)\r
            .parallel()\r
            .mapToLong(x -> x)\r
            .sum();\r
        long primitiveTime = System.currentTimeMillis() - start;\r
        System.out.println("1. IntStream.rangeClosed() Parallel Time : " + primitiveTime + " ms (Sum: " + primitiveSum + ")");\r
\r
        // 2. Boxed Stream<Integer> (Millions of Heap Allocations & Pointer Dereferences)\r
        start = System.currentTimeMillis();\r
        long boxedSum = Stream.iterate(1, n -> n <= size, n -> n + 1)\r
            .parallel()\r
            .mapToLong(Integer::longValue)\r
            .sum();\r
        long boxedTime = System.currentTimeMillis() - start;\r
        System.out.println("2. Boxed Stream<Integer> Parallel Time   : " + boxedTime + " ms (Sum: " + boxedSum + ")");\r
\r
        System.out.println("\\n>>> LESSON:");\r
        System.out.println("  - Boxing introduces massive pointer-chasing and cache invalidation overhead across CPU cores!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,P=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_007: Parallel Streams & Performance Considerations\r
Topic 9: The Boxing Penalty in Parallel Streams\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY BOXING HURTS MULTI-CORE PERFORMANCE:\r
   - Cache Misses: Primitive arrays store contiguous values in high-speed CPU L1/L2/L3 cache.\r
     Boxed objects store 64-bit pointers to scattered heap locations (pointer chasing).\r
   - GC Pressure: Millions of temporary wrapper objects trigger GC pauses that stall worker threads.\r
   - Synchronization / Memory Bandwidth: Multiple CPU cores saturate the memory bus fetching scattered heap objects.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,N=[{question:"Why does auto-boxing degrade parallel stream performance more severely than sequential loops?",shortAnswer:"In parallel execution, multiple CPU cores concurrently dereference scattered heap pointers, causing extreme L1/L2 cache misses and saturating the hardware memory bus.",explanation:"Hardware memory bandwidth becomes the primary bottleneck rather than CPU calculation capacity.",hint:"Multiple CPU cores saturate memory bandwidth and trash CPU caches.",level:"Advanced",codeExample:"Stream<Integer> vs IntStream"},{question:"How can you eliminate boxing in a Stream pipeline that starts with objects but calculates numbers?",shortAnswer:"By using mapToInt(), mapToLong(), or mapToDouble() to immediately transition the pipeline into a specialized primitive stream.",explanation:"Transfers execution to unboxed primitive operations.",hint:"Use mapToInt(), mapToLong(), or mapToDouble().",level:"Beginner",codeExample:"students.parallelStream().mapToDouble(Student::getScore).sum();"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_007 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Parallel Streams & Performance"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Boxing Penalty: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Stream<Integer> vs IntStream"})," in Multi-Core Processing"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Measuring memory bandwidth bottlenecks: cache misses, pointer chasing, and garbage collection pressure caused by wrapper objects."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:L,title:"BoxingPenaltyParallelDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Parallel Streams FAQs",questions:N})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:P,title:"Module 009_007 Topic 9: The Boxing Penalty in Parallel",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_007_topic9_boxing_penalty_parallel_note.txt"})}),e.jsx(n,{note:"When you use Stream<Integer> in parallel, millions of wrapper objects are dereferenced, destroying CPU L1/L2 cache locality! Always use IntStream or LongStream for multi-core numeric computing! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{k as T,j as a,I as b,v as c,O as d};
