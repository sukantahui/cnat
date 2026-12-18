import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as s}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 006_004: Wildcards & The PECS Principle\r
 * Topic 0: The Limitation of Invariant Generics: Why List<Object> Cannot Accept List<String>\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class GenericsInvarianceLimitationDemo {\r
\r
    // Method accepting List<Object>:\r
    public static void printObjectList(List<Object> list) {\r
        for (Object obj : list) {\r
            System.out.println("  Item: " + obj);\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: GENERICS INVARIANCE LIMITATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentNames = new ArrayList<>();\r
        studentNames.add("Swadeep Paul");\r
        studentNames.add("Tuhina Das");\r
\r
        // printObjectList(studentNames); // COMPILATION ERROR: List<String> is NOT a subtype of List<Object>!\r
\r
        System.out.println(">>> 1. WHY List<String> IS NOT A SUBTYPE OF List<Object> (INVARIANCE):");\r
        System.out.println("  - Even though 'String extends Object', 'List<String>' DOES NOT extend 'List<Object>'.");\r
        System.out.println("  - If Java allowed this, you could write: 'list.add(100);' into what is actually a List<String>!");\r
        System.out.println("  - That would cause a catastrophic ClassCastException when reading from studentNames!");\r
\r
        System.out.println("\\n>>> 2. HOW JAVA GUARANTEES TYPE SAFETY VIA INVARIANCE:");\r
        System.out.println("  - Generics are INVARIANT by default to prevent heap corruption.");\r
        System.out.println("  - To allow polymorphic collections safely, Java introduced WILDCARDS (List<?>)!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_004: Wildcards & The PECS Principle\r
Topic 0: Generics Invariance Limitation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. GENERICS INVARIANCE:\r
   - 'List<String>' is NOT a subtype of 'List<Object>'.\r
   - Prevents inserting wrong types into specialized collections.\r
   - Eliminates runtime ClassCastException risks.\r
   - Solution for polymorphism: Wildcards ('List<?>', 'List<? extends T>').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"Why does passing a 'List<String>' to a method expecting 'List<Object>' cause a compilation error in Java?",shortAnswer:"In Java, generic types are 'Invariant'. Although 'String' is a subtype of 'Object', 'List<String>' is NOT a subtype of 'List<Object>'. If the compiler allowed this assignment, code could insert an Integer or Date into the 'List<Object>' reference ('list.add(123)'), corrupting the underlying 'List<String>' and causing fatal runtime ClassCastExceptions.",explanation:"Invariance is the core defense mechanism preserving compile-time type safety.",hint:"Generics are invariant; allowing List<String> as List<Object> would permit adding non-Strings.",level:"Intermediate",codeExample:"// List<Object> list = new ArrayList<String>(); // Compilation Error!"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_004 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Invariance Theory"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Limitation of Invariant Generics: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"List<Object>"})," vs ",e.jsx("code",{className:"text-sky-400 font-mono",children:"List<String>"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Discover generic invariance fundamentals: understanding why Java prohibits subtyping between parameterized collections to prevent runtime heap corruption."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"GenericsInvarianceLimitationDemo.java",highlightLines:[7,10,13,14,23,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Invariance FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 006_004 Topic 0: Generics Invariance",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_004_topic0_generics_invariance_note.txt"})}),e.jsx(s,{note:"Remember this rule forever: 'String IS AN Object', but 'List<String> IS NOT A List<Object>'! If Java allowed it, anyone could slip an Integer into your List of Strings! That's why we need Wildcards! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 006_004: Wildcards & The PECS Principle\r
 * Topic 1: Introduction to the Wildcard Symbol (?): Representing an Unknown Type\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.List;\r
\r
public class WildcardSymbolIntroductionDemo {\r
\r
    // Method accepting a List of UNKNOWN TYPE (List<?>):\r
    public static void printAnyCollection(List<?> list) {\r
        System.out.print("  List size [" + list.size() + "]: ");\r
        for (Object element : list) { // Elements can always be safely read as Object!\r
            System.out.print(element + " ");\r
        }\r
        System.out.println();\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE WILDCARD SYMBOL (?) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> studentNames = List.of("Swadeep", "Tuhina", "Abhronila");\r
        List<Integer> rollNumbers = List.of(101, 102, 103, 104);\r
        List<Double> examScores = List.of(98.5, 99.0, 94.75);\r
\r
        System.out.println(">>> 1. Invoking printAnyCollection(List<?>) across Diverse Types:");\r
        printAnyCollection(studentNames);\r
        printAnyCollection(rollNumbers);\r
        printAnyCollection(examScores);\r
\r
        System.out.println("\\n>>> WHAT DOES THE WILDCARD '?' MEAN?");\r
        System.out.println("  1. The question mark '?' represents an 'Unknown Type'.");\r
        System.out.println("  2. 'List<?>' is the supertype of ALL parameterized lists ('List<String>', 'List<Integer>', etc.).");\r
        System.out.println("  3. Read-Safe: Any item read from 'List<?>' is guaranteed to be an instance of 'java.lang.Object'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_004: Wildcards & The PECS Principle\r
Topic 1: The Wildcard Symbol (?)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WILDCARD ESSENTIALS:\r
   - '?' = Unknown type.\r
   - 'List<?>' is the parent supertype of all 'List<T>'.\r
   - Safely read items as 'java.lang.Object'.\r
   - Enables read-only polymorphic collection processing.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What does the question mark '?' wildcard symbol represent in Java Generics?",shortAnswer:"The question mark '?' is the Wildcard symbol representing an 'Unknown Type'. In 'List<?>', it denotes a list whose exact element type is unknown at compile time. 'List<?>' acts as the common universal supertype for all generic lists (such as List<String>, List<Integer>, List<Date>), allowing generic polymorphic collection passing.",explanation:"Re-establishes polymorphism for generic collections.",hint:"Represents an unknown type, acting as the universal supertype for all generic collections.",level:"Beginner",codeExample:"public static void print(List<?> list) { ... } // Accepts any generic list"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_004 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Wildcard Symbol"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Introduction to the Wildcard Symbol (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"?"}),"): Unknown Type Representation"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Restore collection polymorphism: utilizing the ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"?"})," wildcard to accept any parameterized list and inspect elements safely as Java Objects."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:d,title:"WildcardSymbolIntroductionDemo.java",highlightLines:[7,10,13,14,15,23,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Wildcard FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:c,title:"Module 006_004 Topic 1: Wildcard Symbol (?)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_004_topic1_wildcard_symbol_intro_note.txt"})}),e.jsx(s,{note:"The wildcard '?' is like a blank wildcard in a card game! It says 'I don't know or care what type is inside this list, I will treat them all respectfully as Objects!' — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 006_004: Wildcards & The PECS Principle\r
 * Topic 2: The 3 Types of Wildcards: Unbounded, Upper Bounded & Lower Bounded Taxonomy\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.List;\r
\r
public class ThreeWildcardTypesTaxonomyDemo {\r
\r
    // 1. UNBOUNDED WILDCARD: Accepts ANY list:\r
    public static void processUnbounded(List<?> list) {\r
        System.out.println("  1. Unbounded (List<?>): Size=" + list.size());\r
    }\r
\r
    // 2. UPPER BOUNDED WILDCARD (Covariance): Accepts Number & all subtypes (Integer, Double, Long):\r
    public static void processUpperBounded(List<? extends Number> list) {\r
        double sum = 0;\r
        for (Number n : list) sum += n.doubleValue();\r
        System.out.printf("  2. Upper Bounded (List<? extends Number>): Sum=%.2f%n", sum);\r
    }\r
\r
    // 3. LOWER BOUNDED WILDCARD (Contravariance): Accepts Integer & all supertypes (Number, Object):\r
    public static void processLowerBounded(List<? super Integer> list) {\r
        list.add(999); // WRITE-SAFE: Adding Integer is 100% legal!\r
        System.out.println("  3. Lower Bounded (List<? super Integer>): Injected 999 successfully.");\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: THE 3 TYPES OF WILDCARDS TAXONOMY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> names = List.of("Swadeep", "Tuhina");\r
        List<Double> doubles = List.of(10.5, 20.5, 30.0);\r
\r
        System.out.println(">>> Executing the 3 Wildcard Types:");\r
        processUnbounded(names);\r
        processUpperBounded(doubles);\r
\r
        System.out.println("\\n>>> THE 3 WILDCARD FLAVORS AT A GLANCE:");\r
        System.out.println("+-------------------+-----------------------------+------------------------------------+");\r
        System.out.println("| Wildcard Type     | Syntax                      | Semantic Meaning                   |");\r
        System.out.println("+-------------------+-----------------------------+------------------------------------+");\r
        System.out.println("| Unbounded         | List<?>                     | Any unknown type                   |");\r
        System.out.println("| Upper Bounded     | List<? extends T>           | T or any subtype of T (Covariant)  |");\r
        System.out.println("| Lower Bounded     | List<? super T>             | T or any supertype of T (Contravariant)|");\r
        System.out.println("+-------------------+-----------------------------+------------------------------------+");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_004: Wildcards & The PECS Principle\r
Topic 2: 3 Types of Wildcards\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 3 WILDCARD TYPES:\r
   - 'List<?>': Unbounded.\r
   - 'List<? extends T>': Upper bounded (T and subtypes).\r
   - 'List<? super T>': Lower bounded (T and supertypes).\r
   - Enables covariance and contravariance in Java collections.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What are the 3 distinct types of wildcards supported in Java Generics?",shortAnswer:"1. 'Unbounded Wildcard' ('List<?>'): represents any unknown type. 2. 'Upper Bounded Wildcard' ('List<? extends T>'): represents 'T' or any subtype of 'T' (Covariance). 3. 'Lower Bounded Wildcard' ('List<? super T>'): represents 'T' or any supertype of 'T' (Contravariance).",explanation:"Complete taxonomy forming the basis of the PECS principle.",hint:"Unbounded (<?>), Upper Bounded (<? extends T>), and Lower Bounded (<? super T>).",level:"Beginner",codeExample:"List<?> a; List<? extends Number> b; List<? super Integer> c;"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_004 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Wildcard Taxonomy"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"The 3 Types of Wildcards: Unbounded, Upper Bounded & Lower Bounded"}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master generic variance: categorizing wildcards into Unbounded (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"<?>"}),"), Covariant Upper Bounded (",e.jsx("code",{className:"text-sky-300 font-mono",children:"<? extends T>"}),"), and Contravariant Lower Bounded (",e.jsx("code",{className:"text-purple-300 font-mono",children:"<? super T>"}),")."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"ThreeWildcardTypesTaxonomyDemo.java",highlightLines:[7,10,13,14,18,19,20,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Wildcard Taxonomy FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 006_004 Topic 2: 3 Types of Wildcards",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_004_topic2_three_types_of_wildcards_note.txt"})}),e.jsx(s,{note:"Mastering these 3 wildcard variations—Unbounded, 'extends' for reading, and 'super' for writing—is what separates a beginner Java programmer from an expert enterprise architect! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 006_004: Wildcards & The PECS Principle\r
 * Topic 3: 1. Unbounded Wildcard (List<?>): Universal Subtyping & Read-Only Semantics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class UnboundedWildcardReadOnlyDemo {\r
\r
    public static void inspectElements(List<?> list) {\r
        System.out.println("  >>> Inspecting List<?> of size: " + list.size());\r
        for (Object item : list) {\r
            System.out.println("    Element: " + item + " (Type: " + item.getClass().getSimpleName() + ")");\r
        }\r
\r
        // WRITE RESTRICTION WITH UNBOUNDED WILDCARDS:\r
        // list.add("Hello"); // COMPILE ERROR: Cannot add String to List<?>!\r
        // list.add(100);     // COMPILE ERROR: Cannot add Integer to List<?>!\r
        list.add(null);       // LEGAL: 'null' is the ONLY value allowed to be added to List<?>, because null belongs to all types!\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: UNBOUNDED WILDCARD (List<?>) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<String> branches = new ArrayList<>(List.of("Barrackpore", "Naihati"));\r
        inspectElements(branches);\r
\r
        System.out.println("\\n>>> CRITICAL WRITE RESTRICTION ON List<?>:");\r
        System.out.println("  - You CANNOT add any object into a 'List<?>' because the compiler does not know what type the list actually holds!");\r
        System.out.println("  - If it let you add a String to a List<?> that was actually instantiated as List<Integer>, type safety would shatter.");\r
        System.out.println("  - The only literal you can ever add to List<?> is 'null'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_004: Wildcards & The PECS Principle\r
Topic 3: Unbounded Wildcard (List<?>)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. UNBOUNDED WILDCARD RULES:\r
   - 'List<?>': universal read-only supertype.\r
   - Elements can be read safely as 'Object'.\r
   - CANNOT add any objects (compile error).\r
   - 'list.add(null)' is the ONLY allowed insertion.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,L=[{question:`Why does calling 'list.add("hello")' on a variable of type 'List<?>' fail compilation, while 'list.add(null)' compiles successfully?`,shortAnswer:"Because '?' represents an unknown type. If 'list' was passed a 'List<Integer>', adding a String would corrupt the list. Therefore, the compiler prohibits adding ANY object reference to 'List<?>'. The literal 'null' is the sole exception because 'null' represents the absence of a value and is a valid member of all reference types in Java.",explanation:"Fundamental type-safety invariant of unbounded wildcards.",hint:"Compiler doesn't know the exact type so it blocks all object insertions; only 'null' is permitted.",level:"Intermediate",codeExample:"List<?> list = new ArrayList<Integer>(); list.add(null); // OK; list.add(10); // COMPILE ERROR"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_004 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Unbounded Wildcard"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Unbounded Wildcard (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"List<?>"}),"): Universal Subtyping & Read-Only Rules"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand wildcard write restrictions: discovering why ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"List<?>"})," permits reading elements as Objects but blocks all insertions except literal ",e.jsx("code",{className:"text-rose-400 font-mono",children:"null"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"UnboundedWildcardReadOnlyDemo.java",highlightLines:[7,10,13,14,15,20,21,22]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Unbounded Wildcard FAQs",questions:L})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 006_004 Topic 3: Unbounded Wildcard",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_004_topic3_unbounded_wildcard_note.txt"})}),e.jsx(s,{note:"If someone hands you a box labeled 'Unknown Contents' (List<?>), you are allowed to look inside (read), but you aren't allowed to put anything in (write), because you might put an apple into an electronics box! Only null is allowed! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 006_004: Wildcards & The PECS Principle\r
 * Topic 4: Upper Bounded Wildcard (List<? extends Number>): Covariance & Read Mechanics\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.generics;\r
\r
import java.util.List;\r
\r
public class UpperBoundedWildcardCovarianceDemo {\r
\r
    // Upper Bounded Wildcard Method (Covariance):\r
    // Accepts List<Number>, List<Integer>, List<Double>, List<Long>, etc.\r
    public static double sumOfList(List<? extends Number> numbers) {\r
        double sum = 0.0;\r
        for (Number num : numbers) { // READ-SAFE: Elements are guaranteed to be at least a Number!\r
            sum += num.doubleValue();\r
        }\r
        return sum;\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: UPPER BOUNDED WILDCARD (List<? extends Number>) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        List<Integer> studentRolls = List.of(101, 102, 103, 104);\r
        List<Double> tuitionFees = List.of(8500.50, 9200.75, 9800.00);\r
        List<Long> accessTimestamps = List.of(100000L, 200000L, 300000L);\r
\r
        System.out.println(">>> 1. Executing sumOfList across Covariant Collections:");\r
        System.out.printf("  Sum of Integer Rolls      : %.1f%n", sumOfList(studentRolls));\r
        System.out.printf("  Sum of Tuition Fees       : ₹%.2f%n", sumOfList(tuitionFees));\r
        System.out.printf("  Sum of Access Timestamps  : %.1f%n", sumOfList(accessTimestamps));\r
\r
        System.out.println("\\n>>> WHAT IS COVARIANCE IN GENERICS?");\r
        System.out.println("  1. 'List<? extends Number>' creates a COVARIANT subtyping relationship.");\r
        System.out.println("  2. 'List<Integer>' IS considered a subtype of 'List<? extends Number>'!");\r
        System.out.println("  3. Read-Safe as Number, but WRITE-RESTRICTED (you cannot add numbers into it).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 006_004: Wildcards & The PECS Principle\r
Topic 4: Upper Bounded Wildcard (Covariance)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. UPPER BOUNDED WILDCARD (COVARIANCE):\r
   - 'List<? extends Number>': accepts Number and any subtype.\r
   - Elements can be read safely as 'Number'.\r
   - Acts as a DATA PRODUCER.\r
   - Cannot add elements (except null) to preserve type invariants.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,N=[{question:"What subtyping relationship does 'List<? extends Number>' establish (Covariance vs Contravariance), and what type can you safely read from it?",shortAnswer:"'List<? extends Number>' establishes a 'Covariant' relationship, allowing 'List<Integer>', 'List<Double>', or any subtype list to be assigned to it. You can safely READ elements from it as 'Number' (or 'Object'), but you CANNOT write/add elements into it because the compiler does not know the exact concrete subtype.",explanation:"Core producer role in Joshua Bloch's PECS principle.",hint:"Establishes Covariance; elements can be read safely as Number.",level:"Intermediate",codeExample:"List<? extends Number> list = new ArrayList<Integer>(); Number n = list.get(0); // Valid read"}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 006_004 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Covariant Wildcards"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Upper Bounded Wildcard (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"List<? extends Number>"}),"): Covariance"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Implement covariant collection reading: accepting parameterized subtypes with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"<? extends T>"})," and accessing member methods safely as supertypes."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"UpperBoundedWildcardCovarianceDemo.java",highlightLines:[7,10,14,15,16,25,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Upper Bounded Wildcards FAQs",questions:N})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:f,title:"Module 006_004 Topic 4: Upper Bounded Wildcard",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"006_004_topic4_upper_bounded_wildcard_note.txt"})}),e.jsx(s,{note:"'List<? extends Number>' lets you accept a List of Integers, Doubles, or Longs all in one method! You can read numbers out of it freely, making it the perfect data PRODUCER! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{E as T,C as a,w as b,O as c,R as d};
