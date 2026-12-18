import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 15: distinct() - Deduplicating Elements using equals & hashCode\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.List;\r
import java.util.Objects;\r
\r
public class DistinctOperationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: DISTINCT() DEDUPLICATION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Deduplicating Primitive Wrappers / Strings (equals/hashCode already built-in)\r
        List<String> centerNames = List.of(\r
            "Barrackpore", "Naihati", "Barrackpore", "Shyamnagar", "Naihati", "Ichapur"\r
        );\r
        System.out.println("1. Original Centers: " + centerNames);\r
        List<String> uniqueCenters = centerNames.stream()\r
            .distinct()\r
            .toList();\r
        System.out.println("   Deduplicated via distinct(): " + uniqueCenters);\r
\r
        // 2. Custom Object Deduplication (Record automatically provides equals & hashCode)\r
        List<CourseEnrollment> enrollments = List.of(\r
            new CourseEnrollment("Swadeep Paul", "Java Core"),\r
            new CourseEnrollment("Tuhina Das", "Spring Boot"),\r
            new CourseEnrollment("Swadeep Paul", "Java Core"), // Duplicate\r
            new CourseEnrollment("Abhronila Das", "Java Core")\r
        );\r
\r
        System.out.println("\\n2. Deduplicating Custom Objects (CourseEnrollment):");\r
        List<CourseEnrollment> uniqueEnrollments = enrollments.stream()\r
            .distinct()\r
            .toList();\r
        uniqueEnrollments.forEach(e -> System.out.println("   - " + e));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record CourseEnrollment(String studentName, String courseTitle) {}\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 15: distinct() Deduplication\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DISTINCT METHOD CONTRACT:\r
   - Signature: 'Stream<T> distinct()'.\r
   - Returns a stream consisting of the distinct elements of this stream.\r
   - Intermediate & Stateful operation.\r
   - For ordered streams, preserves encounter order (the first occurrence is retained).\r
\r
2. EQUALS & HASHCODE PREREQUISITE:\r
   - For custom classes, 'Object.equals(Object)' and 'Object.hashCode()' MUST be overridden correctly.\r
   - Using Java 'record' automatically provides correct value-based equals and hashCode implementations.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"How does distinct() determine whether two objects are duplicates?",shortAnswer:"distinct() uses Object.equals(Object) and Object.hashCode() to determine uniqueness, keeping an internal hash set of previously encountered elements.",explanation:"If equals and hashCode are not overridden, standard memory reference comparison (==) is used.",hint:"Relies on the hashCode() and equals() contract.",level:"Beginner",codeExample:"record User(int id, String name) {} // Records automatically support distinct() correctly!"},{question:"Is distinct() a stateless or stateful intermediate operation?",shortAnswer:"distinct() is a stateful operation because it must maintain an internal HashSet buffer of all previously observed elements to know whether any new element is a duplicate.",explanation:"In parallel streams, distinct() introduces coordination overhead across threads.",hint:"Stateful: it remembers all previously seen elements.",level:"Intermediate",codeExample:"stream.distinct() // Buffers seen elements in memory"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"distinct()"}),": Deduplicating Elements via hashCode & equals"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Eliminating duplicate stream elements: object identity vs value equality, custom object equals/hashCode contracts, and memory footprint."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"DistinctOperationDemo.java",highlightLines:[18,25,33,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Stream API Pipeline FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:i,title:"Module 009_004 Topic 15: distinct() Operation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic15_distinct_operation_note.txt"})}),e.jsx(a,{note:"For custom classes, distinct() relies entirely on equals() and hashCode()! If you forget to override them properly (or fail to use a Java Record), distinct() will check object memory identity instead of business values! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 16: sorted() - Natural Ordering & Custom Comparator Chains\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.Comparator;\r
import java.util.List;\r
\r
public class SortedComparatorsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: SORTED() & COMPARATORS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentResult> results = List.of(\r
            new StudentResult("Swadeep Paul", "Barrackpore", 88.5),\r
            new StudentResult("Tuhina Das", "Naihati", 95.0),\r
            new StudentResult("Abhronila Das", "Shyamnagar", 88.5),\r
            new StudentResult("Debangshu Mukherjee", "Ichapur", 92.0),\r
            new StudentResult("Priya Sharma", "Barrackpore", 76.0)\r
        );\r
\r
        // 1. Natural Sort on Strings (Alphabetical)\r
        List<String> names = List.of("Swadeep", "Tuhina", "Abhronila", "Debangshu");\r
        System.out.println("1. Natural Alphabetical Sort: " + names.stream().sorted().toList());\r
\r
        // 2. Custom Comparator: Sorted by Score Descending (Highest First)\r
        System.out.println("\\n2. Sorted by Score (Descending):");\r
        results.stream()\r
            .sorted(Comparator.comparingDouble(StudentResult::score).reversed())\r
            .forEach(r -> System.out.println("   - " + r.name() + ": " + r.score() + "%"));\r
\r
        // 3. Multi-level Comparator Chain: Score Descending, then Name Ascending for ties\r
        System.out.println("\\n3. Chained Sort (Score Descending -> Name Alphabetical for ties):");\r
        results.stream()\r
            .sorted(\r
                Comparator.comparingDouble(StudentResult::score).reversed()\r
                    .thenComparing(StudentResult::name)\r
            )\r
            .forEach(r -> System.out.println("   - " + r.name() + " (" + r.center() + "): " + r.score() + "%"));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentResult(String name, String center, double score) {}\r
}\r
`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 16: sorted() Operation & Comparators\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SORTED METHOD CONTRACT:\r
   - 'Stream<T> sorted()' → Natural ordering (Requires elements to implement 'Comparable<T>').\r
   - 'Stream<T> sorted(Comparator<? super T> comparator)' → Custom ordering.\r
   - Intermediate & Fully Stateful operation (requires buffering ALL elements).\r
\r
2. COMPARATOR FACTORY METHODS:\r
   - 'Comparator.comparing(Function<T, U> keyExtractor)'\r
   - 'Comparator.comparingInt()', 'comparingDouble()', 'comparingLong()' (Zero boxing).\r
   - '.reversed()' → Reverses current sorting order.\r
   - '.thenComparing(Comparator or Function)' → Secondary tie-breaker sort.\r
   - 'Comparator.nullsFirst(comp)' / 'Comparator.nullsLast(comp)' → Null safety.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,p=[{question:"What happens if you call .sorted() without parameters on a Stream of objects that do NOT implement Comparable?",shortAnswer:"A ClassCastException is thrown at runtime when the terminal operation executes, stating that the object cannot be cast to java.lang.Comparable.",explanation:"Always provide an explicit Comparator or implement Comparable on the domain class.",hint:"Throws ClassCastException at runtime.",level:"Beginner",codeExample:"stream.sorted(Comparator.comparing(User::getName)) // Safe custom comparator"},{question:"How does thenComparing() work for multi-attribute sorting?",shortAnswer:"thenComparing() defines a secondary tie-breaker comparator that is only invoked when the primary comparator evaluates two elements as equal (compare() returns 0).",explanation:"Enables declarative multi-column sorting similar to SQL 'ORDER BY score DESC, name ASC'.",hint:"Invoked only when primary comparator produces a tie (returns 0).",level:"Intermediate",codeExample:"Comparator.comparing(Student::getScore).reversed().thenComparing(Student::getName)"}];function d(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"sorted()"}),": Natural & Custom Comparator Ordering"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Ordering stream elements: natural Comparable order, custom Comparator lambdas, chaining comparators with thenComparing(), and null handling."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"SortedComparatorsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Stream API Pipeline FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:c,title:"Module 009_004 Topic 16: sorted() & Comparators",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic16_sorted_comparators_note.txt"})}),e.jsx(a,{note:"Remember: sorted() without arguments requires elements to implement Comparable<T>, otherwise you get a ClassCastException at runtime! For custom ordering, pass a Comparator like Comparator.comparing(Student::getScore).reversed(). — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 17: peek(Consumer) - Debugging & Inspecting Elements in Flight\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.List;\r
\r
public class PeekConsumerDebuggingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 17: PEEK(CONSUMER) DEBUGGING - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> rawNames = List.of("Swadeep Paul", "Tuhina Das", "Abhronila Das", "Debangshu");\r
\r
        System.out.println(">>> TRACING PIPELINE EXECUTION WITH PEEK:");\r
        List<String> processedList = rawNames.stream()\r
            .peek(name -> System.out.println(" [1. RAW INGESTION] : " + name))\r
            .filter(name -> name.startsWith("S") || name.startsWith("T"))\r
            .peek(filtered -> System.out.println("   [2. POST FILTER]  : " + filtered))\r
            .map(String::toUpperCase)\r
            .peek(mapped -> System.out.println("     [3. POST MAP]   : " + mapped))\r
            .toList();\r
\r
        System.out.println("\\n>>> FINAL COLLECTED RESULT: " + processedList);\r
\r
        System.out.println("\\n>>> PEEK BEST PRACTICE RULES:");\r
        System.out.println("  1. Use peek() ONLY for debugging, tracing, and logging.");\r
        System.out.println("  2. Do NOT perform stateful mutations inside peek().");\r
        System.out.println("  3. Note: JDK optimizations may completely skip peek() if downstream does not require element values (e.g. stream.peek(...).count() in modern JDKs)!");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 17: peek(Consumer) Debugging\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PEEK METHOD CONTRACT:\r
   - Signature: 'Stream<T> peek(Consumer<? super T> action)'.\r
   - Returns a stream consisting of the elements of this stream, additionally performing\r
     the provided action on each element as elements are consumed from the resulting stream.\r
   - Intermediate & Stateless operation.\r
\r
2. CRITICAL CAVEAT (JDK 9+ OPTIMIZATION):\r
   - In modern Java versions, if the terminal operation does not require element values\r
     (such as 'stream.peek(...).count()'), the JVM stream optimizer may skip intermediate\r
     peek operations entirely!\r
   - Never rely on peek() for business logic side-effects.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,h=[{question:"Why is peek() intended strictly for debugging rather than business logic?",shortAnswer:"peek() exists mainly to support debugging, where you want to see the elements as they flow past a certain point in a pipeline. Relying on peek() for side-effects violates functional purity and JDK stream optimizers can skip peek() when element traversal is not needed.",explanation:"In Java 9+, operations like stream.filter(...).peek(...).count() can optimize away peek calls entirely if the count is known from collection sizing.",hint:"Intended for logging/debugging; optimizers can skip peek in certain pipelines.",level:"Intermediate",codeExample:"stream.peek(x → log.debug('Processing: {}', x)).map(Transformer::run)"},{question:"What is the difference between peek() and forEach()?",shortAnswer:"peek() is an Intermediate operation that returns a Stream and is evaluated lazily; forEach() is a Terminal operation that returns void, consumes the stream, and triggers pipeline execution.",explanation:"Calling peek() without a terminal operation does nothing.",hint:"peek is intermediate (returns Stream); forEach is terminal (returns void).",level:"Beginner",codeExample:"list.stream().peek(System.out::println); // Does not run!\\nlist.stream().forEach(System.out::println); // Runs immediately."}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 17"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"peek(Consumer)"}),": Non-Intrusive Pipeline Debugging & Logging"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Inspecting stream elements in flight: logging intermediate state without mutating pipeline results, and anti-patterns to avoid."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"PeekConsumerDebuggingDemo.java",highlightLines:[18,25,34,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Stream API Pipeline FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 009_004 Topic 17: peek(Consumer) Debugging",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic17_peek_consumer_debugging_note.txt"})}),e.jsx(a,{note:"Use peek() purely for DEBUGGING and LOGGING intermediate steps! Never use peek() to mutate element states; that violates functional immutability and can cause unpredictable bugs in parallel streams! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 18: limit() & skip() - Stream Truncation & Functional Pagination\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.List;\r
\r
public class LimitSkipPaginationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 18: LIMIT() & SKIP() PAGINATION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentDirectory = List.of(\r
            "1. Swadeep Paul", "2. Tuhina Das", "3. Abhronila Das", \r
            "4. Debangshu Mukherjee", "5. Priya Sharma", "6. Anish Dey", \r
            "7. Rahul Roy", "8. Sneha Sen", "9. Bikram Ghosh", "10. Riya Das"\r
        );\r
\r
        // 1. limit(maxSize): Truncates stream to at most N elements\r
        System.out.println("1. Top 3 Students via limit(3):");\r
        studentDirectory.stream()\r
            .limit(3)\r
            .forEach(s -> System.out.println("   " + s));\r
\r
        // 2. skip(n): Discards first N elements\r
        System.out.println("\\n2. Students after skipping first 7 via skip(7):");\r
        studentDirectory.stream()\r
            .skip(7)\r
            .forEach(s -> System.out.println("   " + s));\r
\r
        // 3. Functional Pagination: Page 2 with PageSize = 3 (skip: (page - 1) * pageSize)\r
        int pageNumber = 2;\r
        int pageSize = 3;\r
        int offset = (pageNumber - 1) * pageSize;\r
\r
        System.out.println("\\n3. Pagination [Page " + pageNumber + ", PageSize " + pageSize + "]:");\r
        List<String> page2 = studentDirectory.stream()\r
            .skip(offset)\r
            .limit(pageSize)\r
            .toList();\r
        page2.forEach(s -> System.out.println("   " + s));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 18: limit() & skip() Pagination\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LIMIT(LONG MAXSIZE):\r
   - Returns a stream consisting of the elements of this stream, truncated to be no longer than 'maxSize' in length.\r
   - Short-circuiting stateful intermediate operation.\r
   - Extremely useful for bounding infinite streams ('Stream.iterate().limit(10)').\r
\r
2. SKIP(LONG N):\r
   - Returns a stream consisting of the remaining elements of this stream after discarding the first 'n' elements.\r
   - Stateful intermediate operation.\r
   - If stream contains fewer than 'n' elements, returns an empty stream.\r
\r
3. PAGINATION FORMULA:\r
   - 'stream.skip((pageNumber - 1) * pageSize).limit(pageSize)'\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,b=[{question:"How do limit() and skip() combine to implement in-memory pagination?",shortAnswer:"By skipping the offset elements (page - 1) * pageSize and then applying limit(pageSize), exactly one page chunk of data is extracted from the stream.",explanation:"Equivalent to SQL OFFSET and LIMIT clauses.",hint:"skip((page - 1) * size).limit(size)",level:"Beginner",codeExample:"stream.skip((page - 1) * pageSize).limit(pageSize).toList();"},{question:"Why is limit() considered a short-circuiting operation while skip() is not?",shortAnswer:"limit() can terminate the upstream pipeline early as soon as the requested count is reached, allowing infinite streams to terminate. skip() cannot terminate early because it must consume the first N elements before letting subsequent elements through.",explanation:"limit() halts downstream pulling once maxSize is met.",hint:"limit stops pulling once quota is met; skip must discard first N items before continuing.",level:"Intermediate",codeExample:"Stream.generate(Math::random).limit(5) // Terminates cleanly!"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 18"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"limit() & skip()"}),": Stream Truncation & Pagination"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Implementing pagination pipelines: skipping offsets, limiting page sizes, and short-circuiting large or infinite streams."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:x,title:"LimitSkipPaginationDemo.java",highlightLines:[18,25,33,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Stream API Pipeline FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:f,title:"Module 009_004 Topic 18: limit() & skip() Pagination",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic18_limit_skip_pagination_note.txt"})}),e.jsx(a,{note:"skip(offset).limit(pageSize) is the universal functional pattern for pagination in Java! It works just like SQL OFFSET and LIMIT clauses. — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Java Core Tutorial - Module 009_004: Stream API Pipeline & Intermediate Operations\r
 * Topic 19: Stateless vs Stateful Operations: Enterprise Architecture & Performance Capstone\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.streams;\r
\r
import java.util.Comparator;\r
import java.util.List;\r
import java.util.stream.Collectors;\r
\r
public class StreamPerformanceArchitectureCapstone {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 19: STREAM PIPELINE PERFORMANCE CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<EnterpriseStudent> students = List.of(\r
            new EnterpriseStudent(1, "Swadeep Paul", "Barrackpore", "Java Core", 94.0),\r
            new EnterpriseStudent(2, "Tuhina Das", "Naihati", "Spring Boot", 96.5),\r
            new EnterpriseStudent(3, "Abhronila Das", "Shyamnagar", "Java Core", 88.0),\r
            new EnterpriseStudent(4, "Debangshu Mukherjee", "Ichapur", "Microservices", 91.0),\r
            new EnterpriseStudent(5, "Priya Sharma", "Barrackpore", "Java Core", 79.5),\r
            new EnterpriseStudent(6, "Anish Dey", "Titagarh", "Java Core", 85.0),\r
            new EnterpriseStudent(7, "Swadeep Paul", "Barrackpore", "Java Core", 94.0) // Duplicate\r
        );\r
\r
        System.out.println(">>> PRODUCTION PIPELINE OPTIMIZATION PATTERN:");\r
        System.out.println("  1. Filter early (stateless filter reduces N before expensive steps)");\r
        System.out.println("  2. Deduplicate (stateful distinct on reduced subset)");\r
        System.out.println("  3. Map to DTO (stateless 1-to-1 transformation)");\r
        System.out.println("  4. Sort (stateful sorted on smallest possible subset)");\r
        System.out.println("  5. Paginate (stateful limit/skip)\\n");\r
\r
        List<StudentDTO> topPerformers = students.stream()\r
            // Step 1: Filter early (reduce volume)\r
            .filter(s -> "Java Core".equals(s.course()) && s.score() >= 80.0)\r
            // Step 2: Deduplicate\r
            .distinct()\r
            // Step 3: Map to lightweight DTO\r
            .map(s -> new StudentDTO(s.name(), s.center(), s.score()))\r
            // Step 4: Sort by score descending\r
            .sorted(Comparator.comparingDouble(StudentDTO::score).reversed())\r
            // Step 5: Paginate top 3\r
            .limit(3)\r
            // Step 6: Collect\r
            .collect(Collectors.toList());\r
\r
        System.out.println(">>> FINAL OPTIMIZED RESULT (Top 3 Java Core Distinction Students):");\r
        topPerformers.forEach(dto -> System.out.println("   🏆 " + dto));\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 009_004 MASTERED: 20 TOPICS COMPLETE & ENTERPRISE READY!");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    record EnterpriseStudent(int id, String name, String center, String course, double score) {}\r
    record StudentDTO(String name, String center, double score) {\r
        @Override\r
        public String toString() {\r
            return name + " (" + center + ") - " + score + "%";\r
        }\r
    }\r
}\r
`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_004: Stream API Pipeline & Intermediate Operations\r
Topic 19: Stateless vs Stateful Performance Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PIPELINE OPTIMIZATION GOLDEN RULES:\r
   RULE 1: FILTER EARLY\r
   - Place '.filter()' as close to the Source as possible to minimize downstream computations.\r
\r
   RULE 2: MAP AFTER FILTER\r
   - Avoid executing heavy transformations (DTO creation, String formatting) on elements\r
     that will ultimately be discarded by downstream filters.\r
\r
   RULE 3: MINIMIZE STATEFUL BARRIERS\r
   - Operations like 'sorted()' and 'distinct()' act as pipeline barriers that must buffer\r
     elements before continuing. Keep the data volume entering stateful operations small.\r
\r
   RULE 4: PREFER PRIMITIVE STREAMS FOR NUMERICS\r
   - Use 'mapToInt()', 'IntStream' instead of 'Stream<Integer>' to avoid millions of heap wrapper allocations.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,E=[{question:"Why should filter() always precede map() and sorted() in a production stream pipeline?",shortAnswer:"Placing filter() early eliminates irrelevant elements upfront, saving CPU cycles from performing unnecessary mapping transformations and reducing the buffer size required for expensive stateful sorting operations.",explanation:"Sorting 1,000 filtered items is orders of magnitude faster and consumes much less memory than sorting 1,000,000 unfiltered items.",hint:"Early filtering drastically reduces downstream processing and memory buffers.",level:"Intermediate",codeExample:"// Good: filter then map\\nstream.filter(s → s.isActive()).map(s → heavyDtoTransform(s))"},{question:"What is a 'Pipeline Barrier' in stream execution architecture?",shortAnswer:"A pipeline barrier occurs at a stateful operation (like sorted() or distinct()) that cannot emit its first output element until it has processed and buffered all upstream input elements.",explanation:"Pipeline barriers break vertical loop fusion and require intermediate memory buffers.",hint:"A point in the pipeline where streaming pauses until all upstream elements are buffered.",level:"Advanced",codeExample:"stream.filter(...).sorted().map(...) // sorted() forms a barrier where all items must be buffered before map begins"}];function I(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_004 · Topic 19"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Stream API Pipelines"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Stateless vs Stateful Operations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Performance & Architecture"})," (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Comprehensive architectural synthesis: analyzing pipeline performance, memory allocation, multi-core scaling bottlenecks, and enterprise best practices."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:C,title:"StreamPerformanceArchitectureCapstone.java",highlightLines:[18,25,34,43,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Stream API Pipeline FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:T,title:"Module 009_004 Topic 19: Performance & Architecture Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_004_topic19_performance_architecture_capstone_note.txt"})}),e.jsx(a,{note:"Congratulations on mastering Stream Pipelines! Always remember the golden architectural rule: keep intermediate operations stateless whenever possible, and place filter() before map() and sorted() to minimize the volume of data travelling down your pipeline! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"}));export{P as T,v as a,j as b,O as c,w as d};
