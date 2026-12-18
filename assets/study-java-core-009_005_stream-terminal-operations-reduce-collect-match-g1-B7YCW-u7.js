import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
 * Topic 5: 3-Argument reduce(U identity, BiFunction accumulator, BinaryOperator combiner)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.terminal;\r
\r
import java.util.List;\r
\r
public class ThreeArgumentReduceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: 3-ARGUMENT REDUCE (PARALLEL COMBINER) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentScore> scoreRecords = List.of(\r
            new StudentScore("Swadeep Paul", 88),\r
            new StudentScore("Tuhina Das", 94),\r
            new StudentScore("Abhronila Das", 76),\r
            new StudentScore("Debangshu Mukherjee", 92)\r
        );\r
\r
        // 3-Argument reduce:\r
        // Type T: StudentScore (Input element)\r
        // Type U: Integer (Accumulator result)\r
        // 1. Identity: 0 (Integer)\r
        // 2. Accumulator (BiFunction<Integer, StudentScore, Integer>): (total, s) -> total + s.score()\r
        // 3. Combiner (BinaryOperator<Integer>): (total1, total2) -> total1 + total2 (Used in parallel mode)\r
        \r
        System.out.println(">>> 1. Sequential 3-Arg Reduce (Sum of scores):");\r
        int sequentialSum = scoreRecords.stream()\r
            .reduce(\r
                0,                                                  // Identity U\r
                (total, student) -> total + student.score(),       // Accumulator: (U, T) -> U\r
                Integer::sum                                        // Combiner: (U, U) -> U\r
            );\r
        System.out.println("   Sequential Total Score: " + sequentialSum);\r
\r
        System.out.println("\\n>>> 2. Parallel 3-Arg Reduce (Combiner merges thread results):");\r
        int parallelSum = scoreRecords.parallelStream()\r
            .reduce(\r
                0,\r
                (total, student) -> {\r
                    System.out.println("   [Thread " + Thread.currentThread().getName() + "] Accumulating: " + student.name());\r
                    return total + student.score();\r
                },\r
                (subtotal1, subtotal2) -> {\r
                    System.out.println("   [COMBINER MERGE] " + subtotal1 + " + " + subtotal2);\r
                    return subtotal1 + subtotal2;\r
                }\r
            );\r
        System.out.println("   Parallel Total Score: " + parallelSum);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentScore(String name, int score) {}\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
Topic 5: 3-Argument reduce(identity, accumulator, combiner)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD SIGNATURE:\r
   - '<U> U reduce(U identity, BiFunction<U, ? super T, U> accumulator, BinaryOperator<U> combiner)'\r
\r
2. THE 3 ARGUMENTS EXPLAINED:\r
   1. Identity U: The initial value of type U.\r
   2. Accumulator (BiFunction<U, T, U>): Incorporates a stream element T into an existing\r
      accumulator state U.\r
   3. Combiner (BinaryOperator<U>): Merges two partial results U1 and U2 calculated by\r
      separate worker threads in a parallel stream.\r
\r
3. SEQUENTIAL VS PARALLEL EXECUTION:\r
   - In a sequential stream: The Combiner is NEVER called (since one thread does everything).\r
   - In a parallel stream: The Combiner is ESSENTIAL to merge thread branch results in ForkJoinPool.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"Why is the Combiner parameter in 3-argument reduce() ignored during sequential stream execution?",shortAnswer:"In a sequential stream, all elements are processed sequentially by a single thread in a continuous loop, so there are never multiple partial results that need to be merged.",explanation:"The Combiner is only activated when stream execution is parallelized across multiple threads.",hint:"Sequential execution uses a single thread; combiner is only needed to merge multiple thread results.",level:"Intermediate",codeExample:"stream.reduce(0, (sum, item) → sum + item.val(), Integer::sum);"},{question:"What is the key advantage of 3-argument reduce over 2-argument reduce?",shortAnswer:"3-argument reduce allows changing the output type (from Stream<T> to result type U), eliminating the need for a preceding map() step.",explanation:"2-argument reduce requires the input and accumulator type to be identical (Stream<T> → T).",hint:"Allows accumulator result type U to differ from stream element type T.",level:"Intermediate",codeExample:"// Type of input is Student, type of output is Integer (total score)\\nstudents.stream().reduce(0, (tot, s) → tot + s.getScore(), Integer::sum);"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_005 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Terminal Operations & Reductions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["3-Argument ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"reduce(identity, accumulator, combiner)"}),": Parallel Reductions"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Cross-type reductions and parallel combiner mechanics: transforming elements of type T into accumulated type U across multi-threaded pipelines."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"ThreeArgumentReduceDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Terminal Operations & Reductions FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 009_005 Topic 5: 3-Argument reduce()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_005_topic5_three_argument_reduce_note.txt"})}),e.jsx(a,{note:"The 3-argument reduce is special: it allows the accumulator result (type U) to be DIFFERENT from the stream element (type T), and the combiner is used to merge partial results from multiple parallel threads! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
 * Topic 6: Calculating Sum, Min, Max & Custom Business Aggregations via reduce()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.terminal;\r
\r
import java.util.List;\r
\r
public class CustomAggregationsReduceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: CUSTOM AGGREGATIONS WITH REDUCE() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<CourseEnrollment> enrollments = List.of(\r
            new CourseEnrollment("Java Core", 3500.0, 18),\r
            new CourseEnrollment("Spring Boot", 5000.0, 12),\r
            new CourseEnrollment("Microservices", 6000.0, 8),\r
            new CourseEnrollment("Full Stack DevOps", 8500.0, 10)\r
        );\r
\r
        // 1. Total Revenue: sum of (fee * studentCount)\r
        double totalRevenue = enrollments.stream()\r
            .map(e -> e.fee() * e.studentCount())\r
            .reduce(0.0, Double::sum);\r
        System.out.println("1. Total Projected Revenue: ₹" + totalRevenue);\r
\r
        // 2. Highest Course Fee via reduce(BinaryOperator)\r
        CourseEnrollment mostExpensive = enrollments.stream()\r
            .reduce((c1, c2) -> c1.fee() >= c2.fee() ? c1 : c2)\r
            .orElseThrow();\r
        System.out.println("2. Most Premium Course: " + mostExpensive.title() + " (₹" + mostExpensive.fee() + ")");\r
\r
        // 3. Custom Business Accumulator: Building a formatted batch report summary\r
        String batchSummary = enrollments.stream()\r
            .map(e -> String.format("[%s: %d students]", e.title(), e.studentCount()))\r
            .reduce("ACADEMY BATCH REPORT: ", (accum, item) -> accum + " | " + item);\r
        System.out.println("\\n3. Formatted Batch Summary:\\n   " + batchSummary);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record CourseEnrollment(String title, double fee, int studentCount) {}\r
}\r
`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
Topic 6: Custom Aggregations via reduce()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMMON AGGREGATION PATTERNS VIA REDUCE:\r
   - Sum: '.reduce(0, Integer::sum)' or '.reduce(0.0, Double::sum)'\r
   - Min: '.reduce(BinaryOperator.minBy(Comparator))'\r
   - Max: '.reduce(BinaryOperator.maxBy(Comparator))'\r
   - Product: '.reduce(1, (a, b) → a * b)'\r
   - String Concatenation: '.reduce("", (a, b) → a + b)'\r
\r
2. WHEN TO PREFER SPECIALIZED APIS OVER REDUCE:\r
   - Numeric Sum/Average: Prefer 'IntStream.sum()' / 'average()' (faster, unboxed).\r
   - Collection building: Prefer 'collect(Collectors.toList())' (mutative collection is O(1) vs reduce copying).\r
   - String Joining: Prefer 'collect(Collectors.joining(", "))' (uses StringBuilder internally).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"Why should you NOT use reduce() to accumulate elements into an ArrayList?",shortAnswer:"reduce() is designed for functional immutability where each accumulation step returns a new value. Using reduce() to create and copy ArrayLists incurs O(N^2) overhead; use collect(Collectors.toList()) instead, which mutates a single container efficiently.",explanation:"collect() performs mutable reduction, whereas reduce() performs immutable value reduction.",hint:"reduce() copies on each step; collect() uses mutable accumulation.",level:"Advanced",codeExample:"// BAD: O(N^2) allocation overhead!\\nlist.stream().reduce(new ArrayList<>(), (acc, x) → { acc.add(x); return acc; });"},{question:"How can you find the object with the maximum value using reduce and a Comparator?",shortAnswer:"Using BinaryOperator.maxBy(comparator) as the accumulator argument in reduce().",explanation:"BinaryOperator.maxBy(comp) returns a BinaryOperator that yields the greater of two elements according to the comparator.",hint:"BinaryOperator.maxBy(comparator)",level:"Intermediate",codeExample:"Optional<Student> top = list.stream().reduce(BinaryOperator.maxBy(Comparator.comparing(Student::getScore)));"}];function d(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_005 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Terminal Operations & Reductions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Calculating ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Sum, Min, Max & Custom Aggregations"})," via reduce()"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Practical mastery: implementing enterprise aggregations, running totals, weighted averages, and complex business reduction rules."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"CustomAggregationsReduceDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Terminal Operations & Reductions FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:u,title:"Module 009_005 Topic 6: Custom Aggregations with reduce()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_005_topic6_custom_aggregations_reduce_note.txt"})}),e.jsx(a,{note:"While specialized methods like sum() and Collectors exist, mastering reduce() gives you superpowers to build ANY custom mathematical or statistical formula that standard libraries don't support! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
 * Topic 7: Short-Circuiting Terminal Operations - Early Exit Mechanics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.terminal;\r
\r
import java.util.List;\r
\r
public class ShortCircuitingTerminalDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: SHORT-CIRCUITING TERMINAL OPERATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentRoster = List.of(\r
            "Anish Dey", "Swadeep Paul", "Tuhina Das", \r
            "Abhronila Das", "Debangshu Mukherjee", "Priya Sharma"\r
        );\r
\r
        System.out.println(">>> TESTING ANYMATCH SHORT-CIRCUITING:");\r
        System.out.println(">>> Searching for student with name starting with 'S'...");\r
\r
        boolean found = studentRoster.stream()\r
            .peek(name -> System.out.println("   [INSPECTING] " + name))\r
            .anyMatch(name -> name.startsWith("S"));\r
\r
        System.out.println("\\n>>> RESULT: " + found);\r
        System.out.println(">>> OBSERVATION:");\r
        System.out.println("  - Inspected 'Anish Dey' (false -> continue).");\r
        System.out.println("  - Inspected 'Swadeep Paul' (true -> MATCH FOUND!).");\r
        System.out.println("  - Traversal TERMINATED IMMEDIATELY! 'Tuhina', 'Abhronila', etc. were NEVER evaluated!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
Topic 7: Short-Circuiting Terminal Operations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A SHORT-CIRCUITING TERMINAL OPERATION:\r
   - A terminal operation that is NOT required to examine all elements of a stream before\r
     producing a final result.\r
   - Halts pipeline traversal as soon as the definitive answer is known.\r
\r
2. LIST OF SHORT-CIRCUITING TERMINAL OPERATIONS:\r
   - Matching: 'anyMatch(Predicate)', 'allMatch(Predicate)', 'noneMatch(Predicate)'.\r
   - Finding: 'findFirst()', 'findAny()'.\r
\r
3. KEY ADVANTAGES:\r
   - Massive performance boost on large datasets (O(1) to O(k) instead of O(N)).\r
   - Makes it possible to run terminal operations safely on infinite streams!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"What happens when you run anyMatch() on an infinite stream generated by Stream.iterate()?",shortAnswer:"If an element matching the predicate exists in the sequence, anyMatch() will find it, short-circuit, and terminate successfully. If no elements match, it will continue running indefinitely.",explanation:"Short-circuiting operations can safely process infinite streams if the termination condition is met.",hint:"Terminates immediately once the first match is encountered.",level:"Intermediate",codeExample:"Stream.iterate(1, n → n + 1).anyMatch(n → n == 100); // Returns true and terminates in 100 iterations!"},{question:"Why does allMatch() return true when called on an EMPTY stream?",shortAnswer:"In formal logic, allMatch() on an empty set is Vacuously True because there is no element in the stream that contradicts the predicate condition.",explanation:"Similarly, noneMatch() returns true on an empty stream, while anyMatch() returns false.",hint:"Vacuous truth in logic: no elements exist to violate the condition.",level:"Intermediate",codeExample:"List.<String>of().stream().allMatch(s → s.length() > 100); // Returns true (Vacuous truth)!"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_005 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Terminal Operations & Reductions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Short-Circuiting Terminal Operations"}),": Early Exit Mechanics"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Halting stream traversal on demand: why short-circuiting saves CPU cycles, enables infinite stream handling, and avoids processing unnecessary elements."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"ShortCircuitingTerminalDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Terminal Operations & Reductions FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 009_005 Topic 7: Short-Circuiting Terminal Operations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_005_topic7_short_circuiting_terminal_operations_note.txt"})}),e.jsx(a,{note:"Think of short-circuiting like an emergency exit: as soon as anyMatch() finds a single matching element, it slams the door and returns true immediately without inspecting the rest of the 10 million elements! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
 * Topic 8: anyMatch(Predicate) - Existential Condition Matching\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.terminal;\r
\r
import java.util.List;\r
\r
public class AnyMatchPredicateDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: ANYMATCH(PREDICATE) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentAccount> accounts = List.of(\r
            new StudentAccount("Swadeep Paul", "Barrackpore", true, 92.5),\r
            new StudentAccount("Tuhina Das", "Naihati", true, 95.0),\r
            new StudentAccount("Abhronila Das", "Shyamnagar", false, 78.0),\r
            new StudentAccount("Debangshu Mukherjee", "Ichapur", true, 91.0)\r
        );\r
\r
        // 1. Check if ANY student is from Naihati\r
        boolean hasNaihatiStudent = accounts.stream()\r
            .anyMatch(acc -> "Naihati".equals(acc.center()));\r
        System.out.println("1. Is there any student from Naihati center? " + hasNaihatiStudent);\r
\r
        // 2. Check if ANY student has an inactive account\r
        boolean hasInactiveStudent = accounts.stream()\r
            .anyMatch(acc -> !acc.active());\r
        System.out.println("2. Are there any inactive student accounts? " + hasInactiveStudent);\r
\r
        // 3. Check if ANY student scored 100 (No one has 100 -> evaluates entire stream and returns false)\r
        boolean hasCentum = accounts.stream()\r
            .anyMatch(acc -> acc.score() == 100.0);\r
        System.out.println("3. Did anyone achieve a perfect 100% score? " + hasCentum);\r
\r
        // 4. Calling anyMatch on an EMPTY stream: ALWAYS FALSE\r
        boolean emptyMatch = List.<String>of().stream().anyMatch(s -> true);\r
        System.out.println("4. anyMatch on empty stream: " + emptyMatch);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentAccount(String name, String center, boolean active, double score) {}\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
Topic 8: anyMatch(Predicate)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD CONTRACT:\r
   - Signature: 'boolean anyMatch(Predicate<? super T> predicate)'.\r
   - Returns 'true' if AT LEAST ONE element matches the given predicate.\r
   - Terminal & Short-Circuiting operation.\r
   - If stream is empty, returns 'false' immediately without evaluating predicate.\r
\r
2. SHORT-CIRCUIT BEHAVIOR:\r
   - Halts processing as soon as predicate evaluates to 'true' for any single element.\r
   - If no element matches, traverses the entire stream before returning 'false'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"What does anyMatch() return when invoked on an empty stream?",shortAnswer:"It returns false immediately without evaluating the predicate.",explanation:"Because an empty stream contains zero elements, there cannot be 'at least one' matching element.",hint:"Returns false on empty stream.",level:"Beginner",codeExample:"List.of().stream().anyMatch(x → true); // false"},{question:"What is the computational complexity of anyMatch() in best vs worst case?",shortAnswer:"Best case: O(1) if the first element matches (short-circuits immediately). Worst case: O(N) if no elements match or only the final element matches.",explanation:"This makes anyMatch much more efficient than filtering and counting.",hint:"O(1) best case (first element matches), O(N) worst case.",level:"Intermediate",codeExample:"// Much faster than list.stream().filter(pred).count() > 0\\nlist.stream().anyMatch(pred);"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_005 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Terminal Operations & Reductions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"anyMatch(Predicate)"}),": Finding At Least One Match"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Checking stream existential conditions: returning boolean true immediately on first matching element and short-circuiting traversal."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"AnyMatchPredicateDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Terminal Operations & Reductions FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:S,title:"Module 009_005 Topic 8: anyMatch(Predicate)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_005_topic8_anymatch_predicate_note.txt"})}),e.jsx(a,{note:"Use anyMatch() whenever you need to ask an existential question: Does at least one student belong to the Barrackpore branch? Does at least one transaction exceed ₹1,00,000? Fast, simple, and clean! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
 * Topic 9: allMatch(Predicate) - Universal Condition Verification & Vacuous Truth\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.terminal;\r
\r
import java.util.List;\r
\r
public class AllMatchPredicateDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: ALLMATCH(PREDICATE) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentEligibility> batch = List.of(\r
            new StudentEligibility("Swadeep Paul", 88.5, true),\r
            new StudentEligibility("Tuhina Das", 95.0, true),\r
            new StudentEligibility("Abhronila Das", 76.0, true),\r
            new StudentEligibility("Debangshu Mukherjee", 91.5, true)\r
        );\r
\r
        // 1. Check if ALL students are active (All true -> returns true)\r
        boolean allActive = batch.stream()\r
            .allMatch(StudentEligibility::active);\r
        System.out.println("1. Are all students active? " + allActive);\r
\r
        // 2. Check if ALL students scored >= 80.0 (Abhronila has 76.0 -> short-circuits on Abhronila!)\r
        boolean allDistinction = batch.stream()\r
            .peek(s -> System.out.println("   [EVALUATING] " + s.name() + " (" + s.score() + ")"))\r
            .allMatch(s -> s.score() >= 80.0);\r
        System.out.println("2. Did all students achieve >= 80%? " + allDistinction);\r
\r
        // 3. VACUOUS TRUTH: allMatch on an EMPTY stream returns TRUE!\r
        boolean emptyAllMatch = List.<String>of().stream().allMatch(s -> s.startsWith("X"));\r
        System.out.println("\\n3. allMatch on empty stream (Vacuous Truth): " + emptyAllMatch);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentEligibility(String name, double score, boolean active) {}\r
}\r
`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
Topic 9: allMatch(Predicate)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD CONTRACT:\r
   - Signature: 'boolean allMatch(Predicate<? super T> predicate)'.\r
   - Returns 'true' if ALL elements match the given predicate.\r
   - Terminal & Short-Circuiting operation.\r
\r
2. SHORT-CIRCUIT MECHANICS:\r
   - Short-circuits and returns 'false' immediately when the FIRST non-matching element is found.\r
   - If all elements match, inspects all elements before returning 'true'.\r
\r
3. VACUOUS TRUTH RULE:\r
   - If the stream is EMPTY, 'allMatch()' returns 'true' unconditionally.\r
   - Formal logic explanation: There exists no counter-example in the set that violates the condition.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,C=[{question:"Under what condition does allMatch() short-circuit and terminate early?",shortAnswer:"allMatch() short-circuits as soon as ANY single element evaluates the predicate to false. Once a failing element is discovered, subsequent elements are never evaluated.",explanation:"A single false result is sufficient to prove that not all elements match.",hint:"Short-circuits on the first false evaluation.",level:"Beginner",codeExample:"List.of(2, 4, 5, 8).stream().allMatch(n → n % 2 == 0); // Stops at 5 and returns false"},{question:"Why does allMatch() return true on an empty stream while anyMatch() returns false?",shortAnswer:"Because allMatch asserts that no element violates the condition (which is vacuously true for empty sets), whereas anyMatch asserts that at least one matching element exists (which is false for empty sets).",explanation:"This follows universal vs existential quantifier rules in mathematical logic.",hint:"allMatch tests for absence of counter-examples; anyMatch tests for presence of an example.",level:"Intermediate",codeExample:"Stream.empty().allMatch(x → false); // Returns true!\\nStream.empty().anyMatch(x → true);  // Returns false!"}];function E(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_005 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Terminal Operations & Reductions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"allMatch(Predicate)"}),": Universal Condition Verification"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Checking universal assertions: verifying that every single element satisfies the predicate, vacuous truth on empty streams, and false short-circuiting."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"AllMatchPredicateDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Terminal Operations & Reductions FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:A,title:"Module 009_005 Topic 9: allMatch(Predicate)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_005_topic9_allmatch_predicate_note.txt"})}),e.jsx(a,{note:"Remember: allMatch() short-circuits on FALSE! The moment it encounters even a single element that fails the predicate, it stops immediately and returns false! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"}));export{R as T,O as a,I as b,j as c,w as d};
