import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
 * Topic 0: What is a Terminal Operation? Triggering Pipeline Execution\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.terminal;\r
\r
import java.util.List;\r
\r
public class WhatIsTerminalOperationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT IS A TERMINAL OPERATION? - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentList = List.of(\r
            "Swadeep Paul", "Tuhina Das", "Abhronila Das", "Debangshu Mukherjee"\r
        );\r
\r
        // 1. Defining intermediate operations without a terminal operation\r
        System.out.println(">>> STEP 1: Creating intermediate stream definition...");\r
        var inertStream = studentList.stream()\r
            .filter(name -> {\r
                System.out.println("   [FILTER LOG] Testing: " + name);\r
                return name.startsWith("S") || name.startsWith("T");\r
            })\r
            .map(name -> {\r
                System.out.println("   [MAP LOG] Transforming: " + name);\r
                return name.toUpperCase();\r
            });\r
\r
        System.out.println(">>> STEP 2: Notice that NO logs appeared above! The pipeline is inert.");\r
\r
        // 2. Calling terminal operation: triggers full execution and produces output\r
        System.out.println("\\n>>> STEP 3: Calling Terminal Operation '.forEach()':");\r
        inertStream.forEach(name -> System.out.println("   --> [TERMINAL CONSUMED]: " + name));\r
\r
        // 3. Demonstrating that the stream is now CLOSED\r
        System.out.println("\\n>>> STEP 4: Attempting to call another terminal operation on the same stream:");\r
        try {\r
            inertStream.count();\r
        } catch (IllegalStateException ex) {\r
            System.err.println("   [CAUGHT EXPECTED EXCEPTION]: " + ex.getMessage());\r
            System.out.println("   --> Streams cannot be reused after a terminal operation has executed.");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
Topic 0: What is a Terminal Operation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TERMINAL OPERATION CORE DEFINITION:\r
   - A terminal operation is the final method invoked on a Stream pipeline.\r
   - It triggers element traversal, executes all intermediate operations (filter, map, etc.),\r
     and produces either a non-stream result (e.g. List, long, boolean, Optional) or a side-effect (void).\r
   - Once executed, the stream is considered CONSUMED and CLOSED.\r
\r
2. CATEGORIES OF TERMINAL OPERATIONS:\r
   - Iteration / Side-effects: 'forEach()', 'forEachOrdered()'.\r
   - Reductions & Aggregations: 'reduce()', 'collect()', 'count()', 'min()', 'max()', 'sum()', 'average()'.\r
   - Search & Match: 'anyMatch()', 'allMatch()', 'noneMatch()', 'findFirst()', 'findAny()'.\r
   - Array Conversion: 'toArray()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,s=[{question:"What is the primary role of a terminal operation in a Java Stream pipeline?",shortAnswer:"A terminal operation initiates stream traversal, triggers the deferred execution of all intermediate operations, gathers the computed result (or executes a side-effect), and closes the stream.",explanation:"Without a terminal operation, intermediate operations are never executed.",hint:"Ignites execution, consumes the stream, and produces a final non-stream result or side-effect.",level:"Beginner",codeExample:"long count = list.stream().filter(s → s.length() > 5).count(); // count() is terminal"},{question:"Can a stream have more than one terminal operation?",shortAnswer:"No. A stream can have at most one terminal operation. After it executes, the stream instance is closed and attempting any further operations throws an IllegalStateException.",explanation:"To process the underlying data again, a new Stream instance must be created from the source.",hint:"Exactly 1 terminal operation per stream instance.",level:"Beginner",codeExample:"Stream<String> s = list.stream();\\ns.toList();\\ns.count(); // Throws IllegalStateException!"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_005 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Terminal Operations & Reductions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What is a ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Terminal Operation"}),"? Triggering Pipeline Execution"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The ignition switch of the Stream pipeline: consuming elements, producing results or side-effects, and closing the stream lifecycle."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"WhatIsTerminalOperationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Terminal Operations & Reductions FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 009_005 Topic 0: What is a Terminal Operation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_005_topic0_what_is_terminal_operation_note.txt"})}),e.jsx(a,{note:"Without a terminal operation, a stream pipeline is just an idle blueprint on paper. The moment you call a terminal method like forEach(), collect(), or count(), the JVM starts pulling data through the pipeline! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
 * Topic 1: forEach(Consumer) vs forEachOrdered(Consumer)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.terminal;\r
\r
import java.util.List;\r
\r
public class ForEachVsForEachOrderedDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: FOREACH VS FOREACHORDERED - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> centerList = List.of(\r
            "1. Barrackpore", "2. Naihati", "3. Shyamnagar", \r
            "4. Ichapur", "5. Titagarh", "6. Kankinara"\r
        );\r
\r
        // 1. Sequential Stream: forEach preserves order naturally\r
        System.out.println("1. Sequential Stream with forEach():");\r
        centerList.stream()\r
            .forEach(c -> System.out.println("   - " + c));\r
\r
        // 2. Parallel Stream with forEach(): OUT OF ORDER (Non-deterministic for speed)\r
        System.out.println("\\n2. Parallel Stream with forEach() (May print in arbitrary order):");\r
        centerList.parallelStream()\r
            .forEach(c -> System.out.println("   [Thread " + Thread.currentThread().getName() + "] " + c));\r
\r
        // 3. Parallel Stream with forEachOrdered(): ENFORCES ENCOUNTER ORDER\r
        System.out.println("\\n3. Parallel Stream with forEachOrdered() (Guaranteed 1 -> 6 order):");\r
        centerList.parallelStream()\r
            .forEachOrdered(c -> System.out.println("   [Thread " + Thread.currentThread().getName() + "] " + c));\r
\r
        System.out.println("\\n>>> TAKEAWAY:");\r
        System.out.println("  - Use forEach() in parallel streams when order is irrelevant (maximum speed).");\r
        System.out.println("  - Use forEachOrdered() when encounter order must be strictly preserved.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
Topic 1: forEach vs forEachOrdered\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FOREACH(CONSUMER):\r
   - Performs an action for each element of the stream.\r
   - In sequential streams: Respects encounter order.\r
   - In parallel streams: Intentionally DOES NOT guarantee encounter order, allowing worker\r
     threads in ForkJoinPool to emit elements as soon as ready for maximum throughput.\r
\r
2. FOREACHORDERED(CONSUMER):\r
   - Performs an action for each element of the stream, guaranteeing that elements are processed\r
     in the encounter order of the stream source.\r
   - In parallel streams: Incurs synchronization barrier overhead to ensure strict sequential\r
     dispatching of the consumer action.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"Why might forEach() print elements out of order when applied to a parallel stream?",shortAnswer:"In parallel streams, the source is partitioned into chunks and processed simultaneously across multiple ForkJoinPool threads. forEach() executes actions as soon as individual threads finish without synchronizing on encounter order.",explanation:"This non-deterministic behavior is an intentional design choice for maximum multi-core performance.",hint:"Worker threads emit results as soon as ready without waiting for earlier elements.",level:"Intermediate",codeExample:"list.parallelStream().forEach(System.out::println); // Arbitrary thread execution order"},{question:"What is the performance drawback of using forEachOrdered() on a parallel stream?",shortAnswer:"forEachOrdered() forces worker threads to coordinate and wait for preceding elements to finish before executing the consumer, creating synchronization bottlenecks that can negate parallel speedups.",explanation:"If strict order is needed at the end of a parallel pipeline, collecting to a list via toList() is often preferred over forEachOrdered.",hint:"Forces thread synchronization and removes concurrency benefits during iteration.",level:"Intermediate",codeExample:"list.parallelStream().forEachOrdered(System.out::println); // Strict order enforced"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_005 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Terminal Operations & Reductions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"forEach() vs forEachOrdered()"}),": Sequential & Parallel Iteration"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understanding iteration terminal operations: why forEach() does not guarantee encounter order in parallel streams, and when to use forEachOrdered()."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ForEachVsForEachOrderedDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Terminal Operations & Reductions FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 009_005 Topic 1: forEach vs forEachOrdered",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_005_topic1_foreach_vs_foreachordered_note.txt"})}),e.jsx(a,{note:"In sequential streams, forEach() and forEachOrdered() behave identically. But in parallel streams, forEach() executes out of order for maximum CPU throughput, while forEachOrdered() forces threads to wait to preserve source order! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
 * Topic 2: Reduction with reduce() - Overview of Fold Aggregations\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.terminal;\r
\r
import java.util.List;\r
import java.util.Optional;\r
\r
public class ReductionOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: REDUCTION WITH REDUCE() - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<Integer> testScores = List.of(88, 92, 75, 94, 85);\r
\r
        // 1. Conceptual Breakdown of Reduction:\r
        // Step 1: (88 + 92) = 180\r
        // Step 2: (180 + 75) = 255\r
        // Step 3: (255 + 94) = 349\r
        // Step 4: (349 + 85) = 434 -> Final Reduced Value!\r
        System.out.println(">>> 1. REDUCTION PROCESS (Sum of " + testScores + "):");\r
        Optional<Integer> totalSum = testScores.stream()\r
            .reduce((accum, val) -> {\r
                int result = accum + val;\r
                System.out.println("   [ACCUMULATING] " + accum + " + " + val + " = " + result);\r
                return result;\r
            });\r
\r
        System.out.println("   --> Total Sum: " + totalSum.orElse(0));\r
\r
        // 2. Finding Max using reduce(BinaryOperator)\r
        Optional<Integer> maxScore = testScores.stream()\r
            .reduce(Integer::max);\r
        System.out.println("\\n2. Maximum Score via reduce(Integer::max): " + maxScore.orElse(0));\r
\r
        // 3. Joining Strings with reduce\r
        List<String> branches = List.of("Barrackpore", "Naihati", "Shyamnagar", "Ichapur");\r
        String joinedBranches = branches.stream()\r
            .reduce("", (accum, branch) -> accum.isEmpty() ? branch : accum + " -> " + branch);\r
        System.out.println("3. Joined Branch Flow: " + joinedBranches);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
Topic 2: Reduction with reduce() Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A REDUCTION OPERATION:\r
   - Takes a stream of elements and combines them repeatedly into a single summary value\r
     (such as finding sum, product, max, min, or concatenating strings).\r
   - Also known as 'fold' or 'accumulate' in functional programming languages.\r
\r
2. THE THREE OVERLOADS OF REDUCE():\r
   1. 'Optional<T> reduce(BinaryOperator<T> accumulator)' → 1 Argument (No identity value).\r
   2. 'T reduce(T identity, BinaryOperator<T> accumulator)' → 2 Arguments (With identity value).\r
   3. '<U> U reduce(U identity, BiFunction<U, ? super T, U> accumulator, BinaryOperator<U> combiner)' → 3 Arguments (Parallel type transformation).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"What mathematical property must the accumulator function in reduce() satisfy for parallel safety?",shortAnswer:"The accumulator function must be Associative: (a op b) op c must equal a op (b op c). Examples of associative operations include addition, multiplication, max, and min.",explanation:"Associativity allows the stream engine to split the collection into arbitrary parallel chunks and combine their intermediate results safely.",hint:"Associativity: order of grouping does not change the result.",level:"Intermediate",codeExample:"(a + b) + c === a + (b + c) // Associative\\n(a - b) - c !== a - (b - c) // NOT associative!"},{question:"Why does the 1-argument reduce(BinaryOperator) return an Optional<T> instead of T?",shortAnswer:"Because if the stream is empty, there is no initial identity value to return, so reduce() returns Optional.empty() rather than throwing an exception or returning null.",explanation:"The Optional return type forces the caller to handle the empty stream case explicitly.",hint:"Handles the case where the stream is empty without an identity fallback.",level:"Beginner",codeExample:"List.<Integer>of().stream().reduce((a, b) → a + b); // Returns Optional.empty()"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_005 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Terminal Operations & Reductions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Reduction with ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"reduce()"}),": The Foundational Aggregation"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understanding fold / reduce operations: combining a stream of elements into a single summary value via associative binary functions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"ReductionOverviewDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Terminal Operations & Reductions FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:h,title:"Module 009_005 Topic 2: Reduction with reduce() Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_005_topic2_reduction_reduce_overview_note.txt"})}),e.jsx(a,{note:"The reduce() method is the mother of all aggregation functions! Every count, sum, min, max, and string join can be expressed under the hood as a reduce() operation! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
 * Topic 3: 1-Argument reduce(BinaryOperator<T>) - Optional Accumulations\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.terminal;\r
\r
import java.util.List;\r
import java.util.Optional;\r
\r
public class OneArgumentReduceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: 1-ARGUMENT REDUCE(BINARYOPERATOR) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentNames = List.of(\r
            "Swadeep Paul", "Tuhina Das", "Abhronila Das", "Debangshu Mukherjee"\r
        );\r
\r
        // 1. Finding Longest Student Name via 1-Arg reduce\r
        Optional<String> longestName = studentNames.stream()\r
            .reduce((name1, name2) -> name1.length() >= name2.length() ? name1 : name2);\r
\r
        System.out.println("1. Longest Name: " + longestName.orElse("No students found"));\r
\r
        // 2. Finding Minimum Score via 1-Arg reduce\r
        List<Double> scores = List.of(88.5, 94.0, 76.5, 91.0);\r
        Optional<Double> minScore = scores.stream()\r
            .reduce(Double::min);\r
\r
        System.out.println("2. Minimum Score: " + minScore.orElse(0.0));\r
\r
        // 3. Behavior on an EMPTY stream: returns Optional.empty()\r
        List<Double> emptyList = List.of();\r
        Optional<Double> emptyResult = emptyList.stream()\r
            .reduce(Double::min);\r
\r
        System.out.println("3. Empty Stream Reduce Result: " + emptyResult);\r
        System.out.println("   - Is present: " + emptyResult.isPresent());\r
        System.out.println("   - orElse value: " + emptyResult.orElse(-1.0));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
Topic 3: 1-Argument reduce(BinaryOperator)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD SIGNATURE:\r
   - 'Optional<T> reduce(BinaryOperator<T> accumulator)'\r
\r
2. EXECUTION SEMANTICS:\r
   - If stream is empty → returns 'Optional.empty()'.\r
   - If stream has 1 element → returns 'Optional.of(element)' without invoking accumulator.\r
   - If stream has N elements → first element is used as initial accumulator, then combined\r
     with remaining N-1 elements.\r
\r
3. COMMON USE CASES:\r
   - Finding custom min/max without requiring Comparator.\r
   - Finding the longest/shortest string.\r
   - Mathematical reductions when no neutral identity exists.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,S=[{question:"How many times is the accumulator lambda invoked in a 1-argument reduce() for a stream with N elements?",shortAnswer:"The accumulator lambda is invoked exactly (N - 1) times because the very first element serves as the initial accumulator state.",explanation:"For a stream of 1 element, the accumulator is invoked 0 times and the element is returned directly in an Optional.",hint:"Invoked N - 1 times.",level:"Intermediate",codeExample:"List.of(10).stream().reduce((a, b) → a + b); // Accumulator called 0 times, returns Optional.of(10)"},{question:"What is the primary difference between 1-argument reduce and 2-argument reduce?",shortAnswer:"1-argument reduce takes no identity and returns Optional<T> (to safely represent empty streams), while 2-argument reduce takes an initial identity T and directly returns T.",explanation:"The identity value in 2-argument reduce serves as the default result for empty streams.",hint:"1-argument returns Optional<T>; 2-argument returns T.",level:"Beginner",codeExample:"Optional<Integer> opt = list.stream().reduce(Integer::sum);\\nint total = list.stream().reduce(0, Integer::sum);"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_005 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Terminal Operations & Reductions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["1-Argument ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"reduce(BinaryOperator)"}),": Optional Reductions"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Aggregating streams without default values: returning Optional results, handling empty streams, and finding maximums."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"OneArgumentReduceDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Terminal Operations & Reductions FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:f,title:"Module 009_005 Topic 3: 1-Argument reduce()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_005_topic3_one_argument_reduce_note.txt"})}),e.jsx(a,{note:"When you do not provide an identity element to reduce(), the first element of the stream becomes the accumulator seed. If the stream has 0 elements, you safely get Optional.empty()! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),E=`/**\r
 * Java Core Tutorial - Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
 * Topic 4: 2-Argument reduce(T identity, BinaryOperator<T> accumulator)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.terminal;\r
\r
import java.util.List;\r
\r
public class TwoArgumentReduceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: 2-ARGUMENT REDUCE(IDENTITY, ACCUMULATOR) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<Integer> feePayments = List.of(1500, 2200, 1800, 3500);\r
\r
        // 1. Sum of fees with Identity = 0 (Neutral for addition)\r
        int totalFees = feePayments.stream()\r
            .reduce(0, Integer::sum);\r
        System.out.println("1. Total Course Fees Collected (Identity 0): ₹" + totalFees);\r
\r
        // 2. Product of multipliers with Identity = 1 (Neutral for multiplication)\r
        List<Integer> factors = List.of(2, 3, 4, 5);\r
        int product = factors.stream()\r
            .reduce(1, (a, b) -> a * b);\r
        System.out.println("2. Product of Factors (Identity 1): " + product);\r
\r
        // 3. String CSV formatting with Identity = ""\r
        List<String> studentList = List.of("Swadeep", "Tuhina", "Abhronila");\r
        String csv = studentList.stream()\r
            .reduce("", (res, name) -> res.isEmpty() ? name : res + ", " + name);\r
        System.out.println("3. CSV Generated (Identity ''): " + csv);\r
\r
        // 4. Safe fallback on EMPTY stream (returns identity without Optional wrapping)\r
        List<Integer> emptyFees = List.of();\r
        int emptyResult = emptyFees.stream().reduce(0, Integer::sum);\r
        System.out.println("4. Empty Stream Result (Guaranteed default): ₹" + emptyResult);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
Topic 4: 2-Argument reduce(identity, accumulator)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD SIGNATURE:\r
   - 'T reduce(T identity, BinaryOperator<T> accumulator)'\r
\r
2. THE IDENTITY VALUE CONTRACT:\r
   - Must be the identity value for the accumulator:\r
     * 'accumulator.apply(identity, x)' MUST EQUAL 'x' for all x.\r
     * Addition: Identity is 0 (0 + x == x).\r
     * Multiplication: Identity is 1 (1 * x == x).\r
     * String concatenation: Identity is "" ("" + x == x).\r
     * Min comparison: Identity is Double.POSITIVE_INFINITY.\r
     * Max comparison: Identity is Double.NEGATIVE_INFINITY.\r
\r
3. BENEFITS OVER 1-ARG REDUCE:\r
   - Returns type T directly (no Optional unwrapping required).\r
   - Returns 'identity' immediately when operating on an empty stream.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,O=[{question:"Why must the identity element satisfy accumulator(identity, x) == x?",shortAnswer:"In parallel stream execution, the stream is divided into multiple substreams, each initialized with the identity element. If the identity is not mathematically neutral, each worker thread adds an invalid offset, corrupting the final combined result.",explanation:"For example, using 10 as identity for addition in a 4-thread parallel stream will erroneously add 10 * 4 = 40 to the total sum.",hint:"Each parallel worker thread uses identity as initial state.",level:"Advanced",codeExample:"// BAD: Identity 10 for sum in parallel adds 10 per thread!\\nlist.parallelStream().reduce(10, Integer::sum); // WRONG RESULT!"},{question:"What is returned when 2-argument reduce() is called on an empty stream?",shortAnswer:"It directly returns the provided identity value without executing the accumulator.",explanation:"This eliminates the need for Optional checks in client code.",hint:"Returns the identity value directly.",level:"Beginner",codeExample:"List.<Integer>of().stream().reduce(0, Integer::sum); // Returns 0"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_005 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Terminal Operations & Reductions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["2-Argument ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"reduce(identity, accumulator)"}),": Seeded Reductions"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Reductions with an explicit neutral identity: guaranteeing direct non-Optional results and defining default fallbacks for empty streams."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:E,title:"TwoArgumentReduceDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Terminal Operations & Reductions FAQs",questions:O})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:b,title:"Module 009_005 Topic 4: 2-Argument reduce()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_005_topic4_two_argument_reduce_note.txt"})}),e.jsx(a,{note:"The identity element must be the neutral mathematical value for your operation: for addition use 0, for multiplication use 1, and for string concatenation use ''! If you pick the wrong identity, your parallel reductions will compute wrong results! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{I as T,w as a,j as b,C as c,k as d};
