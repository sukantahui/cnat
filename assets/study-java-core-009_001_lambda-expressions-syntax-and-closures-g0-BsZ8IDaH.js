import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as a,P as n,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 009_001: Lambda Expressions & Lexical Scoping\r
 * Topic 0: What is Functional Programming? Unifying OOP with Declarative Paradigms\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class FunctionalVsImperativeParadigmsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: FUNCTIONAL PROGRAMMING & JAVA 8 REVOLUTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<Integer> marks = List.of(88, 42, 95, 61, 35, 78);\r
\r
        // 1. IMPERATIVE (OOP / Procedural) APPROACH: Focus on 'HOW' (Mutating state, index loops):\r
        List<Integer> passedMarksImperative = new ArrayList<>();\r
        for (Integer mark : marks) {\r
            if (mark >= 50) {\r
                passedMarksImperative.add(mark);\r
            }\r
        }\r
        System.out.println(">>> 1. Imperative Result (How to filter) : " + passedMarksImperative);\r
\r
        // 2. DECLARATIVE (Functional) APPROACH: Focus on 'WHAT' (Pure expressions, no mutable loops):\r
        List<Integer> passedMarksFunctional = marks.stream()\r
                .filter(mark -> mark >= 50) // Lambda expression passed as first-class behavior!\r
                .toList();\r
\r
        System.out.println(">>> 2. Functional Result (What to filter): " + passedMarksFunctional);\r
\r
        System.out.println("\\n>>> WHY JAVA 8 INTRODUCED FUNCTIONAL PROGRAMMING:");\r
        System.out.println("  1. Code Conciseness       : Replaces 10-line boilerplate loops with elegant 1-line pipelines.");\r
        System.out.println("  2. Behavior Parameterization: Methods can now accept FUNCTIONS (code blocks) as arguments just like data values!");\r
        System.out.println("  3. Parallel Readiness     : Declarative pipelines can seamlessly switch to multi-core parallelism via '.parallelStream()'!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_001: Lambda Expressions & Lexical Scoping\r
Topic 0: Functional Programming in Java 8\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FUNCTIONAL PROGRAMMING IN JAVA:\r
   - Imperative: Focus on HOW (loops, mutable state, step-by-step).\r
   - Declarative/Functional: Focus on WHAT (pure transformations, immutability).\r
   - Behavior Parameterization: Passing code blocks as method arguments.\r
   - Java 8 unifies OOP with functional concepts without breaking existing classes.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"How did Java 8 unify Object-Oriented Programming (OOP) with Declarative Functional Programming?",shortAnswer:"Before Java 8, Java was purely object-centric: to pass a piece of executable behavior to a method, developers had to wrap it inside an object (e.g. an Anonymous Inner Class). Java 8 introduced 'Lambda Expressions' and 'Functional Interfaces', enabling 'Behavior Parameterization'. Functions became first-class citizens that can be passed directly as method arguments, returned from functions, and assigned to variables, unifying OOP modeling with declarative, immutable functional data pipelines (Streams).",explanation:"Foundational philosophy of Java 8 functional programming revolution.",hint:"Treats code/behavior as data (behavior parameterization) without abandoning OOP classes and objects.",level:"Beginner",codeExample:"list.filter(mark → mark >= 50); // Lambda passed as behavior parameter"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_001 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Functional Paradigm"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What is ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Functional Programming"}),"? Unifying OOP with Declarative Paradigms"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Enter the functional era: contrasting imperative mutating loops with declarative data streams, and understanding behavior parameterization in Java 8."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"FunctionalVsImperativeParadigmsDemo.java",highlightLines:[7,10,16,17,18,22,23,24,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Functional Paradigm FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 009_001 Topic 0: Functional Paradigm",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_001_topic0_functional_paradigm_note.txt"})}),e.jsx(r,{note:"In imperative programming, you tell Java HOW to make tea step by step (boil water, add leaves, strain). In functional programming, you just say 'Give me filtered tea!' You focus on WHAT you want, and let Java handle the rest! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 009_001: Lambda Expressions & Lexical Scoping\r
 * Topic 1: Anatomy of a Lambda Expression: (parameters) -> { body }\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
@FunctionalInterface\r
interface TaxCalculator {\r
    double calculate(double amount, double ratePercent);\r
}\r
\r
public class LambdaExpressionAnatomyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: ANATOMY OF A LAMBDA EXPRESSION - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 COMPONENTS OF A LAMBDA EXPRESSION:");\r
        System.out.println("  (parameters)       ->                { body }");\r
        System.out.println("  [Argument List] [Arrow Token] [Action Code / Expression]");\r
        System.out.println();\r
\r
        // Standard explicit full syntax lambda:\r
        TaxCalculator gstCalculator = (double amount, double ratePercent) -> {\r
            double totalTax = (amount * ratePercent) / 100.0;\r
            return totalTax;\r
        };\r
\r
        double calculatedGst = gstCalculator.calculate(50000.0, 18.0);\r
        System.out.printf(">>> Calculated 18%% GST on ₹50,000: ₹%,.2f%n", calculatedGst);\r
\r
        System.out.println("\\n>>> ANATOMY BREAKDOWN:");\r
        System.out.println("  1. Parameters  : '(double amount, double ratePercent)' matching the Functional Interface parameters.");\r
        System.out.println("  2. Arrow Token : '->' (Separates parameter list from executable body).");\r
        System.out.println("  3. Body Block  : '{ ... }' contains the method logic returning a double value.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_001: Lambda Expressions & Lexical Scoping\r
Topic 1: Lambda Expression Anatomy\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LAMBDA ANATOMY:\r
   - Syntax: '(parameters) → { body }'\r
   - 1. Parameter List: Arguments received by the SAM interface method.\r
   - 2. Arrow Token ('->'): Connects parameters to the implementation.\r
   - 3. Body: Single expression or block of statements.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Describe the three core structural components of a Java Lambda Expression.",shortAnswer:"A lambda expression consists of three components: 1. 'Parameters' (Argument list in parentheses, e.g. '(double amount, double rate)' or '(a, b)'). 2. 'Arrow Token' ('->', known as the lambda operator, separating arguments from execution logic). 3. 'Body' (either a single expression or a curly-brace code block '{ ... }' containing the statements to execute and return).",explanation:"Syntax grammar of Java 8 Lambda Expressions (JLS §15.27).",hint:"(parameter list) → { body block / expression }",level:"Beginner",codeExample:"(a, b) → a + b"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_001 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Lambda Anatomy"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Anatomy of a Lambda Expression: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"(parameters) -> { body }"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dissect functional syntax grammar: examining parameter lists, the lambda arrow operator (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"->"}),"), and method body statement blocks."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"LambdaExpressionAnatomyDemo.java",highlightLines:[7,8,9,10,19,20,21,22,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Lambda Anatomy FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 009_001 Topic 1: Lambda Anatomy",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_001_topic1_lambda_anatomy_note.txt"})}),e.jsx(r,{note:"A Lambda expression is simply an anonymous method stripped down to its bare essentials: Arguments on the left, the arrow in the middle, and the logic on the right! Clean, concise, and beautiful! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 009_001: Lambda Expressions & Lexical Scoping\r
 * Topic 2: Lambda Syntax Variations: Type Inference, Single-Param & Single-Expression Shortcuts\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.function.BinaryOperator;\r
import java.util.function.Function;\r
import java.util.function.Supplier;\r
\r
public class LambdaSyntaxVariationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: LAMBDA SYNTAX VARIATIONS & COMPACT FORMS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Full Explicit Form (Parameter types + Curly Braces + Return keyword):\r
        BinaryOperator<Integer> addFull = (Integer a, Integer b) -> {\r
            return a + b;\r
        };\r
\r
        // 2. Type Inference Form (Compiler infers Integer types from BinaryOperator):\r
        BinaryOperator<Integer> addInferred = (a, b) -> a + b; // Omits types, braces & return!\r
\r
        // 3. Single Parameter Form (Parentheses around single parameter CAN BE OMITTED!):\r
        Function<String, Integer> stringLength = str -> str.length(); // 'str' instead of '(str)'\r
\r
        // 4. Zero Parameter Form (Empty parentheses '()' ARE MANDATORY!):\r
        Supplier<String> instituteGreeting = () -> "Welcome to Coder & AccoTax Barrackpore!";\r
\r
        System.out.println(">>> 1. Two-parameter inferred lambda  : " + addInferred.apply(15, 25));\r
        System.out.println(">>> 2. Single-parameter no-parentheses: " + stringLength.apply("Barrackpore"));\r
        System.out.println(">>> 3. Zero-parameter empty-brackets  : " + instituteGreeting.get());\r
\r
        System.out.println("\\n>>> THE 3 GOLDEN RULES OF LAMBDA SYNTAX SHORTCUTS:");\r
        System.out.println("  - Rule 1 (Types)       : If compiler can infer types, omit types for ALL parameters (cannot mix '(int a, b)').");\r
        System.out.println("  - Rule 2 (Parentheses) : Parentheses can be omitted ONLY if there is EXACTLY ONE parameter without explicit type.");\r
        System.out.println("  - Rule 3 (Return/Braces): If body is a SINGLE expression, curly braces AND 'return' keyword MUST be omitted together!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_001: Lambda Expressions & Lexical Scoping\r
Topic 2: Lambda Syntax Variations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LAMBDA SYNTAX RULES:\r
   - Type inference: '(a, b) → a + b' (Types omitted).\r
   - Single parameter: 'x → x * x' (Parentheses omitted).\r
   - Zero parameters: '() → "Hello"' (Empty parentheses mandatory).\r
   - Single expression: Omit curly braces AND 'return' keyword together.\r
   - Multi-statement: Curly braces and explicit 'return;' are mandatory.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What are the rules for omitting types, parentheses, curly braces, and the 'return' keyword in Java Lambda expressions?",shortAnswer:"1. 'Parameter Types': Can be omitted if the compiler can infer them from context (all must be omitted or all declared). 2. 'Parentheses': Can be omitted ONLY when there is exactly ONE inferred parameter (e.g. 'x → x * 2'). For zero ('() → ...') or multiple ('(a, b) → ...') parameters, parentheses are required. 3. 'Curly Braces & return': When the body is a single expression, curly braces and the 'return' keyword must be omitted together (e.g. '(a, b) → a + b'). If curly braces are used, 'return' and a semicolon are mandatory ('(a, b) → { return a + b; }').",explanation:"Comprehensive rule matrix for valid lambda expression syntax.",hint:"Single inferred param can omit parentheses; single expression must omit curly braces and return keyword together.",level:"Intermediate",codeExample:"x → x * 2; // Valid single-param single-expression shortcut"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_001 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Syntax Variations"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-purple-400 font-mono",children:"Lambda Syntax Variations"}),": Type Inference & Compact Expressions"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master compact functional notation: applying compiler type inference, omitting parentheses on single arguments, and constructing single-expression shortcuts without return boilerplate."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"LambdaSyntaxVariationsDemo.java",highlightLines:[7,10,15,16,17,20,21,23,24,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Syntax Variations FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:x,title:"Module 009_001 Topic 2: Syntax Variations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_001_topic2_lambda_syntax_variations_note.txt"})}),e.jsx(r,{note:"If your lambda is just 1 parameter and 1 calculation, you can strip away the types, parentheses, curly braces, and return keyword! '(Integer x) → { return x * 2; }' shrinks down to just 'x → x * 2'! Ultra clean! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 009_001: Lambda Expressions & Lexical Scoping\r
 * Topic 3: Target Typing: How the Java Compiler Infers Lambda Types from Context\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.concurrent.Callable;\r
\r
public class TargetTypingDeductionDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: TARGET TYPING & CONTEXTUAL INFERENCE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHAT IS 'TARGET TYPING'?");\r
        System.out.println("  - A Lambda expression in Java DOES NOT have an explicit type on its own!");\r
        System.out.println("  - The type is DEDUCED by the Java compiler from the TARGET CONTEXT where it is assigned or passed.");\r
        System.out.println();\r
\r
        // 1. SAME LAMBDA EXPRESSION '() -> "Success"' ASSIGNED TO TWO DIFFERENT INTERFACES:\r
\r
        // Context A: Target Type is 'Callable<String>' (throws Exception, returns String):\r
        Callable<String> callableTarget = () -> "GST Service Online";\r
\r
        // Context B: Target Type is 'Supplier<String>' (returns String, no checked exception):\r
        java.util.function.Supplier<String> supplierTarget = () -> "GST Service Online";\r
\r
        System.out.println(">>> 1. Evaluated via Callable TargetType: " + callableTarget.call());\r
        System.out.println(">>> 2. Evaluated via Supplier TargetType: " + supplierTarget.get());\r
\r
        System.out.println("\\n>>> TARGET TYPING CONTEXTS RECOGNIZED BY JAVAC:");\r
        System.out.println("  - Variable Declarations and Assignments ('TargetType var = lambda;')");\r
        System.out.println("  - Method Call Arguments ('executor.submit(lambda);')");\r
        System.out.println("  - Return Statements ('return (x) -> x * 2;')");\r
        System.out.println("  - Cast Expressions ('((Runnable) () -> doWork()).run();')");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_001: Lambda Expressions & Lexical Scoping\r
Topic 3: Target Typing Deduction\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TARGET TYPING:\r
   - A lambda has NO standalone type.\r
   - Type is inferred from context (variable, parameter, return, cast).\r
   - Target must be a Functional Interface matching method signature.\r
   - The same lambda can bind to different interfaces (e.g. Callable vs Supplier).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"What is 'Target Typing' in Java and how does the compiler deduce the type of a lambda expression?",shortAnswer:"In Java, a lambda expression does not have an intrinsic type of its own. The Java compiler performs 'Target Typing' by inspecting the surrounding contextual type (the 'Target Type') where the lambda is assigned, passed, or returned. For a lambda to be compatible, the target type must be a Functional Interface whose Single Abstract Method (SAM) descriptor matches the lambda's parameter count, parameter types, return type, and thrown exceptions.",explanation:"Core type inference mechanism of Java 8 Lambda Expressions.",hint:"Lambda has no type of its own; compiler infers its interface type from variable assignment, method parameter, or cast context.",level:"Intermediate",codeExample:'Callable<String> c = () → "Hello"; Supplier<String> s = () → "Hello"; // Same lambda, different target types!'}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_001 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Target Typing"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Target Typing"}),": How the Compiler Infers Lambda Types from Context"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understand contextual type resolution: exploring variable assignments, method parameter descriptors, and how identical lambda expressions resolve to disparate functional interfaces."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"TargetTypingDeductionDemo.java",highlightLines:[7,10,14,15,21,22,24,25,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"Target Typing FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:y,title:"Module 009_001 Topic 3: Target Typing",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_001_topic3_target_typing_note.txt"})}),e.jsx(r,{note:"A lambda is like a liquid: it has no shape of its own until you pour it into a cup (the Target Type)! Whether you pour '() → \\'Hi\\'' into a Callable cup or a Supplier cup, Java shapes the lambda to match! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 009_001: Lambda Expressions & Lexical Scoping\r
 * Topic 4: Functional Interfaces: The Single Abstract Method (SAM) Contract\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
// 1. VALID FUNCTIONAL INTERFACE (Exactly ONE abstract method):\r
@FunctionalInterface\r
interface InvoiceValidator {\r
\r
    // THE SINGLE ABSTRACT METHOD (SAM):\r
    boolean validate(double invoiceAmount, String clientGst);\r
\r
    // DEFAULT METHODS DO NOT COUNT AGAINST SAM:\r
    default void printAuditHeader() {\r
        System.out.println("--- Barrackpore Tax Audit Header ---");\r
    }\r
\r
    // STATIC METHODS DO NOT COUNT AGAINST SAM:\r
    static String getRegulationVersion() {\r
        return "GST-ACT-2026-V4";\r
    }\r
\r
    // OBJECT CLASS METHOD OVERRIDES DO NOT COUNT AGAINST SAM:\r
    @Override\r
    boolean equals(Object obj);\r
}\r
\r
public class FunctionalInterfaceSamContractDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: FUNCTIONAL INTERFACES & THE SAM RULE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Implementing the SAM via a clean Lambda:\r
        InvoiceValidator validator = (amount, gst) -> amount > 0 && gst.startsWith("19"); // West Bengal GST code = 19\r
\r
        validator.printAuditHeader();\r
        boolean valid = validator.validate(150000.0, "19AAACB1234F1Z5");\r
        System.out.println(">>> Invoice Validation Result: " + (valid ? "✅ VALID WB INVOICE" : "❌ INVALID"));\r
        System.out.println("  Regulation Version: " + InvoiceValidator.getRegulationVersion());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_001: Lambda Expressions & Lexical Scoping\r
Topic 4: Functional Interface SAM Contract\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. FUNCTIONAL INTERFACE (SAM):\r
   - Exactly ONE abstract method (SAM: Single Abstract Method).\r
   - Can have unlimited 'default' methods.\r
   - Can have unlimited 'static' methods.\r
   - Public 'java.lang.Object' methods (equals, hashCode) do not count as SAM.\r
   - Acts as the target type for all lambda expressions.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:"What is a 'Functional Interface' in Java and what types of methods are permitted inside it?",shortAnswer:"A 'Functional Interface' (Single Abstract Method / SAM interface) is an interface that declares EXACTLY ONE abstract method. In addition to that single abstract method, a Functional Interface may contain: (1) any number of 'default' methods, (2) any number of 'static' methods, and (3) abstract method declarations that match public methods of 'java.lang.Object' (such as 'equals()', 'hashCode()', or 'toString()'), as these are automatically fulfilled by all Java classes.",explanation:"Comprehensive rule definition of Functional Interfaces in Java 8.",hint:"Must have exactly 1 abstract method; can have unlimited default, static, and Object class methods.",level:"Intermediate",codeExample:"@FunctionalInterface interface Transformer<T, R> { R transform(T input); default void log() {} }"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_001 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SAM Contract"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Functional Interfaces: The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Single Abstract Method (SAM)"})," Contract"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master SAM interface architecture: analyzing the single abstract method rule, default and static method allowances, and Object method overrides."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"FunctionalInterfaceSamContractDemo.java",highlightLines:[7,8,11,14,15,19,20,24,25,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{title:"SAM Contract FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:A,title:"Module 009_001 Topic 4: SAM Contract",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_001_topic4_sam_contract_note.txt"})}),e.jsx(r,{note:"The SAM rule is very strict: exactly ONE abstract method! You can add 50 default methods or static utility methods, but there can only ever be ONE abstract method for a lambda to bind to! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{j as T,C as a,k as b,L as c,M as d};
