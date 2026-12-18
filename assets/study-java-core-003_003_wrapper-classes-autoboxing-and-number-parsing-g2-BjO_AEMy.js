import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 003_003: Wrapper Classes, Autoboxing & Number Parsing\r
 * Topic 10: Parsing Strings to Primitives: parseInt, parseDouble, parseBoolean\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.wrappers;\r
\r
public class ParsingStringsToPrimitivesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: PARSING STRINGS TO PRIMITIVES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Parsing Integers:\r
        int age = Integer.parseInt("25");\r
        System.out.println("  Integer.parseInt("25")       : " + age);\r
\r
        // 2. Parsing Floating-Point Decimals:\r
        double fee = Double.parseDouble("45000.75");\r
        System.out.println("  Double.parseDouble("45000.75") : " + fee);\r
\r
        // 3. Parsing Booleans:\r
        boolean active = Boolean.parseBoolean("true");\r
        boolean invalidBool = Boolean.parseBoolean("anythingElse"); // Any non-"true" string returns false!\r
        System.out.println("  Boolean.parseBoolean("true")  : " + active);\r
        System.out.println("  Boolean.parseBoolean("xyz")   : " + invalidBool + " (Defaults to false without exception!)");\r
\r
        // 4. Distinction: 'parseInt()' vs 'valueOf()':\r
        int primitiveInt = Integer.parseInt("100");     // Returns primitive 'int'\r
        Integer wrapperInt = Integer.valueOf("100");   // Returns wrapper 'Integer' object from cache\r
\r
        System.out.println("\\n>>> parseInt() vs valueOf():");\r
        System.out.println("  Integer.parseInt("100") -> Returns primitive int (Stack)");\r
        System.out.println("  Integer.valueOf("100")  -> Returns Integer object (Heap/Cache)");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_003: Wrapper Classes & Autoboxing\r
Topic 10: Parsing Strings to Primitives\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PARSING METHODS:\r
   - 'Integer.parseInt(str)'    → Returns primitive 'int'.\r
   - 'Double.parseDouble(str)'  → Returns primitive 'double'.\r
   - 'Boolean.parseBoolean(str)'→ Returns 'true' (case-insensitive) or 'false'.\r
   - 'Integer.valueOf(str)'     → Returns cached 'Integer' object.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"What is the technical difference between 'Integer.parseInt(str)' and 'Integer.valueOf(str)'?",shortAnswer:"'Integer.parseInt(str)' returns a primitive 'int' directly. 'Integer.valueOf(str)' returns an 'Integer' wrapper object and leverages the internal IntegerCache pool for memory optimization.",explanation:"Use parseInt() when assigning to primitive 'int', and valueOf() when populating Collections or working with wrapper objects.",hint:"parseInt returns primitive int; valueOf returns wrapper Integer object.",level:"Beginner",codeExample:`int a = Integer.parseInt("42");
Integer b = Integer.valueOf("42");`}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_003 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"String Parsing API"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Parsing Strings to Primitives: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"parseInt()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"parseDouble()"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"parseBoolean()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Learn how to convert raw string inputs from web requests into strongly-typed primitives: understanding ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"parseInt()"})," versus ",e.jsx("code",{className:"text-indigo-300 font-mono",children:"valueOf()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"ParsingStringsToPrimitivesDemo.java",highlightLines:[7,14,18,22,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"String Parsing FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:o,title:"Module 003_003 Topic 10: String to Primitive Parsing",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_003_topic10_string_parsing_note.txt"})}),e.jsx(a,{note:"If you need a primitive int, call 'Integer.parseInt()'. If you need an object for a List, call 'Integer.valueOf()'! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 003_003: Wrapper Classes, Autoboxing & Number Parsing\r
 * Topic 11: Parsing Strings with Custom Radices: Binary (2), Octal (8), Hex (16)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.wrappers;\r
\r
public class CustomRadixParsingMasteryDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: CUSTOM RADIX NUMBER PARSING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Binary Base 2 (Radix = 2):\r
        int fromBinary = Integer.parseInt("101010", 2);\r
        System.out.println("  Integer.parseInt("101010", 2) : " + fromBinary + " (Decimal 42)");\r
\r
        // 2. Octal Base 8 (Radix = 8):\r
        int fromOctal = Integer.parseInt("77", 8);\r
        System.out.println("  Integer.parseInt("77", 8)     : " + fromOctal + " (Decimal 63)");\r
\r
        // 3. Hexadecimal Base 16 (Radix = 16):\r
        int fromHex = Integer.parseInt("FF", 16);\r
        System.out.println("  Integer.parseInt("FF", 16)     : " + fromHex + " (Decimal 255)");\r
\r
        // 4. Custom Radix Base 36 (Alphanumeric 0-9, A-Z):\r
        int fromBase36 = Integer.parseInt("JAVA", 36);\r
        System.out.println("  Integer.parseInt("JAVA", 36)   : " + fromBase36 + " (Decimal 903730)");\r
\r
        System.out.println("\\n>>> Radix Limits in Java: Minimum Radix is 2, Maximum Radix is 36 (Character.MAX_RADIX).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_003: Wrapper Classes & Autoboxing\r
Topic 11: Custom Radix Parsing\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RADIX PARSING RULES:\r
   - 'Integer.parseInt(str, 2)'  → Binary.\r
   - 'Integer.parseInt(str, 8)'  → Octal.\r
   - 'Integer.parseInt(str, 16)' → Hexadecimal.\r
   - 'Integer.parseInt(str, 36)' → Base-36 Alphanumeric.\r
   - Min Radix = 2, Max Radix = 36.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,d=[{question:"What is the allowed radix (base) range when parsing numbers using 'Integer.parseInt(str, radix)' in Java?",shortAnswer:"The radix must be between 'Character.MIN_RADIX' (2) and 'Character.MAX_RADIX' (36). Base 2 parses binary, Base 8 parses octal, Base 16 parses hex, and Base 36 uses digits 0-9 and all 26 English letters A-Z.",explanation:"Supplying a radix < 2 or > 36 throws NumberFormatException.",hint:"Minimum radix is 2; maximum radix is 36.",level:"Intermediate",codeExample:'int hex = Integer.parseInt("DEADBEEF", 16);'}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_003 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold rounded-full",children:"Radix Systems"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Parsing Strings with Custom Radices: Binary (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"2"}),"), Octal (",e.jsx("code",{className:"text-sky-400 font-mono",children:"8"}),") & Hex (",e.jsx("code",{className:"text-amber-400 font-mono",children:"16"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master non-decimal conversions: parsing binary bitmasks, hexadecimal memory addresses, and base-36 alphanumeric strings up to ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Character.MAX_RADIX"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"CustomRadixParsingMasteryDemo.java",highlightLines:[7,14,18,22,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Radix Parsing FAQs",questions:d})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:p,title:"Module 003_003 Topic 11: Custom Radix Parsing",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_003_topic11_radix_parsing_note.txt"})}),e.jsx(a,{note:"If you are parsing hexadecimal color codes like '#FFFFFF', just strip the hash and call Integer.parseInt('FFFFFF', 16) to get the exact RGB integer! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),u=`/**\r
 * Java Core Tutorial - Module 003_003: Wrapper Classes, Autoboxing & Number Parsing\r
 * Topic 12: NumberFormatException: Root Causes & Robust Defensive Validation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.wrappers;\r
\r
public class NumberFormatExceptionDefensiveHandlingDemo {\r
\r
    public static int parseAgeDefensively(String rawInput, int defaultAge) {\r
        if (rawInput == null || rawInput.isBlank()) {\r
            return defaultAge; // Safe fallback for null or empty strings\r
        }\r
        try {\r
            return Integer.parseInt(rawInput.strip());\r
        } catch (NumberFormatException e) {\r
            System.out.printf("  [WARN] Invalid integer format: '%s'. Falling back to default %d.\\n", rawInput, defaultAge);\r
            return defaultAge;\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: NumberFormatException DEFENSIVE VALIDATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. The 4 Common Triggers for NumberFormatException:");\r
        System.out.println("  1. Non-numeric characters     : "123a"");\r
        System.out.println("  2. Floating-point in parseInt : "12.34"");\r
        System.out.println("  3. Out-of-bounds overflow     : "9999999999999999999" (Exceeds 2^31-1)");\r
        System.out.println("  4. Null or empty string       : "" or null");\r
\r
        System.out.println("\\n>>> 2. Testing Defensive Validation Method:");\r
        System.out.println("  Result 1 ("25"): " + parseAgeDefensively("25", 18));\r
        System.out.println("  Result 2 ("  40  "): " + parseAgeDefensively("  40  ", 18));\r
        System.out.println("  Result 3 ("twenty"): " + parseAgeDefensively("twenty", 18));\r
        System.out.println("  Result 4 (null): " + parseAgeDefensively(null, 18));\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_003: Wrapper Classes & Autoboxing\r
Topic 12: NumberFormatException Handling\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NumberFormatException TRIGGERS:\r
   - Non-digits in string ('"100k"').\r
   - Decimals passed to parseInt ('"12.5"').\r
   - Number exceeds 32-bit Integer range (-2^31 to 2^31-1).\r
   - Unhandled whitespace (fix with '.strip()').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"What are the common causes of 'java.lang.NumberFormatException' and how should it be handled defensively?",shortAnswer:"NumberFormatException is thrown when a string passed to a parse method is not a parsable integer (contains letters, decimals in parseInt, trailing spaces, or exceeds the min/max range of the type). Defensive code validates for null/blank and wraps parse calls in a try-catch block with a sensible fallback value.",explanation:"NumberFormatException is an unchecked RuntimeException (subclass of IllegalArgumentException).",hint:"Caused by non-numeric characters, overflow, or decimals; handled defensively via try-catch fallback.",level:"Intermediate",codeExample:"try { int val = Integer.parseInt(s); } catch (NumberFormatException e) { val = 0; }"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_003 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Defensive Exception Handling"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-rose-400 font-mono",children:"NumberFormatException"}),": Root Causes & Defensive Validation"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Build bulletproof parsing pipelines: diagnosing non-digit inputs, integer overflow exceptions, and implementing defensive try-catch fallback routines."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:u,title:"NumberFormatExceptionDefensiveHandlingDemo.java",highlightLines:[9,10,13,14,15,30,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"NumberFormatException FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 003_003 Topic 12: NumberFormatException Defense",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_003_topic12_nfe_defense_note.txt"})}),e.jsx(a,{note:"Never trust user input from a form or URL parameter! A student entering '25 years' instead of '25' will throw NumberFormatException and crash your web application if unhandled. — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 003_003: Wrapper Classes, Autoboxing & Number Parsing\r
 * Topic 13: Wrapper Constants & Methods: MAX_VALUE, SIZE, BYTES, toBinaryString, compare (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.wrappers;\r
\r
public class WrapperUtilitiesAndConstantsCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: WRAPPER UTILITIES & CONSTANTS CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. Architecture Constants in Integer & Long:");\r
        System.out.println("  Integer.MIN_VALUE    : " + Integer.MIN_VALUE);\r
        System.out.println("  Integer.MAX_VALUE    : " + Integer.MAX_VALUE);\r
        System.out.println("  Integer.SIZE         : " + Integer.SIZE + " bits");\r
        System.out.println("  Integer.BYTES        : " + Integer.BYTES + " bytes");\r
\r
        System.out.println("\\n>>> 2. Bitwise & Binary Representation Utilities:");\r
        int num = 255;\r
        System.out.println("  Integer.toBinaryString(255) : " + Integer.toBinaryString(num));\r
        System.out.println("  Integer.toHexString(255)    : 0x" + Integer.toHexString(num).toUpperCase());\r
        System.out.println("  Integer.bitCount(255)       : " + Integer.bitCount(num) + " set bits (popcount)");\r
\r
        System.out.println("\\n>>> 3. Static Type-Safe Comparison Methods (compare):");\r
        // Integer.compare(x, y) prevents subtraction integer overflow bugs!\r
        int comp1 = Integer.compare(10, 20); // Returns negative\r
        int comp2 = Double.compare(4.5, 4.5); // Returns 0 (Handles NaN and -0.0 correctly!)\r
\r
        System.out.println("  Integer.compare(10, 20) : " + comp1 + " (10 is less than 20)");\r
        System.out.println("  Double.compare(4.5, 4.5): " + comp2 + " (Equal)");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" MODULE 003_003 WRAPPER CLASSES & AUTOBOXING 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,I=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 003_003: Wrapper Classes & Autoboxing\r
Topic 13: Wrapper Utilities & Constants Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 003_003 SUMMARY:\r
   - 8 Wrapper classes bridge primitives with Collections.\r
   - Autoboxing translates to 'Integer.valueOf(p)'.\r
   - Unboxing translates to 'wrapper.intValue()'.\r
   - IntegerCache pools '-128 to 127'.\r
   - Unboxing null triggers 'NullPointerException'.\r
   - Use 'Integer.compare(a, b)' instead of 'a - b' to avoid overflow.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"Why is 'Integer.compare(a, b)' preferred over 'a - b' when implementing Comparators in Java?",shortAnswer:"Using subtraction 'a - b' suffers from catastrophic integer underflow/overflow bugs when comparing extreme values (e.g. Integer.MIN_VALUE - 1 wraps around to positive). 'Integer.compare(a, b)' evaluates boolean inequalities without arithmetic subtraction, guaranteeing mathematical correctness.",explanation:"Always use static type compare methods for Comparator lambdas.",hint:"Prevents catastrophic integer overflow/underflow bugs caused by subtraction.",level:"Advanced",codeExample:"(a, b) → Integer.compare(a, b); // Overflow-safe sorting comparator"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 003_003 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Capstone Toolbox"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Wrapper Utility Constants & Methods: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"MAX_VALUE"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"toBinaryString()"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"compare()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Synthesize all wrapper class utilities: inspecting bit architecture constants, binary string conversions, population count bit manipulation, and overflow-safe ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"compare()"})," helpers."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"WrapperUtilitiesAndConstantsCapstoneDemo.java",highlightLines:[7,14,15,21,23,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Wrapper Toolbox FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:I,title:"Module 003_003 Topic 13: Wrapper Toolbox Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"003_003_topic13_wrapper_toolbox_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 003_003! You now understand the complete mechanics of Wrapper Classes, Autoboxing/Unboxing bytecode translations, the IntegerCache pool, and safe numeric parsing! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"}));export{A as T,j as a,w as b,E as c};
