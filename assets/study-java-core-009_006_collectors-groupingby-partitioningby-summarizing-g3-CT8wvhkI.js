import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 15: The Collector<T, A, R> Interface Architecture & Characteristics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.ArrayList;\r
import java.util.Collections;\r
import java.util.EnumSet;\r
import java.util.List;\r
import java.util.Set;\r
import java.util.function.BiConsumer;\r
import java.util.function.BinaryOperator;\r
import java.util.function.Function;\r
import java.util.function.Supplier;\r
import java.util.stream.Collector;\r
\r
public class CollectorArchitectureDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 15: COLLECTOR<T, A, R> ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> rawData = List.of("Java", "Spring", "Docker", "Kubernetes");\r
\r
        // Custom implementation of Collector<String, List<String>, List<String>>\r
        Collector<String, List<String>, List<String>> customListCollector = new Collector<>() {\r
            @Override\r
            public Supplier<List<String>> supplier() {\r
                return ArrayList::new; // 1. Factory for mutable accumulator\r
            }\r
\r
            @Override\r
            public BiConsumer<List<String>, String> accumulator() {\r
                return List::add;      // 2. Incorporates an element into accumulator\r
            }\r
\r
            @Override\r
            public BinaryOperator<List<String>> combiner() {\r
                return (list1, list2) -> { list1.addAll(list2); return list1; }; // 3. Merges parallel accumulators\r
            }\r
\r
            @Override\r
            public Function<List<String>, List<String>> finisher() {\r
                return Function.identity(); // 4. Final transformation\r
            }\r
\r
            @Override\r
            public Set<Characteristics> characteristics() {\r
                return EnumSet.of(Characteristics.IDENTITY_FINISH); // 5. Optimization hints\r
            }\r
        };\r
\r
        List<String> result = rawData.stream().collect(customListCollector);\r
        System.out.println("Result Collected via explicit Collector interface: " + result);\r
\r
        System.out.println("\\n>>> THE 3 COLLECTOR CHARACTERISTICS:");\r
        System.out.println("  1. IDENTITY_FINISH : Indicates finisher() is Function.identity() (safe to cast A to R directly).");\r
        System.out.println("  2. CONCURRENT      : Safe for multiple threads to mutate accumulator concurrently.");\r
        System.out.println("  3. UNORDERED       : Collection operation is unaffected by encounter order.");\r
        System.out.println("==========================================================================");\r
    }\r
}\r
`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 15: The Collector<T, A, R> Interface Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 3 GENERIC TYPE PARAMETERS:\r
   - 'T': The type of input elements to be collected.\r
   - 'A': The mutable accumulator type (intermediate container, e.g. StringBuilder, List).\r
   - 'R': The final result type produced by the collector (e.g. String, unmodifiable List).\r
\r
2. THE 5 CORE METHODS OF COLLECTOR:\r
   1. 'supplier()'       : 'Supplier<A>' → Creates new accumulator instance.\r
   2. 'accumulator()'    : 'BiConsumer<A, T>' → Folds an element into the accumulator.\r
   3. 'combiner()'       : 'BinaryOperator<A>' → Combines two partial accumulators (parallel mode).\r
   4. 'finisher()'       : 'Function<A, R>' → Converts accumulator 'A' into final result 'R'.\r
   5. 'characteristics()': 'Set<Characteristics>' → Optimization flags (IDENTITY_FINISH, CONCURRENT, UNORDERED).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,l=[{question:"What does the IDENTITY_FINISH characteristic signify in a Collector?",shortAnswer:"IDENTITY_FINISH indicates that the accumulator type A is identical to the final result type R and the finisher function is an unchecked identity cast. The stream engine can skip calling finisher() entirely.",explanation:"Optimizes execution by avoiding an extra function call.",hint:"Finisher function is identity; container A is returned directly as R.",level:"Intermediate",codeExample:"Characteristics.IDENTITY_FINISH"},{question:"What generic types T, A, R represent in Collector<T, A, R>?",shortAnswer:"T is the input stream element type; A is the intermediate mutable accumulator type; R is the final output result type produced by the finisher.",explanation:"For example, in Collectors.joining(), T is CharSequence, A is StringBuilder/StringJoiner, and R is String.",hint:"T = Input, A = Accumulator, R = Result.",level:"Intermediate",codeExample:"Collector<CharSequence, StringJoiner, String>"}];function s(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 15"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Collector<T, A, R>"})," Interface Architecture: 5 Core Components"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Deconstructing the Collector SPI: supplier, accumulator, combiner, finisher, and Characteristics flags (CONCURRENT, UNORDERED, IDENTITY_FINISH)."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"CollectorArchitectureDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Collectors Framework FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:i,title:"Module 009_006 Topic 15: Collector Interface Architecture",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic15_collector_interface_architecture_note.txt"})}),e.jsx(o,{note:"A Collector is defined by 5 core methods: supplier() creates the bucket, accumulator() adds an item, combiner() merges two buckets, finisher() does the final touch, and characteristics() tells the JVM how to optimize it! — Sukanta Hui"})]})}const x=Object.freeze(Object.defineProperty({__proto__:null,default:s},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_006: The Collectors Class & Downstream Reducers\r
 * Topic 16: Custom Collector from Scratch using Collector.of() - Capstone\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.collectors;\r
\r
import java.util.ArrayList;\r
import java.util.Collections;\r
import java.util.List;\r
import java.util.stream.Collector;\r
\r
public class CustomCollectorCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 16: CUSTOM COLLECTOR CAPSTONE - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<AcademyCandidate> candidates = List.of(\r
            new AcademyCandidate("Swadeep Paul", "Barrackpore", 94.0),\r
            new AcademyCandidate("Tuhina Das", "Naihati", 96.5),\r
            new AcademyCandidate("Abhronila Das", "Shyamnagar", 88.0),\r
            new AcademyCandidate("Debangshu Mukherjee", "Ichapur", 91.5)\r
        );\r
\r
        // 1. Building a Custom Collector via Collector.of() factory:\r
        // Creates an Unmodifiable List after sorting elements by score descending!\r
        Collector<AcademyCandidate, List<AcademyCandidate>, List<AcademyCandidate>> topPerformersCollector =\r
            Collector.of(\r
                ArrayList::new,                                                         // 1. Supplier\r
                List::add,                                                              // 2. Accumulator\r
                (list1, list2) -> { list1.addAll(list2); return list1; },              // 3. Combiner\r
                list -> {                                                               // 4. Finisher\r
                    list.sort((c1, c2) -> Double.compare(c2.score(), c1.score()));     // Sort descending\r
                    return Collections.unmodifiableList(list);                          // Wrap immutable\r
                }\r
            );\r
\r
        List<AcademyCandidate> rankedToppers = candidates.stream()\r
            .collect(topPerformersCollector);\r
\r
        System.out.println(">>> 1. Custom Collected & Ranked Candidates:");\r
        rankedToppers.forEach(c -> System.out.println("   🏆 " + c.name() + " (" + c.center() + ") -> " + c.score() + "%"));\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 009_006 COMPLETE: THE COLLECTORS FRAMEWORK FULLY MASTERED!");\r
        System.out.println("==========================================================================");\r
    }\r
\r
    record AcademyCandidate(String name, String center, double score) {}\r
}\r
`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_006: The Collectors Class & Downstream Reducers\r
Topic 16: Custom Collector from Scratch Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COLLECTOR.OF() CONVENIENCE FACTORY:\r
   - 'Collector.of(supplier, accumulator, combiner, finisher, characteristics...)'\r
   - Eliminates need to write anonymous inner classes implementing the 'Collector' interface.\r
\r
2. WHEN TO IMPLEMENT CUSTOM COLLECTORS:\r
   - Collecting into custom proprietary domain data structures.\r
   - Performing specialized encryption/compression during reduction.\r
   - Post-sorting and returning immutable views in a single pass.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,d=[{question:"How do you create a custom Collector concisely without creating a new class?",shortAnswer:"Using the static factory method Collector.of(supplier, accumulator, combiner, finisher, characteristics...).",explanation:"Collector.of provides a fluent functional way to build custom collectors.",hint:"Use Collector.of() static factory method.",level:"Intermediate",codeExample:"Collector<T, List<T>, List<T>> c = Collector.of(ArrayList::new, List::add, (a, b) → { a.addAll(b); return a; });"},{question:"Why must the combiner function return one of the modified lists rather than void?",shortAnswer:"Because in parallel reduction (ForkJoinPool), the combiner is a BinaryOperator<A> that must return the combined accumulator instance to be propagated up the recursive divide-and-conquer tree.",explanation:"BinaryOperator<A> requires returning type A.",hint:"Combiner is a BinaryOperator<A> which must return the merged container.",level:"Advanced",codeExample:"(l1, l2) → { l1.addAll(l2); return l1; }"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_006 · Topic 16"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Collectors Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Implementing a ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Custom Collector from Scratch"}),": Collector.of() (Capstone)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Building industrial-grade custom collectors: using Collector.of() factory, creating ImmutableListCollector, and complete module capstone."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"CustomCollectorCapstoneDemo.java",highlightLines:[18,25,34,43,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Collectors Framework FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:u,title:"Module 009_006 Topic 16: Custom Collector from Scratch Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_006_topic16_custom_collector_capstone_note.txt"})}),e.jsx(o,{note:"Congratulations on mastering Module 6! You now know how to build your own Custom Collectors with Collector.of()! You have unlocked the full relational data processing power of modern Java! — Sukanta Hui"})]})}const f=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"}));export{x as T,f as a};
