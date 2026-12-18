import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 009_002: Built-in Functional Interfaces\r
 * Topic 10: Two-Argument (Bi) Variants: BiPredicate, BiFunction & BiConsumer\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.HashMap;\r
import java.util.Map;\r
import java.util.function.BiConsumer;\r
import java.util.function.BiFunction;\r
import java.util.function.BiPredicate;\r
\r
public class TwoArgumentBiVariantsDeepDiveDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: TWO-ARGUMENT (BI) VARIANTS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. BiPredicate<T, U>: boolean test(T t, U u) -> Tests TWO inputs\r
        BiPredicate<String, Integer> isEligibleStudent = (course, age) -> course.startsWith("Adv") && age >= 18;\r
        System.out.println(">>> 1. BiPredicate (AdvJava, 21): " + isEligibleStudent.test("AdvJava", 21));\r
\r
        // 2. BiFunction<T, U, R>: R apply(T t, U u) -> Maps TWO inputs to ONE output\r
        BiFunction<Double, Double, Double> calculateTotalWithGst = (basePrice, gstRate) -> basePrice + (basePrice * gstRate / 100.0);\r
        System.out.printf(">>> 2. BiFunction (₹10,000 + 18%% GST) : ₹%,.2f%n", calculateTotalWithGst.apply(10000.0, 18.0));\r
\r
        // 3. BiConsumer<T, U>: void accept(T t, U u) -> Consumes TWO inputs (Powers Map.forEach!)\r
        BiConsumer<String, Integer> mapEntryPrinter = (student, score) -> {\r
            System.out.printf("  [Result Ledger] Student: %-15s | Score: %d/100%n", student, score);\r
        };\r
\r
        Map<String, Integer> scoreMap = new HashMap<>();\r
        scoreMap.put("Swadeep Paul", 95);\r
        scoreMap.put("Tuhina Das", 98);\r
        scoreMap.put("Abhronila Das", 91);\r
\r
        System.out.println("\\n>>> 3. BiConsumer in action with Map.forEach(BiConsumer):");\r
        scoreMap.forEach(mapEntryPrinter); // Map.forEach takes BiConsumer<K, V>!\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_002: Built-in Functional Interfaces\r
Topic 10: Two-Argument (Bi) Variants\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TWO-ARGUMENT (BI) VARIANTS:\r
   - 'BiPredicate<T, U>': 'boolean test(T, U)' (2 inputs → boolean).\r
   - 'BiFunction<T, U, R>': 'R apply(T, U)' (2 inputs → R output).\r
   - 'BiConsumer<T, U>': 'void accept(T, U)' (2 inputs → void).\r
   - Why NO BiSupplier? Supplier takes 0 arguments by definition!\r
   - Key usage: 'Map.forEach(BiConsumer)' and 'Map.compute(BiFunction)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What are the two-argument (Bi) functional interface variants in Java and what are their SAM methods?",shortAnswer:"1. 'BiPredicate<T, U>': 'boolean test(T t, U u)' – Evaluates a condition over two inputs of types T and U, returning boolean. 2. 'BiFunction<T, U, R>': 'R apply(T t, U u)' – Accepts two arguments of types T and U, and produces a result of type R (powers 'Map.compute()', 'Map.replaceAll()'). 3. 'BiConsumer<T, U>': 'void accept(T t, U u)' – Accepts two arguments of types T and U and returns void (powers 'Map.forEach((k, v) → ...))'. Note: There is NO 'BiSupplier' because a supplier takes 0 arguments.",explanation:"Two-argument specialization hierarchy in java.util.function.",hint:"BiPredicate (2 inputs → boolean), BiFunction (2 inputs → 1 output R), BiConsumer (2 inputs → void).",level:"Intermediate",codeExample:'Map<K, V> map; map.forEach((k, v) → System.out.println(k + ": " + v)); // BiConsumer in action!'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_002 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Bi Variants"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Two-Argument (Bi) Variants: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"BiPredicate"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"BiFunction"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"BiConsumer"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master two-parameter functional operations: evaluating dual inputs with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"BiPredicate"}),", computing transformations with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"BiFunction"}),", and iterating Map entries with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"BiConsumer"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"TwoArgumentBiVariantsDeepDiveDemo.java",highlightLines:[7,8,9,10,18,19,22,23,26,27,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Bi Variants FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 009_002 Topic 10: Bi Variants",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_002_topic10_bi_variants_note.txt"})}),e.jsx(a,{note:"Whenever you have two inputs instead of one, prefix the interface with 'Bi'! 'BiConsumer' is the secret engine powering 'map.forEach((k, v) → ...)' in all modern Java applications! — Sukanta Hui"})]})}const b=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_002: Built-in Functional Interfaces\r
 * Topic 11: Specialized Operators: UnaryOperator<T> & BinaryOperator<T>\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.ArrayList;\r
import java.util.Comparator;\r
import java.util.List;\r
import java.util.function.BinaryOperator;\r
import java.util.function.UnaryOperator;\r
\r
public class SpecializedOperatorsUnaryBinaryDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: SPECIALIZED OPERATORS (Unary & Binary) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. UnaryOperator<T> extends Function<T, T> (Single input, SAME type output):\r
        UnaryOperator<String> sanitizePanCode = pan -> pan.trim().toUpperCase();\r
\r
        List<String> rawPans = new ArrayList<>(List.of(" abcde1234f ", "wxyz9876k", " pqrs5555l "));\r
        // List.replaceAll() accepts UnaryOperator<E>!\r
        rawPans.replaceAll(sanitizePanCode);\r
        System.out.println(">>> 1. List.replaceAll(UnaryOperator): " + rawPans);\r
\r
        // 2. BinaryOperator<T> extends BiFunction<T, T, T> (Two inputs of T, returns T):\r
        BinaryOperator<Double> calculateTotalCost = (base, gst) -> base + gst;\r
        System.out.printf(">>> 2. BinaryOperator (Base + GST)     : ₹%,.2f%n", calculateTotalCost.apply(50000.0, 9000.0));\r
\r
        // 3. Static Helpers on BinaryOperator: minBy() & maxBy():\r
        BinaryOperator<Integer> highestScoreFinder = BinaryOperator.maxBy(Comparator.naturalOrder());\r
        System.out.println(">>> 3. BinaryOperator.maxBy(92, 85)   : " + highestScoreFinder.apply(92, 85));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_002: Built-in Functional Interfaces\r
Topic 11: UnaryOperator & BinaryOperator\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SPECIALIZED OPERATORS:\r
   - 'UnaryOperator<T>': Extends 'Function<T, T>' (Same input & output type).\r
     * Used in 'List.replaceAll(UnaryOperator)'.\r
   - 'BinaryOperator<T>': Extends 'BiFunction<T, T, T>' (2 identical inputs → same output).\r
     * Used in 'Stream.reduce(BinaryOperator)'.\r
     * Static helpers: 'BinaryOperator.minBy()', 'BinaryOperator.maxBy()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What are 'UnaryOperator<T>' and 'BinaryOperator<T>' in Java and how do they extend the Function hierarchy?",shortAnswer:"1. 'UnaryOperator<T>': Extends 'Function<T, T>' where the input and output types are identical ('T apply(T t)'). It simplifies syntax and powers methods like 'List.replaceAll(unaryOperator)'. 2. 'BinaryOperator<T>': Extends 'BiFunction<T, T, T>' where both operands and the return value share the exact same type ('T apply(T t1, T t2)'). It is the primary functional interface powering Stream reductions ('Stream.reduce(BinaryOperator)'). It also provides static utility methods 'BinaryOperator.minBy(comparator)' and 'BinaryOperator.maxBy(comparator)'.",explanation:"Operator specializations in java.util.function.",hint:"UnaryOperator is Function<T,T>; BinaryOperator is BiFunction<T,T,T>; powers List.replaceAll() and Stream.reduce().",level:"Intermediate",codeExample:"UnaryOperator<String> upper = String::toUpperCase; BinaryOperator<Integer> sum = Integer::sum;"}];function d(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_002 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Operators"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Specialized Operators: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"UnaryOperator<T>"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"BinaryOperator<T>"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Streamline mathematical operations: applying type-preserving ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"UnaryOperator"})," for in-place list transformations and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"BinaryOperator"})," for stream reductions and min/max evaluations."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"SpecializedOperatorsUnaryBinaryDemo.java",highlightLines:[7,8,9,10,19,20,24,25,29,30,33,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Operators FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:p,title:"Module 009_002 Topic 11: Operators",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_002_topic11_specialized_operators_note.txt"})}),e.jsx(a,{note:"Whenever your input type and output type are identical (e.g. String → String or (int, int) → int), don't write verbose 'Function<String, String>' or 'BiFunction<Integer, Integer, Integer>'! Use 'UnaryOperator<String>' or 'BinaryOperator<Integer>' for cleaner, professional code! — Sukanta Hui"})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 009_002: Built-in Functional Interfaces\r
 * Topic 12: Primitive Specializations: Eliminating Boxing Overhead (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.function.DoubleFunction;\r
import java.util.function.IntPredicate;\r
import java.util.function.IntUnaryOperator;\r
import java.util.function.LongConsumer;\r
import java.util.function.ToIntFunction;\r
\r
public class PrimitiveSpecializationsEliminatingBoxingCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: PRIMITIVE FUNCTIONAL SPECIALIZATIONS (CAPSTONE)");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. IntPredicate (boolean test(int value) -> ZERO BOXING TO java.lang.Integer!):\r
        IntPredicate isEvenScore = score -> score % 2 == 0;\r
        System.out.println(">>> 1. IntPredicate (score 84 is even?): " + isEvenScore.test(84));\r
\r
        // 2. DoubleFunction<R> (R apply(double value) -> Unboxed primitive input double):\r
        DoubleFunction<String> inrFormatter = amount -> String.format("₹%,.2f", amount);\r
        System.out.println(">>> 2. DoubleFunction (amount 75000.50): " + inrFormatter.apply(75000.50));\r
\r
        // 3. LongConsumer (void accept(long value) -> Unboxed primitive long side-effect):\r
        LongConsumer timestampAuditor = epoch -> System.out.println("  [Audit Epoch Log] " + epoch);\r
        System.out.print(">>> 3. LongConsumer in action: ");\r
        timestampAuditor.accept(System.currentTimeMillis());\r
\r
        // 4. ToIntFunction<T> (int applyAsInt(T value) -> Object to primitive int output):\r
        ToIntFunction<String> panLengthExtractor = pan -> pan.length();\r
        System.out.println(">>> 4. ToIntFunction (PAN length): " + panLengthExtractor.applyAsInt("ABCDE1234F"));\r
\r
        // 5. IntUnaryOperator (int applyAsInt(int operand) -> Pure primitive int transformation):\r
        IntUnaryOperator squareOperator = n -> n * n;\r
        System.out.println(">>> 5. IntUnaryOperator (12 squared): " + squareOperator.applyAsInt(12));\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" 🎉 MODULE 009_002 BUILT-IN FUNCTIONAL INTERFACES 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_002: Built-in Functional Interfaces\r
Topic 12: Primitive Specializations Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 009_002 GRAND SUMMARY:\r
   - 43 Built-In Interfaces: Standardized taxonomy in 'java.util.function'.\r
   - The Big 4:\r
     1. Predicate<T>: 'T → boolean' (Filtering).\r
     2. Function<T, R>: 'T → R' (Mapping).\r
     3. Consumer<T>: 'T → void' (Side-effects).\r
     4. Supplier<T>: '() → T' (Lazy factory).\r
   - Chaining Methods:\r
     * Predicate: and(), or(), negate(), Predicate.isEqual().\r
     * Function: andThen() (Forward), compose() (Reverse), Function.identity().\r
     * Consumer: andThen().\r
   - Bi-Variants: BiPredicate<T, U>, BiFunction<T, U, R>, BiConsumer<T, U>.\r
   - Operators: UnaryOperator<T> (Function<T,T>), BinaryOperator<T> (BiFunction<T,T,T>).\r
   - Primitive Specializations: IntPredicate, DoubleFunction, ToIntFunction, IntUnaryOperator (Zero boxing!).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"Why does Java provide 36 primitive specialized functional interfaces (like 'IntPredicate', 'DoubleFunction', and 'ToIntFunction') alongside generic interfaces?",shortAnswer:"Generic functional interfaces like 'Predicate<Integer>' or 'Function<Double, Double>' require Java to box and unbox primitive numbers into heap wrapper objects ('int' &harr; 'Integer', 'double' &harr; 'Double'). In high-throughput data processing (millions of records in streams), continuous auto-boxing generates millions of temporary heap garbage objects and triggers frequent GC pauses. Primitive specializations (e.g. 'IntPredicate', 'LongConsumer', 'DoubleFunction', 'ToIntFunction', 'IntUnaryOperator') operate directly on raw unboxed CPU registers, eliminating 100% of boxing allocations and dramatically boosting performance.",explanation:"Grand architectural capstone of Module 009_002.",hint:"Eliminates auto-boxing memory allocations and GC overhead when processing millions of numeric primitives.",level:"Advanced",codeExample:"IntPredicate p = x → x > 0; // boolean test(int) - 0 boxing overhead!"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_002 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Primitive Specializations Capstone"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Primitive Specializations: Eliminating Boxing Overhead & High-Throughput Pipelines (Capstone)"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Synthesize high-performance functional programming: eliminating auto-boxing garbage collection pressure with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"IntPredicate"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"DoubleFunction"}),", ",e.jsx("code",{className:"text-purple-300 font-mono",children:"LongConsumer"}),", and ",e.jsx("code",{className:"text-amber-300 font-mono",children:"ToIntFunction"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"PrimitiveSpecializationsEliminatingBoxingCapstoneDemo.java",highlightLines:[7,8,9,10,11,20,21,24,25,28,29,33,34,37,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Primitive Specializations FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 009_002 Topic 12: Primitive Specializations Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_002_topic12_primitive_specializations_capstone_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 009_002! You have mastered the entire 43-interface landscape of java.util.function—from the Big 4 and two-argument Bi variants to operator specializations and zero-boxing primitive types! — Sukanta Hui"})]})}const S=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"}));export{b as T,B as a,S as b};
