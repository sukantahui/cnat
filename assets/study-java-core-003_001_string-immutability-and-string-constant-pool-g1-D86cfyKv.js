import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 003_001: String Immutability & The String Constant Pool (SCP)\r
 * Topic 5: The 'intern()' Method: Manually Caching Dynamic Strings into SCP\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.strings;\r
\r
public class StringInterningMasteryDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: THE String.intern() METHOD - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Literal placed in SCP:\r
        String poolStr = "Naihati";\r
\r
        // 2. Dynamic string on regular Heap:\r
        String heapStr = new String("Naihati");\r
\r
        // 3. Calling intern() returns the canonical SCP reference:\r
        String internedStr = heapStr.intern();\r
\r
        System.out.println(">>> 1. Comparing heapStr vs poolStr with '==':");\r
        System.out.println("  heapStr == poolStr        : " + (heapStr == poolStr) + " (Distinct Heap Objects)");\r
\r
        System.out.println("\\n>>> 2. Comparing internedStr vs poolStr with '==':");\r
        System.out.println("  internedStr == poolStr    : " + (internedStr == poolStr) + " (Same Canonical SCP Object!)");\r
\r
        System.out.println("\\n>>> How intern() works under the hood:");\r
        System.out.println("  - If SCP already contains the string, intern() returns the pooled reference.");\r
        System.out.println("  - If SCP does NOT contain it, intern() adds it to SCP and returns that reference.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_001: String Immutability & String Constant Pool\r
Topic 5: The intern() Method\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. 'String.intern()' RULES:\r
   - Returns a canonical reference from the String Constant Pool.\r
   - 's.intern() == "literal"' evaluates to 'true'.\r
   - Used for deduplicating massive datasets read from files or databases.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What does the 'String.intern()' native method do in Java?",shortAnswer:"The 'intern()' method returns the canonical representation of the string from the String Constant Pool (SCP). If the string exists in SCP, its pool reference is returned; otherwise, the string is added to SCP and returned.",explanation:"Allows converting dynamically computed heap strings into shared pooled instances for memory optimization.",hint:"Returns the canonical pooled reference from SCP.",level:"Intermediate",codeExample:"String s2 = s1.intern(); // s2 points directly to SCP"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Pool Interning"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-purple-400 font-mono",children:"intern()"})," Method: Caching Dynamic Strings into SCP"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how ",e.jsx("code",{className:"text-purple-300 font-mono",children:"String.intern()"})," queries and registers strings into the String Constant Pool: deduplicating dynamic runtime data and enabling lightning-fast reference comparisons."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"StringInterningMasteryDemo.java",highlightLines:[7,15,18,21,24,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"intern() FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 003_001 Topic 5: String.intern() Method",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic5_intern_note.txt"})}),e.jsx(a,{note:"If you are parsing a huge CSV file with 1 million records where the city is repeated over and over, calling city.intern() deduplicates the strings in RAM and saves hundreds of megabytes! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_001: String Immutability & The String Constant Pool (SCP)\r
 * Topic 6: Comparing Strings: '==' Reference Equality vs '.equals()' Content Equality\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.strings;\r
\r
public class StringEqualsVsOperatorDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: '==' VS 'equals()' FOR STRINGS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String str1 = "Shyamnagar";\r
        String str2 = "Shyamnagar";\r
        String str3 = new String("Shyamnagar");\r
        String str4 = "Shyam" + "nagar"; // Compile-time constant expression evaluates to "Shyamnagar" in SCP!\r
\r
        System.out.println(">>> 1. Comparing References with '==' (Memory Address):");\r
        System.out.println("  str1 == str2 : " + (str1 == str2) + " (Both point to same SCP literal)");\r
        System.out.println("  str1 == str3 : " + (str1 == str3) + " (str3 is separate Heap instance)");\r
        System.out.println("  str1 == str4 : " + (str1 == str4) + " (Compiler folded constant literal into SCP)");\r
\r
        System.out.println("\\n>>> 2. Comparing Character Values with '.equals()':");\r
        System.out.println("  str1.equals(str3) : " + str1.equals(str3) + " (TRUE: Identical character sequence)");\r
\r
        System.out.println("\\n>>> GOLDEN RULE: ALWAYS compare Strings with '.equals()', NEVER with '=='!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_001: String Immutability & String Constant Pool\r
Topic 6: '==' vs equals() for Strings\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STRING EQUALITY RULES:\r
   - '=='       : Reference identity (Do they point to the exact same RAM address?).\r
   - '.equals()': Semantic content equality (Are the characters identical?).\r
   - Compile-time constants ('"a" + "b"') are folded by javac into SCP.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Why should you always use '.equals()' instead of '==' when comparing Strings in Java?",shortAnswer:"'==' checks if both string variables point to the exact same memory address on the Heap. '.equals()' compares the actual characters inside the strings. Using '==' will fail when comparing strings loaded from files, scanners, or 'new String()' constructors.",explanation:"Using '==' for string comparisons is the #1 cause of bugs in beginner Java code.",hint:"'==' compares memory addresses; .equals() compares character contents.",level:"Beginner",codeExample:'if ("admin".equals(inputRole)) { /* Safe & correct */ }'}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Cardinal Equality Law"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Comparing Strings: Reference Identity (",e.jsx("code",{className:"text-rose-400 font-mono",children:"=="}),") vs Content Equality (",e.jsx("code",{className:"text-emerald-400 font-mono",children:".equals()"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the cardinal law of String comparisons: compiler constant folding, literal pooling, and why ",e.jsx("code",{className:"text-rose-300 font-mono",children:"=="})," produces catastrophic false negatives on dynamic strings."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"StringEqualsVsOperatorDemo.java",highlightLines:[7,15,16,17,18,22,23,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"String Comparison FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 003_001 Topic 6: String == vs equals()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic6_string_equals_note.txt"})}),e.jsx(a,{note:"If you take input from a Scanner or web form and compare it with 'name == Swadeep', it will ALWAYS return false! Always use 'Swadeep'.equals(name) to avoid null pointers and bugs. — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 003_001: String Immutability & The String Constant Pool (SCP)\r
 * Topic 7: Case-Insensitive Comparisons: equalsIgnoreCase(), compareTo(), compareToIgnoreCase()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.strings;\r
\r
public class StringComparisonMethodsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: CASE-INSENSITIVE & LEXICOGRAPHICAL COMPARISON - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String hubA = "Barrackpore";\r
        String hubB = "barrackpore";\r
        String hubC = "Ichapur";\r
\r
        System.out.println(">>> 1. Case-Insensitive Equality:");\r
        System.out.println("  hubA.equals(hubB)               : " + hubA.equals(hubB) + " (Case Sensitive)");\r
        System.out.println("  hubA.equalsIgnoreCase(hubB)     : " + hubA.equalsIgnoreCase(hubB) + " (Ignores Case)");\r
\r
        System.out.println("\\n>>> 2. Lexicographical Ordering (compareTo):");\r
        System.out.println("  hubA.compareTo(hubC)            : " + hubA.compareTo(hubC) + " ('B' comes before 'I' -> Negative)");\r
        System.out.println("  hubC.compareTo(hubA)            : " + hubC.compareTo(hubA) + " ('I' comes after 'B' -> Positive)");\r
        System.out.println("  hubA.compareToIgnoreCase(hubB)  : " + hubA.compareToIgnoreCase(hubB) + " (0 = Alphabetically Identical)");\r
\r
        System.out.println("\\n>>> Return Value Contract of compareTo():");\r
        System.out.println("  - Returns < 0 : This string comes BEFORE the argument string alphabetically.");\r
        System.out.println("  - Returns = 0 : Both strings are equal.");\r
        System.out.println("  - Returns > 0 : This string comes AFTER the argument string alphabetically.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_001: String Immutability & String Constant Pool\r
Topic 7: Case-Insensitive & Lexicographical Comparison\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COMPARISON METHODS:\r
   - 'equalsIgnoreCase(str)'     : Returns true/false ignoring uppercase/lowercase.\r
   - 'compareTo(str)'            : Returns negative, 0, or positive (Unicode diff).\r
   - 'compareToIgnoreCase(str)'  : Alphabetical sort comparison ignoring case.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"What does the 'compareTo(String anotherString)' method return in Java?",shortAnswer:"It returns an integer: negative (< 0) if this string lexicographically precedes the argument, zero (0) if they are equal, and positive (> 0) if this string follows the argument. 'compareToIgnoreCase()' performs the same check ignoring case.",explanation:"Powers sorting algorithms in Collections.sort() and Arrays.sort().",hint:"Returns < 0 for before, 0 for equal, > 0 for after.",level:"Beginner",codeExample:'int diff = "Apple".compareTo("Banana"); // Returns negative number'}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Lexicographical Sorting"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Case-Insensitive Comparisons: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"equalsIgnoreCase()"})," & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"compareTo()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how to perform case-agnostic equality tests and alphabetical sorting comparisons using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"compareTo()"})," and Unicode code-point differences."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"StringComparisonMethodsDemo.java",highlightLines:[7,14,15,16,20,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Lexicographical Comparison FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 003_001 Topic 7: String Comparisons",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic7_comparison_methods_note.txt"})}),e.jsx(a,{note:"When sorting student names alphabetically in our Barrackpore portal, Collections.sort() uses compareTo() under the hood. Negative means 'comes before', zero means 'equal', and positive means 'comes after'! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 003_001: String Immutability & The String Constant Pool (SCP)\r
 * Topic 8: Core String Inspection Methods: length(), isEmpty(), isBlank(), charAt(), indexOf(), contains()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.strings;\r
\r
public class StringInspectionMethodsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: CORE STRING INSPECTION METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String str = "Coder & AccoTax Barrackpore";\r
\r
        System.out.println(">>> 1. String Inspection Operations on: "" + str + """);\r
        System.out.println("  str.length()                 : " + str.length() + " chars");\r
        System.out.println("  str.charAt(0)                : '" + str.charAt(0) + "'");\r
        System.out.println("  str.indexOf("AccoTax")        : Index " + str.indexOf("AccoTax"));\r
        System.out.println("  str.contains("Barrackpore")  : " + str.contains("Barrackpore"));\r
        System.out.println("  str.startsWith("Coder")      : " + str.startsWith("Coder"));\r
        System.out.println("  str.endsWith("pore")         : " + str.endsWith("pore"));\r
\r
        System.out.println("\\n>>> 2. isEmpty() vs isBlank() (Java 11+ Distinction):");\r
        String emptyStr = "";\r
        String whitespaceStr = "   \\t\\n  ";\r
\r
        System.out.println("  emptyStr.isEmpty()           : " + emptyStr.isEmpty() + " (length == 0)");\r
        System.out.println("  whitespaceStr.isEmpty()      : " + whitespaceStr.isEmpty() + " (length > 0, so FALSE!)");\r
        System.out.println("  whitespaceStr.isBlank()      : " + whitespaceStr.isBlank() + " (Only whitespace, TRUE!)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_001: String Immutability & String Constant Pool\r
Topic 8: Core String Inspection Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INSPECTION METHODS:\r
   - 'length()'             : Total number of 16-bit char code units.\r
   - 'isEmpty()'            : 'length() == 0'.\r
   - 'isBlank()' (Java 11+) : True if empty or all whitespaces.\r
   - 'charAt(idx)'          : Char at index (0-indexed).\r
   - 'indexOf(sub)'         : First occurrence index (-1 if missing).\r
   - 'contains(seq)'        : True if substring is present.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What is the difference between 'String.isEmpty()' and 'String.isBlank()' (introduced in Java 11)?",shortAnswer:"'isEmpty()' returns true ONLY if 'length() == 0'. 'isBlank()' returns true if the string is empty OR contains only whitespace characters (spaces, tabs, newlines).",explanation:"'isBlank()' is essential for validating form inputs and user submissions.",hint:"isEmpty() checks length == 0; isBlank() checks if empty or all whitespaces.",level:"Beginner",codeExample:`"   ".isEmpty(); // false
"   ".isBlank(); // true`}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Core Inspection API"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Core String Inspection Methods: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"isEmpty()"})," vs ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"isBlank()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master the fundamental string interrogation toolset: character indexing, substring search with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"indexOf()"}),", and whitespace validation via Java 11 ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"isBlank()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"StringInspectionMethodsDemo.java",highlightLines:[7,14,15,16,23,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"String Inspection FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 003_001 Topic 8: String Inspection Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic8_inspection_methods_note.txt"})}),e.jsx(a,{note:"Never validate user form input with just .isEmpty()! If a student enters three spaces '   ', isEmpty() returns false, but isBlank() correctly catches it. — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Java Core Tutorial - Module 003_001: String Immutability & The String Constant Pool (SCP)\r
 * Topic 9: Core String Transformation Methods: trim(), strip() (Java 11+), repeat()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.strings;\r
\r
public class StringTransformationMethodsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: STRING TRANSFORMATION METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        String rawInput = "  \\t  Barrackpore Hub  \\n  ";\r
\r
        System.out.println(">>> 1. Case Conversions (Creates BRAND NEW Strings!):");\r
        System.out.println("  toLowerCase() : "" + "JAVA CORE".toLowerCase() + """);\r
        System.out.println("  toUpperCase() : "" + "java core".toUpperCase() + """);\r
\r
        System.out.println("\\n>>> 2. trim() vs Modern strip() (Java 11+ Unicode Aware):");\r
        System.out.println("  trim()          : "" + rawInput.trim() + "" (Strips ASCII <= 32 only)");\r
        System.out.println("  strip()         : "" + rawInput.strip() + "" (Unicode-aware whitespace removal)");\r
        System.out.println("  stripLeading()  : "" + rawInput.stripLeading() + """);\r
        System.out.println("  stripTrailing() : "" + rawInput.stripTrailing() + """);\r
\r
        System.out.println("\\n>>> 3. repeat() (Java 11+):");\r
        String stars = "*".repeat(30);\r
        System.out.println("  "*".repeat(30)  : " + stars);\r
\r
        System.out.println("\\n>>> REMINDER: Because Strings are immutable, none of these methods modify the original string!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_001: String Immutability & String Constant Pool\r
Topic 9: String Transformation Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TRANSFORMATION METHODS:\r
   - 'toLowerCase()' / 'toUpperCase()' : Generates new case string.\r
   - 'trim()'                          : Legacy ASCII whitespace strip.\r
   - 'strip()' (Java 11+)              : Unicode-aware whitespace strip.\r
   - 'stripLeading()' / 'stripTrailing()': Strips start or end whitespace.\r
   - 'repeat(n)' (Java 11+)            : Concatenates string n times.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,j=[{question:"What is the difference between 'trim()' and 'strip()' (introduced in Java 11)?",shortAnswer:"'trim()' removes only ASCII characters with code point <= 32 (standard space, tab, newline). 'strip()' is Unicode-aware and removes ALL universal Unicode whitespace characters according to Character.isWhitespace().",explanation:"'strip()' is the modern replacement for 'trim()' in modern Java applications.",hint:"trim() is legacy ASCII; strip() is modern Unicode-compliant whitespace stripping.",level:"Intermediate",codeExample:"String clean = raw.strip(); // Modern Unicode whitespace removal"}];function I(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsx("style",{children:`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}),e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6 animate-fade-in",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_001 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Modern String API"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Core String Transformation Methods: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"trim()"})," vs Modern ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"strip()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn modern Java 11 string transformations: Unicode-compliant whitespace stripping via ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"strip()"})," and instant multiplication using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"repeat()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:C,title:"StringTransformationMethodsDemo.java",highlightLines:[7,14,15,19,20,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"String Transformations FAQs",questions:j})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:T,title:"Module 003_001 Topic 9: String Transformations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_001_topic9_transformations_note.txt"})}),e.jsx(a,{note:"Always use .strip() instead of .trim() in modern Java (Java 11+). strip() handles international characters and Unicode whitespace properly! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"}));export{A as T,k as a,E as b,O as c,M as d};
