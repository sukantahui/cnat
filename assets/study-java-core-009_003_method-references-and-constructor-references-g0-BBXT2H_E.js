import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 009_003: Method & Constructor References\r
 * Topic 0: What is a Method Reference? Ultra-Compact Syntactic Sugar for Lambdas\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.List;\r
import java.util.function.Consumer;\r
\r
public class WhatIsMethodReferenceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT IS A METHOD REFERENCE? - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentNames = List.of("Swadeep Paul", "Tuhina Das", "Abhronila Das");\r
\r
        // 1. Standard Lambda Expression (Pass-through forwarding):\r
        Consumer<String> lambdaPrinter = s -> System.out.println(s);\r
        System.out.println(">>> 1. Printed via Standard Lambda:");\r
        studentNames.forEach(lambdaPrinter);\r
\r
        // 2. Method Reference Equivalent (Ultra-compact & Clean):\r
        Consumer<String> methodRefPrinter = System.out::println;\r
        System.out.println("\\n>>> 2. Printed via Method Reference (System.out::println):");\r
        studentNames.forEach(methodRefPrinter);\r
\r
        System.out.println("\\n>>> CORE DEFINITION:");\r
        System.out.println("  - A Method Reference is syntactic sugar for a lambda expression that does NOTHING EXCEPT call an already existing method by name.");\r
        System.out.println("  - It eliminates redundant parameter declarations ('s -> ... (s)').");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_003: Method & Constructor References\r
Topic 0: What is a Method Reference\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS A METHOD REFERENCE:\r
   - Compact syntax for lambdas calling existing methods.\r
   - Eliminates boilerplate parameter names.\r
   - Example: 'x → System.out.println(x)' → 'System.out::println'.\r
   - Evaluated at runtime with the same performance as lambda expressions.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What is a 'Method Reference' in Java 8 and when can a lambda expression be replaced with one?",shortAnswer:"A 'Method Reference' is a compact, high-readability syntactic shortcut for a lambda expression that does nothing other than invoke an existing method directly by its name. Whenever a lambda expression merely forwards its parameters directly to an existing named method without any modification, calculation, or extra arguments (e.g. 's → System.out.println(s)'), it can be cleanly replaced with a method reference ('System.out::println').",explanation:"Fundamental definition of Method References in Java 8.",hint:"Syntactic sugar for lambdas that do nothing but call an existing named method with matching arguments.",level:"Beginner",codeExample:"s → System.out.println(s) === System.out::println"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_003 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Method References"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What is a ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Method Reference"}),"? Compact Syntax for Existing Methods"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Elevate code aesthetics: replacing redundant parameter-forwarding lambda expressions with compact, highly readable method reference syntax."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"WhatIsMethodReferenceDemo.java",highlightLines:[7,10,18,19,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Method References FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 009_003 Topic 0: What is a Method Reference",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_003_topic0_what_is_method_reference_note.txt"})}),e.jsx(r,{note:"If all your lambda is doing is taking a parameter 's' and immediately passing 's' into 'System.out.println(s)', why waste time typing 's → ... (s)'? Just write 'System.out::println' and let Java do the wiring! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 009_003: Method & Constructor References\r
 * Topic 1: The Double Colon (::) Operator Syntax & Token Mechanics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.function.Function;\r
\r
public class DoubleColonOperatorSyntaxDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE DOUBLE COLON (::) OPERATOR - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE DOUBLE COLON (::) OPERATOR GRAMMAR:");\r
        System.out.println("    TargetReference :: MethodNameOrKeyword");\r
        System.out.println("    [Class / Object]  [Separator]  [Method Name / 'new']");\r
        System.out.println();\r
\r
        // 1. Notice: NO PARENTHESES '()' AFTER THE METHOD NAME!\r
        // Incorrect: Integer::parseInt() -> COMPILE ERROR!\r
        // Correct  : Integer::parseInt\r
        Function<String, Integer> parser = Integer::parseInt;\r
\r
        int parsedGstRate = parser.apply("18");\r
        System.out.println(">>> 1. Parsed Integer value via Integer::parseInt: " + parsedGstRate + "%");\r
\r
        System.out.println("\\n>>> 3 KEY SYNTAX RULES OF THE :: OPERATOR:");\r
        System.out.println("  1. No Parentheses '()' : You are passing the METHOD AS BEHAVIOR, not invoking it immediately!");\r
        System.out.println("  2. No Arguments Passed : Arguments are inferred automatically by the target Functional Interface SAM.");\r
        System.out.println("  3. Special Keyword 'new': Used for constructor instantiation (e.g. 'ArrayList::new').");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_003: Method & Constructor References\r
Topic 1: Double Colon (::) Operator\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DOUBLE COLON (::) SYNTAX:\r
   - Format: 'TargetRef::MethodName'.\r
   - NEVER add parentheses '()' after the method name!\r
   - Arguments are routed implicitly by the compiler.\r
   - Use 'Target::new' for constructor references.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"What are the core syntactic rules of Java's Double Colon ('::') operator?",shortAnswer:"1. 'Target::MethodName': Left side is the target class or object reference; right side is the method name or the 'new' keyword. 2. 'NO Parentheses ()': Parentheses must NEVER be written after the method name (e.g. 'Integer::parseInt', NOT 'Integer::parseInt()'), because you are referencing the method itself as a functional handle, not invoking it. 3. 'Implicit Argument Binding': The compiler automatically routes the functional interface's arguments to the referenced method based on matching types.",explanation:"Syntax grammar rules of Java 8 double colon operator (JLS §15.13).",hint:"Target::MethodName with NO parentheses and NO argument lists.",level:"Beginner",codeExample:"Function<String, Integer> f = Integer::parseInt; // No () allowed!"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_003 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Double Colon (::)"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Double Colon (::)"})," Operator Syntax & Token Mechanics"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the delimiter syntax: understanding ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Target::MethodName"})," grammar, avoiding trailing parentheses traps, and letting the compiler route SAM parameters."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"DoubleColonOperatorSyntaxDemo.java",highlightLines:[7,10,18,19,21,22,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Double Colon FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 009_003 Topic 1: Double Colon Operator",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_003_topic1_double_colon_operator_note.txt"})}),e.jsx(r,{note:"Common rookie mistake: typing 'Math::max()' with parentheses! Remember: parentheses mean you want to CALL the method right now; omitting parentheses with '::' means you are handing the method OVER to someone else to call later! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 009_003: Method & Constructor References\r
 * Topic 2: The 4 Kinds of Method References in Java: Complete Taxonomy Matrix\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
public class FourKindsMethodReferencesMatrixDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: THE 4 KINDS OF METHOD REFERENCES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("+----+---------------------------------------------------+-----------------------+-------------------------------+");\r
        System.out.println("| Kind| Classification                                    | Syntax Format         | Practical Java Example        |");\r
        System.out.println("+----+---------------------------------------------------+-----------------------+-------------------------------+");\r
        System.out.println("| 1. | Static Method Reference                           | ClassName::staticMethod| Math::max, Integer::parseInt  |");\r
        System.out.println("| 2. | Bound Instance Method (Particular Object)         | objRef::instanceMethod| System.out::println, myObj::calc|");\r
        System.out.println("| 3. | Unbound Instance Method (Arbitrary Object of Type)| ClassName::instMethod | String::toUpperCase, User::getId|");\r
        System.out.println("| 4. | Constructor Reference                             | ClassName::new        | ArrayList::new, String[]::new |");\r
        System.out.println("+----+---------------------------------------------------+-----------------------+-------------------------------+");\r
        System.out.println();\r
        System.out.println(">>> THE CORE DISTINCTION:");\r
        System.out.println("  - Kinds 1, 2, and 4 are straightforward 1:1 parameter matches.");\r
        System.out.println("  - Kind 3 (Unbound) uses the FIRST parameter of the functional interface as the TARGET OBJECT invocation receiver!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_003: Method & Constructor References\r
Topic 2: The 4 Kinds of Method References\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 4 KINDS OF METHOD REFERENCES:\r
   - 1. Static: 'ClassName::staticMethod' ('Math::max').\r
   - 2. Bound Instance: 'objRef::instanceMethod' ('System.out::println').\r
   - 3. Unbound Instance: 'ClassName::instanceMethod' ('String::length').\r
   - 4. Constructor: 'ClassName::new' ('ArrayList::new').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Enumerate and classify the 4 kinds of Method References supported in Java.",shortAnswer:"1. 'Static Method Reference': 'ClassName::staticMethodName' (e.g. 'Math::max'). 2. 'Bound Instance Method Reference': 'instanceRef::instanceMethodName' on a specific pre-existing object (e.g. 'System.out::println'). 3. 'Unbound Instance Method Reference': 'ClassName::instanceMethodName' where the first parameter of the SAM becomes the target receiver object (e.g. 'String::toUpperCase', 'Student::getMarks'). 4. 'Constructor Reference': 'ClassName::new' (e.g. 'ArrayList::new', 'String[]::new').",explanation:"Complete taxonomy of the 4 method reference types in Java 8.",hint:"1. Static (ClassName::staticMethod), 2. Bound (obj::method), 3. Unbound (ClassName::instanceMethod), 4. Constructor (Class::new).",level:"Intermediate",codeExample:"Math::max; System.out::println; String::toLowerCase; ArrayList::new;"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_003 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The 4 Kinds"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"4 Kinds of Method References"})," in Java: Complete Taxonomy"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Survey the method reference matrix: classifying static references, bound instance handles, unbound instance receivers, and constructor instantiations."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"FourKindsMethodReferencesMatrixDemo.java",highlightLines:[7,10,13,14,15,16,17,18,22,23]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"The 4 Kinds FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:h,title:"Module 009_003 Topic 2: The 4 Kinds of Method References",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_003_topic2_four_kinds_of_method_references_note.txt"})}),e.jsx(r,{note:"Every method reference in Java belongs to one of these 4 categories! Master the difference between Bound (on an existing object) and Unbound (where the first parameter is the object itself) and you will never be confused again! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 009_003: Method & Constructor References\r
 * Topic 3: Kind 1: Reference to a Static Method (ClassName::staticMethodName)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.List;\r
import java.util.function.BinaryOperator;\r
import java.util.function.Function;\r
\r
class TaxMathEngine {\r
    public static double computeCess(double taxAmount) {\r
        return taxAmount * 0.04; // 4% Health & Education Cess\r
    }\r
}\r
\r
public class StaticMethodReferenceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: STATIC METHOD REFERENCE (ClassName::staticMethod) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Standard JDK Static Method Reference (Math::max):\r
        // Lambda: (a, b) -> Math.max(a, b)\r
        BinaryOperator<Integer> maxFinder = Math::max;\r
        System.out.println(">>> 1. Math::max(85, 92)             : " + maxFinder.apply(85, 92));\r
\r
        // 2. Standard JDK Static Method Reference (Integer::parseInt):\r
        // Lambda: s -> Integer.parseInt(s)\r
        Function<String, Integer> stringParser = Integer::parseInt;\r
        List<String> rawScores = List.of("95", "88", "76");\r
        List<Integer> parsedScores = rawScores.stream().map(Integer::parseInt).toList();\r
        System.out.println(">>> 2. Stream.map(Integer::parseInt) : " + parsedScores);\r
\r
        // 3. Custom Class Static Method Reference (TaxMathEngine::computeCess):\r
        // Lambda: amt -> TaxMathEngine.computeCess(amt)\r
        Function<Double, Double> cessCalculator = TaxMathEngine::computeCess;\r
        System.out.printf(">>> 3. Custom TaxMathEngine::computeCess: ₹%,.2f on ₹10,000%n", cessCalculator.apply(10000.0));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_003: Method & Constructor References\r
Topic 3: Static Method References\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STATIC METHOD REFERENCES:\r
   - Syntax: 'ClassName::staticMethodName'.\r
   - Equivalence: '(args) → ClassName.staticMethodName(args)'.\r
   - Examples: 'Math::max', 'Integer::parseInt', 'Double::valueOf'.\r
   - Arguments match 1:1 with SAM parameters.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"How does the Java compiler resolve a Static Method Reference ('ClassName::staticMethodName') to a functional interface SAM?",shortAnswer:"When using 'ClassName::staticMethodName', the compiler verifies that the referenced static method's parameter list and return type match the parameter list and return type of the functional interface SAM. For example, 'Math::max' takes two ints '(int, int)' and returns an int, exactly matching 'BinaryOperator<Integer>' ('Integer apply(Integer, Integer)'). The compiler emits bytecode invoking that static method with the SAM arguments directly.",explanation:"Static method reference mechanics and parameter matching.",hint:"ClassName::staticMethodName matches parameters 1:1 with the functional interface arguments.",level:"Beginner",codeExample:"BinaryOperator<Integer> max = Math::max; Function<String, Integer> p = Integer::parseInt;"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_003 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Static References"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Kind 1: Reference to a ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Static Method"})," (",e.jsx("code",{className:"text-sky-400 font-mono",children:"ClassName::staticMethod"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Apply static functional handles: referencing JDK utilities like ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Math::max"})," and ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Integer::parseInt"})," alongside custom business class calculations."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"StaticMethodReferenceDemo.java",highlightLines:[7,10,11,22,23,27,28,33,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Static References FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:b,title:"Module 009_003 Topic 3: Static References",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_003_topic3_static_references_note.txt"})}),e.jsx(r,{note:"Whenever you have a static utility method that takes arguments and returns a value, write 'ClassName::method'! For example, 'list.map(Integer::parseInt)' is 10 times cleaner than 'list.map(s → Integer.parseInt(s))'! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),N=`/**\r
 * Java Core Tutorial - Module 009_003: Method & Constructor References\r
 * Topic 4: Kind 2: Bound Instance Method Reference (instanceRef::instanceMethodName)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.functional;\r
\r
import java.util.List;\r
import java.util.function.Consumer;\r
\r
class StudentInvoiceNotifier {\r
    private final String branchCode;\r
\r
    public StudentInvoiceNotifier(String branchCode) {\r
        this.branchCode = branchCode;\r
    }\r
\r
    public void dispatchNotification(String studentName) {\r
        System.out.printf("  [%s Branch] Invoice notification sent to: %s%n", branchCode, studentName);\r
    }\r
}\r
\r
public class BoundInstanceMethodReferenceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: BOUND INSTANCE METHOD REFERENCE (instanceRef::method) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Pre-existing specific object instance:\r
        StudentInvoiceNotifier barrackporeNotifier = new StudentInvoiceNotifier("BKP-01");\r
\r
        List<String> students = List.of("Swadeep Paul", "Tuhina Das", "Abhronila Das");\r
\r
        // 2. Bound Instance Method Reference:\r
        // Lambda: s -> barrackporeNotifier.dispatchNotification(s)\r
        Consumer<String> notifierConsumer = barrackporeNotifier::dispatchNotification;\r
\r
        System.out.println(">>> 1. Dispatching via Bound Reference (barrackporeNotifier::dispatchNotification):");\r
        students.forEach(notifierConsumer);\r
\r
        // 3. Classic JDK Example: System.out is a static instance of PrintStream!\r
        // System.out::println is a BOUND instance method reference to the 'System.out' PrintStream object!\r
        System.out.println("\\n>>> 2. Classic JDK Bound Reference (System.out::println):");\r
        students.forEach(System.out::println);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,M=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 009_003: Method & Constructor References\r
Topic 4: Bound Instance Method References\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BOUND INSTANCE METHOD REFERENCES:\r
   - Syntax: 'instanceRef::instanceMethodName'.\r
   - Bound to a SPECIFIC object instance created beforehand.\r
   - Equivalence: 'x → myObject.doSomething(x)'.\r
   - 'System.out::println' is bound to the 'System.out' PrintStream object.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,j=[{question:"What is a 'Bound Instance Method Reference' ('instanceRef::instanceMethodName') and why is 'System.out::println' an example?",shortAnswer:"A 'Bound Instance Method Reference' is bound to a specific, pre-existing object instance outside the lambda. When invoked, the method is always called on that exact object instance, and the functional interface arguments are passed as method parameters. 'System.out::println' is a bound instance method reference because 'System.out' is a specific, pre-instantiated 'java.io.PrintStream' object; the method reference binds the 'println' method to that specific 'System.out' instance.",explanation:"Bound instance method reference mechanics and object target binding.",hint:"Bound to a specific existing object instance; method calls are dispatched directly to that object.",level:"Intermediate",codeExample:"PrintStream out = System.out; Consumer<String> c = out::println;"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 009_003 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Bound Instance References"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Kind 2: Reference to an ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Instance Method"})," of a Particular Object (",e.jsx("code",{className:"text-sky-400 font-mono",children:"obj::method"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Bind execution to specific instances: exploring bound instance method references, analyzing target object lifecycles, and demystifying the ubiquitous ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"System.out::println"})," handle."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:N,title:"BoundInstanceMethodReferenceDemo.java",highlightLines:[7,10,15,16,26,27,30,31,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Bound References FAQs",questions:j})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:M,title:"Module 009_003 Topic 4: Bound Instance References",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"009_003_topic4_bound_instance_references_note.txt"})}),e.jsx(r,{note:"Whenever you already have an object sitting in a variable (like 'notifier' or 'System.out'), writing 'notifier::dispatchNotification' binds the method to that specific object! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));export{I as T,v as a,w as b,O as c,A as d};
