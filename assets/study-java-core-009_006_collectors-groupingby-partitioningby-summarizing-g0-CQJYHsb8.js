import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 0: The collect(Collector) Operation - Mutable Reductions\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
import java.util.stream.Collectors;\r
\r
public class CollectCollectorOperationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: COLLECT(COLLECTOR) MUTABLE REDUCTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentRoster = List.of(\r
            "Swadeep Paul", "Tuhina Das", "Abhronila Das", "Debangshu Mukherjee"\r
        );\r
\r
        // 1. Mutable Reduction using collect(Collectors.toList())\r
        System.out.println(">>> 1. Standard collect(Collectors.toList()):");\r
        List<String> upperNames = studentRoster.stream()\r
            .map(String::toUpperCase)\r
            .collect(Collectors.toList());\r
        System.out.println("   Collected List: " + upperNames);\r
\r
        // 2. Under the Hood: 3-Argument collect(Supplier, BiConsumer, BiConsumer)\r
        System.out.println("\\n>>> 2. Deconstructing collect() Mechanics (Supplier + Accumulator + Combiner):");\r
        List<String> customCollected = studentRoster.stream()\r
            .collect(\r
                ArrayList::new,                  // 1. Supplier: creates mutable container\r
                (list, item) -> list.add(item), // 2. Accumulator: mutates container\r
                (list1, list2) -> list1.addAll(list2) // 3. Combiner: merges parallel containers\r
            );\r
        System.out.println("   Custom Collected Result: " + customCollected);\r
\r
        System.out.println("\\n>>> REDUCE VS COLLECT:");\r
        System.out.println("  - reduce(): Immutable reduction (O(N^2) for collections due to copying).");\r
        System.out.println("  - collect(): Mutable reduction (O(N) in-place container mutation).");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 0: The collect(Collector) Operation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS MUTABLE REDUCTION:\r
   - Accumulates input elements into a mutable result container (e.g. Collection, StringBuilder, Map).\r
   - Rather than creating new objects on every step, elements are added directly to the existing container.\r
\r
2. THE TWO OVERLOADS OF COLLECT:\r
   1. '<R, A> R collect(Collector<? super T, A, R> collector)'\r
      - Standard usage with predefined factory collectors from 'java.util.stream.Collectors'.\r
   2. '<R> R collect(Supplier<R> supplier, BiConsumer<R, ? super T> accumulator, BiConsumer<R, R> combiner)'\r
      - Low-level builder overload showing explicit container lifecycle.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,l=[{question:"Why is collect() called a 'mutable reduction' while reduce() is an 'immutable reduction'?",shortAnswer:"reduce() combines elements by producing a brand new accumulated value at each step without modifying existing objects, whereas collect() updates the internal state of a single mutable result container (like calling list.add()) repeatedly.",explanation:"Mutable reduction with collect() is dramatically faster for accumulating collections.",hint:"collect mutates a single container; reduce generates new immutable values.",level:"Intermediate",codeExample:"stream.collect(Collectors.toList()); // Mutates internal list buffer"},{question:"What are the 3 functional arguments in the low-level stream.collect() method?",shortAnswer:"1. Supplier (creates the empty container), 2. Accumulator (adds an element to the container), 3. Combiner (merges two containers during parallel execution).",explanation:"These 3 steps form the core mechanics of all Collectors.",hint:"Supplier, Accumulator, Combiner.",level:"Intermediate",codeExample:"stream.collect(ArrayList::new, ArrayList::add, ArrayList::addAll);"}];function i(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"collect(Collector)"})," Terminal Operation: Mutable Reductions"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understanding mutable reductions: why accumulating into containers via Collectors is dramatically faster than immutable reduce copying."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"CollectCollectorOperationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Collectors Framework FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 009_006 Topic 0: The collect(Collector) Operation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic0_collect_collector_operation_note.txt"})}),e.jsx(o,{note:"While reduce() creates a brand new copy on every step, collect() uses a single mutable container (like an ArrayList or StringBuilder) and adds elements directly into it! That turns an O(N^2) memory nightmare into smooth O(N) performance! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:i},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 1: Basic Collectors - toList(), toSet(), toCollection(), toUnmodifiableList()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.LinkedList;\r
import java.util.List;\r
import java.util.Set;\r
import java.util.TreeSet;\r
import java.util.stream.Collectors;\r
\r
public class BasicCollectorsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: BASIC COLLECTORS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> rawCenters = List.of(\r
            "Barrackpore", "Naihati", "Shyamnagar", "Barrackpore", "Ichapur", "Naihati"\r
        );\r
\r
        // 1. Collectors.toList() (Standard mutable List)\r
        List<String> listResult = rawCenters.stream()\r
            .collect(Collectors.toList());\r
        System.out.println("1. Collectors.toList(): " + listResult);\r
\r
        // 2. Collectors.toSet() (Deduplicated HashSet)\r
        Set<String> setResult = rawCenters.stream()\r
            .collect(Collectors.toSet());\r
        System.out.println("2. Collectors.toSet() (Unique): " + setResult);\r
\r
        // 3. Collectors.toCollection(TreeSet::new) (Sorted, custom collection type)\r
        TreeSet<String> sortedSet = rawCenters.stream()\r
            .collect(Collectors.toCollection(TreeSet::new));\r
        System.out.println("3. toCollection(TreeSet::new) (Sorted): " + sortedSet);\r
\r
        // 4. Collectors.toCollection(LinkedList::new)\r
        LinkedList<String> linkedList = rawCenters.stream()\r
            .collect(Collectors.toCollection(LinkedList::new));\r
        System.out.println("4. toCollection(LinkedList::new): " + linkedList);\r
\r
        // 5. Collectors.toUnmodifiableList() (Java 10+) vs Stream.toList() (Java 16+)\r
        List<String> unmodifiableList = rawCenters.stream()\r
            .collect(Collectors.toUnmodifiableList());\r
        System.out.println("5. toUnmodifiableList() (Immutable): " + unmodifiableList);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 1: Basic Collectors\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE STANDARD COLLECTORS:\r
   - 'Collectors.toList()': Returns a List (implementation usually ArrayList; mutable).\r
   - 'Collectors.toSet()': Returns a Set (implementation usually HashSet; unordered, distinct).\r
   - 'Collectors.toCollection(Supplier<C> factory)': Collects into any custom Collection\r
     (e.g. 'TreeSet::new', 'LinkedList::new', 'ArrayDeque::new', 'CopyOnWriteArrayList::new').\r
\r
2. UNMODIFIABLE COLLECTORS:\r
   - 'Collectors.toUnmodifiableList()' (Java 10+): Returns an immutable list (throws UnsupportedOperationException on add/remove).\r
   - 'Collectors.toUnmodifiableSet()' (Java 10+).\r
   - 'Stream.toList()' (Java 16+): Direct syntax shortcut returning an unmodifiable list.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"What is the difference between Stream.toList() (Java 16) and Collectors.toList()?",shortAnswer:"Stream.toList() returns an unmodifiable, lightweight list that does not allow nulls or mutations, whereas Collectors.toList() returns a standard mutable List (typically ArrayList) that allows element additions and modifications.",explanation:"Stream.toList() is also more memory efficient as it avoids intermediate Collector overhead.",hint:"Stream.toList() is immutable; Collectors.toList() produces a mutable list.",level:"Beginner",codeExample:"List<String> l1 = stream.toList(); // Immutable\\nList<String> l2 = stream.collect(Collectors.toList()); // Mutable"},{question:"How do you collect stream elements into a specific collection implementation like a TreeSet or LinkedList?",shortAnswer:"By using Collectors.toCollection(CollectionFactory::new), passing the constructor reference of the desired collection.",explanation:"Allows exact control over the underlying data structure.",hint:"Collectors.toCollection(TreeSet::new)",level:"Beginner",codeExample:"TreeSet<String> set = stream.collect(Collectors.toCollection(TreeSet::new));"}];function d(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Basic Collectors: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"toList(), toSet(), toCollection() & toUnmodifiableList()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Harvesting stream results: mutable lists, unique sets, custom collections (TreeSet, LinkedList), and Java 10 unmodifiable collections."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"BasicCollectorsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Collectors Framework FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:u,title:"Module 009_006 Topic 1: Basic Collectors",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic1_basic_collectors_note.txt"})}),e.jsx(o,{note:"In modern Java 16+, stream.toList() provides a compact, unmodifiable list. If you need a mutable list, use Collectors.toList() or Collectors.toCollection(ArrayList::new)! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 2: Collectors.toMap() - Key-Value Mapping & Key Collision Resolution\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.LinkedHashMap;\r
import java.util.List;\r
import java.util.Map;\r
import java.util.TreeMap;\r
import java.util.stream.Collectors;\r
\r
public class CollectorsToMapDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: COLLECTORS.TOMAP() & KEY MERGE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentCourseScore> records = List.of(\r
            new StudentCourseScore(101, "Swadeep Paul", "Java Core", 92.0),\r
            new StudentCourseScore(102, "Tuhina Das", "Spring Boot", 95.0),\r
            new StudentCourseScore(103, "Abhronila Das", "Java Core", 88.0),\r
            new StudentCourseScore(101, "Swadeep Paul", "Advanced Microservices", 96.0) // Duplicate Key ID 101!\r
        );\r
\r
        // 1. Resolving Duplicate Key Collisions with Merge Function: (existingVal, newVal) -> newVal\r
        System.out.println(">>> 1. toMap with Merge Function (Resolving Duplicate ID 101):");\r
        Map<Integer, Double> studentScores = records.stream()\r
            .collect(Collectors.toMap(\r
                StudentCourseScore::id,                             // Key Mapper\r
                StudentCourseScore::score,                          // Value Mapper\r
                (existingScore, newScore) -> Math.max(existingScore, newScore) // Merge: keep highest score!\r
            ));\r
        System.out.println("   Result Map (Highest score for ID 101): " + studentScores);\r
\r
        // 2. toMap with Custom Map Supplier (TreeMap for sorted keys):\r
        System.out.println("\\n>>> 2. toMap with TreeMap Supplier (Sorted by Key):");\r
        TreeMap<Integer, String> sortedNameMap = records.stream()\r
            .collect(Collectors.toMap(\r
                StudentCourseScore::id,\r
                StudentCourseScore::name,\r
                (oldName, newName) -> oldName,                     // Keep existing on tie\r
                TreeMap::new                                       // Custom Map Factory\r
            ));\r
        System.out.println("   TreeMap Result: " + sortedNameMap);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentCourseScore(int id, String name, String course, double score) {}\r
}\r
`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 2: Collectors.toMap()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE THREE OVERLOADS OF COLLECTORS.TOMAP():\r
   1. 'toMap(Function keyMapper, Function valueMapper)'\r
      - Throws 'IllegalStateException: Duplicate key' if duplicate keys are encountered!\r
   2. 'toMap(Function keyMapper, Function valueMapper, BinaryOperator mergeFunction)'\r
      - Resolves duplicate keys cleanly (e.g. keep first, keep latest, merge values, sum values).\r
   3. 'toMap(Function keyMapper, Function valueMapper, BinaryOperator mergeFunction, Supplier mapSupplier)'\r
      - Directs output into specific Map implementations (e.g. 'TreeMap::new', 'LinkedHashMap::new', 'ConcurrentHashMap::new').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,h=[{question:"What happens if you use the 2-argument Collectors.toMap() on a stream that produces duplicate keys?",shortAnswer:"An IllegalStateException is thrown at runtime stating 'Duplicate key ...', halting execution.",explanation:"To handle duplicate keys safely, always use the 3-argument version with a merge function.",hint:"Throws IllegalStateException on duplicate keys.",level:"Beginner",codeExample:"list.stream().collect(Collectors.toMap(User::getId, User::getName, (u1, u2) → u1)); // Safe merge!"},{question:"How do you ensure the Map returned by Collectors.toMap() preserves insertion encounter order?",shortAnswer:"Pass LinkedHashMap::new as the 4th argument (the map factory supplier) to Collectors.toMap().",explanation:"By default, toMap produces a standard HashMap which does not guarantee order.",hint:"Pass LinkedHashMap::new as the mapSupplier argument.",level:"Intermediate",codeExample:"stream.collect(Collectors.toMap(k, v, merge, LinkedHashMap::new));"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Collecting to Map: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Collectors.toMap()"})," & Key Collision Merge Functions"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Transforming stream elements into Key-Value pairs: handling duplicate keys with merge functions and specifying custom Map suppliers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"CollectorsToMapDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Collectors Framework FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 009_006 Topic 2: Collectors.toMap() & Collisions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic2_collectors_tomap_collisions_note.txt"})}),e.jsx(o,{note:"The #1 bug beginners write with Collectors.toMap() is forgetting the merge function! If two objects have the same key, toMap(k, v) crashes with an IllegalStateException! Always provide a merge function like (oldVal, newVal) → newVal to handle duplicates! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 3: Collectors.joining() - High-Performance String Concatenation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.List;\r
import java.util.stream.Collectors;\r
\r
public class CollectorsJoiningDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: COLLECTORS.JOINING() - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> branches = List.of("Barrackpore", "Naihati", "Shyamnagar", "Ichapur");\r
\r
        // 1. joining(): Direct concatenation with no delimiter\r
        String directConcat = branches.stream()\r
            .collect(Collectors.joining());\r
        System.out.println("1. Direct joining(): " + directConcat);\r
\r
        // 2. joining(delimiter): Joined with delimiter\r
        String csvBranches = branches.stream()\r
            .collect(Collectors.joining(", "));\r
        System.out.println("2. joining(', '): " + csvBranches);\r
\r
        // 3. joining(delimiter, prefix, suffix): Full formatting with brackets\r
        String formattedJsonArray = branches.stream()\r
            .map(b -> "\\"" + b + "\\"")\r
            .collect(Collectors.joining(", ", "[ ", " ]"));\r
        System.out.println("3. joining(', ', '[ ', ' ]'): " + formattedJsonArray);\r
\r
        // 4. SQL IN Clause Generation Example:\r
        List<Integer> studentIds = List.of(101, 102, 103, 104);\r
        String sqlInClause = studentIds.stream()\r
            .map(String::valueOf)\r
            .collect(Collectors.joining(", ", "SELECT * FROM students WHERE id IN (", ");"));\r
        System.out.println("\\n4. Dynamic SQL Query Generation:\\n   " + sqlInClause);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 3: Collectors.joining()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE THREE OVERLOADS OF COLLECTORS.JOINING():\r
   1. 'joining()': Concatenates elements into a single String in encounter order.\r
   2. 'joining(CharSequence delimiter)': Separates elements with the given delimiter.\r
   3. 'joining(CharSequence delimiter, CharSequence prefix, CharSequence suffix)':\r
      Surrounds the joined output with a prefix and suffix.\r
\r
2. PERFORMANCE ADVANTAGE:\r
   - Uses 'java.util.StringJoiner' / 'StringBuilder' under the hood.\r
   - Zero temporary string object creation.\r
   - Automatically handles delimiters without leaving trailing commas.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,y=[{question:"What stream element type is required to use Collectors.joining()?",shortAnswer:"Stream elements must be of type CharSequence (such as String, StringBuilder, or CharBuffer). If stream elements are non-string objects or primitives, they must first be transformed via map(String::valueOf) or map(Object::toString).",explanation:"joining() is typed as Collector<CharSequence, ?, String>.",hint:"Stream elements must implement CharSequence (e.g. String).",level:"Beginner",codeExample:"ids.stream().map(String::valueOf).collect(Collectors.joining(', '));"},{question:"What does Collectors.joining(', ', '[', ']') return on an EMPTY stream?",shortAnswer:"It returns the prefix followed immediately by the suffix (i.e. '[]'), without any delimiter.",explanation:"This produces clean empty collection representations without dangling delimiters.",hint:"Returns 'prefix + suffix' (e.g. '[]').",level:"Intermediate",codeExample:"Stream.<String>empty().collect(Collectors.joining(', ', '[', ']')); // Returns '[]'"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["String Concatenation: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Collectors.joining()"})," with Delimiters, Prefix & Suffix"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Formatting text sequences: joining stream strings with custom separators, opening prefixes, and closing suffixes efficiently using StringBuilder."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:C,title:"CollectorsJoiningDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Collectors Framework FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:S,title:"Module 009_006 Topic 3: Collectors.joining()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic3_collectors_joining_note.txt"})}),e.jsx(o,{note:"Never use string concatenation in a reduce loop! Collectors.joining(', ', '[', ']') uses an optimized StringBuilder internally to produce formatted strings with zero intermediate string allocation overhead! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 4: Summarization Collectors - counting(), summing(), averaging(), summarizing()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.DoubleSummaryStatistics;\r
import java.util.List;\r
import java.util.stream.Collectors;\r
\r
public class SummarizationCollectorsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: SUMMARIZATION COLLECTORS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentFeeRecord> feeRecords = List.of(\r
            new StudentFeeRecord("Swadeep Paul", "Barrackpore", 3500.0),\r
            new StudentFeeRecord("Tuhina Das", "Naihati", 5000.0),\r
            new StudentFeeRecord("Abhronila Das", "Shyamnagar", 3500.0),\r
            new StudentFeeRecord("Debangshu Mukherjee", "Ichapur", 6000.0)\r
        );\r
\r
        // 1. Collectors.counting()\r
        long count = feeRecords.stream()\r
            .collect(Collectors.counting());\r
        System.out.println("1. Total Enrolled Students via counting(): " + count);\r
\r
        // 2. Collectors.summingDouble()\r
        double totalFees = feeRecords.stream()\r
            .collect(Collectors.summingDouble(StudentFeeRecord::fee));\r
        System.out.println("2. Total Fees Collected via summingDouble(): ₹" + totalFees);\r
\r
        // 3. Collectors.averagingDouble()\r
        double averageFee = feeRecords.stream()\r
            .collect(Collectors.averagingDouble(StudentFeeRecord::fee));\r
        System.out.println("3. Average Course Fee via averagingDouble(): ₹" + averageFee);\r
\r
        // 4. Collectors.summarizingDouble() -> DoubleSummaryStatistics\r
        DoubleSummaryStatistics stats = feeRecords.stream()\r
            .collect(Collectors.summarizingDouble(StudentFeeRecord::fee));\r
        System.out.println("\\n4. Comprehensive Summary Statistics:");\r
        System.out.println("   - Count   : " + stats.getCount());\r
        System.out.println("   - Min Fee : ₹" + stats.getMin());\r
        System.out.println("   - Max Fee : ₹" + stats.getMax());\r
        System.out.println("   - Sum     : ₹" + stats.getSum());\r
        System.out.println("   - Average : ₹" + stats.getAverage());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentFeeRecord(String name, String center, double fee) {}\r
}\r
`,w=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 4: Summarization Collectors\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SUMMARIZATION COLLECTORS SUITE:\r
   - Counting: 'Collectors.counting()' → Collector<T, ?, Long>.\r
   - Summing:\r
     * 'Collectors.summingInt(ToIntFunction)'\r
     * 'Collectors.summingLong(ToLongFunction)'\r
     * 'Collectors.summingDouble(ToDoubleFunction)'\r
   - Averaging:\r
     * 'Collectors.averagingInt(ToIntFunction)'\r
     * 'Collectors.averagingLong(ToLongFunction)'\r
     * 'Collectors.averagingDouble(ToDoubleFunction)'\r
   - Complete Statistics:\r
     * 'Collectors.summarizingInt(ToIntFunction)' → IntSummaryStatistics\r
     * 'Collectors.summarizingLong(ToLongFunction)' → LongSummaryStatistics\r
     * 'Collectors.summarizingDouble(ToDoubleFunction)' → DoubleSummaryStatistics\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,T=[{question:"When should you use Collectors.counting() instead of stream.count()?",shortAnswer:"Use stream.count() for direct standalone stream counting. Use Collectors.counting() when counting is needed as a downstream collector inside groupingBy() or partitioningBy() operations.",explanation:"Collectors.counting() is composable with other collectors.",hint:"Use Collectors.counting() as a downstream collector inside groupingBy().",level:"Intermediate",codeExample:"Map<String, Long> perBranch = students.stream().collect(groupingBy(Student::getBranch, counting()));"},{question:"What does Collectors.averagingDouble() return if the stream is empty?",shortAnswer:"It returns 0.0 (as a primitive double or Double), safely handling division by zero.",explanation:"This avoids generating NaN or throwing arithmetic exceptions.",hint:"Returns 0.0 on empty streams.",level:"Beginner",codeExample:"Double avg = Stream.<Integer>empty().collect(Collectors.averagingDouble(x → x)); // 0.0"}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Summarization Collectors: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"counting(), summing(), averaging() & summarizing()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Statistical analytics via Collectors: gathering counts, sums, arithmetic means, and multi-metric SummaryStatistics objects in object streams."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"SummarizationCollectorsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Collectors Framework FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:w,title:"Module 009_006 Topic 4: Summarization Collectors",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic4_summarization_collectors_note.txt"})}),e.jsx(o,{note:"These collectors shine when used as downstream collectors inside groupingBy()! They allow you to compute total revenue per branch or average marks per batch in one line! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{k as T,A as a,R as b,N as c,O as d};
