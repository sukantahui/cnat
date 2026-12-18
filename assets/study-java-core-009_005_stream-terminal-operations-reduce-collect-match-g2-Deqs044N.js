import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
 * Topic 10: noneMatch(Predicate) - Total Absence Condition Matching\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.terminal;\r
\r
import java.util.List;\r
\r
public class NoneMatchPredicateDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: NONEMATCH(PREDICATE) - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentExam> exams = List.of(\r
            new StudentExam("Swadeep Paul", 88.0),\r
            new StudentExam("Tuhina Das", 94.5),\r
            new StudentExam("Abhronila Das", 78.0),\r
            new StudentExam("Debangshu Mukherjee", 91.0)\r
        );\r
\r
        // 1. Check if NO students failed (Score < 40.0) -> returns true\r
        boolean noFailures = exams.stream()\r
            .noneMatch(e -> e.score() < 40.0);\r
        System.out.println("1. Did zero students fail the exam? " + noFailures);\r
\r
        // 2. Check if NO students have a score below 80.0 (Abhronila has 78.0 -> returns false!)\r
        boolean noOneBelow80 = exams.stream()\r
            .noneMatch(e -> e.score() < 80.0);\r
        System.out.println("2. Are there zero students scoring below 80%? " + noOneBelow80);\r
\r
        // 3. Behavior on empty stream: returns true (Vacuously true)\r
        boolean emptyNoneMatch = List.<String>of().stream().noneMatch(s -> true);\r
        System.out.println("3. noneMatch on empty stream: " + emptyNoneMatch);\r
\r
        System.out.println("\\n>>> DE MORGAN EQUIVALENCE:");\r
        System.out.println("  stream.noneMatch(p) === stream.allMatch(p.negate())");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    record StudentExam(String name, double score) {}\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
Topic 10: noneMatch(Predicate)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD CONTRACT:\r
   - Signature: 'boolean noneMatch(Predicate<? super T> predicate)'.\r
   - Returns 'true' if NO elements match the given predicate.\r
   - Terminal & Short-Circuiting operation.\r
\r
2. SHORT-CIRCUIT MECHANICS:\r
   - Short-circuits and returns 'false' immediately upon encountering the first matching element.\r
   - If no elements match, returns 'true'.\r
\r
3. BEHAVIOR ON EMPTY STREAMS:\r
   - Returns 'true' (vacuously true, since 0 matching elements exist).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"Under what condition does noneMatch() short-circuit?",shortAnswer:"noneMatch() short-circuits as soon as ANY element evaluates the predicate to true, immediately returning false without processing further elements.",explanation:"Finding even one matching element disproves the assertion that 'none match'.",hint:"Short-circuits on the first true evaluation.",level:"Beginner",codeExample:"List.of(1, 3, 4, 7).stream().noneMatch(n → n % 2 == 0); // Stops at 4 and returns false"},{question:"How does noneMatch(p) relate to allMatch() and anyMatch() in boolean logic?",shortAnswer:"noneMatch(p) is logically equivalent to allMatch(p.negate()) and !anyMatch(p).",explanation:"This follows De Morgan's laws applied to stream quantifiers.",hint:"noneMatch(p) === !anyMatch(p) === allMatch(!p).",level:"Intermediate",codeExample:"stream.noneMatch(x → x < 0) === !stream.anyMatch(x → x < 0)"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_005 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Terminal Operations & Reductions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"noneMatch(Predicate)"}),": Verifying Total Absence"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Asserting non-existence: ensuring zero elements satisfy undesirable conditions, relation to allMatch(!predicate), and empty stream behavior."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"NoneMatchPredicateDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Terminal Operations & Reductions FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 009_005 Topic 10: noneMatch(Predicate)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_005_topic10_nonematch_predicate_note.txt"})}),e.jsx(a,{note:"noneMatch(p) is equivalent to allMatch(p.negate())! Use noneMatch() whenever you want to assert the total absence of bad data: no nulls, no negative balances, and no failed students! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
 * Topic 11: findFirst() - Encounter Order Element Retrieval\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.terminal;\r
\r
import java.util.List;\r
import java.util.Optional;\r
\r
public class FindFirstRetrievalDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: FINDFIRST() ENCOUNTER ORDER - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentRecord> roster = List.of(\r
            new StudentRecord(101, "Swadeep Paul", "Barrackpore", 88.0),\r
            new StudentRecord(102, "Tuhina Das", "Naihati", 95.0),\r
            new StudentRecord(103, "Abhronila Das", "Shyamnagar", 89.0),\r
            new StudentRecord(104, "Debangshu Mukherjee", "Ichapur", 92.5)\r
        );\r
\r
        // 1. Finding first student from Barrackpore\r
        Optional<StudentRecord> firstBarrackpore = roster.stream()\r
            .filter(s -> "Barrackpore".equals(s.center()))\r
            .findFirst();\r
\r
        System.out.println("1. First Barrackpore Student: " + firstBarrackpore.map(StudentRecord::name).orElse("None"));\r
\r
        // 2. Finding first student with score > 90\r
        Optional<StudentRecord> firstDistinction = roster.stream()\r
            .filter(s -> s.score() > 90.0)\r
            .findFirst();\r
\r
        System.out.println("2. First Distinction Student (Encounter Order): " + firstDistinction.map(StudentRecord::name).orElse("None"));\r
\r
        // 3. Handling no matches safely with orElseGet()\r
        Optional<StudentRecord> firstScholarship = roster.stream()\r
            .filter(s -> s.score() >= 99.0)\r
            .findFirst();\r
\r
        StudentRecord result = firstScholarship.orElseGet(() -> new StudentRecord(0, "Default Fallback", "Barrackpore", 0.0));\r
        System.out.println("3. Fallback Student Record: " + result);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentRecord(int id, String name, String center, double score) {}\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
Topic 11: findFirst() Retrieval\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD CONTRACT:\r
   - Signature: 'Optional<T> findFirst()'.\r
   - Returns an Optional describing the first element of this stream, or an empty Optional\r
     if the stream is empty.\r
   - Terminal & Short-Circuiting operation.\r
\r
2. DETERMINISTIC ENCOUNTER ORDER:\r
   - If the stream has an encounter order (e.g. List, Array, TreeSet), findFirst() is\r
     guaranteed to return the very first matching element in that exact order.\r
   - In parallel streams, findFirst() preserves encounter order despite multi-threaded chunking,\r
     which carries a slight synchronization overhead compared to findAny().\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,m=[{question:"Does findFirst() guarantee returning the same element every time in a parallel stream?",shortAnswer:"Yes, provided the underlying stream has an encounter order (like a List or Array), findFirst() guarantees returning the first element according to that encounter order, even in parallel execution.",explanation:"Worker threads coordinate so that the element from the earliest slice is returned.",hint:"Guaranteed to preserve encounter order even across parallel threads.",level:"Intermediate",codeExample:"List.of('A', 'B', 'C').parallelStream().findFirst(); // Guaranteed to return 'A'"},{question:"Why does findFirst() return an Optional<T> rather than T or null?",shortAnswer:"To prevent NullPointerExceptions and force client code to explicitly handle the possibility of an empty stream or unmatched filter condition.",explanation:"Optional provides clean fallback methods like orElse(), orElseGet(), and orElseThrow().",hint:"Prevents null checks and guarantees type-safe fallback handling.",level:"Beginner",codeExample:"stream.findFirst().orElse('Default');"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_005 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Terminal Operations & Reductions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"findFirst()"}),": Encounter Order Retrieval & Optional Safety"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Extracting the leading element in encounter order: deterministic sequential evaluation, short-circuiting on arrival, and Optional unwrapping."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"FindFirstRetrievalDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Terminal Operations & Reductions FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 009_005 Topic 11: findFirst() Retrieval",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_005_topic11_findfirst_retrieval_note.txt"})}),e.jsx(a,{note:"findFirst() guarantees you get the very first element in source encounter order! In ordered collections like List or LinkedHashSet, findFirst() will always return the exact same element every time you run it. — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
 * Topic 12: findAny() vs findFirst() - Parallel Performance Optimization\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.terminal;\r
\r
import java.util.List;\r
import java.util.Optional;\r
\r
public class FindAnyOptimizationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: FINDANY() VS FINDFIRST() - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> largeStudentList = List.of(\r
            "Anish Dey", "Bikram Ghosh", "Debangshu Mukherjee", \r
            "Priya Sharma", "Rahul Roy", "Sneha Sen", \r
            "Swadeep Paul", "Tuhina Das", "Abhronila Das"\r
        );\r
\r
        // 1. Sequential findAny (Behaves identically to findFirst in sequential mode)\r
        Optional<String> seqMatch = largeStudentList.stream()\r
            .filter(name -> name.startsWith("S"))\r
            .findAny();\r
        System.out.println("1. Sequential findAny (starts with 'S'): " + seqMatch.orElse("None"));\r
\r
        // 2. Parallel findAny: Returns WHICHEVER thread finishes first!\r
        System.out.println("\\n2. Running Parallel findAny (multi-core race):");\r
        Optional<String> parallelMatch = largeStudentList.parallelStream()\r
            .filter(name -> {\r
                System.out.println("   [Thread " + Thread.currentThread().getName() + "] Checking: " + name);\r
                return name.startsWith("S") || name.startsWith("D") || name.startsWith("T");\r
            })\r
            .findAny();\r
\r
        System.out.println("   --> Parallel Winner Match: " + parallelMatch.orElse("None"));\r
\r
        System.out.println("\\n>>> PERFORMANCE SUMMARY:");\r
        System.out.println("  - findFirst(): Enforces strict encounter order (costly synchronization in parallel).");\r
        System.out.println("  - findAny(): Zero synchronization barrier; returns first available match across any core.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
Topic 12: findAny() Optimization\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. METHOD CONTRACT:\r
   - Signature: 'Optional<T> findAny()'.\r
   - Returns an Optional describing some element of the stream, or an empty Optional if the stream is empty.\r
   - Terminal & Short-Circuiting operation.\r
\r
2. FINDFIRST VS FINDANY IN PARALLEL STREAMS:\r
   -----------------------------------------------------------------------------\r
   METHOD        ORDER GUARANTEE            PARALLEL PERFORMANCE\r
   -----------------------------------------------------------------------------\r
   findFirst()   Strict Encounter Order     Requires thread synchronization barrier\r
   findAny()     Non-deterministic (Any)    Maximum performance (lock-free winner takes all)\r
   -----------------------------------------------------------------------------\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"When should you prefer findAny() over findFirst()?",shortAnswer:"Prefer findAny() when operating on parallel streams where you only care about finding ANY element satisfying a condition and do not require strict encounter order, as findAny avoids synchronization bottlenecks.",explanation:"In sequential streams, findAny and findFirst produce identical results.",hint:"Use findAny in parallel streams when encounter order does not matter.",level:"Intermediate",codeExample:"list.parallelStream().filter(Item::isAvailable).findAny(); // Fast parallel search"},{question:"Does findAny() produce deterministic results across multiple runs on a parallel stream?",shortAnswer:"No. Because worker threads execute concurrently across CPU cores, different threads may complete filtering first on different runs, returning different matching elements.",explanation:"Non-determinism is allowed by design to maximize CPU throughput.",hint:"Non-deterministic in parallel streams.",level:"Intermediate",codeExample:"stream.parallel().findAny() // May return different elements across runs"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_005 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Terminal Operations & Reductions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"findAny()"}),": Non-Deterministic Multi-Threaded Retrieval"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Optimizing parallel searches: why findAny() outperforms findFirst() across multi-core processors when any matching element will suffice."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"FindAnyOptimizationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Terminal Operations & Reductions FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 009_005 Topic 12: findAny() Optimization",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_005_topic12_findany_optimization_note.txt"})}),e.jsx(a,{note:"In parallel streams, findAny() does not wait for earlier threads: whichever CPU core finds ANY matching element first immediately returns the result! Use findAny() for maximum parallel performance. — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
 * Topic 13: count(), min(Comparator) & max(Comparator)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.terminal;\r
\r
import java.util.Comparator;\r
import java.util.List;\r
import java.util.Optional;\r
\r
public class CountMinMaxAggregationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: COUNT(), MIN() & MAX() - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentScoreCard> cards = List.of(\r
            new StudentScoreCard("Swadeep Paul", "Barrackpore", 88.5),\r
            new StudentScoreCard("Tuhina Das", "Naihati", 95.0),\r
            new StudentScoreCard("Abhronila Das", "Shyamnagar", 76.0),\r
            new StudentScoreCard("Debangshu Mukherjee", "Ichapur", 91.5)\r
        );\r
\r
        // 1. count(): Returns long count of matching elements\r
        long distinctionCount = cards.stream()\r
            .filter(c -> c.score() >= 85.0)\r
            .count();\r
        System.out.println("1. Distinction Students Count (score >= 85): " + distinctionCount);\r
\r
        // 2. max(Comparator): Top scorer\r
        Optional<StudentScoreCard> topScorer = cards.stream()\r
            .max(Comparator.comparingDouble(StudentScoreCard::score));\r
        topScorer.ifPresent(s -> System.out.println("2. Highest Scorer (Max): " + s.name() + " (" + s.score() + "%)"));\r
\r
        // 3. min(Comparator): Lowest scorer\r
        Optional<StudentScoreCard> lowestScorer = cards.stream()\r
            .min(Comparator.comparingDouble(StudentScoreCard::score));\r
        lowestScorer.ifPresent(s -> System.out.println("3. Lowest Scorer (Min): " + s.name() + " (" + s.score() + "%)"));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
\r
    record StudentScoreCard(String name, String center, double score) {}\r
}\r
`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
Topic 13: count(), min() and max()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COUNT():\r
   - Signature: 'long count()'.\r
   - Returns the count of elements in this stream.\r
   - Terminal reduction operation.\r
\r
2. MIN(COMPARATOR) & MAX(COMPARATOR):\r
   - 'Optional<T> min(Comparator<? super T> comparator)'\r
   - 'Optional<T> max(Comparator<? super T> comparator)'\r
   - Special cases of reduction using 'BinaryOperator.minBy(comp)' and 'BinaryOperator.maxBy(comp)'.\r
   - Returns 'Optional.empty()' on empty streams.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"What is the return type of Stream.count()?",shortAnswer:"Stream.count() returns a 64-bit primitive long (not int or Optional), enabling counting streams with billions of elements.",explanation:"Collections size() returns int, but Streams count() returns long.",hint:"Returns a primitive 64-bit long.",level:"Beginner",codeExample:"long count = stream.count();"},{question:"Why do min() and max() return Optional<T> instead of throwing an exception on empty streams?",shortAnswer:"Returning Optional<T> provides a null-safe, functional mechanism to handle the case where the stream contains zero elements without abruptly throwing exceptions.",explanation:"Allows clean integration with orElseThrow() or ifPresent().",hint:"Null-safe handling of empty streams.",level:"Beginner",codeExample:"list.stream().max(Comparator.naturalOrder()).orElse(0);"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_005 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Terminal Operations & Reductions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Convenience Aggregations: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"count(), min() & max()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Stream metric utilities: counting elements, finding extremes via custom Comparators, and handling Optional return types."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"CountMinMaxAggregationsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Terminal Operations & Reductions FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:S,title:"Module 009_005 Topic 13: count, min & max Aggregations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_005_topic13_count_min_max_aggregations_note.txt"})}),e.jsx(a,{note:"min() and max() take a Comparator and return an Optional<T>. For numbers, you can easily use Comparator.naturalOrder() or Comparator.comparingDouble(Student::getScore)! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
 * Topic 14: toArray() and toArray(IntFunction<A[]> generator)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.terminal;\r
\r
import java.util.Arrays;\r
import java.util.List;\r
\r
public class ToArrayConstructorsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: TOARRAY() & ARRAY CONSTRUCTORS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentList = List.of(\r
            "Swadeep Paul", "Tuhina Das", "Abhronila Das", "Debangshu Mukherjee"\r
        );\r
\r
        // 1. Untyped toArray(): Returns Object[] (Needs manual casting or Object iteration)\r
        Object[] rawObjects = studentList.stream()\r
            .filter(name -> name.contains("Das"))\r
            .toArray();\r
        System.out.println("1. Untyped Object[] array: " + Arrays.toString(rawObjects));\r
        System.out.println("   - Array class type: " + rawObjects.getClass().getName());\r
\r
        // 2. Type-Safe toArray(String[]::new): Array Constructor Reference\r
        String[] dasFamily = studentList.stream()\r
            .filter(name -> name.contains("Das"))\r
            .toArray(String[]::new); // IntFunction<String[]> generator\r
\r
        System.out.println("\\n2. Type-Safe String[] array via String[]::new:");\r
        System.out.println("   - Contents: " + Arrays.toString(dasFamily));\r
        System.out.println("   - Array class type: " + dasFamily.getClass().getName());\r
        System.out.println("   - Accessing index 0 safely: " + dasFamily[0]);\r
\r
        // 3. Primitive IntStream to int[] array via toArray()\r
        int[] scoreArray = studentList.stream()\r
            .mapToInt(String::length)\r
            .toArray(); // Returns primitive int[] directly!\r
        System.out.println("\\n3. Primitive int[] lengths array: " + Arrays.toString(scoreArray));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_005: Stream Terminal Operations, Reductions & Short-Circuiting\r
Topic 14: toArray() and Array Constructor References\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TOARRAY OVERLOADS:\r
   1. 'Object[] toArray()'\r
      - Returns an array containing the elements of this stream as 'Object[]'.\r
   2. '<A> A[] toArray(IntFunction<A[]> generator)'\r
      - Returns an array containing the elements of this stream, using the provided\r
        generator function to allocate the returned array.\r
      - Standard idiom: 'stream.toArray(TypeName[]::new)'.\r
\r
2. PRIMITIVE STREAMS:\r
   - 'IntStream.toArray()' → returns primitive 'int[]'.\r
   - 'LongStream.toArray()' → returns primitive 'long[]'.\r
   - 'DoubleStream.toArray()' → returns primitive 'double[]'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,O=[{question:"Why is stream.toArray(String[]::new) preferred over stream.toArray()?",shortAnswer:"stream.toArray() returns an Object[] which loses compile-time type safety, whereas stream.toArray(String[]::new) uses an array constructor reference to return a strongly-typed String[] array.",explanation:"String[]::new passes an IntFunction that allocates the exact sized array.",hint:"Returns strongly-typed array instead of generic Object[].",level:"Beginner",codeExample:"String[] arr = stream.toArray(String[]::new);"},{question:"What functional interface does the parameter of toArray(generator) represent?",shortAnswer:"It represents java.util.function.IntFunction<A[]>, which receives the required array size (int) and returns a newly allocated array of that size.",explanation:"The method reference Type[]::new matches IntFunction<Type[]>: (int size) → new Type[size].",hint:"IntFunction<A[]>",level:"Intermediate",codeExample:"IntFunction<String[]> gen = String[]::new; // size → new String[size]"}];function R(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_005 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Terminal Operations & Reductions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Converting Streams to Arrays: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"toArray() & Array Constructor References"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Extracting stream results into strongly typed arrays: Object[] vs type-safe T[] arrays using ClassName[]::new generator references."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"ToArrayConstructorsDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Terminal Operations & Reductions FAQs",questions:O})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:T,title:"Module 009_005 Topic 14: toArray() & Array Constructors",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_005_topic14_toarray_array_constructors_note.txt"})}),e.jsx(a,{note:"Calling toArray() with no arguments returns Object[] (which requires clunky casting). Always pass an array constructor reference like String[]::new to get a perfectly typed String[] array! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));export{C as T,v as a,M as b,E as c,k as d};
