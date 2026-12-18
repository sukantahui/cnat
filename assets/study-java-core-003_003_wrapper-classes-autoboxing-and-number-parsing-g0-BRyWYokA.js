import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 003_003: Wrapper Classes, Autoboxing & Number Parsing\r
 * Topic 0: Why Wrapper Classes Exist: Collections Compatibility & Null Support\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.wrappers;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class WhyWrapperClassesExistDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHY WRAPPER CLASSES EXIST - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> The 3 Fundamental Reasons Java Has Wrapper Classes:");\r
        System.out.println();\r
        System.out.println("  1. COLLECTIONS FRAMEWORK COMPATIBILITY:");\r
        System.out.println("     Java Collections (List, Set, Map) can ONLY hold Objects, NOT primitives!");\r
        System.out.println("     - 'List<int> list'      -> ILLEGAL / COMPILE ERROR!");\r
        System.out.println("     - 'List<Integer> list'  -> VALID & STANDARD!");\r
\r
        List<Integer> rollNumbers = new ArrayList<>();\r
        rollNumbers.add(101);\r
        rollNumbers.add(102);\r
        System.out.println("     Enrolled Roll Numbers in List<Integer>: " + rollNumbers);\r
\r
        System.out.println();\r
        System.out.println("  2. NULL REPRESENTATION IN ENTERPRISE DATABASES:");\r
        System.out.println("     A primitive 'int' defaults to 0 (cannot be null).");\r
        System.out.println("     An 'Integer' can be NULL, representing an unassigned database column!");\r
\r
        Integer unassignedExamScore = null; // Represents missing/unattempted test\r
        System.out.println("     Unassigned Exam Score: " + unassignedExamScore);\r
\r
        System.out.println();\r
        System.out.println("  3. RICH UTILITY METHODS & PARSING:");\r
        System.out.println("     Integer.parseInt("42"), Double.MAX_VALUE, Integer.toBinaryString(255).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_003: Wrapper Classes & Autoboxing\r
Topic 0: Why Wrapper Classes Exist\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WRAPPER CLASS REASONS:\r
   - Collections / Generics only store Objects ('List<Integer>').\r
   - Support 'null' for optional database columns and forms.\r
   - Supply static parsing utilities (parseInt, parseDouble).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What are the 3 primary reasons why Java provides Wrapper Classes for primitives?",shortAnswer:"1. Collections Framework compatibility (generics require Objects like 'List<Integer>', not 'List<int>'). 2. Null representation (useful for database columns and uninitialized DTO fields). 3. Utility methods (parsing, binary conversion, MIN/MAX constants).",explanation:"Wrapper classes bridge the gap between high-performance primitives and object polymorphism.",hint:"Collections require objects, allows nulls in DB fields, and provides conversion utilities.",level:"Beginner",codeExample:"List<Integer> numbers = new ArrayList<>(); // Primitives not allowed in generics"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_003 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Type System Bridge"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Why Wrapper Classes Exist: Collections Compatibility & Null Support"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Discover why Java provides object wrappers for all eight primitive types: bridging primitives with Collections, representing SQL ",e.jsx("code",{className:"text-amber-400 font-mono",children:"NULL"}),", and providing parsing utilities."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"WhyWrapperClassesExistDemo.java",highlightLines:[7,18,19,26,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Wrapper Classes FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 003_003 Topic 0: Why Wrapper Classes Exist",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_003_topic0_why_wrappers_note.txt"})}),e.jsx(a,{note:"If a student skipped an exam, an int score defaults to 0, which looks like a failing grade! An Integer can be null, accurately recording that the test was never attempted. — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_003: Wrapper Classes, Autoboxing & Number Parsing\r
 * Topic 1: The 8 Wrapper Classes Corresponding to 8 Primitives\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.wrappers;\r
\r
public class EightWrapperClassesMappingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE 8 WRAPPER CLASSES MAPPING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("+-------------+---------------------+------------+----------------------+");\r
        System.out.println("| Primitive   | Wrapper Class       | Size (RAM) | Default Value        |");\r
        System.out.println("+-------------+---------------------+------------+----------------------+");\r
        System.out.println("| byte        | java.lang.Byte      | 8 bits     | (byte) 0             |");\r
        System.out.println("| short       | java.lang.Short     | 16 bits    | (short) 0            |");\r
        System.out.println("| int         | java.lang.Integer   | 32 bits    | 0                    |");\r
        System.out.println("| long        | java.lang.Long      | 64 bits    | 0L                   |");\r
        System.out.println("| float       | java.lang.Float     | 32 bits    | 0.0f                 |");\r
        System.out.println("| double      | java.lang.Double    | 64 bits    | 0.0d                 |");\r
        System.out.println("| char        | java.lang.Character | 16 bits    | '\\\\u0000'             |");\r
        System.out.println("| boolean     | java.lang.Boolean   | 1 bit JVM  | false                |");\r
        System.out.println("+-------------+---------------------+------------+----------------------+");\r
\r
        System.out.println("\\n>>> Notice the exact naming spelling difference:");\r
        System.out.println("  - 'int'  -> 'Integer'   (NOT 'Int')");\r
        System.out.println("  - 'char' -> 'Character' (NOT 'Char')");\r
        System.out.println("  - All 8 Wrapper classes are IMMUTABLE and marked FINAL!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_003: Wrapper Classes & Autoboxing\r
Topic 1: 8 Wrapper Classes Mapping\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 8 WRAPPERS:\r
   - byte    → Byte\r
   - short   → Short\r
   - int     → Integer\r
   - long    → Long\r
   - float   → Float\r
   - double  → Double\r
   - char    → Character\r
   - boolean → Boolean\r
   - All are 'public final class' and immutable.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,d=[{question:"Which two primitive types do not have wrapper classes named simply with their capitalized primitive name?",shortAnswer:"'int' maps to 'Integer' (not Int), and 'char' maps to 'Character' (not Char). The other six simply capitalize the primitive name (Byte, Short, Long, Float, Double, Boolean).",explanation:"All 8 wrapper classes are immutable and declared 'final'.",hint:"int → Integer and char → Character.",level:"Beginner",codeExample:"Integer i = 10; Character c = 'A';"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_003 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Type Mapping"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"The 8 Wrapper Classes Matching 8 Primitives"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the exact one-to-one mapping across all 8 Java primitive types and their corresponding immutable, ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"final"})," wrapper classes."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"EightWrapperClassesMappingDemo.java",highlightLines:[7,14,15,16,17,18,19,20,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"8 Wrapper Classes FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:p,title:"Module 003_003 Topic 1: 8 Wrapper Classes",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_003_topic1_wrapper_mapping_note.txt"})}),e.jsx(a,{note:"Remember: All 8 wrapper classes are final and immutable! Once an Integer holds 100, its internal value can never be modified. — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 003_003: Wrapper Classes, Autoboxing & Number Parsing\r
 * Topic 2: Inheritance Hierarchy: java.lang.Number Superclass vs Character & Boolean\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.wrappers;\r
\r
public class WrapperInheritanceHierarchyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: WRAPPER CLASS INHERITANCE HIERARCHY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. The java.lang.Number Abstract Hierarchy:");\r
        System.out.println("  Object -> Number (abstract)");\r
        System.out.println("              ├── Byte");\r
        System.out.println("              ├── Short");\r
        System.out.println("              ├── Integer");\r
        System.out.println("              ├── Long");\r
        System.out.println("              ├── Float");\r
        System.out.println("              ├── Double");\r
        System.out.println("              ├── BigInteger (math)");\r
        System.out.println("              └── BigDecimal (math)");\r
\r
        System.out.println("\\n>>> 2. Non-Numeric Wrappers (Direct descendants of Object):");\r
        System.out.println("  Object -> Character");\r
        System.out.println("  Object -> Boolean");\r
\r
        System.out.println("\\n>>> 3. Universal Number Extraction Methods in java.lang.Number:");\r
        Number numRef = Integer.valueOf(42); // Polymorphic reference!\r
        System.out.println("  numRef.intValue()    : " + numRef.intValue());\r
        System.out.println("  numRef.doubleValue() : " + numRef.doubleValue());\r
        System.out.println("  numRef.byteValue()   : " + numRef.byteValue());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_003: Wrapper Classes & Autoboxing\r
Topic 2: Wrapper Class Inheritance Hierarchy\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HIERARCHY STRUCTURE:\r
   - 'Object' → 'Number' (abstract) → Byte, Short, Integer, Long, Float, Double.\r
   - 'Object' → Character.\r
   - 'Object' → Boolean.\r
   - 'Number' provides: 'intValue()', 'doubleValue()', 'longValue()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What is the common abstract superclass of the 6 numeric wrapper classes in Java?",shortAnswer:"'java.lang.Number'. The 6 numeric wrappers (Byte, Short, Integer, Long, Float, Double) as well as BigInteger and BigDecimal extend Number. Character and Boolean directly extend java.lang.Object.",explanation:"Number declares abstract casting methods: intValue(), doubleValue(), longValue(), floatValue(), byteValue(), shortValue().",hint:"java.lang.Number is the superclass of numeric wrappers.",level:"Intermediate",codeExample:"Number n = 42; double d = n.doubleValue();"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_003 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Class Hierarchy"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Inheritance Hierarchy: ",e.jsx("code",{className:"text-indigo-400 font-mono",children:"java.lang.Number"})," Superclass vs ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Character"})," & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Boolean"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand the OOP architecture of wrapper types: why numeric wrappers inherit from abstract ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"Number"})," while ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Character"})," and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Boolean"})," extend ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Object"})," directly."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"WrapperInheritanceHierarchyDemo.java",highlightLines:[7,14,15,16,23,27,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Wrapper Hierarchy FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 003_003 Topic 2: Wrapper Hierarchy",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_003_topic2_wrapper_hierarchy_note.txt"})}),e.jsx(a,{note:"Notice that Number allows polymorphic numeric conversion: you can hold any Integer or Double in a Number reference and call .doubleValue() on it! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 003_003: Wrapper Classes, Autoboxing & Number Parsing\r
 * Topic 3: Autoboxing: Automatic Primitive to Wrapper Object Conversion\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.wrappers;\r
\r
public class AutoboxingFoundationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: AUTOBOXING FOUNDATIONS (JAVA 5+) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        int primitiveAge = 22;\r
\r
        // 1. Explicit Boxing (Legacy Java 1.4 syntax - Deprecated constructor!):\r
        // Integer legacyBoxed = new Integer(primitiveAge); // DON'T USE!\r
\r
        // 2. Modern AUTOBOXING (Introduced in Java 5):\r
        // Compiler automatically converts primitive 'int' into 'Integer' object!\r
        Integer modernBoxed = primitiveAge;\r
\r
        System.out.println(">>> 1. Autoboxed Variable State:");\r
        System.out.println("  primitiveAge : " + primitiveAge + " (int on Stack)");\r
        System.out.println("  modernBoxed  : " + modernBoxed + " (Integer on Heap)");\r
\r
        System.out.println("\\n>>> 2. What the Java Compiler Actually Generates in Bytecode:");\r
        System.out.println("  Source Code : Integer x = 42;");\r
        System.out.println("  Bytecode    : Integer x = Integer.valueOf(42);");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_003: Wrapper Classes & Autoboxing\r
Topic 3: Autoboxing Foundations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. AUTOBOXING MECHANICS:\r
   - Introduced in Java 5.\r
   - Primitive → Wrapper object automatically.\r
   - Bytecode translation: 'Integer.valueOf(primitive)'.\r
   - Eliminates deprecated 'new Integer(n)' constructors.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"What is Autoboxing in Java and how does the compiler translate it under the hood?",shortAnswer:"Autoboxing is the automatic conversion of a primitive value (e.g. 'int') into its corresponding wrapper object (e.g. 'Integer'). The compiler translates 'Integer x = 10;' into 'Integer x = Integer.valueOf(10);'.",explanation:"Introduced in Java 5 to eliminate tedious manual wrapping boilerplate.",hint:"Automatic conversion from primitive to wrapper; translated to valueOf().",level:"Beginner",codeExample:"Integer x = 50; // Compiler inserts: Integer.valueOf(50)"}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_003 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Compiler Automation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Autoboxing: Automatic Primitive to Wrapper Conversion (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"valueOf()"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how Java 5 Autoboxing simplifies coding: eliminating deprecated ",e.jsx("code",{className:"text-rose-400 font-mono",children:"new Integer()"})," constructors and automating ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Integer.valueOf()"})," bytecode generation."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"AutoboxingFoundationsDemo.java",highlightLines:[7,13,18,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Autoboxing FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 003_003 Topic 3: Autoboxing Foundations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_003_topic3_autoboxing_note.txt"})}),e.jsx(a,{note:"Before Java 5, programmers had to write 'new Integer(10)' manually every time they put a number in an ArrayList. Today, Java automatically boxes primitives for you via Integer.valueOf()! — Sukanta Hui"})]})}const B=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 003_003: Wrapper Classes, Autoboxing & Number Parsing\r
 * Topic 4: Unboxing: Automatic Conversion of Wrapper Object to Primitive\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.wrappers;\r
\r
public class UnboxingFoundationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: UNBOXING FOUNDATIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Integer boxedScore = Integer.valueOf(95);\r
\r
        // 1. Explicit Unboxing (Pre-Java 5):\r
        int explicitScore = boxedScore.intValue();\r
\r
        // 2. Modern UNBOXING (Automatic):\r
        int modernScore = boxedScore; // Compiler automatically extracts primitive int!\r
\r
        System.out.println(">>> 1. Unboxing Results:");\r
        System.out.println("  boxedScore    : " + boxedScore + " (Integer on Heap)");\r
        System.out.println("  explicitScore : " + explicitScore + " (Extracted via intValue())");\r
        System.out.println("  modernScore   : " + modernScore + " (Auto-unboxed into primitive on Stack)");\r
\r
        // 3. Unboxing in Arithmetic Expressions:\r
        Integer a = 50;\r
        Integer b = 25;\r
        int sum = a + b; // Both 'a' and 'b' are automatically unboxed before addition!\r
        System.out.println("\\n>>> 2. Arithmetic on Wrapper Objects (Auto-unboxing):");\r
        System.out.println("  a + b = " + sum);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,N=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_003: Wrapper Classes & Autoboxing\r
Topic 4: Unboxing Foundations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. UNBOXING MECHANICS:\r
   - Wrapper Object → Primitive value.\r
   - Bytecode translation: invokes '.intValue()', '.doubleValue()', etc.\r
   - Enables direct arithmetic (+, -, *, /) on wrapper objects.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,A=[{question:"What is Unboxing in Java and what method does the compiler invoke to achieve it?",shortAnswer:"Unboxing is the automatic extraction of a primitive value from its wrapper object. For 'Integer', the compiler generates a call to 'intValue()' under the hood. For 'Double', it calls 'doubleValue()', and so on.",explanation:"Allows wrapper objects to be used directly in arithmetic calculations (+, -, *, /).",hint:"Extracts primitive from wrapper object; translated to intValue(), doubleValue(), etc.",level:"Beginner",codeExample:"int y = x; // When x is Integer, compiler inserts: int y = x.intValue();"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_003 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Type Extraction"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Unboxing: Automatic Wrapper to Primitive Conversion (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"intValue()"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand automatic primitive extraction: how the compiler translates wrapper objects in arithmetic operations using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"intValue()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"UnboxingFoundationsDemo.java",highlightLines:[7,14,17,26,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Unboxing FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:N,title:"Module 003_003 Topic 4: Unboxing Foundations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_003_topic4_unboxing_note.txt"})}),e.jsx(a,{note:"Whenever you write 'Integer a = 10; Integer b = 20; int c = a + b;', Java unboxes both Integers to primitive ints using intValue(), adds them, and stores the result! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));export{w as T,O as a,E as b,B as c,k as d};
