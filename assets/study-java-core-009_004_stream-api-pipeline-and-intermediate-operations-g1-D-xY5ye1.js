import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 5: Creating Streams from Arrays & Sub-Array Range Slicing\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.Arrays;\r
import java.util.stream.IntStream;\r
import java.util.stream.Stream;\r
\r
public class StreamsFromArraysDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: STREAMS FROM ARRAYS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Streaming an Object Array (String[])\r
        String[] branchNames = {"Barrackpore", "Naihati", "Shyamnagar", "Ichapur", "Titagarh"};\r
        Stream<String> branchStream = Arrays.stream(branchNames);\r
        System.out.print("1. Full Object Array Stream: ");\r
        branchStream.forEach(b -> System.out.print("[" + b + "] "));\r
        System.out.println();\r
\r
        // 2. Sub-Array Slicing with Range: Arrays.stream(arr, startInclusive, endExclusive)\r
        System.out.print("2. Sub-Array Slice [1..4) (Naihati to Ichapur): ");\r
        Arrays.stream(branchNames, 1, 4)\r
            .map(String::toUpperCase)\r
            .forEach(b -> System.out.print(b + " "));\r
        System.out.println();\r
\r
        // 3. Streaming Primitive Arrays (int[], long[], double[])\r
        int[] scores = {88, 92, 75, 94, 85, 90};\r
        IntStream scoreStream = Arrays.stream(scores);\r
        double averageScore = scoreStream.average().orElse(0.0);\r
        System.out.println("\\n3. Primitive int[] Stream Average Score: " + averageScore);\r
\r
        // 4. Primitive Sub-Array Slicing\r
        int sumOfMiddleThree = Arrays.stream(scores, 1, 4).sum();\r
        System.out.println("4. Sum of slice indices 1 to 3: " + sumOfMiddleThree);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 5: Streams from Arrays\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ARRAYS.STREAM() METHODS:\r
   - 'Arrays.stream(T[] array)' → Stream<T> (Generic Object Stream).\r
   - 'Arrays.stream(T[] array, int startInclusive, int endExclusive)' → Sub-array Stream<T>.\r
   - 'Arrays.stream(int[] array)' → IntStream (Primitive unboxed).\r
   - 'Arrays.stream(long[] array)' → LongStream.\r
   - 'Arrays.stream(double[] array)' → DoubleStream.\r
\r
2. SUB-ARRAY SLICING BENEFITS:\r
   - Slicing via 'Arrays.stream(arr, from, to)' operates with zero memory allocation.\r
   - Eliminates need for 'Arrays.copyOfRange()' before streaming.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"How does Arrays.stream(int[]) prevent performance degradation compared to Stream.of(Integer[])?",shortAnswer:"Arrays.stream(int[]) returns a primitive IntStream that operates directly on unboxed 32-bit primitive integers, avoiding thousands of heap allocations and auto-boxing/unboxing overhead.",explanation:"IntStream provides dedicated numeric operations like sum(), average(), and summaryStatistics().",hint:"Returns a primitive IntStream that avoids boxing into wrapper objects.",level:"Intermediate",codeExample:"int[] arr = {1, 2, 3};\\nIntStream is = Arrays.stream(arr); // Zero boxing overhead!"},{question:"Is the end index in Arrays.stream(array, start, end) inclusive or exclusive?",shortAnswer:"The end index is exclusive, following standard Java range conventions [startInclusive, endExclusive).",explanation:"This matches substring(start, end) and subList(start, end) semantics across the JDK.",hint:"Start is inclusive, end is exclusive.",level:"Beginner",codeExample:"String[] arr = {'A', 'B', 'C', 'D'};\\nArrays.stream(arr, 1, 3); // Processes elements at index 1 and 2 ('B', 'C')"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creating Streams from ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Arrays"}),": Arrays.stream() & Sub-Array Slicing"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Stream processing over fixed-size object and primitive arrays, including zero-copy sub-array range slicing."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"StreamsFromArraysDemo.java",highlightLines:[18,24,30,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Stream API Pipeline FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 009_004 Topic 5: Streams from Arrays",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic5_streams_from_arrays_note.txt"})}),e.jsx(a,{note:"Arrays.stream(array, startInclusive, endExclusive) allows you to process specific sub-ranges of arrays without creating any new sliced array copies in memory! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 6: Creating Streams from Direct Values & Stream.ofNullable() (Java 9)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.List;\r
import java.util.stream.Stream;\r
\r
public class StreamsFromValuesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: STREAMS FROM VALUES - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Stream.of(varargs): Ad-hoc explicit values\r
        Stream<String> techStream = Stream.of("Java 21", "Spring Boot 3", "PostgreSQL", "Kafka");\r
        System.out.println("1. Stream.of() values: " + techStream.toList());\r
\r
        // 2. Stream.empty(): Creating an explicitly empty stream\r
        Stream<String> emptyStream = Stream.empty();\r
        System.out.println("2. Stream.empty() count: " + emptyStream.count());\r
\r
        // 3. Stream.ofNullable(non-null value): Returns stream with 1 element\r
        String activeCenter = "Barrackpore";\r
        Stream<String> s1 = Stream.ofNullable(activeCenter);\r
        System.out.println("3. Stream.ofNullable('Barrackpore') count: " + s1.count());\r
\r
        // 4. Stream.ofNullable(null value): Returns empty stream (NO NullPointerException!)\r
        String nullCenter = null;\r
        Stream<String> s2 = Stream.ofNullable(nullCenter);\r
        System.out.println("4. Stream.ofNullable(null) count: " + s2.count());\r
\r
        // 5. Powerful use case: flatMap with Stream.ofNullable() to filter nulls from a collection\r
        List<String> rawInput = List.of("Swadeep", "Tuhina", "Abhronila");\r
        System.out.println("\\n5. Querying student center (where some might be null):");\r
        rawInput.stream()\r
            .flatMap(name -> Stream.ofNullable(lookupCenter(name)))\r
            .forEach(c -> System.out.println("   - Found Center: " + c));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    static String lookupCenter(String studentName) {\r
        if ("Swadeep".equals(studentName)) return "Barrackpore";\r
        if ("Tuhina".equals(studentName)) return "Naihati";\r
        return null; // Abhronila has no registered center yet\r
    }\r
}\r
`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 6: Streams from Values (Stream.of & Stream.ofNullable)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STREAM.OF(T... VALUES):\r
   - Creates a sequential stream containing specified arguments.\r
   - Signature: 'public static <T> Stream<T> of(T... values)'.\r
   - Passing null as a single element: 'Stream.of(null)' creates a stream of size 1 containing null.\r
\r
2. STREAM.OFNULLABLE(T T) [JAVA 9]:\r
   - Creates a stream with 1 element if 't != null', or an empty stream if 't == null'.\r
   - Eliminates imperative null checking and ternary operators:\r
     * Before Java 9: 'val != null ? Stream.of(val) : Stream.empty()'\r
     * Modern Java: 'Stream.ofNullable(val)'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"What is the difference between Stream.of(null) and Stream.ofNullable(null)?",shortAnswer:"Stream.of(null) produces a stream with 1 element whose value is null, whereas Stream.ofNullable(null) produces a clean, empty stream of size 0.",explanation:"Stream.ofNullable was introduced in Java 9 specifically to safely bridge nullable references into stream pipelines without NPEs.",hint:"Stream.of(null) has size 1 (contains null); Stream.ofNullable(null) has size 0 (empty).",level:"Intermediate",codeExample:"Stream.of(null).count(); // Returns 1\\nStream.ofNullable(null).count(); // Returns 0"},{question:"How is flatMap(Stream::ofNullable) used to eliminate nulls from a pipeline?",shortAnswer:"When flatMap receives Stream.ofNullable(fn(x)), null results turn into empty streams (which disappear during flattening) while non-null results turn into 1-element streams, cleanly pruning nulls.",explanation:"This provides a functional idiom for mapping and filtering nulls simultaneously.",hint:"Empty streams vanish in flatMap operations.",level:"Intermediate",codeExample:"names.stream().flatMap(name → Stream.ofNullable(getPhone(name))).toList();"}];function d(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creating Streams from Values: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Stream.of()"})," & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Stream.ofNullable()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Creating ad-hoc streams from varargs values and handling nullable singletons gracefully without NullPointerExceptions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"StreamsFromValuesDemo.java",highlightLines:[18,24,30,36,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Stream API Pipeline FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:c,title:"Module 009_004 Topic 6: Streams from Values",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic6_streams_from_values_note.txt"})}),e.jsx(a,{note:"Java 9 Stream.ofNullable(x) is an absolute lifesaver when dealing with legacy APIs returning null: it produces an empty stream for null, eliminating clunky null checks! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 7: Infinite Streams via Stream.iterate() & Stream.generate()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.Random;\r
import java.util.stream.Stream;\r
\r
public class InfiniteStreamsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: INFINITE STREAMS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Infinite Stream via Stream.iterate(seed, UnaryOperator) + limit(n)\r
        System.out.print("1. Even numbers via Stream.iterate(0, n -> n + 2).limit(6): ");\r
        Stream.iterate(0, n -> n + 2)\r
            .limit(6)\r
            .forEach(n -> System.out.print(n + " "));\r
        System.out.println();\r
\r
        // 2. Stream.iterate with Predicate termination (Java 9 3-argument version)\r
        // Similar to a traditional for-loop: for (int i = 1; i <= 16; i *= 2)\r
        System.out.print("2. Powers of 2 via Java 9 Stream.iterate(1, n -> n <= 16, n -> n * 2): ");\r
        Stream.iterate(1, n -> n <= 16, n -> n * 2)\r
            .forEach(n -> System.out.print(n + " "));\r
        System.out.println();\r
\r
        // 3. Infinite Stream via Stream.generate(Supplier) + limit(n)\r
        System.out.println("\\n3. Random OTP Generators via Stream.generate() + limit(3):");\r
        Random random = new Random();\r
        Stream.generate(() -> 100000 + random.nextInt(900000))\r
            .limit(3)\r
            .forEach(otp -> System.out.println("   - Generated OTP: " + otp));\r
\r
        // 4. Fibonacci Sequence Generator using Stream.iterate with arrays\r
        System.out.print("\\n4. First 8 Fibonacci numbers via Stream.iterate: ");\r
        Stream.iterate(new int[]{0, 1}, f -> new int[]{f[1], f[0] + f[1]})\r
            .limit(8)\r
            .map(f -> f[0])\r
            .forEach(n -> System.out.print(n + " "));\r
        System.out.println();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 7: Infinite Streams (iterate & generate)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STREAM.ITERATE():\r
   - Generates an ordered infinite sequential stream produced by iterative application of a function to an initial element (seed).\r
   - Java 8: 'Stream.iterate(T seed, UnaryOperator<T> f)' (Unbounded; requires .limit()).\r
   - Java 9: 'Stream.iterate(T seed, Predicate<T> hasNext, UnaryOperator<T> next)' (Bounded iteration).\r
\r
2. STREAM.GENERATE():\r
   - Generates an infinite sequential unordered stream where each element is generated by a 'Supplier<T>'.\r
   - Signature: 'public static <T> Stream<T> generate(Supplier<T> s)'.\r
   - Ideal for random numbers, timestamps, UUID generation, constant streams.\r
\r
3. MANDATORY RULE:\r
   - Always bound infinite streams using '.limit(n)', '.takeWhile(predicate)', or a finite terminal operation like '.findFirst()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"What is the difference between Stream.iterate() and Stream.generate()?",shortAnswer:"Stream.iterate() produces an ordered sequence where each element depends on the preceding element (stateful iteration: f(prev)), whereas Stream.generate() calls an independent Supplier<T> for each element without knowledge of previous elements.",explanation:"iterate is great for mathematical series (e.g. n+2, Fibonacci), while generate is great for independent values (e.g. UUID, Math.random).",hint:"iterate is sequential/dependent on previous value; generate calls a Supplier independently.",level:"Intermediate",codeExample:"Stream.iterate(1, n → n * 2); // 1, 2, 4, 8, 16...\\nStream.generate(UUID::randomUUID); // independent UUIDs"},{question:"How does the Java 9 three-argument Stream.iterate() mimic a traditional for loop?",shortAnswer:"Stream.iterate(seed, hasNext, next) maps directly to for(initialization; condition; update), terminating as soon as the hasNext predicate evaluates to false.",explanation:"This eliminates the need to remember to attach .takeWhile() or .limit() when generating bounded ranges.",hint:"seed = init, predicate = condition, unaryOperator = increment.",level:"Beginner",codeExample:"Stream.iterate(0, i → i < 10, i → i + 1) === for(int i=0; i<10; i++)"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Infinite Streams"}),": Stream.iterate() & Stream.generate()"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Generating unbounded streams of data with seed iterations, Java 9 predicate termination, and supplier generators."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"InfiniteStreamsDemo.java",highlightLines:[18,25,31,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Stream API Pipeline FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:S,title:"Module 009_004 Topic 7: Infinite Streams",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic7_infinite_streams_note.txt"})}),e.jsx(a,{note:"Infinite streams must ALWAYS be coupled with short-circuiting operations like limit(n) or takeWhile(predicate); otherwise, your program will enter an infinite loop! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 8: Primitive Streams (IntStream, LongStream, DoubleStream) & Performance\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.IntSummaryStatistics;\r
import java.util.List;\r
import java.util.stream.IntStream;\r
import java.util.stream.Stream;\r
\r
public class PrimitiveStreamsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: PRIMITIVE STREAMS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. IntStream.range(1, 5) [Exclusive] vs IntStream.rangeClosed(1, 5) [Inclusive]\r
        System.out.print("1. IntStream.range(1, 5) [1..4]: ");\r
        IntStream.range(1, 5).forEach(n -> System.out.print(n + " "));\r
        System.out.println();\r
\r
        System.out.print("2. IntStream.rangeClosed(1, 5) [1..5]: ");\r
        IntStream.rangeClosed(1, 5).forEach(n -> System.out.print(n + " "));\r
        System.out.println();\r
\r
        // 3. Built-in Numeric Terminal Reductions: sum(), average(), min(), max()\r
        int sum = IntStream.rangeClosed(1, 100).sum();\r
        System.out.println("\\n3. Sum of 1 to 100 via IntStream: " + sum);\r
\r
        // 4. IntSummaryStatistics: All summary stats in a single pass\r
        IntSummaryStatistics stats = IntStream.of(88, 94, 76, 91, 65).summaryStatistics();\r
        System.out.println("4. Student Score Statistics:");\r
        System.out.println("   - Count   : " + stats.getCount());\r
        System.out.println("   - Min     : " + stats.getMin());\r
        System.out.println("   - Max     : " + stats.getMax());\r
        System.out.println("   - Average : " + stats.getAverage());\r
        System.out.println("   - Sum     : " + stats.getSum());\r
\r
        // 5. Converting between Object Stream and Primitive Stream (mapToInt vs boxed)\r
        List<String> names = List.of("Swadeep", "Tuhina", "Abhronila");\r
        IntStream lengthStream = names.stream().mapToInt(String::length); // Object -> Primitive\r
        Stream<Integer> boxedStream = lengthStream.boxed();               // Primitive -> Object\r
        System.out.println("\\n5. Boxed lengths list: " + boxedStream.toList());\r
\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 8: Primitive Streams (IntStream, LongStream, DoubleStream)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SPECIALIZED PRIMITIVE STREAMS:\r
   - 'IntStream', 'LongStream', 'DoubleStream'.\r
   - Avoids heap overhead of 'Stream<Integer>', 'Stream<Long>', 'Stream<Double>'.\r
\r
2. KEY PRIMITIVE STREAM METHODS:\r
   - Range Creation: 'IntStream.range(1, 10)' (exclusive), 'IntStream.rangeClosed(1, 10)' (inclusive).\r
   - Numeric Reductions: '.sum()', '.average()', '.min()', '.max()', '.summaryStatistics()'.\r
   - Conversions:\r
     * Object → Primitive: 'stream.mapToInt(...)', 'stream.mapToLong(...)', 'stream.mapToDouble(...)'.\r
     * Primitive → Object: 'intStream.boxed()' (Stream<Integer>) or 'intStream.mapToObj(...)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"What is the difference between IntStream.range() and IntStream.rangeClosed()?",shortAnswer:"IntStream.range(start, end) excludes the end value [start, end), whereas IntStream.rangeClosed(start, end) includes the end value [start, end].",explanation:"range(1, 5) generates 1, 2, 3, 4 while rangeClosed(1, 5) generates 1, 2, 3, 4, 5.",hint:"range is exclusive of upper bound; rangeClosed is inclusive.",level:"Beginner",codeExample:"IntStream.range(1, 3); // 1, 2\\nIntStream.rangeClosed(1, 3); // 1, 2, 3"},{question:"What is IntSummaryStatistics and why is it more efficient than calling min(), max(), and average() separately?",shortAnswer:"IntSummaryStatistics calculates count, min, max, sum, and average in a single traversal of the stream. Calling min(), max(), and average() separately would require re-running 3 separate stream passes.",explanation:"Since streams can only be consumed once, summaryStatistics provides an efficient 1-pass solution.",hint:"Gathers all 5 statistical metrics in a single pass over the stream.",level:"Intermediate",codeExample:"IntSummaryStatistics stats = IntStream.of(10, 20, 30).summaryStatistics();\\nstats.getAverage(); // 20.0"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Primitive Streams"}),": IntStream, LongStream & DoubleStream"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Zero-overhead numeric processing: ranges, statistical summaries, mapping to/from object streams without auto-boxing penalties."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"PrimitiveStreamsDemo.java",highlightLines:[18,25,32,38,45]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Stream API Pipeline FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:y,title:"Module 009_004 Topic 8: Primitive Streams",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic8_primitive_streams_note.txt"})}),e.jsx(a,{note:"Whenever you calculate sums, averages, min/max, or numeric ranges, NEVER use Stream<Integer>! Always use IntStream, LongStream, or DoubleStream to dodge thousands of garbage collection allocations! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),A=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 9: Anatomy of a Stream Pipeline: Source -> Intermediate Operations -> Terminal Operation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.List;\r
\r
public class StreamPipelineAnatomyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: ANATOMY OF A STREAM PIPELINE - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentRoster = List.of(\r
            "Swadeep Paul", "Tuhina Das", "Abhronila Das", \r
            "Debangshu Mukherjee", "Priya Sharma", "Anish Dey"\r
        );\r
\r
        System.out.println(">>> 3-STAGE PIPELINE BREAKDOWN:");\r
        System.out.println("  1. SOURCE       : studentRoster.stream()");\r
        System.out.println("  2. INTERMEDIATE : .filter(name -> name.contains('Das'))");\r
        System.out.println("  3. INTERMEDIATE : .map(String::toUpperCase)");\r
        System.out.println("  4. TERMINAL     : .toList() (Materializes output & triggers computation)\\n");\r
\r
        // Executing the complete pipeline\r
        List<String> dasFamily = studentRoster.stream()                 // 1. SOURCE\r
            .filter(name -> name.contains("Das"))                      // 2. INTERMEDIATE (Stateless)\r
            .map(String::toUpperCase)                                 // 3. INTERMEDIATE (Stateless)\r
            .toList();                                                // 4. TERMINAL\r
\r
        System.out.println("Pipeline Execution Result: " + dasFamily);\r
\r
        System.out.println("\\n>>> PIPELINE RULES:");\r
        System.out.println("  - Must have EXACTLY 1 Source.");\r
        System.out.println("  - Can have 0, 1, or MULTIPLE Intermediate operations.");\r
        System.out.println("  - Must have EXACTLY 1 Terminal operation to trigger execution.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 9: Anatomy of a Stream Pipeline\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE THREE PIPELINE STAGES:\r
   STAGE 1: SOURCE\r
   - Ingestion point (Collection, Array, I/O channel, Generator, Range).\r
   \r
   STAGE 2: INTERMEDIATE OPERATIONS (0 or More)\r
   - Transforms one stream into another stream.\r
   - Always LAZY (no work is performed until terminal operation is reached).\r
   - Examples: filter(), map(), flatMap(), distinct(), sorted(), peek(), limit(), skip().\r
\r
   STAGE 3: TERMINAL OPERATION (Exactly 1)\r
   - Consumes the stream pipeline and produces a non-stream result (List, int, void, Optional).\r
   - Triggers the actual traversal and processing of elements.\r
   - Examples: forEach(), collect(), toList(), count(), reduce(), min(), max(), findFirst().\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,I=[{question:"Can a Stream pipeline exist without any intermediate operations?",shortAnswer:"Yes! A pipeline can go directly from a Source to a Terminal Operation (e.g. list.stream().forEach(System.out::println) or list.stream().count()).",explanation:"Zero or more intermediate operations are permitted between source and terminal.",hint:"Intermediate operations are optional; source and terminal operations are mandatory.",level:"Beginner",codeExample:"long totalCount = students.stream().count(); // 0 intermediate operations"},{question:"What happens if a stream pipeline defines intermediate operations but never calls a terminal operation?",shortAnswer:"Absolutely nothing executes! The intermediate operations remain lazy declarations, no elements are pulled from the source, and zero CPU cycles are spent on computations.",explanation:"Terminal operations act as the ignition key that starts the data processing engine.",hint:"Without a terminal operation, the pipeline is inert and never runs.",level:"Beginner",codeExample:"Stream<String> s = list.stream().filter(x → { System.out.println(x); return true; }); // Nothing printed!"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Anatomy of a ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Stream Pipeline"}),": Source, Intermediate & Terminal Operations"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Deconstructing the 3-phase lifecycle of stream execution: data source ingestion, declarative intermediate transformations, and terminal materialization."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:A,title:"StreamPipelineAnatomyDemo.java",highlightLines:[18,25,32,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Stream API Pipeline FAQs",questions:I})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:v,title:"Module 009_004 Topic 9: Anatomy of a Stream Pipeline",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic9_anatomy_of_stream_pipeline_note.txt"})}),e.jsx(a,{note:"A stream pipeline is like an industrial assembly line: the raw materials enter at the Source, go through various transformation and sorting stations (Intermediate Operations), and the final product is packaged and shipped at the Terminal Station! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{P as T,w as a,R as b,C as c,O as d};
