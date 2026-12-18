import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 10: Lazy Evaluation Mechanics & Loop Fusion\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.List;\r
import java.util.Optional;\r
\r
public class LazyEvaluationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: LAZY EVALUATION & SHORT-CIRCUITING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentNames = List.of(\r
            "Anish", "Swadeep Paul", "Tuhina Das", \r
            "Abhronila Das", "Debangshu Mukherjee", "Priya"\r
        );\r
\r
        System.out.println(">>> STEP 1: Building lazy stream (Filtering length > 6 and Mapping to Upper)...");\r
        // Intermediate operations only build the execution graph:\r
        var pipeline = studentNames.stream()\r
            .filter(name -> {\r
                System.out.println("   [FILTER EVALUATED] Testing: " + name);\r
                return name.length() > 6;\r
            })\r
            .map(name -> {\r
                System.out.println("   [MAP EVALUATED] Transforming: " + name);\r
                return name.toUpperCase();\r
            });\r
\r
        System.out.println(">>> STEP 2: Notice NOTHING was printed above during declaration!");\r
        System.out.println(">>> STEP 3: Invoking short-circuiting terminal operation: findFirst()...\\n");\r
\r
        Optional<String> firstMatch = pipeline.findFirst();\r
\r
        System.out.println("\\n>>> RESULT: " + firstMatch.orElse("None"));\r
        System.out.println("\\n>>> OBSERVATION:");\r
        System.out.println("  - Notice that 'Tuhina Das', 'Abhronila Das', and 'Debangshu Mukherjee' were NEVER TOUCHED!");\r
        System.out.println("  - Execution halted the moment findFirst() satisfied its condition with 'Swadeep Paul'.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 10: Lazy Evaluation & Short-Circuit Optimization\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS LAZY EVALUATION:\r
   - Intermediate operations are not executed when defined.\r
   - They register a series of transformation stages in an internal linked pipeline.\r
   - Computation begins only when a terminal operation is called.\r
\r
2. LOOP FUSION (Vertical Pipeline Traversal):\r
   - Rather than making 3 separate horizontal passes over all N elements (pass 1 for filter,\r
     pass 2 for map, pass 3 for limit), elements are pushed individually through the\r
     entire vertical pipeline one at a time.\r
\r
3. SHORT-CIRCUITING OPTIMIZATION:\r
   - Operations like 'limit(n)', 'findFirst()', 'findAny()', 'anyMatch()', 'allMatch()'\r
     can terminate stream traversal immediately without evaluating remaining elements.\r
   - Allows processing infinite streams safely.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"What is 'Loop Fusion' in the Java Stream API?",shortAnswer:"Loop Fusion is a stream engine optimization where multiple chained intermediate operations (e.g. filter, map, filter) are merged into a single pass per element rather than executing multiple iterations over the whole collection.",explanation:"This drastically reduces memory allocation and enhances CPU cache locality.",hint:"Fusing multiple operations into a single pass per element.",level:"Intermediate",codeExample:"list.stream().filter(f).map(m).findFirst(); // Only evaluates elements until 1st match passes both f and m!"},{question:"Which stream operations qualify as 'short-circuiting' operations?",shortAnswer:"Intermediate short-circuiting: limit(), takeWhile() (Java 9). Terminal short-circuiting: findFirst(), findAny(), anyMatch(), allMatch(), noneMatch().",explanation:"Short-circuiting operations can finish processing before inspecting the entire stream source.",hint:"Operations that can finish without inspecting all source elements.",level:"Intermediate",codeExample:"Stream.iterate(1, n → n + 1).limit(5).toList(); // Short-circuits infinite generator at 5 elements."}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Understanding ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Lazy Evaluation"})," & Short-Circuit Optimization"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Seeing under the hood of Java Streams: how loop fusion and short-circuiting prevent unnecessary computations and redundant loops."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"LazyEvaluationDemo.java",highlightLines:[18,25,34,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Stream API Pipeline FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 009_004 Topic 10: Lazy Evaluation Mechanics",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic10_lazy_evaluation_mechanics_note.txt"})}),e.jsx(a,{note:"Notice how only the exact required elements travel through the filter and map pipeline! Streams do not loop over the entire list for filter and then again for map; they fuse operations into a single vertical pass per element. — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 11: Stateless vs Stateful Intermediate Operations\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.List;\r
\r
public class StatelessVsStatefulDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: STATELESS VS STATEFUL OPERATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<Integer> numbers = List.of(5, 2, 8, 2, 9, 1, 5, 4);\r
\r
        System.out.println(">>> 1. STATELESS PIPELINE (filter, map, peek):");\r
        System.out.println("    - Each element is processed independently in O(1) memory.");\r
        numbers.stream()\r
            .filter(n -> n > 3)                   // Stateless\r
            .map(n -> n * 10)                     // Stateless\r
            .forEach(n -> System.out.print(n + " "));\r
        System.out.println();\r
\r
        System.out.println("\\n>>> 2. STATEFUL PIPELINE (distinct, sorted):");\r
        System.out.println("    - 'distinct()' maintains a Set of seen elements.");\r
        System.out.println("    - 'sorted()' must BUFFER ALL elements before emitting the first element!");\r
        numbers.stream()\r
            .distinct()                           // Stateful (remembers seen elements)\r
            .sorted()                             // Stateful (full buffer required)\r
            .forEach(n -> System.out.print(n + " "));\r
        System.out.println();\r
\r
        System.out.println("\\n>>> ARCHITECTURAL COMPARISON:");\r
        System.out.println("  - Stateless operations can stream infinite data easily.");\r
        System.out.println("  - Calling sorted() on an infinite stream causes an OutOfMemoryError!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 11: Stateless vs Stateful Operations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STATELESS INTERMEDIATE OPERATIONS:\r
   - Definition: Processing of an element does NOT depend on any previously seen elements.\r
   - Memory overhead: O(1) per element.\r
   - Operations: 'filter()', 'map()', 'mapToInt()', 'flatMap()', 'peek()'.\r
   - Parallel friendly: Scales linearly across CPU cores with zero synchronization overhead.\r
\r
2. STATEFUL INTERMEDIATE OPERATIONS:\r
   - Definition: Processing of an element depends on previously seen elements or requires\r
     buffering multiple elements before emitting output.\r
   - Operations:\r
     * 'distinct()': Remembers all previously processed items via hash table.\r
     * 'sorted()': Must buffer the ENTIRE stream before sorting and releasing the first item.\r
     * 'limit(n)', 'skip(n)': Tracks element count state.\r
   - Warning: Calling 'sorted()' on an infinite stream will freeze and crash with OutOfMemoryError.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,d=[{question:"Why does calling sorted() on an infinite stream cause an OutOfMemoryError?",shortAnswer:"sorted() is a stateful operation that must see and buffer ALL elements in memory to determine their global order before emitting the first sorted element. On an infinite stream, buffering never completes until heap memory is exhausted.",explanation:"Stateless operations (filter, map) can handle infinite streams if bounded by limit(); sorted() requires a finite bounded stream.",hint:"sorted() must buffer every single element before it can determine what comes first.",level:"Intermediate",codeExample:"// Crashing example:\\nStream.iterate(1, n → n + 1).sorted().limit(5).toList(); // OutOfMemoryError!"},{question:"How does distinct() maintain state internally during stream execution?",shortAnswer:"distinct() internally creates and populates a HashSet (or ConcurrentHashSet in parallel mode) using element hashCode() and equals() methods to filter out duplicates.",explanation:"For large streams with many unique items, distinct() incurs heap memory overhead proportional to the number of distinct elements.",hint:"Uses hash-based set tracking under the hood.",level:"Intermediate",codeExample:"stream.distinct() // Checks seenSet.add(element)"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Intermediate Operations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Stateless vs Stateful"})," Classifications"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understanding the crucial architectural boundary between stateless transformations (O(1) memory) and stateful aggregations (requiring buffer memory)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"StatelessVsStatefulDemo.java",highlightLines:[18,25,33,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Stream API Pipeline FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:c,title:"Module 009_004 Topic 11: Stateless vs Stateful Operations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic11_stateless_vs_stateful_operations_note.txt"})}),e.jsx(a,{note:"Stateless operations like filter and map process elements independently in constant memory. Stateful operations like sorted and distinct must buffer elements before producing output, which impacts memory and parallel scaling! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 12: filter(Predicate) - Selecting Elements Matching Conditions\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.List;\r
import java.util.function.Predicate;\r
\r
public class FilterPredicateDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: FILTER(PREDICATE) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentCourse> enrollments = List.of(\r
            new StudentCourse("Swadeep Paul", "Barrackpore", "Java Core", 92.0, true),\r
            new StudentCourse("Tuhina Das", "Naihati", "Spring Boot", 95.0, true),\r
            new StudentCourse("Abhronila Das", "Shyamnagar", "Java Core", 78.0, false),\r
            new StudentCourse("Debangshu Mukherjee", "Ichapur", "DevOps", 88.0, true),\r
            new StudentCourse("Priya Sharma", "Barrackpore", "Java Core", 84.0, true)\r
        );\r
\r
        // 1. Basic Single Filter\r
        System.out.println("1. Java Core Enrolled Students:");\r
        enrollments.stream()\r
            .filter(e -> "Java Core".equals(e.course()))\r
            .forEach(e -> System.out.println("   - " + e.studentName() + " (" + e.center() + ")"));\r
\r
        // 2. Chained Multiple Filters\r
        System.out.println("\\n2. Active Students with Score >= 85.0 (Chained Filters):");\r
        enrollments.stream()\r
            .filter(StudentCourse::active)\r
            .filter(e -> e.score() >= 85.0)\r
            .forEach(e -> System.out.println("   - " + e.studentName() + " scored: " + e.score()));\r
\r
        // 3. Composed Predicate using and() & or()\r
        Predicate<StudentCourse> isBarrackpore = e -> "Barrackpore".equals(e.center());\r
        Predicate<StudentCourse> isDistinction = e -> e.score() >= 90.0;\r
\r
        System.out.println("\\n3. Barrackpore Center OR Distinction Score:");\r
        enrollments.stream()\r
            .filter(isBarrackpore.or(isDistinction))\r
            .forEach(e -> System.out.println("   - " + e.studentName() + " (" + e.center() + ", " + e.score() + ")"));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentCourse(String studentName, String center, String course, double score, boolean active) {}\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 12: filter(Predicate)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FILTER METHOD CONTRACT:\r
   - Signature: 'Stream<T> filter(Predicate<? super T> predicate)'.\r
   - Returns a stream consisting of the elements of this stream that match the given predicate.\r
   - Intermediate & Stateless operation.\r
\r
2. BEST PRACTICES:\r
   - Keep Predicate logic pure (no side-effects or external mutable state).\r
   - Prefer method references where applicable ('filter(String::isBlank)').\r
   - Split complex boolean logic into multiple chained '.filter()' calls for readability and short-circuiting.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"What is the return type of the lambda expression passed into Stream.filter()?",shortAnswer:"The lambda must conform to java.util.function.Predicate<T> and therefore must return a boolean (primitive boolean or boxed Boolean that unboxes to boolean).",explanation:"Returning true keeps the element in the pipeline; returning false discards it.",hint:"Must return boolean.",level:"Beginner",codeExample:"stream.filter(s → s.length() > 5) // returns boolean"},{question:"Is chaining two filter() calls slower than combining them with the && operator?",shortAnswer:"No. Because of stream loop fusion, chaining two filter() calls does not create intermediate lists; both predicates are evaluated sequentially in the same pass per element.",explanation:"Chaining often improves code readability without any measurable performance penalty.",hint:"Loop fusion evaluates chained filters in the same single traversal pass.",level:"Intermediate",codeExample:"stream.filter(Student::isActive).filter(s → s.getScore() > 80)"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"filter(Predicate)"}),": Conditional Element Selection"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Mastering stream filtering: selecting elements matching boolean conditions, composition with Predicate.and()/or(), and type filtering."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"FilterPredicateDemo.java",highlightLines:[18,26,33,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Stream API Pipeline FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 009_004 Topic 12: filter(Predicate)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic12_filter_predicate_note.txt"})}),e.jsx(a,{note:"The filter() method takes a Predicate<T> (a function returning boolean). If the predicate returns true, the element passes through; if false, it is dropped! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 13: map(Function) - 1-to-1 Element Transformation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.List;\r
\r
public class MapFunctionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: MAP(FUNCTION) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentEntity> studentEntities = List.of(\r
            new StudentEntity(101, "Swadeep Paul", "swadeep@example.com", "Barrackpore", 94.5),\r
            new StudentEntity(102, "Tuhina Das", "tuhina@example.com", "Naihati", 96.0),\r
            new StudentEntity(103, "Abhronila Das", "abhronila@example.com", "Shyamnagar", 88.0)\r
        );\r
\r
        // 1. Transforming Object -> String (Field Extraction)\r
        System.out.println("1. Extracting Student Names (Stream<StudentEntity> -> Stream<String>):");\r
        List<String> names = studentEntities.stream()\r
            .map(StudentEntity::name)\r
            .toList();\r
        System.out.println("   Result: " + names);\r
\r
        // 2. Transforming Object -> DTO (Data Transfer Object)\r
        System.out.println("\\n2. Mapping Entity to StudentCardDTO:");\r
        List<StudentCardDTO> dtos = studentEntities.stream()\r
            .map(e -> new StudentCardDTO(e.id(), e.name().toUpperCase(), e.center()))\r
            .toList();\r
        dtos.forEach(dto -> System.out.println("   - " + dto));\r
\r
        // 3. Type Conversion: String -> Integer (Length mapping)\r
        List<String> branches = List.of("Barrackpore", "Naihati", "Shyamnagar", "Ichapur");\r
        List<Integer> nameLengths = branches.stream()\r
            .map(String::length)\r
            .toList();\r
        System.out.println("\\n3. Branch Name Lengths: " + nameLengths);\r
\r
        System.out.println("==========================================================================");\r
    }\r
\r
    record StudentEntity(int id, String name, String email, String center, double score) {}\r
    record StudentCardDTO(int id, String formattedName, String center) {}\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 13: map(Function)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MAP METHOD CONTRACT:\r
   - Signature: '<R> Stream<R> map(Function<? super T, ? extends R> mapper)'.\r
   - Transforms each element of type T into an element of type R.\r
   - Intermediate & Stateless operation.\r
   - Preserves stream size: Input Stream of size N → Output Stream of size N.\r
\r
2. PRIMITIVE SPECIALIZATIONS OF MAP:\r
   - 'mapToInt(ToIntFunction)' → IntStream (unboxed primitive int).\r
   - 'mapToLong(ToLongFunction)' → LongStream.\r
   - 'mapToDouble(ToDoubleFunction)' → DoubleStream.\r
   - Use primitive specializations when transforming objects into numbers to avoid boxing!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"Can map() change the total number of elements in a stream?",shortAnswer:"No. map() is strictly a 1-to-1 transformation. If 10 elements enter map(), exactly 10 transformed elements exit map().",explanation:"To alter element counts, use filter() (which removes elements) or flatMap() (which flattens 1 element into 0, 1, or many elements).",hint:"map is 1-to-1 and strictly preserves element count.",level:"Beginner",codeExample:"List.of(1, 2, 3).stream().map(x → x * 2).count(); // Always 3"},{question:"When should you use mapToInt() instead of map(Integer::valueOf)?",shortAnswer:"Use mapToInt() whenever you plan to perform numeric aggregations (sum, average, max, summaryStatistics) or want to avoid allocating heap Wrapper objects for every element.",explanation:"mapToInt() produces a high-performance primitive IntStream.",hint:"mapToInt avoids wrapper object allocations and provides numeric terminal methods.",level:"Intermediate",codeExample:"int total = list.stream().mapToInt(String::length).sum();"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"map(Function)"}),": 1-to-1 Element Transformation"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Transforming stream elements: extracting object fields, converting data types, and transforming collections into DTOs."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"MapFunctionDemo.java",highlightLines:[18,25,32,40]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Stream API Pipeline FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 009_004 Topic 13: map(Function)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic13_map_function_note.txt"})}),e.jsx(a,{note:"The map() method is a 1-to-1 transformer: for every 1 element that enters map(), exactly 1 transformed element comes out! It cannot change the stream size. — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 14: flatMap(Function) - 1-to-Many Flattening of Nested Collections\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.Arrays;\r
import java.util.List;\r
\r
public class FlatMapFunctionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: FLATMAP(FUNCTION) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<AcademyBatch> batches = List.of(\r
            new AcademyBatch("Java Pro Barrackpore", List.of("Swadeep Paul", "Priya Sharma")),\r
            new AcademyBatch("Spring Boot Naihati", List.of("Tuhina Das", "Anish Dey")),\r
            new AcademyBatch("Cloud Shyamnagar", List.of("Abhronila Das", "Debangshu Mukherjee"))\r
        );\r
\r
        // 1. PROBLEM WITH MAP: Produces Stream<List<String>> or Stream<Stream<String>>\r
        System.out.println("1. Using map() on nested lists:");\r
        List<List<String>> listOfLists = batches.stream()\r
            .map(AcademyBatch::students)\r
            .toList();\r
        System.out.println("   Result is nested List<List<String>>: " + listOfLists);\r
\r
        // 2. SOLUTION WITH FLATMAP: Flattens each List into a single unified Stream<String>\r
        System.out.println("\\n2. Using flatMap() to flatten all students into a single Stream<String>:");\r
        List<String> allStudents = batches.stream()\r
            .flatMap(batch -> batch.students().stream()) // 1-to-many flattening\r
            .map(String::toUpperCase)\r
            .sorted()\r
            .toList();\r
        System.out.println("   Unified Flat List: " + allStudents);\r
\r
        // 3. String Split Word Tokenizer via flatMap\r
        List<String> sentences = List.of("Java is powerful", "Streams are declarative", "Code with CoderAccoTax");\r
        List<String> distinctWords = sentences.stream()\r
            .flatMap(sentence -> Arrays.stream(sentence.split(" ")))\r
            .map(String::toLowerCase)\r
            .distinct()\r
            .sorted()\r
            .toList();\r
        System.out.println("\\n3. Flattened distinct words: " + distinctWords);\r
\r
        System.out.println("==========================================================================");\r
    }\r
\r
    record AcademyBatch(String batchName, List<String> students) {}\r
}\r
`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 14: flatMap(Function)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FLATMAP METHOD CONTRACT:\r
   - Signature: '<R> Stream<R> flatMap(Function<? super T, ? extends Stream<? extends R>> mapper)'.\r
   - Takes a function that transforms each element of type T into a 'Stream<R>'.\r
   - Flattens (merges) all generated individual streams into a single combined 'Stream<R>'.\r
\r
2. MAP VS FLATMAP SUMMARY:\r
   -----------------------------------------------------------------------------\r
   METHOD    INPUT TYPE            TRANSFORMATION FUNCTION    OUTPUT TYPE\r
   -----------------------------------------------------------------------------\r
   map()     T                     Function<T, R>             Stream<R> (1-to-1)\r
   flatMap() T                     Function<T, Stream<R>>     Stream<R> (1-to-Many flattened)\r
   -----------------------------------------------------------------------------\r
\r
3. COMMON USE CASES:\r
   - Flattening 'List<List<T>>' → 'List<T>'.\r
   - Splitting sentences into streams of individual words ('sentence → Arrays.stream(sentence.split(" "))').\r
   - Extracting sub-collections from domain entities (Order → List<OrderItem>).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,I=[{question:"When should you use flatMap() instead of map()?",shortAnswer:"Use flatMap() when the mapping function returns a Stream, Collection, or Optional for each input element and you want to flatten the resulting nested structures into a single continuous stream rather than a stream of streams/collections.",explanation:"map() would yield Stream<Stream<T>> or Stream<List<T>>; flatMap() yields a flat Stream<T>.",hint:"Use flatMap whenever mapping returns a stream or collection to avoid nested streams.",level:"Intermediate",codeExample:"List<Order> orders;\\n// Flatten orders to items:\\norders.stream().flatMap(o → o.getItems().stream()).toList();"},{question:"What happens if the function in flatMap() returns an empty stream for a particular element?",shortAnswer:"The empty stream contributes zero elements to the flattened stream. The element is effectively removed/filtered out cleanly without throwing any error.",explanation:"This makes flatMap(Stream::ofNullable) a clean pattern for simultaneous mapping and null-filtering.",hint:"Empty streams contribute 0 elements and disappear during flattening.",level:"Intermediate",codeExample:"stream.flatMap(x → x.isValid() ? Stream.of(x.data()) : Stream.empty())"}];function E(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"flatMap(Function)"}),": 1-to-Many Flattening & Nested Collections"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Demystifying flatMap: flattening lists of lists, unpacking nested streams, and merging complex hierarchy data structures."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"FlatMapFunctionDemo.java",highlightLines:[18,25,34,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Stream API Pipeline FAQs",questions:I})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:A,title:"Module 009_004 Topic 14: flatMap(Function)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic14_flatmap_function_note.txt"})}),e.jsx(a,{note:"Whenever you find yourself writing map(x → x.getListOfThings().stream()), STOP! If you leave it as map, you will end up with Stream<Stream<String>> (a stream of streams). Use flatMap to flatten all inner streams into a single unified Stream<String>! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"}));export{P as T,j as a,w as b,M as c,C as d};
