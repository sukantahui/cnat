import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 0: What is the Stream API? Declarative vs Imperative Processing\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.ArrayList;\r
import java.util.Collections;\r
import java.util.List;\r
import java.util.stream.Collectors;\r
\r
public class WhatIsStreamApiDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT IS THE STREAM API? - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<Student> students = List.of(\r
            new Student("Swadeep Paul", "Barrackpore", 88.5),\r
            new Student("Tuhina Das", "Naihati", 94.0),\r
            new Student("Abhronila Das", "Shyamnagar", 76.0),\r
            new Student("Debangshu Mukherjee", "Ichapur", 91.5),\r
            new Student("Priya Sharma", "Barrackpore", 65.0)\r
        );\r
\r
        // --- 1. OLD IMPERATIVE STYLE (HOW to do it: loops, temp collections, mutable flags) ---\r
        List<String> topStudentsImperative = new ArrayList<>();\r
        for (Student s : students) {\r
            if (s.getScore() >= 85.0) {\r
                topStudentsImperative.add(s.getName().toUpperCase());\r
            }\r
        }\r
        Collections.sort(topStudentsImperative);\r
        System.out.println("1. Top Students (Imperative Loop): " + topStudentsImperative);\r
\r
        // --- 2. MODERN DECLARATIVE STREAM PIPELINE (WHAT to do: filter, map, sorted, collect) ---\r
        List<String> topStudentsDeclarative = students.stream()\r
            .filter(s -> s.getScore() >= 85.0)           // Filter condition\r
            .map(s -> s.getName().toUpperCase())        // Transformation\r
            .sorted()                                   // Ordering\r
            .collect(Collectors.toList());              // Terminal collection\r
\r
        System.out.println("2. Top Students (Stream Pipeline): " + topStudentsDeclarative);\r
\r
        System.out.println("\\n>>> KEY BENEFITS OF STREAM API:");\r
        System.out.println("  1. Declarative: Expresses intent cleanly without boilerplate loops.");\r
        System.out.println("  2. Composable: Pipelines easily chain filter, map, sort, limit operations.");\r
        System.out.println("  3. Parallelizable: Seamless transition to multi-core processing via .parallelStream().");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    static class Student {\r
        private final String name;\r
        private final String center;\r
        private final double score;\r
\r
        public Student(String name, String center, double score) {\r
            this.name = name;\r
            this.center = center;\r
            this.score = score;\r
        }\r
\r
        public String getName() { return name; }\r
        public String getCenter() { return center; }\r
        public double getScore() { return score; }\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 0: What is the Stream API (Declarative Data Processing)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS THE STREAM API (Java 8+):\r
   - A sequence of elements supporting sequential and parallel aggregate operations.\r
   - Operates on a declarative model: developer specifies WHAT to achieve rather than\r
     HOW to mechanically index and loop through data.\r
\r
2. IMPERATIVE VS DECLARATIVE:\r
   - Imperative: Uses for/while loops, temporary mutable collections, manual counters.\r
     Hard to read, error-prone, tightly coupled with sequential execution.\r
   - Declarative (Streams): Method chaining of functional transformations (filter, map, reduce).\r
     Clean, expressive, decoupled from underlying data iteration.\r
\r
3. KEY STREAM CHARACTERISTICS:\r
   - Not a data structure (does not store elements).\r
   - Functional in nature (does not modify the underlying source).\r
   - Lazily evaluated (computations deferred until terminal operation).\r
   - Consumable only once (cannot reuse a closed stream).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"What is the primary architectural purpose of the Java 8 Stream API?",shortAnswer:"The Stream API provides a declarative, functional pipeline for processing sequences of elements (filtering, transforming, aggregating) without mutating the underlying data source and enabling easy parallelization.",explanation:"Introduced in Java 8, Streams allow developers to write concise queries over in-memory collections similar to SQL queries over database tables.",hint:"Declarative functional pipeline over collections and data sources.",level:"Beginner",codeExample:"List<String> list = students.stream().filter(s → s.getScore() > 80).map(Student::getName).toList();"},{question:"How does declarative stream processing differ fundamentally from imperative loop processing?",shortAnswer:"Imperative processing focuses on 'HOW to do it' (manual iteration, index management, state mutations in temp lists), whereas Declarative stream processing focuses on 'WHAT to do' (specifying transformations via pure functions).",explanation:"Declarative pipelines improve maintainability, reduce bug surface area, and abstract execution mechanics away from business logic.",hint:"HOW (loops and manual mutations) vs WHAT (functional composition).",level:"Intermediate",codeExample:"// Declarative:\\nstudents.stream().filter(s → s.isActive()).forEach(System.out::println);"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What is the ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Stream API"}),"? Declarative Data Processing Pipelines"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Transitioning from imperative loops to declarative stream pipelines: focus on WHAT data to process rather than HOW to step through iterations."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"WhatIsStreamApiDemo.java",highlightLines:[18,22,28,30,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Stream API Pipeline FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 009_004 Topic 0: What is the Stream API",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic0_what_is_stream_api_note.txt"})}),e.jsx(a,{note:"Imperative code is like cooking by describing every single muscle movement. Declarative streams are like writing a recipe: filter high scorers, extract their names, sort them alphabetically, and collect the result! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 1: Streams vs Collections: Architecture & Lifecycle Comparison\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
import java.util.stream.Stream;\r
\r
public class StreamsVsCollectionsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: STREAMS VS COLLECTIONS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. COLLECTION: In-memory data structure, stores elements eagerly\r
        List<String> centers = new ArrayList<>();\r
        centers.add("Barrackpore");\r
        centers.add("Naihati");\r
        centers.add("Shyamnagar");\r
        centers.add("Ichapur");\r
        System.out.println("1. Collection in Memory (Eager Storage): " + centers);\r
\r
        // 2. STREAM: Transient computation pipeline (stores NO elements)\r
        Stream<String> centerStream = centers.stream()\r
            .map(String::toUpperCase);\r
\r
        System.out.println("2. Stream created: Centers mapped to upper-case (computation not yet triggered)");\r
\r
        // 3. Terminal operation triggers execution and consumes stream\r
        System.out.print("3. Executing Terminal Operation (forEach): ");\r
        centerStream.forEach(s -> System.out.print(s + " | "));\r
        System.out.println();\r
\r
        // 4. ATTEMPTING REUSE: Streams CANNOT be consumed twice!\r
        System.out.println("\\n4. Attempting to reuse the consumed stream:");\r
        try {\r
            centerStream.forEach(System.out::println);\r
        } catch (IllegalStateException ex) {\r
            System.err.println("   [CAUGHT EXPECTED EXCEPTION]: " + ex.getMessage());\r
            System.out.println("   --> Streams are single-use disposable pipelines! Once closed, you must obtain a new stream.");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 1: Streams vs Collections\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ARCHITECTURAL COMPARISON MATRIX:\r
   -----------------------------------------------------------------------------\r
   FEATURE              COLLECTION                       STREAM\r
   -----------------------------------------------------------------------------\r
   Primary Role         Data storage in memory          Data computation & processing\r
   Evaluation           Eager (computed on addition)    Lazy (computed on terminal call)\r
   Iteration            External (for, Iterator)        Internal (forEach, map, filter)\r
   Reusability          Reusable infinite times         Single-use only (closed upon termination)\r
   Mutation             Mutates internal structure      Non-mutating (pure functional)\r
   Memory Footprint     Proportional to element count   Near-zero (pulls on demand)\r
   -----------------------------------------------------------------------------\r
\r
2. CRITICAL PITFALL:\r
   - Re-using a consumed Stream throws 'java.lang.IllegalStateException: stream has already been operated upon or closed'.\r
   - Solution: Obtain a fresh stream via 'collection.stream()' for each pipeline.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,d=[{question:"Why does calling a terminal operation twice on the same Stream instance throw an IllegalStateException?",shortAnswer:"Streams are single-use consumable pipelines designed around lazy evaluation and internal iteration. Once a terminal operation executes, the pipeline lifecycle finishes and its elements are fully consumed, rendering the instance closed.",explanation:"Unlike collections which store elements persistently, streams are transient conduits of data.",hint:"Streams are single-use pipelines, not reusable data structures.",level:"Intermediate",codeExample:"Stream<String> s = list.stream();\\ns.forEach(System.out::println);\\ns.forEach(System.out::println); // Throws IllegalStateException!"},{question:"Explain the difference between Internal Iteration (Streams) and External Iteration (Collections).",shortAnswer:"External Iteration requires the client code to explicitly pull elements using for-each loops or Iterators, controlling iteration order and state. Internal Iteration delegates traversal to the Stream runtime, enabling automated parallelization and pipeline optimization.",explanation:"Internal iteration allows the JVM to optimize pipeline loops, eliminate redundant passes, and distribute chunks across CPU cores.",hint:"External: you write the loop; Internal: Java manages iteration and optimization.",level:"Beginner",codeExample:"// External:\\nfor (String item : list) { ... }\\n// Internal:\\nlist.stream().forEach(item → ...);"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Streams vs Collections"}),": Data in Memory vs Computational Pipelines"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Demystifying the architectural divide: Collections store data structures in memory, whereas Streams are transient computational views over data."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"StreamsVsCollectionsDemo.java",highlightLines:[17,24,30,36,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Stream API Pipeline FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:m,title:"Module 009_004 Topic 1: Streams vs Collections",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic1_streams_vs_collections_note.txt"})}),e.jsx(a,{note:"Think of a DVD collection versus a YouTube video stream: the DVD holds physical data on disk (Collection), whereas YouTube streams frames on demand as you watch (Stream) without storing everything at once! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 2: The Three Core Stream Characteristics: Non-Mutating, Lazy, Single-Pass\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class StreamCharacteristicsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: CORE STREAM CHARACTERISTICS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> originalStudents = new ArrayList<>(List.of(\r
            "Swadeep Paul", "Tuhina Das", "Abhronila Das"\r
        ));\r
\r
        // --- CHARACTERISTIC 1: NON-MUTATING (Source Immutability) ---\r
        System.out.println("1. [NON-MUTATING] Original list before stream: " + originalStudents);\r
        List<String> uppercaseList = originalStudents.stream()\r
            .map(String::toUpperCase)\r
            .toList();\r
        System.out.println("   Transformed Stream Result: " + uppercaseList);\r
        System.out.println("   Original list after stream (UNTOUCHED): " + originalStudents);\r
\r
        // --- CHARACTERISTIC 2: LAZY EVALUATION ---\r
        System.out.println("\\n2. [LAZY EVALUATION] Setting up pipeline with logging peek:");\r
        var lazyStream = originalStudents.stream()\r
            .filter(name -> {\r
                System.out.println("   [DEBUG EVALUATED] Filtering: " + name);\r
                return name.startsWith("T");\r
            });\r
\r
        System.out.println("   --> Pipeline assembled! Notice NO logs printed above yet.");\r
        System.out.println("   --> Invoking terminal operation now...");\r
        long count = lazyStream.count(); // Terminal operation triggers execution\r
        System.out.println("   --> Terminal result count: " + count);\r
\r
        // --- CHARACTERISTIC 3: CONSUMABLE ONLY ONCE ---\r
        System.out.println("\\n3. [CONSUMABLE ONCE] Pipeline cannot be restarted once consumed.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 2: Core Stream Characteristics\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE THREE CORE STREAM CHARACTERISTICS:\r
   A. NON-MUTATING (Source Preservation):\r
      - Stream operations never modify the underlying source collection or array.\r
      - Produces new results or views, adhering to pure functional immutability.\r
\r
   B. LAZY EVALUATION (Deferred Execution):\r
      - Intermediate operations (filter, map, sorted) do NOT perform any computations\r
        at the moment they are declared.\r
      - Execution begins ONLY when a terminal operation (collect, count, forEach) is called.\r
      - Enables query optimizations (loop fusion, short-circuiting).\r
\r
   C. CONSUMABLE ONLY ONCE (Single-Pass Lifecycle):\r
      - A stream instance is traversed once and closed immediately upon terminal completion.\r
      - Attempting to invoke further operations triggers IllegalStateException.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,h=[{question:"What does it mean that Java Streams are 'Non-Mutating'?",shortAnswer:"A stream reads data from its underlying source but never modifies the original collection, array, or I/O channel. All transformations result in new intermediate streams or newly collected result structures.",explanation:"Non-mutation prevents race conditions in multithreaded environments and maintains functional purity.",hint:"Source data remains untouched; new results are produced.",level:"Beginner",codeExample:"List<String> src = List.of('a', 'b');\\nList<String> upper = src.stream().map(String::toUpperCase).toList();\\n// src is still ['a', 'b']!"},{question:"Why is lazy evaluation crucial for Stream API performance and memory efficiency?",shortAnswer:"Lazy evaluation allows the JVM to fuse multiple intermediate operations into a single pass over data, skip processing unneeded elements via short-circuiting (e.g. limit(5) or findFirst()), and avoid creating wasteful intermediate collection buffers.",explanation:"Without laziness, chaining 4 stream operations would generate 4 intermediate lists in memory.",hint:"Enables loop fusion, short-circuiting, and eliminates temporary buffer allocations.",level:"Intermediate",codeExample:"Stream.iterate(1, n → n + 1).filter(n → n % 2 == 0).limit(3).forEach(System.out::println);"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Core ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Stream Characteristics"}),": Non-Mutating, Lazy & Consumable Once"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"The three golden pillars of Java Streams: immutability of source data, deferred computation, and single-pass lifecycle."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"StreamCharacteristicsDemo.java",highlightLines:[18,22,28,33,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Stream API Pipeline FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:S,title:"Module 009_004 Topic 2: Core Stream Characteristics",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic2_core_stream_characteristics_note.txt"})}),e.jsx(a,{note:"Always verify that your original list is untouched after a stream operation! If you need modified data, collect it into a brand new collection. Streams never tamper with source truth. — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 3: Creating Streams Overview - Core Factories & Sources\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.Arrays;\r
import java.util.List;\r
import java.util.stream.IntStream;\r
import java.util.stream.Stream;\r
\r
public class CreatingStreamsOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: CREATING STREAMS OVERVIEW - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. From Collection: list.stream()\r
        List<String> branchList = List.of("Barrackpore", "Naihati", "Shyamnagar");\r
        Stream<String> s1 = branchList.stream();\r
        System.out.println("1. From List: " + s1.toList());\r
\r
        // 2. From Array: Arrays.stream(array)\r
        String[] branchArray = {"Ichapur", "Titagarh", "Kankinara"};\r
        Stream<String> s2 = Arrays.stream(branchArray);\r
        System.out.println("2. From Array: " + s2.toList());\r
\r
        // 3. From Direct Values: Stream.of(...)\r
        Stream<String> s3 = Stream.of("Java", "Spring Boot", "Docker");\r
        System.out.println("3. From Stream.of(): " + s3.toList());\r
\r
        // 4. Stream.builder()\r
        Stream<String> s4 = Stream.<String>builder()\r
            .add("AccoTax GST")\r
            .add("Coder IT Services")\r
            .build();\r
        System.out.println("4. From Stream.builder(): " + s4.toList());\r
\r
        // 5. Primitive Numeric Stream: IntStream.rangeClosed(1, 5)\r
        System.out.print("5. Primitive IntStream.rangeClosed(1, 5): ");\r
        IntStream.rangeClosed(1, 5).forEach(n -> System.out.print(n + " "));\r
        System.out.println();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 3: Creating Streams Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STREAM CREATION TAXONOMY:\r
   -----------------------------------------------------------------------------\r
   SOURCE                   METHOD SIGNATURE                   EXAMPLE\r
   -----------------------------------------------------------------------------\r
   Collection               collection.stream()                list.stream()\r
   Parallel Collection      collection.parallelStream()        list.parallelStream()\r
   Array                    Arrays.stream(array)               Arrays.stream(arr)\r
   Explicit Values          Stream.of(v1, v2, ...)             Stream.of("A", "B")\r
   Nullable Value (Java 9)  Stream.ofNullable(val)             Stream.ofNullable(str)\r
   Stream Builder           Stream.builder().add().build()     Stream.<T>builder()...\r
   Infinite Sequence        Stream.iterate(seed, operator)     Stream.iterate(0, n → n+2)\r
   Infinite Generator       Stream.generate(supplier)          Stream.generate(Math::random)\r
   Primitive Range          IntStream.range(from, to)          IntStream.range(1, 100)\r
   Lines of File (NIO.2)    Files.lines(path)                  Files.lines(Paths.get("data.txt"))\r
   Pattern Regex (Java 8)   pattern.splitAsStream(text)        Pattern.compile(",").splitAsStream(csv)\r
   -----------------------------------------------------------------------------\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"What is the difference between Stream.of() and Arrays.stream() when passing an array of primitive ints?",shortAnswer:"Arrays.stream(int[]) returns an optimized primitive IntStream, whereas Stream.of(int[]) treats the entire primitive array as a single object element producing a Stream<int[]> of size 1 instead of unpacking individual integers!",explanation:"To create a Stream of individual integers from primitive int[], use Arrays.stream(int[]) or IntStream.of(int[]).",hint:"Watch out for generics treating primitive arrays as single Object references in Stream.of()!",level:"Intermediate",codeExample:"int[] arr = {1, 2, 3};\\nIntStream s1 = Arrays.stream(arr); // 3 elements\\nStream<int[]> s2 = Stream.of(arr); // 1 element containing the array!"},{question:"When should you use Stream.builder() instead of Stream.of()?",shortAnswer:"Stream.builder() is ideal when elements are produced dynamically across multiple conditional branches or loops before the stream is finalized and built.",explanation:"Stream.of() requires all elements to be known and present at invocation time as varargs.",hint:"Use builder pattern when incrementally constructing a stream pipeline.",level:"Beginner",codeExample:"Stream.Builder<String> b = Stream.builder();\\nif (condition) b.add('Val1');\\nStream<String> s = b.build();"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Creating Streams"})," Overview: Sources, Factories & Builders"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"A complete taxonomy of Stream creation techniques: Collections, Arrays, Values, Infinite generators, Primitive ranges, and Stream builders."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:x,title:"CreatingStreamsOverviewDemo.java",highlightLines:[18,24,30,36,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Stream API Pipeline FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:y,title:"Module 009_004 Topic 3: Creating Streams Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic3_creating_streams_overview_note.txt"})}),e.jsx(a,{note:"Always pick the most direct stream factory for your data type: collections use .stream(), arrays use Arrays.stream(), loose values use Stream.of(), and numeric loops use IntStream.range()! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 4: Creating Streams from Java Collections (List, Set, Map)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.HashMap;\r
import java.util.HashSet;\r
import java.util.List;\r
import java.util.Map;\r
import java.util.Set;\r
\r
public class StreamsFromCollectionsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: STREAMS FROM COLLECTIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Streaming a List\r
        List<String> studentList = List.of("Swadeep", "Tuhina", "Abhronila", "Debangshu");\r
        System.out.println("1. Streaming List (Filter >= 7 chars):");\r
        studentList.stream()\r
            .filter(name -> name.length() >= 7)\r
            .forEach(name -> System.out.println("   - " + name));\r
\r
        // 2. Streaming a Set (Deduplicated, Unordered)\r
        Set<String> centerSet = new HashSet<>(List.of("Barrackpore", "Naihati", "Shyamnagar", "Barrackpore"));\r
        System.out.println("\\n2. Streaming Set (Sorted uppercase):");\r
        centerSet.stream()\r
            .sorted()\r
            .map(String::toUpperCase)\r
            .forEach(center -> System.out.println("   - " + center));\r
\r
        // 3. Streaming a Map (via entrySet(), keySet(), values())\r
        Map<String, Double> scoreMap = new HashMap<>();\r
        scoreMap.put("Swadeep Paul", 92.5);\r
        scoreMap.put("Tuhina Das", 95.0);\r
        scoreMap.put("Abhronila Das", 89.0);\r
\r
        System.out.println("\\n3. Streaming Map via entrySet() (Distinction >= 90.0):");\r
        scoreMap.entrySet().stream()\r
            .filter(entry -> entry.getValue() >= 90.0)\r
            .forEach(entry -> System.out.println("   - " + entry.getKey() + " scored: " + entry.getValue() + "%"));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 4: Creating Streams from Collections\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COLLECTION INTERFACE INTEGRATION:\r
   - Java 8 added default methods to 'java.util.Collection<E>':\r
     1. 'default Stream<E> stream()' → Returns a sequential stream.\r
     2. 'default Stream<E> parallelStream()' → Returns a parallel stream backed by Common ForkJoinPool.\r
\r
2. STREAMING DIFFERENT COLLECTION TYPES:\r
   - List<T>: 'list.stream()' (Preserves encounter order).\r
   - Set<T>: 'set.stream()' (Unordered, deduplicated).\r
   - Queue<T>: 'queue.stream()' (Streams elements without polling/removing).\r
   - Map<K, V>:\r
     * 'map.entrySet().stream()' → Stream<Map.Entry<K, V>> (Most useful for key+value logic).\r
     * 'map.keySet().stream()' → Stream<K>.\r
     * 'map.values().stream()' → Stream<V>.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,T=[{question:"Why does Map<K,V> not have a direct .stream() method?",shortAnswer:"Map is not a sub-interface of java.util.Collection because it models key-value pair associations rather than a single sequence of elements. To stream a map, developers choose between map.entrySet().stream(), map.keySet().stream(), or map.values().stream().",explanation:"The separation allows clear intent regarding whether keys, values, or entries are being processed.",hint:"Map does not extend Collection; use entrySet(), keySet(), or values().",level:"Beginner",codeExample:"map.entrySet().stream().filter(e → e.getValue() > 50).forEach(e → System.out.println(e.getKey()));"},{question:"Does calling list.stream() modify or lock the underlying list?",shortAnswer:"No, calling list.stream() creates a transient Spliterator over the list without modifying, copying, or locking the list. However, structurally modifying the list while streaming will trigger a ConcurrentModificationException.",explanation:"Non-interference is a core rule of the Stream API.",hint:"Stream does not copy or lock the collection, but concurrent modification must be avoided.",level:"Intermediate",codeExample:"// Avoid modifying source during stream execution:\\nlist.stream().forEach(x → list.add('new')); // Throws ConcurrentModificationException!"}];function I(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creating Streams from ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Collections"}),": List, Set & Map Entries"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Harnessing the Collection.stream() default method across Java Collections Framework data structures."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"StreamsFromCollectionsDemo.java",highlightLines:[18,25,31,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Stream API Pipeline FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:A,title:"Module 009_004 Topic 4: Streams from Collections",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic4_streams_from_collections_note.txt"})}),e.jsx(a,{note:"Remember that Map does NOT implement Collection directly. To stream a Map, you must call map.keySet().stream(), map.values().stream(), or best of all, map.entrySet().stream()! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"}));export{j as T,w as a,O as b,P as c,L as d};
