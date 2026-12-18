import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as i}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 012_005: Interview Mastery & Tricky MCQs\r
 * Topic 0: Tricky Riddle 1 - String Concatenation vs Arithmetic Precedence\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interview;\r
\r
public class TrickyRiddle1StringConcatenationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TRICKY RIDDLE 1: STRING CONCATENATION VS ARITHMETIC - BARRACKPORE");\r
        System.out.println(" EDUCATOR: SUKANTA HUI");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("Riddle A: System.out.println(10 + 20 + "Hello" + 10 + 20);");\r
        System.out.print("  Output -> ");\r
        System.out.println(10 + 20 + "Hello" + 10 + 20); // Produces "30Hello1020"\r
\r
        System.out.println("\r
Riddle B: System.out.println(10 + 20 + "Hello" + (10 + 20));");\r
        System.out.print("  Output -> ");\r
        System.out.println(10 + 20 + "Hello" + (10 + 20)); // Produces "30Hello30"\r
\r
        System.out.println("\r
Riddle C: System.out.println('A' + 'B' + "C");");\r
        System.out.print("  Output -> ");\r
        System.out.println('A' + 'B' + "C"); // 'A'=65, 'B'=66 -> 131 + "C" = "131C"\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_005: Interview Mastery & Tricky MCQs\r
Topic 0: Tricky Riddle 1 - String Concatenation vs Arithmetic\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. EVALUATION RULES:\r
   - Evaluates strictly left-to-right.\r
   - If both operands are numbers: '+' performs arithmetic addition.\r
   - If either operand is a String: '+' performs string concatenation.\r
   - 'char + char' performs numeric integer addition of ASCII/Unicode values!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,o=[{question:"What is the exact output of System.out.println('1' + '2'); and why?",shortAnswer:"It prints '99'. In Java, characters are 16-bit unsigned integers; the ASCII code for '1' is 49 and '2' is 50, so binary operator + performs integer addition (49 + 50 = 99).",explanation:"Char promotion to int during arithmetic operations.",hint:"Characters are promoted to integers; '1'=49 and '2'=50.",level:"Beginner",codeExample:"System.out.println('1' + '2'); // 99"},{question:'What is the exact output of System.out.println("Output: " + 1 + 2 * 3);?',shortAnswer:`It prints 'Output: 16'. Multiplication (*) has higher operator precedence than addition (+), so 2 * 3 evaluates first to 6. Then left-to-right concatenation gives "Output: " + 1 = "Output: 1", followed by "Output: 1" + 6 = "Output: 16".`,explanation:"Operator precedence rules in Java expressions.",hint:"Multiplication executes before left-to-right string concatenation.",level:"Intermediate",codeExample:'System.out.println("Output: " + 1 + 2 * 3); // Output: 16'}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_005 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Interview Mastery & Tricky MCQs"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Tricky Riddle 1: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Concatenation vs Arithmetic Precedence"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:'Left-to-right evaluation: dissecting tricky operator evaluation in System.out.println(10 + 20 + "Hello" + 10 + 20) and parenthesis precedence rules.'})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"TrickyRiddle1StringConcatenationDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Interview Riddles & MCQs FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 012_005 Topic 0: Tricky Riddle 1 - String Concatenation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_005_topic0_tricky_riddle_1_string_concatenation_note.txt"})}),e.jsx(i,{note:"Welcome to Technical Interview Mastery! This classic riddle traps almost every beginner in interviews! When evaluating 10 + 20 + 'Hello' + 10 + 20, Java executes left to right: 10 + 20 produces integer 30, then 30 + 'Hello' produces '30Hello', and thereafter every subsequent + turns into String concatenation ('30Hello1020')! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 012_005: Interview Mastery & Tricky MCQs\r
 * Topic 1: Tricky Riddle 2 - Method Overloading Resolution with null\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interview;\r
\r
public class TrickyRiddle2OverloadingWithNullDemo {\r
\r
    public static void display(Object obj) {\r
        System.out.println("Called display(Object)");\r
    }\r
\r
    public static void display(String str) {\r
        System.out.println("Called display(String) - Most specific subtype!");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TRICKY RIDDLE 2: OVERLOADING RESOLUTION WITH NULL - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("Calling display(null):");\r
        display(null); // String is subtype of Object -> Compiler chooses most specific!\r
\r
        System.out.println("\r
RULE: If two sibling classes exist at the same hierarchy level (e.g. String & Integer),");\r
        System.out.println("calling display(null) causes: 'reference to display is ambiguous' COMPILE ERROR!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_005: Interview Mastery & Tricky MCQs\r
Topic 1: Tricky Riddle 2 - Overloading with null\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MOST SPECIFIC METHOD RULE (JLS 15.12.2.5):\r
   - Java compiler chooses the most specific method compatible with arguments.\r
   - 'String' is a subclass of 'Object' → 'String' is more specific.\r
   - If two candidate parameter types are siblings (e.g. String vs StringBuffer),\r
     neither is more specific → Ambiguity compile-time error.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,u=[{question:"Why does calling an overloaded method with null pick the String parameter over Object?",shortAnswer:"According to the Java Language Specification (JLS), when multiple applicable overloaded methods exist, the compiler selects the most specific type. Since String is a subtype of Object, String is more specific.",explanation:"Most Specific Method Rule in Java compiler resolution.",hint:"Subtypes are more specific than supertypes.",level:"Intermediate",codeExample:"display(null); // Selects display(String)"},{question:"What happens if a class defines display(String s) and display(Integer i) and you invoke display(null)?",shortAnswer:"It results in a compile-time error: 'reference to display is ambiguous', because String and Integer are sibling classes under Object with neither being more specific than the other.",explanation:"Compiler ambiguity error on sibling types.",hint:"Compile error because neither String nor Integer is a subtype of the other.",level:"Intermediate",codeExample:"// Compile Error: Ambiguous method call"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_005 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Interview Mastery & Tricky MCQs"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Tricky Riddle 2: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Overloading Resolution with null"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Compiler specificity rules: understanding why foo((String) null) binds to the most specific child type, and when ambiguity compiler errors occur."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"TrickyRiddle2OverloadingWithNullDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Interview Riddles & MCQs FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 012_005 Topic 1: Tricky Riddle 2 - Overloading with null",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_005_topic1_tricky_riddle_2_overloading_with_null_note.txt"})}),e.jsx(i,{note:"When calling test(null) with overloaded methods test(Object o) and test(String s), Java picks test(String s) because String is more specific than Object! But if you also add test(Integer i), compilation FAILS with an ambiguity error! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 012_005: Interview Mastery & Tricky MCQs\r
 * Topic 2: Tricky Riddle 3 - Static Variable Hiding & Overriding Traps\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interview;\r
\r
public class TrickyRiddle3StaticHidingVsOverridingDemo {\r
\r
    public static class Parent {\r
        public static String name = "Parent Static Field";\r
        public static void print() {\r
            System.out.println("Parent static print()");\r
        }\r
        public void instancePrint() {\r
            System.out.println("Parent instance print()");\r
        }\r
    }\r
\r
    public static class Child extends Parent {\r
        public static String name = "Child Static Field"; // Hides Parent.name\r
        public static void print() {\r
            System.out.println("Child static print()"); // Hides Parent.print()\r
        }\r
        @Override\r
        public void instancePrint() {\r
            System.out.println("Child instance print() - Polymorphic Overriding!");\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TRICKY RIDDLE 3: STATIC METHOD & FIELD HIDING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Parent parentRef = new Child();\r
\r
        System.out.println("1. Static Field Access (parentRef.name):");\r
        System.out.println("   -> " + parentRef.name); // "Parent Static Field"\r
\r
        System.out.println("\r
2. Static Method Call (parentRef.print()):");\r
        System.out.print("   -> ");\r
        parentRef.print(); // Calls Parent.print()! (Static method hiding)\r
\r
        System.out.println("\r
3. Instance Method Call (parentRef.instancePrint()):");\r
        System.out.print("   -> ");\r
        parentRef.instancePrint(); // Calls Child.instancePrint()! (Dynamic dispatch)\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_005: Interview Mastery & Tricky MCQs\r
Topic 2: Tricky Riddle 3 - Static Hiding vs Overriding\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STATIC METHOD & FIELD HIDING:\r
   - Static members belong to the Class, not instances.\r
   - Bound at compile time using reference type ('Parent ref = new Child()').\r
   - Instance methods are dynamically dispatched at runtime via vtable.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,x=[{question:"Can static methods be overridden in Java?",shortAnswer:"No. Static methods can only be hidden, not overridden. Because static methods are bound at compile time based on the reference type, dynamic method dispatch (runtime polymorphism) does not apply to them.",explanation:"Static methods use invokestatic bytecode instruction bound at compile time.",hint:"Static methods are hidden at compile time, not overridden polymorphically.",level:"Beginner",codeExample:"Parent p = new Child(); p.staticMethod(); // Calls Parent"},{question:"What happens if a Child class attempts to declare an instance method with the same signature as a static method in the Parent class?",shortAnswer:"A compile-time error occurs: 'This instance method cannot override the static method from Parent'.",explanation:"Java compiler prohibits mixing static and instance signatures across inheritance.",hint:"Compiler error: instance method cannot override static method.",level:"Intermediate",codeExample:"// Compile Error: Cannot override static method with instance method"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_005 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Interview Mastery & Tricky MCQs"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Tricky Riddle 3: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Static Variable Hiding & Overriding Traps"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Compile-time binding: demonstrating why static methods and fields are hidden (not overridden) and depend solely on reference variable type."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"TrickyRiddle3StaticHidingVsOverridingDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Interview Riddles & MCQs FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 012_005 Topic 2: Tricky Riddle 3 - Static Hiding vs Overriding",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_005_topic2_tricky_riddle_3_static_hiding_vs_overriding_note.txt"})}),e.jsx(i,{note:"Static methods and fields cannot be overridden polymorphically! They are resolved at compile-time based on the reference type, not the runtime object instance! Notice how parentRef.print() calls Parent! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 012_005: Interview Mastery & Tricky MCQs\r
 * Topic 3: Tricky Riddle 4 - Floating Point NaN & Signed Zeros\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interview;\r
\r
public class TrickyRiddle4FloatingPointNaNDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TRICKY RIDDLE 4: IEEE 754 NAN & SIGNED ZEROS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        double nan = Double.NaN;\r
        System.out.println("1. Double.NaN == Double.NaN               -> " + (nan == nan)); // FALSE!\r
        System.out.println("   Double.isNaN(Double.NaN)               -> " + Double.isNaN(nan)); // TRUE\r
\r
        double posZero = +0.0;\r
        double negZero = -0.0;\r
        System.out.println("\r
2. Primitive -0.0 == +0.0                  -> " + (negZero == posZero)); // TRUE\r
        System.out.println("   Double.valueOf(-0.0).equals(0.0)       -> " + Double.valueOf(negZero).equals(Double.valueOf(posZero))); // FALSE!\r
\r
        System.out.println("\r
3. Division by Zero with Floating Point:");\r
        System.out.println("   1.0 / 0.0                              -> " + (1.0 / 0.0)); // Infinity (No Exception!)\r
        System.out.println("   -1.0 / 0.0                             -> " + (-1.0 / 0.0)); // -Infinity\r
        System.out.println("   0.0 / 0.0                              -> " + (0.0 / 0.0)); // NaN\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_005: Interview Mastery & Tricky MCQs\r
Topic 3: Tricky Riddle 4 - Floating Point NaN & Signed Zeros\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. IEEE 754 FLOATING POINT SPECIFICATION:\r
   - 'NaN == NaN' is ALWAYS false by IEEE 754 definition.\r
   - Use 'Double.isNaN(val)' to verify NaN.\r
   - Floating point division by zero does NOT throw 'ArithmeticException'; it returns 'Infinity' or 'NaN'.\r
   - 'Double.equals()' distinguishes between '-0.0' and '+0.0' for HashMap consistency.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,f=[{question:"Why does Double.NaN == Double.NaN evaluate to false in Java?",shortAnswer:"The IEEE 754 floating-point standard mandates that NaN (Not-a-Number) is not equal to any value, including itself, because NaN represents an undefined or unrepresentable numeric result.",explanation:"Standard IEEE 754 equality rule.",hint:"IEEE 754 specification defines NaN as unequal to any value including itself.",level:"Beginner",codeExample:"Double.isNaN(val); // Correct way to check for NaN"},{question:"Why does primitive -0.0 == +0.0 return true, but Double.valueOf(-0.0).equals(Double.valueOf(0.0)) return false?",shortAnswer:"Primitive == follows IEEE 754 where signed zeros compare as equal; however, Double.equals() complies with Java equals contract and Map hashing, treating different bit layouts (0x8000000000000000L vs 0x0L) as distinct objects.",explanation:"Distinction between IEEE 754 primitive comparison and Object.equals contract.",hint:"Double.equals() compares raw IEEE bit representations for hash consistency.",level:"Advanced",codeExample:"Double.valueOf(-0.0).equals(0.0); // false"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_005 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Interview Mastery & Tricky MCQs"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Tricky Riddle 4: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Floating Point NaN & Signed Zeros"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"IEEE 754 precision quirks: why Double.NaN == Double.NaN evaluates to false, why -0.0 == +0.0 is true, but Double.valueOf(-0.0).equals(0.0) is false!"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"TrickyRiddle4FloatingPointNaNDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Interview Riddles & MCQs FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:b,title:"Module 012_005 Topic 3: Tricky Riddle 4 - Floating Point NaN & Signed Zeros",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_005_topic3_tricky_riddle_4_floating_point_nan_note.txt"})}),e.jsx(i,{note:"This is one of the most famous IEEE 754 traps in Java! Double.NaN is not equal to ANYTHING, not even itself (Double.NaN == Double.NaN is FALSE)! You must always use Double.isNaN() to test for NaN! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 012_005: Interview Mastery & Tricky MCQs\r
 * Topic 4: Tricky Riddle 5 - Integer Cache Equality (-128 to 127)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.interview;\r
\r
public class TrickyRiddle5IntegerCacheEqualityDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TRICKY RIDDLE 5: INTEGER CACHE EQUALITY - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Integer a = 100;\r
        Integer b = 100;\r
        System.out.println("1. Integer a = 100, b = 100 (Within Cache -128..127):");\r
        System.out.println("   a == b          -> " + (a == b)); // TRUE (Same Flyweight Object)\r
        System.out.println("   a.equals(b)     -> " + a.equals(b)); // TRUE\r
\r
        Integer x = 200;\r
        Integer y = 200;\r
        System.out.println("\r
2. Integer x = 200, y = 200 (Outside Cache):");\r
        System.out.println("   x == y          -> " + (x == y)); // FALSE! (Two distinct heap objects!)\r
        System.out.println("   x.equals(y)     -> " + x.equals(y)); // TRUE (Value equality)\r
\r
        System.out.println("\r
3. Explicit 'new Integer(100)' (Deprecated):");\r
        Integer custom = new Integer(100);\r
        System.out.println("   custom == a     -> " + (custom == a)); // FALSE (Explicit heap instantiation)\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}\r
`,N=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 012_005: Interview Mastery & Tricky MCQs\r
Topic 4: Tricky Riddle 5 - Integer Cache Equality\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTEGER CACHE (Flyweight Pattern):\r
   - 'IntegerCache' caches instances from -128 to 127 (high bound configurable via '-XX:AutoBoxCacheMax=<size>').\r
   - Autoboxing ('Integer i = 100') invokes 'Integer.valueOf(100)'.\r
   - Outside [-128, 127], 'valueOf()' calls 'new Integer()', returning distinct references.\r
   - ALWAYS use '.equals()' for wrapper class equality!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================\r
`,I=[{question:"Why does Integer a = 127, b = 127; a == b return true, but for 128 it returns false?",shortAnswer:"Autoboxing calls Integer.valueOf(), which caches objects between -128 and 127. Values in this range return the same shared flyweight instance from the cache; for 128, new separate heap objects are created with different memory addresses.",explanation:"Integer cache flyweight optimization in Java.",hint:"Integer.valueOf caches values between -128 and 127.",level:"Beginner",codeExample:"Integer.valueOf(127) == Integer.valueOf(127); // true"},{question:"Can the upper limit of the Integer cache (127) be modified via JVM arguments?",shortAnswer:"Yes, using the JVM flag -XX:AutoBoxCacheMax=<size> (e.g. -XX:AutoBoxCacheMax=1000). The lower limit of -128 is fixed.",explanation:"Configurable HotSpot JVM property.",hint:"Yes, via -XX:AutoBoxCacheMax=<size>.",level:"Intermediate",codeExample:"-XX:AutoBoxCacheMax=2048"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 012_005 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Interview Mastery & Tricky MCQs"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Tricky Riddle 5: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Integer Cache Equality (-128 to 127)"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Flyweight caching: understanding why Integer.valueOf(100) == Integer.valueOf(100) is true, but Integer.valueOf(200) == Integer.valueOf(200) is false!"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"TrickyRiddle5IntegerCacheEqualityDemo.java",highlightLines:[18,25,34,43]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Interview Riddles & MCQs FAQs",questions:I})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:N,title:"Module 012_005 Topic 4: Tricky Riddle 5 - Integer Cache Equality",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"012_005_topic4_tricky_riddle_5_integer_cache_equality_note.txt"})}),e.jsx(i,{note:"Autoboxing uses Integer.valueOf() under the hood! Java caches Integer objects in the range -128 to 127. So == works for 100, but fails for 200 because 200 creates two separate heap objects! Always use .equals() for objects! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{j as T,k as a,A as b,O as c,R as d};
