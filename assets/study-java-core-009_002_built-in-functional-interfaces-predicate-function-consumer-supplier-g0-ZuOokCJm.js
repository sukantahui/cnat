import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 009_002: Built-in Functional Interfaces\r
 * Topic 0: Overview of java.util.function: The 43 Built-In Interfaces Landscape\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
public class FunctionPackageOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: java.util.function PACKAGE LANDSCAPE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 43 BUILT-IN FUNCTIONAL INTERFACES IN JAVA 8+:");\r
        System.out.println("  - To prevent developers from writing custom interfaces for everyday tasks,");\r
        System.out.println("    Java 8 introduced 43 standard functional interfaces organized into 4 CORE FAMILIES:");\r
        System.out.println();\r
        System.out.println("+----+-------------------+-----------------------+-------------------+-----------------------------------+");\r
        System.out.println("| #  | Core Family       | Single Abstract Method| Input -> Output   | Primary Use Case                  |");\r
        System.out.println("+----+-------------------+-----------------------+-------------------+-----------------------------------+");\r
        System.out.println("| 1. | Predicate<T>      | boolean test(T t)     | T -> boolean      | Filtering & conditional validation|");\r
        System.out.println("| 2. | Function<T, R>    | R apply(T t)          | T -> R            | Data mapping & transformation     |");\r
        System.out.println("| 3. | Consumer<T>       | void accept(T t)      | T -> void         | Executing side-effects (Print/Log)|");\r
        System.out.println("| 4. | Supplier<T>       | T get()               | () -> T           | Factory creation & Lazy evaluation|");\r
        System.out.println("+----+-------------------+-----------------------+-------------------+-----------------------------------+");\r
        System.out.println();\r
        System.out.println(">>> DERIVED SPECIALIZATIONS IN THE PACKAGE:");\r
        System.out.println("  - 2-Argument Bi-Variants  : BiPredicate<T,U>, BiFunction<T,U,R>, BiConsumer<T,U>");\r
        System.out.println("  - Operators (Same In/Out) : UnaryOperator<T>, BinaryOperator<T>");\r
        System.out.println("  - Primitive Specializations: IntPredicate, DoubleFunction, LongConsumer, ToIntFunction<T>");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_002: Built-in Functional Interfaces\r
Topic 0: java.util.function Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JAVA.UTIL.FUNCTION PACKAGE (43 INTERFACES):\r
   - The Big 4:\r
     1. Predicate<T>: 'T → boolean' (Filtering).\r
     2. Function<T, R>: 'T → R' (Mapping).\r
     3. Consumer<T>: 'T → void' (Side-effects).\r
     4. Supplier<T>: '() → T' (Lazy factory).\r
   - Bi-Variants: BiPredicate, BiFunction, BiConsumer.\r
   - Operators: UnaryOperator, BinaryOperator.\r
   - Primitive Variants: IntPredicate, DoubleFunction, etc.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"Why did Java 8 introduce the 'java.util.function' package with 43 built-in functional interfaces?",shortAnswer:"To establish a universal functional vocabulary across the Java ecosystem. Without 'java.util.function', every library and developer would create custom single-method interfaces (e.g. 'MyFilter', 'MyTransformer'), resulting in incompatible APIs. The 43 built-in interfaces (centered around Predicate, Function, Consumer, and Supplier, along with their Bi, Operator, and primitive specializations) provide a standardized target type for all Stream operations, collections utilities, and lambda expressions.",explanation:"Core architecture and standard taxonomy of java.util.function.",hint:"Standardizes functional APIs across Java, centered around the 4 core families: Predicate, Function, Consumer, and Supplier.",level:"Beginner",codeExample:"Predicate<T>, Function<T, R>, Consumer<T>, Supplier<T>"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_002 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Functional Interfaces"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Overview of ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.function"}),": The 43 Built-In Interfaces"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Survey the standard functional taxonomy: exploring the 4 core interface pillars, two-argument Bi variants, specialized mathematical operators, and primitive unboxed types."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"FunctionPackageOverviewDemo.java",highlightLines:[7,10,13,14,18,19,20,21,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Function Package FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 009_002 Topic 0: Function Package Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_002_topic0_function_package_overview_note.txt"})}),e.jsx(a,{note:"You almost never need to write your own '@FunctionalInterface' in real projects! Java 8 already gave you 43 perfect built-in interfaces in 'java.util.function' that cover every possible combination of inputs and outputs! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_002: Built-in Functional Interfaces\r
 * Topic 1: The Big 4 Core Interfaces: Predicate, Function, Consumer & Supplier\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.function.Consumer;\r
import java.util.function.Function;\r
import java.util.function.Predicate;\r
import java.util.function.Supplier;\r
\r
public class BigFourCoreInterfacesOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE BIG 4 CORE FUNCTIONAL INTERFACES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Predicate<T>: boolean test(T t) -> Tests a condition\r
        Predicate<Double> isEligibleForGst = turnover -> turnover > 2000000.0; // > ₹20 Lakhs threshold\r
\r
        // 2. Function<T, R>: R apply(T t) -> Transforms T into R\r
        Function<Double, String> currencyFormatter = amount -> String.format("₹%,.2f", amount);\r
\r
        // 3. Consumer<T>: void accept(T t) -> Consumes data with side effects\r
        Consumer<String> reportPrinter = message -> System.out.println("  [Audit Print] " + message);\r
\r
        // 4. Supplier<T>: T get() -> Supplies / generates a value\r
        Supplier<String> currentAcademicHub = () -> "Barrackpore Central IT Hub";\r
\r
        // Executing the Big 4:\r
        double businessTurnover = 3500000.0;\r
        if (isEligibleForGst.test(businessTurnover)) {\r
            String formattedTurnover = currencyFormatter.apply(businessTurnover);\r
            reportPrinter.accept("GST Registration Mandatory for turnover: " + formattedTurnover);\r
        }\r
        System.out.println("  Registered at: " + currentAcademicHub.get());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_002: Built-in Functional Interfaces\r
Topic 1: The Big 4 Core Interfaces\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE BIG 4 INTERFACES:\r
   - 'Predicate<T>': 'boolean test(T)' (Filter/Check).\r
   - 'Function<T, R>': 'R apply(T)' (Map/Transform).\r
   - 'Consumer<T>': 'void accept(T)' (Print/Process).\r
   - 'Supplier<T>': 'T get()' (Generate/Supply).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"Explain the roles, input/output types, and SAM methods of the Big 4 Java Functional Interfaces.",shortAnswer:"1. 'Predicate<T>': 'boolean test(T t)' – Accepts 1 argument of type T, returns boolean (Condition testing/filtering). 2. 'Function<T, R>': 'R apply(T t)' – Accepts 1 argument of type T, returns transformed value of type R (Data mapping). 3. 'Consumer<T>': 'void accept(T t)' – Accepts 1 argument of type T, returns void (Side-effect actions like printing/saving). 4. 'Supplier<T>': 'T get()' – Takes 0 arguments, returns a new/cached value of type T (Lazy generation/factory).",explanation:"Core matrix of the Big 4 foundational functional interfaces.",hint:"Predicate tests (T → boolean), Function transforms (T → R), Consumer consumes (T → void), Supplier generates (() → T).",level:"Beginner",codeExample:"Predicate<T> (test), Function<T,R> (apply), Consumer<T> (accept), Supplier<T> (get)"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_002 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Big 4 Core"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Big 4 Core Interfaces: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Predicate"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Function"}),", ",e.jsx("code",{className:"text-purple-400 font-mono",children:"Consumer"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"Supplier"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the four foundational pillars of modern Java: comparing condition testers, transformative mappers, side-effect consumers, and lazy factory suppliers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"BigFourCoreInterfacesOverviewDemo.java",highlightLines:[7,8,9,10,19,20,22,23,25,26,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Big 4 Interfaces FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 009_002 Topic 1: The Big 4 Core Interfaces",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_002_topic1_big_four_core_interfaces_note.txt"})}),e.jsx(a,{note:"Memorize the Big 4 by their verbs: Predicate TESTS (yes/no), Function TRANSFORMS (A into B), Consumer ACCEPTS (eats data without returning anything), and Supplier GIVES (supplies data out of thin air)! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 009_002: Built-in Functional Interfaces\r
 * Topic 2: java.util.function.Predicate<T>: boolean test(T t) Filtering Deep Dive\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.List;\r
import java.util.function.Predicate;\r
\r
class StudentCandidate {\r
    final String name;\r
    final int marks;\r
    final boolean feePaid;\r
\r
    public StudentCandidate(String name, int marks, boolean feePaid) {\r
        this.name = name;\r
        this.marks = marks;\r
        this.feePaid = feePaid;\r
    }\r
}\r
\r
public class PredicateFilteringDeepDiveDemo {\r
\r
    public static void filterStudents(List<StudentCandidate> list, Predicate<StudentCandidate> condition, String label) {\r
        System.out.println(">>> Filtered by: " + label);\r
        for (StudentCandidate student : list) {\r
            if (condition.test(student)) {\r
                System.out.printf("  [MATCH] %s (Marks: %d, Fee Paid: %b)%n",\r
                        student.name, student.marks, student.feePaid);\r
            }\r
        }\r
        System.out.println();\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: Predicate<T> FILTERING DEEP DIVE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<StudentCandidate> batch = List.of(\r
                new StudentCandidate("Swadeep Paul", 85, true),\r
                new StudentCandidate("Tuhina Das", 92, true),\r
                new StudentCandidate("Abhronila Das", 45, true),\r
                new StudentCandidate("Debangshu Mukherjee", 78, false)\r
        );\r
\r
        // 1. Filter: Honors Students (Marks >= 80):\r
        Predicate<StudentCandidate> isHonors = student -> student.marks >= 80;\r
        filterStudents(batch, isHonors, "Honors Students (Marks >= 80)");\r
\r
        // 2. Filter: Fee Cleared Candidates:\r
        Predicate<StudentCandidate> isFeeCleared = student -> student.feePaid;\r
        filterStudents(batch, isFeeCleared, "Fee Cleared Candidates");\r
\r
        System.out.println("==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_002: Built-in Functional Interfaces\r
Topic 2: Predicate<T> Deep Dive\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PREDICATE<T>:\r
   - SAM: 'boolean test(T t)'.\r
   - Used for: Filtering collections, assertions, validations.\r
   - Powers 'Stream.filter(predicate)'.\r
   - Returns primitive 'boolean' (true/false).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"How is 'Predicate<T>' utilized to implement reusable, pluggable filtering logic across collections?",shortAnswer:"'Predicate<T>' defines the SAM 'boolean test(T t)'. By accepting a 'Predicate<T>' as a method parameter (e.g. in 'filterStudents(list, predicate)'), the method is completely decoupled from the filtering criteria. Callers can pass any dynamic lambda expression or method reference (e.g. checking marks, verifying fee payment, or validating email format) without modifying the filtering loop algorithm, achieving 100% open-closed principle extensibility.",explanation:"Practical application of Predicate<T> in collections filtering.",hint:"Accepts Predicate<T> as a parameter to decouple the filtering algorithm from the business evaluation criteria.",level:"Intermediate",codeExample:"boolean isAdult = ((Predicate<Integer>) age → age >= 18).test(21);"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_002 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Predicate<T>"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Predicate<T>"}),": Boolean Condition Testing & Collection Filtering"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct pluggable validation engines: applying ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Predicate<T>"})," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"boolean test(T t)"})," methods to filter domain collections and decouple business criteria."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"PredicateFilteringDeepDiveDemo.java",highlightLines:[7,10,20,21,23,24,40,41,44,45]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Predicate<T> FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:f,title:"Module 009_002 Topic 2: Predicate<T> Deep Dive",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_002_topic2_predicate_deep_dive_note.txt"})}),e.jsx(a,{note:"Predicate is your ultimate gatekeeper! Instead of hardcoding 'if (student.marks >= 80)' inside your methods, pass a 'Predicate<Student>' so the caller can decide whether they want to filter by marks, fees, or attendance! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 009_002: Built-in Functional Interfaces\r
 * Topic 3: java.util.function.Function<T, R>: R apply(T t) Data Mapping & Transformation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
import java.util.function.Function;\r
\r
class CourseEnrollment {\r
    final String studentName;\r
    final double rawFee;\r
\r
    public CourseEnrollment(String studentName, double rawFee) {\r
        this.studentName = studentName;\r
        this.rawFee = rawFee;\r
    }\r
}\r
\r
public class FunctionDataMappingDeepDiveDemo {\r
\r
    // Reusable generic transformer function:\r
    public static <T, R> List<R> mapList(List<T> source, Function<T, R> mapper) {\r
        List<R> results = new ArrayList<>();\r
        for (T item : source) {\r
            results.add(mapper.apply(item));\r
        }\r
        return results;\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: Function<T, R> DATA MAPPING DEEP DIVE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<CourseEnrollment> enrollments = List.of(\r
                new CourseEnrollment("Swadeep Paul", 15000.0),\r
                new CourseEnrollment("Tuhina Das", 22000.0),\r
                new CourseEnrollment("Abhronila Das", 18000.0)\r
        );\r
\r
        // Transformation 1: CourseEnrollment -> String (Extract Student Names)\r
        Function<CourseEnrollment, String> nameExtractor = enrollment -> enrollment.studentName;\r
        List<String> studentNames = mapList(enrollments, nameExtractor);\r
        System.out.println(">>> 1. Extracted Student Names : " + studentNames);\r
\r
        // Transformation 2: CourseEnrollment -> Double (Calculate 18% GST on fees)\r
        Function<CourseEnrollment, Double> gstCalculator = enrollment -> enrollment.rawFee * 0.18;\r
        List<Double> gstAmounts = mapList(enrollments, gstCalculator);\r
        System.out.println(">>> 2. Calculated GST Amounts  : " + gstAmounts);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_002: Built-in Functional Interfaces\r
Topic 3: Function<T, R> Deep Dive\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FUNCTION<T, R>:\r
   - SAM: 'R apply(T t)'.\r
   - Input: T, Output: R.\r
   - Used for: Data transformation, DTO mapping, mathematical calculation.\r
   - Powers 'Stream.map(function)'.\r
   - Specializations: 'IntFunction', 'ToDoubleFunction', 'UnaryOperator'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"What is 'Function<T, R>' in Java and how does it power data transformations in collections and streams?",shortAnswer:"'Function<T, R>' represents a functional transformation that accepts one argument of type T and produces a result of type R ('R apply(T t)'). It is the underlying functional interface for 'Stream.map()', generic converters, and DTO-to-entity mappers. By passing functions as parameters, algorithms can transform collections of objects from one domain type into another without writing repetitive transformation loops.",explanation:"Core mapping interface in java.util.function.",hint:"Accepts input T and produces output R (T → R); powers Stream.map() transformations.",level:"Beginner",codeExample:'Function<String, Integer> lengthFunc = str → str.length(); Integer len = lengthFunc.apply("Barrackpore");'}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_002 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Function<T, R>"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Function<T, R>"}),": Data Mapping & Type Transformation Pipelines"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct generic conversion pipelines: utilizing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Function<T, R>"})," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"R apply(T t)"})," methods to transform domain objects, calculate formulas, and power stream maps."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"FunctionDataMappingDeepDiveDemo.java",highlightLines:[7,10,20,21,23,24,38,39,43,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Function<T, R> FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 009_002 Topic 3: Function<T, R> Deep Dive",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_002_topic3_function_deep_dive_note.txt"})}),e.jsx(a,{note:"Function<T, R> is the bread and butter of data transformation! You feed it an input of type T (e.g. Student), and it transforms it into output R (e.g. InvoiceDTO or Fee amount)! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 009_002: Built-in Functional Interfaces\r
 * Topic 4: java.util.function.Consumer<T>: void accept(T t) Side-Effect Processing\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.List;\r
import java.util.function.Consumer;\r
\r
public class ConsumerSideEffectsDeepDiveDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: Consumer<T> SIDE-EFFECT PROCESSING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> enrolledCourses = List.of(\r
                "GST Practitioner Executive",\r
                "Advanced Income Tax & TDS",\r
                "Full-Stack Java Enterprise Mastery"\r
        );\r
\r
        // 1. Single Consumer: Console Printing\r
        Consumer<String> consolePrinter = course -> System.out.println("  [Course Notification] Registered: " + course);\r
\r
        // 2. Chained Consumer via andThen():\r
        Consumer<String> auditLogger = course -> System.out.println("    -> Audit log written to disk for: " + course);\r
\r
        Consumer<String> compositePipeline = consolePrinter.andThen(auditLogger);\r
\r
        System.out.println(">>> Executing Composite Consumer Pipeline across list:");\r
        enrolledCourses.forEach(compositePipeline); // forEach accepts Consumer<T>!\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_002: Built-in Functional Interfaces\r
Topic 4: Consumer<T> Deep Dive\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CONSUMER<T>:\r
   - SAM: 'void accept(T t)'.\r
   - Input: T, Output: void.\r
   - Purpose: Side-effects (printing, logging, database writes, UI updates).\r
   - Powers 'Iterable.forEach(consumer)' and 'Stream.peek()'.\r
   - Composition: 'consumerA.andThen(consumerB)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,C=[{question:"What is 'Consumer<T>' in Java, what is its SAM method, and where is it predominantly used?",shortAnswer:"'Consumer<T>' represents an operation that accepts a single input argument of type T and returns no result ('void accept(T t)'). Because it returns void, it is designed exclusively to execute side-effects, such as logging data, saving records to a database, emitting network messages, or printing to the console. It is the primary target type for 'Iterable.forEach(consumer)' and 'Stream.peek(consumer)'.",explanation:"Core side-effect functional interface in java.util.function.",hint:"Accepts input T, returns void; used for side-effects like printing, logging, and database saves in forEach().",level:"Beginner",codeExample:'Consumer<String> log = msg → logger.info(msg); log.accept("Hello");'}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_002 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Consumer<T>"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Consumer<T>"}),": Executing Side-Effects & Pipeline Iteration"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Execute void side-effects: applying ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Consumer<T>"})," ",e.jsx("code",{className:"text-sky-300 font-mono",children:"void accept(T t)"})," methods for logging, console printing, and chaining with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"andThen()"})," in ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"forEach()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"ConsumerSideEffectsDeepDiveDemo.java",highlightLines:[7,10,19,20,22,23,25,26,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Consumer<T> FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:v,title:"Module 009_002 Topic 4: Consumer<T> Deep Dive",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_002_topic4_consumer_deep_dive_note.txt"})}),e.jsx(a,{note:"Whenever you call 'list.forEach(item → ...)', you are passing a Consumer! A Consumer is a hungry black hole: you give it data, it performs an action (prints, saves, emails), and returns nothing back! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{E as T,A as a,I as b,k as c,w as d};
