import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 006_003: Bounded Type Parameters & Multiple Bounds\r
 * Topic 5: Rules of Multiple Bounds: Class Bound Order & Single Class Mandate\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.io.Serializable;\r
\r
class BaseEntity {\r
    public void validate() { System.out.println("  [VALIDATING BASE ENTITY]"); }\r
}\r
\r
interface Printable {\r
    void print();\r
}\r
\r
interface Exportable {\r
    void export();\r
}\r
\r
// 1. VALID MULTIPLE BOUND (Class 'BaseEntity' comes FIRST, followed by interfaces):\r
class ValidBoundProcessor<T extends BaseEntity & Printable & Exportable> {\r
    public void process(T item) {\r
        item.validate(); // from BaseEntity\r
        item.print();    // from Printable\r
        item.export();   // from Exportable\r
    }\r
}\r
\r
// 2. INVALID SYNTAX EXAMPLES (Will NOT compile):\r
// Error 1: Interface before Class -> class Invalid1<T extends Printable & BaseEntity> { }\r
// Error 2: Multiple Classes       -> class Invalid2<T extends BaseEntity & String> { }\r
\r
public class MultipleBoundsRulesOrderingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: MULTIPLE BOUNDS ORDERING RULES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 3 STRICT COMPILATION RULES FOR MULTIPLE BOUNDS:");\r
        System.out.println("  Rule 1: Class Bound Must Come First.");\r
        System.out.println("          '<T extends MyClass & MyInterface>' is valid.");\r
        System.out.println("          '<T extends MyInterface & MyClass>' produces a COMPILE ERROR: 'interface expected here'.");\r
        System.out.println();\r
        System.out.println("  Rule 2: At Most ONE Class Allowed.");\r
        System.out.println("          Since Java does not support multiple class inheritance, you cannot list two classes ('<T extends ClassA & ClassB>' fails).");\r
        System.out.println();\r
        System.out.println("  Rule 3: Unlimited Interfaces Allowed.");\r
        System.out.println("          You can append as many interface bounds as required ('& InterfaceA & InterfaceB & InterfaceC').");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_003: Bounded Type Parameters & Multiple Bounds\r
Topic 5: Multiple Bounds Ordering Rules\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MULTIPLE BOUND RULES:\r
   - Class bound MUST come first.\r
   - Maximum ONE class bound permitted (no multiple inheritance).\r
   - Zero or more interface bounds can follow.\r
   - '<T extends Interface & Class>' will NOT compile.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What compilation error occurs if an interface bound is placed BEFORE a class bound in a multiple-bound declaration (e.g. '<T extends Runnable & Thread>')?",shortAnswer:"The Java compiler generates a compilation error ('interface expected here' / 'class cannot follow interface in bound'). Java's grammar mandates that if a class bound is present, it MUST appear as the very first bound in the list, followed by zero or more interface bounds.",explanation:"Strict grammatical ordering rule enforced by the Java Language Specification (JLS 4.4).",hint:"Class bound MUST be listed first; placing an interface first causes a compilation error.",level:"Intermediate",codeExample:"<T extends Thread & Runnable> // VALID | <T extends Runnable & Thread> // COMPILE ERROR"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_003 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Ordering Rules"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Rules of Multiple Bounds: Class Bound First & Single Class Mandate"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Enforce grammatical type constraints: mastering the 3 golden rules of multiple bounds—class must come first, only one class allowed, and unlimited interfaces permitted."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"MultipleBoundsRulesOrderingDemo.java",highlightLines:[7,10,20,21,22,33,34,38,41]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Ordering Rules FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 006_003 Topic 5: Multiple Bounds Ordering Rules",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_003_topic5_multiple_bounds_ordering_rules_note.txt"})}),e.jsx(a,{note:"Rule of thumb: Class comes first! Just like you cannot put the cart before the horse, you cannot put an interface before a class in multiple bounds: '<T extends MyClass & MyInterface>' is the only correct order! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 006_003: Bounded Type Parameters & Multiple Bounds\r
 * Topic 6: Recursive Type Bounds: <T extends Comparable<T>> for Self-Comparison\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.List;\r
\r
public class RecursiveTypeBoundsSelfComparisonDemo {\r
\r
    // RECURSIVE TYPE BOUND:\r
    // '<T extends Comparable<T>>' guarantees that 'T' can be compared against other instances of ITS OWN TYPE 'T'!\r
    public static <T extends Comparable<T>> T findMaximum(List<T> items) {\r
        if (items == null || items.isEmpty()) return null;\r
        T max = items.get(0);\r
        for (int i = 1; i < items.size(); i++) {\r
            if (items.get(i).compareTo(max) > 0) {\r
                max = items.get(i);\r
            }\r
        }\r
        return max;\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: RECURSIVE TYPE BOUNDS (<T extends Comparable<T>>) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> students = List.of("Swadeep Paul", "Tuhina Das", "Abhronila Das", "Debangshu Mukherjee");\r
        List<Integer> fees = List.of(8500, 9200, 9800, 8500);\r
        List<Double> gpaList = List.of(9.85, 9.90, 9.95, 9.75);\r
\r
        String topAlphabetical = findMaximum(students);\r
        Integer highestFee = findMaximum(fees);\r
        Double highestGpa = findMaximum(gpaList);\r
\r
        System.out.println(">>> 1. Recursive Bound Maximum Evaluations:");\r
        System.out.println("  Top Alphabetical Student : " + topAlphabetical);\r
        System.out.println("  Highest Fee Collected    : ₹" + highestFee);\r
        System.out.println("  Highest GPA Scored       : " + highestGpa);\r
\r
        System.out.println("\\n>>> WHY RECURSIVE TYPE BOUNDS ARE CALLED 'RECURSIVE':");\r
        System.out.println("  1. Self-Referential: The type variable 'T' appears inside its own bounding constraint ('extends Comparable<T>').");\r
        System.out.println("  2. Mutual Comparability: Ensures elements in the collection can be compared with one another, preventing type collisions.");\r
        System.out.println("  3. Ubiquitous in Collections: Used in 'Collections.max()', 'Collections.sort()', and 'TreeSet'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,u=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_003: Bounded Type Parameters & Multiple Bounds\r
Topic 6: Recursive Type Bounds\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RECURSIVE TYPE BOUNDS:\r
   - '<T extends Comparable<T>>'.\r
   - Self-referential type constraint.\r
   - Guarantees mutual comparability between instances of 'T'.\r
   - Powers 'Collections.max()' and 'Collections.sort()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,d=[{question:"What is a 'Recursive Type Bound' in Java Generics, and why is '<T extends Comparable<T>>' the canonical example?",shortAnswer:"A Recursive Type Bound is a generic declaration where a type variable appears within its own bounding constraint. In '<T extends Comparable<T>>', 'T' is bound to 'Comparable<T>', ensuring that elements of type 'T' can be compared directly to other elements of the exact same type 'T' via 'compareTo(T other)', eliminating runtime type mismatches during sorting and searching.",explanation:"Effective Java Item 30: Use recursive type bounds for mutual comparability.",hint:"A bound where type variable T appears inside its own bound, guaranteeing mutual comparability.",level:"Advanced",codeExample:"public static <T extends Comparable<T>> T max(Collection<T> c) { ... }"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_003 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Recursive Bounds"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Recursive Type Bounds: ",e.jsx("code",{className:"text-purple-400 font-mono",children:"<T extends Comparable<T>>"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master mutual comparability: implementing self-referential generic type bounds (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"<T extends Comparable<T>>"}),") to power sorting and extreme search algorithms."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"RecursiveTypeBoundsSelfComparisonDemo.java",highlightLines:[7,10,13,14,17,18,28,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Recursive Bounds FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:u,title:"Module 006_003 Topic 6: Recursive Type Bounds",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_003_topic6_recursive_type_bounds_note.txt"})}),e.jsx(a,{note:"'<T extends Comparable<T>>' is one of the most elegant concepts in Java! It says: 'T is any class that knows how to compare itself with another T'! That's how Collections.max() works for Strings, Dates, and Integers! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 006_003: Bounded Type Parameters & Multiple Bounds\r
 * Topic 7: Building a Type-Safe Generic Numeric Calculator (Byte, Short, Int, Long, Float, Double)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
public class GenericNumericCalculatorProjectDemo {\r
\r
    // Type-Safe Numeric Calculator Operating on ANY Java Number:\r
    public static class NumericCalculator<T extends Number> {\r
        private final T first;\r
        private final T second;\r
\r
        public NumericCalculator(T a, T b) {\r
            this.first = a;\r
            this.second = b;\r
        }\r
\r
        public double add() { return first.doubleValue() + second.doubleValue(); }\r
        public double subtract() { return first.doubleValue() - second.doubleValue(); }\r
        public double multiply() { return first.doubleValue() * second.doubleValue(); }\r
        public double divide() {\r
            if (second.doubleValue() == 0.0) throw new ArithmeticException("Division by zero!");\r
            return first.doubleValue() / second.doubleValue();\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: GENERIC NUMERIC CALCULATOR - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Calculating on Integers:\r
        NumericCalculator<Integer> intCalc = new NumericCalculator<>(150, 25);\r
        System.out.println(">>> 1. Integer Arithmetic (150 & 25):");\r
        System.out.printf("  Add: %.1f | Subtract: %.1f | Multiply: %.1f | Divide: %.1f%n",\r
                intCalc.add(), intCalc.subtract(), intCalc.multiply(), intCalc.divide());\r
\r
        // 2. Calculating on Floating-Point Doubles:\r
        NumericCalculator<Double> dblCalc = new NumericCalculator<>(9850.50, 18.5);\r
        System.out.println("\\n>>> 2. Double Floating-Point Arithmetic (₹9850.50 & 18.5% GST):");\r
        System.out.printf("  Total with GST: ₹%.2f%n", dblCalc.add());\r
        System.out.printf("  GST Product   : ₹%.2f%n", (dblCalc.multiply() / 100.0));\r
\r
        // 3. Calculating on Long Primitives:\r
        NumericCalculator<Long> longCalc = new NumericCalculator<>(50000000L, 1000000L);\r
        System.out.println("\\n>>> 3. Long Enterprise Batch Operations:");\r
        System.out.printf("  Divide Ratio: %.2f%n", longCalc.divide());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_003: Bounded Type Parameters & Multiple Bounds\r
Topic 7: Generic Numeric Calculator\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NUMERIC CALCULATOR PATTERN:\r
   - '<T extends Number>' encapsulates all numeric types.\r
   - Bypasses operator overloading limitation via 'doubleValue()'.\r
   - Unifies arithmetic logic for Byte, Short, Integer, Long, Float, Double.\r
   - Type-safe compile-time mathematical engine.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why does 'first.doubleValue() + second.doubleValue()' solve the arithmetic operator limitation on Java generic type parameters?",shortAnswer:"In Java, standard arithmetic operators (+, -, *, /) cannot be directly applied to generic type variables ('T a, T b') because Java does not support operator overloading. By bounding 'T' to '<T extends Number>', we extract their primitive double values via 'doubleValue()' and perform high-precision arithmetic calculations natively.",explanation:"Standard design pattern for numeric mathematical abstractions in Java.",hint:"Generics don't support operator overloading; converting to primitive doubleValue() enables math operations.",level:"Intermediate",codeExample:"public double add() { return a.doubleValue() + b.doubleValue(); }"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_003 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Numeric Calculator"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Building a Type-Safe Generic Numeric Calculator"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Unify numerical operations: constructing a polymorphic mathematical calculator supporting Byte, Short, Integer, Long, Float, and Double numbers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"GenericNumericCalculatorProjectDemo.java",highlightLines:[7,10,11,19,20,21,22,33,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Numeric Calculator FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:b,title:"Module 006_003 Topic 7: Generic Numeric Calculator",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_003_topic7_generic_numeric_calculator_note.txt"})}),e.jsx(a,{note:"Because Java doesn't let us write 'T a + T b', bounding 'T extends Number' and calling 'a.doubleValue() + b.doubleValue()' is the industry-standard way to build generic math libraries! — Sukanta Hui"})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 006_003: Bounded Type Parameters & Multiple Bounds\r
 * Topic 8: Compile-Time Rejection of Out-of-Bound Type Arguments (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
class BoundedTaxLedger<T extends Number> {\r
    private final T totalAmount;\r
    public BoundedTaxLedger(T amt) { this.totalAmount = amt; }\r
    public double getAmount() { return totalAmount.doubleValue(); }\r
}\r
\r
public class CompileTimeRejectionOutOfBoundsCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: COMPILE-TIME BOUND REJECTION CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. VALID TYPE ARGUMENTS (Within Upper Bound 'Number'):\r
        BoundedTaxLedger<Double> valid1 = new BoundedTaxLedger<>(8500.50);\r
        BoundedTaxLedger<Integer> valid2 = new BoundedTaxLedger<>(5000);\r
        System.out.println(">>> 1. Valid Bounded Instantiations Accepted by Compiler:");\r
        System.out.println("  Valid Double Ledger : ₹" + valid1.getAmount());\r
        System.out.println("  Valid Integer Ledger: ₹" + valid2.getAmount());\r
\r
        // 2. INVALID TYPE ARGUMENTS (Rejected at Compile Time by javac):\r
        System.out.println("\\n>>> 2. HOW THE COMPILER REJECTS OUT-OF-BOUND ARGUMENTS:");\r
        System.out.println("  Code: 'BoundedTaxLedger<String> invalid = new BoundedTaxLedger<>("₹5000");'");\r
        System.out.println("  Compile Error: 'type argument java.lang.String is not within bounds of type-variable T'");\r
        System.out.println("  Reason: String does not extend java.lang.Number!");\r
\r
        System.out.println("\\n>>> 3 CORE BENEFITS OF COMPILE-TIME REJECTION:");\r
        System.out.println("  1. Zero Runtime Cost: Type safety verified entirely at compile time.");\r
        System.out.println("  2. Eliminates Defensive Type Checking: No 'if (!(obj instanceof Number))' code required.");\r
        System.out.println("  3. Self-Documenting APIs: Generic signatures communicate constraints clearly to other engineers.");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 006_003 BOUNDED TYPE PARAMETERS 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_003: Bounded Type Parameters & Multiple Bounds\r
Topic 8: Compile-Time Rejection Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 006_003 SUMMARY:\r
   - Bounded Types: '<T extends SuperType>' restricts hierarchy.\r
   - 'extends' used for both classes and interfaces.\r
   - Direct access to bound methods (e.g. 'Number.doubleValue()').\r
   - Multiple bounds syntax: '<T extends Class & InterfaceA & InterfaceB>'.\r
   - Class bound MUST come first, at most 1 class permitted.\r
   - Recursive type bounds: '<T extends Comparable<T>>' for mutual comparison.\r
   - Compile-time rejection prevents runtime type corruption.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What exact error message does the Java compiler output when an argument does not satisfy a type bound constraint?",shortAnswer:"The Java compiler rejects the code with: 'error: type argument X is not within bounds of type-variable T / found: X, required: SuperType'. This is caught 100% at compile-time during semantic analysis, preventing defective bytecode from ever being generated.",explanation:"Core principle of Java type safety.",hint:"Outputs 'type argument X is not within bounds of type-variable T' at compile time.",level:"Beginner",codeExample:"BoundedHolder<String> b = new BoundedHolder<>(); // Compiler error: String not within Number bound"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_003 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Bounds Capstone"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Compile-Time Rejection of Invalid Out-of-Bound Type Arguments (Capstone)"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Synthesize bounded type safety: analyzing compile-time type verification diagnostics and observing how the compiler rejects out-of-bound arguments."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"CompileTimeRejectionOutOfBoundsCapstoneDemo.java",highlightLines:[7,10,19,20,26,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Rejection Diagnostics FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 006_003 Topic 8: Bounds Rejection Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_003_topic8_bounds_rejection_capstone_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 006_003! You now master Upper Bounded types, Multiple Bounds syntax and ordering rules, Recursive Type Bounds, and compile-time bounds verification! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));export{E as T,N as a,B as b,R as c};
