import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 009_002: Built-in Functional Interfaces\r
 * Topic 5: java.util.function.Supplier<T>: T get() Factory Supplier & Lazy Evaluation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.Optional;\r
import java.util.function.Supplier;\r
\r
public class SupplierLazyEvaluationDeepDiveDemo {\r
\r
    public static String computeHeavyAuditReport() {\r
        System.out.println("  [HEAVY DB COMPUTATION] Generating 500-page Barrackpore Tax Audit Report (takes 3s)...");\r
        return "COMPREHENSIVE_TAX_AUDIT_REPORT_2026";\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: Supplier<T> & LAZY EVALUATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Supplier declaration (DOES NOT RUN THE CODE YET! Lazy Blueprint):\r
        Supplier<String> lazyReportSupplier = () -> computeHeavyAuditReport();\r
\r
        System.out.println(">>> 1. Supplier instantiated. Notice NO heavy computation has executed yet!");\r
\r
        // 2. Using Supplier with Optional.orElseGet() (LAZY EVALUATION):\r
        Optional<String> cachedReport = Optional.of("CACHED_REPORT_QUICK_HIT");\r
\r
        // orElseGet(supplier) executes the supplier ONLY IF the Optional is empty:\r
        String report1 = cachedReport.orElseGet(lazyReportSupplier);\r
        System.out.println(">>> 2. Retrieved Report 1 (Cache hit): " + report1);\r
\r
        Optional<String> emptyCache = Optional.empty();\r
        // Since emptyCache is empty, orElseGet EXECUTES the supplier now:\r
        System.out.println("\\n>>> 3. Requesting Report 2 from empty cache (Triggers Supplier Execution):");\r
        String report2 = emptyCache.orElseGet(lazyReportSupplier);\r
        System.out.println(">>> Retrieved Report 2: " + report2);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_002: Built-in Functional Interfaces\r
Topic 5: Supplier<T> Deep Dive\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SUPPLIER<T>:\r
   - SAM: 'T get()'.\r
   - Input: None (), Output: T.\r
   - Purpose: Factory generation, lazy evaluation, default fallbacks.\r
   - Powers: 'Optional.orElseGet()', 'Stream.generate()', 'CompletableFuture.supplyAsync()'.\r
   - Eager vs Lazy: Code inside Supplier runs ONLY when 'get()' is called.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What is 'Supplier<T>' in Java and how does it enable Lazy Evaluation in methods like 'Optional.orElseGet()'?",shortAnswer:"'Supplier<T>' represents a supplier of results that takes zero arguments and returns an instance of type T ('T get()'). It is the cornerstone of 'Lazy Evaluation'. In methods like 'Optional.orElseGet(supplier)', the expensive computation inside the lambda is NOT executed upfront; it is invoked only on-demand if and when the Optional is truly empty, saving CPU cycles and database bandwidth compared to eager evaluation ('Optional.orElse(expensiveCall())').",explanation:"Core lazy factory evaluation pattern in java.util.function.",hint:"Takes zero arguments, returns T; defers execution on-demand for lazy evaluation.",level:"Intermediate",codeExample:"Supplier<Double> random = () → Math.random(); Double val = random.get();"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_002 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Supplier<T>"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Supplier<T>"}),": Factory Generation & Lazy Evaluation"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Harness deferred execution: applying ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Supplier<T>"})," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"T get()"})," methods for on-demand object instantiation, lazy fallbacks in ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Optional.orElseGet()"}),", and factory decoupling."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:i,title:"SupplierLazyEvaluationDeepDiveDemo.java",highlightLines:[7,10,11,20,21,26,27,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Supplier<T> FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 009_002 Topic 5: Supplier<T> Deep Dive",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_002_topic5_supplier_deep_dive_note.txt"})}),e.jsx(r,{note:"Supplier is like ordering food at a restaurant: you don't cook the food when you print the menu; you only cook it (run the code) when the customer actually asks for it with get()! That is Lazy Evaluation! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_002: Built-in Functional Interfaces\r
 * Topic 6: Chaining & Composing Functional Interfaces: The Modular Assembly Line Overview\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
public class FunctionalCompositionOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: FUNCTIONAL COMPOSITION & CHAINING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE POWER OF FUNCTIONAL COMPOSITION:");\r
        System.out.println("  - Instead of writing huge, monolithic, unmaintainable methods,");\r
        System.out.println("    Functional Programming builds complex systems by COMBINING small, pure, single-purpose functions!");\r
        System.out.println();\r
        System.out.println("+----+-------------------+-------------------------------+-----------------------------------+");\r
        System.out.println("| #  | Interface Family  | Composition Methods           | Logical Operation                 |");\r
        System.out.println("+----+-------------------+-------------------------------+-----------------------------------+");\r
        System.out.println("| 1. | Predicate<T>      | and(), or(), negate()         | Logical AND, OR, NOT operations   |");\r
        System.out.println("| 2. | Function<T, R>    | andThen(), compose()          | Forward & Reverse function pipes  |");\r
        System.out.println("| 3. | Consumer<T>       | andThen()                     | Sequential side-effect pipeline   |");\r
        System.out.println("+----+-------------------+-------------------------------+-----------------------------------+");\r
        System.out.println();\r
        System.out.println(">>> THE ASSEMBLY LINE PHILOSOPHY:");\r
        System.out.println("  - Like Lego blocks, small functions snap together seamlessly using default methods on functional interfaces.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_002: Built-in Functional Interfaces\r
Topic 6: Functional Composition Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FUNCTIONAL COMPOSITION:\r
   - Built via 'default' methods on interfaces (retains SAM contract).\r
   - Predicate: '.and()', '.or()', '.negate()', 'Predicate.isEqual()'.\r
   - Function: '.andThen()' (Forward pipe), '.compose()' (Reverse pipe).\r
   - Consumer: '.andThen()' (Sequential side-effects).\r
   - Builds complex logic out of tiny, testable micro-functions.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What is 'Functional Composition' and how do default methods enable chaining across Java functional interfaces?",shortAnswer:"'Functional Composition' is the design technique of assembling complex operations by combining simpler, discrete, single-purpose functions. Java achieves this by declaring 'default' methods directly on functional interfaces (e.g. 'Predicate.and()', 'Predicate.or()', 'Predicate.negate()', 'Function.andThen()', 'Function.compose()', and 'Consumer.andThen()'). Because default methods have concrete implementations, they do not violate the SAM rule while enabling fluent, readable, left-to-right or nested execution pipelines.",explanation:"Architectural overview of functional interface composition in Java 8.",hint:"Default methods on interfaces allow chaining small pure functions into complex pipelines without violating the SAM rule.",level:"Intermediate",codeExample:"Predicate<T> p = p1.and(p2).or(p3.negate()); Function<T, R> f = f1.andThen(f2);"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_002 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Functional Composition"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Chaining & Composing ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Functional Interfaces"}),": Modular Pipelines"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Assemble modular pipelines: combining small, discrete functions with default composition methods across Predicate, Function, and Consumer interface families."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:c,title:"FunctionalCompositionOverviewDemo.java",highlightLines:[7,10,13,14,18,19,20,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Functional Composition FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 009_002 Topic 6: Functional Composition Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_002_topic6_functional_composition_overview_note.txt"})}),e.jsx(r,{note:"Think of functional composition like Lego bricks: instead of building a monolithic castle out of cement, you create tiny 1-line functions and snap them together with and(), or(), and andThen()! Clean, modular, and reusable! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 009_002: Built-in Functional Interfaces\r
 * Topic 7: Predicate Chaining: and(), or(), negate(), and Predicate.isEqual()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.List;\r
import java.util.function.Predicate;\r
\r
class TaxAccount {\r
    final String panNumber;\r
    final double income;\r
    final boolean hasAuditNotice;\r
\r
    public TaxAccount(String panNumber, double income, boolean hasAuditNotice) {\r
        this.panNumber = panNumber;\r
        this.income = income;\r
        this.hasAuditNotice = hasAuditNotice;\r
    }\r
}\r
\r
public class PredicateChainingOperatorsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: Predicate CHAINING (and, or, negate, isEqual) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<TaxAccount> accounts = List.of(\r
                new TaxAccount("ABCDE1234F", 1200000.0, false),\r
                new TaxAccount("WXYZ9876K", 450000.0, true),\r
                new TaxAccount("PQRS5555L", 850000.0, true),\r
                new TaxAccount("SPECIAL999", 5000000.0, false)\r
        );\r
\r
        // Core Micro-Predicates:\r
        Predicate<TaxAccount> isHighIncome = acc -> acc.income > 1000000.0;\r
        Predicate<TaxAccount> hasNotice = acc -> acc.hasAuditNotice;\r
\r
        // 1. AND Composition: High Income AND Has Notice:\r
        Predicate<TaxAccount> highIncomeWithNotice = isHighIncome.and(hasNotice);\r
\r
        // 2. OR Composition: High Income OR Has Notice:\r
        Predicate<TaxAccount> highRiskAccount = isHighIncome.or(hasNotice);\r
\r
        // 3. NEGATE Composition (NOT): Clean Record (NOT having audit notice):\r
        Predicate<TaxAccount> isCleanRecord = hasNotice.negate();\r
\r
        // 4. Predicate.isEqual() Static Factory:\r
        Predicate<String> isBarrackporePan = Predicate.isEqual("SPECIAL999");\r
\r
        System.out.println(">>> 1. High Risk Accounts (High Income OR Notice):");\r
        accounts.stream().filter(highRiskAccount).forEach(a -> System.out.println("  [Risk] PAN: " + a.panNumber));\r
\r
        System.out.println("\\n>>> 2. Clean Record Accounts (Negate Notice):");\r
        accounts.stream().filter(isCleanRecord).forEach(a -> System.out.println("  [Clean] PAN: " + a.panNumber));\r
\r
        System.out.println("\\n>>> 3. Specific PAN match check: " + isBarrackporePan.test("SPECIAL999"));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_002: Built-in Functional Interfaces\r
Topic 7: Predicate Chaining\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PREDICATE CHAINING:\r
   - 'p1.and(p2)': Short-circuiting logical AND (&&).\r
   - 'p1.or(p2)': Short-circuiting logical OR (||).\r
   - 'p.negate()': Logical NOT (!).\r
   - 'Predicate.isEqual(obj)': Checks null-safe equality via 'Objects.equals()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"How do 'and()', 'or()', 'negate()', and 'Predicate.isEqual()' combine conditional validation logic in Java?",shortAnswer:"1. 'p1.and(p2)': Returns a short-circuiting logical AND predicate that evaluates true only if both p1 and p2 are true. 2. 'p1.or(p2)': Returns a short-circuiting logical OR predicate that evaluates true if either p1 or p2 is true. 3. 'p.negate()': Returns a logical NOT predicate that inverts the result of p. 4. 'Predicate.isEqual(target)': A static factory method that returns a predicate testing if an object equals the target using 'Objects.equals()'.",explanation:"Comprehensive guide to Predicate default and static methods in Java 8.",hint:"and(), or(), negate() form boolean logic; Predicate.isEqual() checks equality using Objects.equals().",level:"Intermediate",codeExample:"Predicate<Student> honors = isEnrolled.and(hasHighMarks).and(isFeePaid.negate());"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_002 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Predicate Chaining"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Predicate"})," Chaining: ",e.jsx("code",{className:"text-sky-400 font-mono",children:"and()"}),", ",e.jsx("code",{className:"text-purple-400 font-mono",children:"or()"}),", ",e.jsx("code",{className:"text-rose-400 font-mono",children:"negate()"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"isEqual()"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Construct complex Boolean evaluation trees: chaining discrete predicates with short-circuiting logical operators, negating conditions, and testing null-safe object equality."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:m,title:"PredicateChainingOperatorsDemo.java",highlightLines:[7,10,31,32,35,38,41,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Predicate Chaining FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 009_002 Topic 7: Predicate Chaining",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_002_topic7_predicate_chaining_note.txt"})}),e.jsx(r,{note:"Instead of writing messy nested if-else statements with &&, ||, and ! operators, write clean named micro-predicates and chain them together: 'isAdult.and(hasPassport).and(isVisaApproved)'! Readable like plain English! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 009_002: Built-in Functional Interfaces\r
 * Topic 8: Function Chaining: andThen(), compose(), and Function.identity()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.function.Function;\r
\r
public class FunctionCompositionAndThenComposeDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: Function COMPOSITION (andThen vs compose) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Function<Integer, Integer> multiplyByTwo = x -> {\r
            System.out.print(" [x * 2] -> ");\r
            return x * 2;\r
        };\r
\r
        Function<Integer, Integer> addTen = x -> {\r
            System.out.print(" [x + 10] -> ");\r
            return x + 10;\r
        };\r
\r
        int input = 5;\r
\r
        // 1. andThen(): FORWARD PIPELINE (Left to Right -> multiplyByTwo FIRST, THEN addTen):\r
        // Formula: addTen(multiplyByTwo(5)) -> (5 * 2) + 10 = 10 + 10 = 20\r
        System.out.println(">>> 1. Executing f1.andThen(f2) on input 5 (Forward):");\r
        Function<Integer, Integer> forwardPipe = multiplyByTwo.andThen(addTen);\r
        int forwardResult = forwardPipe.apply(input);\r
        System.out.println("RESULT = " + forwardResult);\r
\r
        // 2. compose(): REVERSE PIPELINE (Right to Left -> addTen FIRST, THEN multiplyByTwo):\r
        // Formula: multiplyByTwo(addTen(5)) -> (5 + 10) * 2 = 15 * 2 = 30\r
        System.out.println("\\n>>> 2. Executing f1.compose(f2) on input 5 (Reverse):");\r
        Function<Integer, Integer> reversePipe = multiplyByTwo.compose(addTen);\r
        int reverseResult = reversePipe.apply(input);\r
        System.out.println("RESULT = " + reverseResult);\r
\r
        // 3. Function.identity(): Identity function that returns its input unchanged (t -> t):\r
        Function<String, String> identityFunc = Function.identity();\r
        System.out.println("\\n>>> 3. Function.identity("Barrackpore") = " + identityFunc.apply("Barrackpore"));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_002: Built-in Functional Interfaces\r
Topic 8: Function Chaining (andThen vs compose)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FUNCTION COMPOSITION:\r
   - 'f1.andThen(f2)': Runs f1 FIRST, then f2 → 'f2(f1(x))'.\r
   - 'f1.compose(f2)': Runs f2 FIRST, then f1 → 'f1(f2(x))'.\r
   - 'Function.identity()': Returns input unchanged ('x → x').\r
   - Used extensively in Stream transformations and data parsing.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"What is the critical difference between 'Function.andThen()' and 'Function.compose()' in Java, and what is 'Function.identity()'?",shortAnswer:"1. 'f1.andThen(f2)': Executes in FORWARD order (Left-to-Right). It runs f1 first, then passes the result into f2 ('f2(f1(x))'). 2. 'f1.compose(f2)': Executes in REVERSE/MATHEMATICAL order (Right-to-Left). It runs the argument f2 first, then passes its result into f1 ('f1(f2(x))'). 3. 'Function.identity()': A static helper returning a function that always returns its input unchanged ('t → t'), commonly used in 'Collectors.toMap()' key/value mappings.",explanation:"Deep comparison between forward and reverse function composition in Java 8.",hint:"andThen runs caller first then argument; compose runs argument first then caller; identity returns input unchanged.",level:"Intermediate",codeExample:"f1.andThen(f2).apply(x); // f2(f1(x)) | f1.compose(f2).apply(x); // f1(f2(x))"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_002 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Function Chaining"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Function"})," Chaining: ",e.jsx("code",{className:"text-sky-400 font-mono",children:"andThen()"})," vs ",e.jsx("code",{className:"text-purple-400 font-mono",children:"compose()"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"identity()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct mathematical transformation pipelines: contrasting left-to-right ",e.jsx("code",{className:"text-sky-300 font-mono",children:"andThen()"})," forwarding with right-to-left ",e.jsx("code",{className:"text-purple-300 font-mono",children:"compose()"})," nesting, and applying the ",e.jsx("code",{className:"text-amber-300 font-mono",children:"Function.identity()"})," helper."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:f,title:"FunctionCompositionAndThenComposeDemo.java",highlightLines:[7,10,14,19,25,26,32,33,37,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Function Chaining FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 009_002 Topic 8: Function Chaining",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_002_topic8_function_chaining_note.txt"})}),e.jsx(r,{note:"Remember the golden rule: andThen() means 'do THIS, and then do THAT' (Left to Right). compose() is the mathematical reverse: 'compose THIS after THAT' (Right to Left)! When in doubt, andThen() is almost always what you want! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 009_002: Built-in Functional Interfaces\r
 * Topic 9: Consumer Chaining: andThen() Sequential Multi-Stage Processing\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.function.Consumer;\r
\r
class StudentRegistration {\r
    final String studentName;\r
    final String course;\r
\r
    public StudentRegistration(String studentName, String course) {\r
        this.studentName = studentName;\r
        this.course = course;\r
    }\r
}\r
\r
public class ConsumerChainingAndThenDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: Consumer CHAINING VIA andThen() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        StudentRegistration student = new StudentRegistration("Swadeep Paul", "Java Core & Spring Boot");\r
\r
        // Stage 1: Validate & Print Welcome Screen\r
        Consumer<StudentRegistration> stage1Welcome = s -> {\r
            System.out.println(">>> Stage 1: Welcome " + s.studentName + " to Coder & AccoTax!");\r
        };\r
\r
        // Stage 2: Save record to Database\r
        Consumer<StudentRegistration> stage2SaveDb = s -> {\r
            System.out.println(">>> Stage 2: Saved registration for [" + s.course + "] to SQL Database.");\r
        };\r
\r
        // Stage 3: Send Confirmation SMS\r
        Consumer<StudentRegistration> stage3SendSms = s -> {\r
            System.out.println(">>> Stage 3: SMS confirmation dispatched to " + s.studentName + ".");\r
        };\r
\r
        // Chaining all 3 stages sequentially using andThen():\r
        Consumer<StudentRegistration> fullRegistrationPipeline = stage1Welcome\r
                .andThen(stage2SaveDb)\r
                .andThen(stage3SendSms);\r
\r
        System.out.println(">>> Executing 3-Stage Registration Pipeline:");\r
        fullRegistrationPipeline.accept(student);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,N=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_002: Built-in Functional Interfaces\r
Topic 9: Consumer Chaining (andThen)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CONSUMER ANDTHEN():\r
   - Executes left consumer FIRST, then right consumer on same input.\r
   - Ideal for multi-step processing: 'c1.andThen(c2).andThen(c3)'.\r
   - Stops execution if any consumer throws an exception.\r
   - Returns 'Consumer<T>' allowing fluent builder patterns.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,C=[{question:"How does 'Consumer.andThen()' sequence multiple side-effect operations in Java?",shortAnswer:"'Consumer.andThen(after)' returns a composed Consumer that performs the current Consumer's action first, followed immediately by the 'after' Consumer's action on the exact same input argument. If executing either consumer throws an unchecked exception, execution terminates and subsequent consumers in the chain are not invoked. It is ideal for orchestrating multi-stage side-effect pipelines (e.g. log → save → notify).",explanation:"Multi-stage pipeline chaining with Consumer.andThen().",hint:"Executes caller action first, then executes the argument action on the same input.",level:"Beginner",codeExample:"Consumer<T> pipeline = c1.andThen(c2).andThen(c3); pipeline.accept(item);"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_002 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Consumer Chaining"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-purple-400 font-mono",children:"Consumer"})," Chaining: Sequential Multi-Stage Processing via ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"andThen()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct sequential side-effect workflows: orchestrating multi-stage registration pipelines by linking discrete ",e.jsx("code",{className:"text-purple-300 font-mono",children:"Consumer"})," tasks with fluent ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"andThen()"})," combinators."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:b,title:"ConsumerChainingAndThenDemo.java",highlightLines:[7,10,23,24,28,29,33,34,38,39,40,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Consumer Chaining FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:N,title:"Module 009_002 Topic 9: Consumer Chaining",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_002_topic9_consumer_chaining_note.txt"})}),e.jsx(r,{note:"Instead of putting database saving, printing, and email notifications in one giant method, write 3 tiny Consumers and connect them with andThen()! You can re-arrange or turn off stages with zero hassle! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{I as T,R as a,O as b,w as c,P as d};
